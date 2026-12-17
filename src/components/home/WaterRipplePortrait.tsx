import { useCallback, useEffect, useRef, useState } from 'react';
import heroPortrait from '../../assets/hero-portrait.svg';
import { emitTelemetry } from '../../utils/telemetry';

interface Ripple {
  x: number;
  y: number;
  startTime: number;
}

const MAX_RIPPLES = 4;
const RIPPLE_DURATION_MS = 950;

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_texture;
  uniform vec3 u_ripples[4];

  void main() {
    vec2 uv = v_uv;
    vec2 totalOffset = vec2(0.0);

    for (int i = 0; i < 4; i++) {
      vec3 ripple = u_ripples[i];
      float age = ripple.z;
      if (age > 0.0 && age < 1.0) {
        vec2 delta = uv - ripple.xy;
        float dist = length(delta);
        float wave = sin(dist * 48.0 - age * 14.0);
        float envelope = (1.0 - age) * exp(-dist * 7.5);
        if (dist > 0.0001) {
          totalOffset += normalize(delta) * wave * envelope * 0.012;
        }
      }
    }

    gl_FragColor = texture2D(u_texture, clamp(uv + totalOffset, 0.0, 1.0));
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function getReducedMotionPreference(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function WaterRipplePortrait() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(getReducedMotionPreference);
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const [imageReady, setImageReady] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const textureRef = useRef<WebGLTexture | null>(null);
  const texUploadedRef = useRef<boolean>(false);
  const ripplesRef = useRef<Ripple[]>([]);
  const rafIdRef = useRef<number | null>(null);

  const uploadTextureIfReady = useCallback(() => {
    const glCtx = glRef.current;
    const texture = textureRef.current;
    const img = imgRef.current;
    if (!glCtx || !texture || !img || texUploadedRef.current) {
      return;
    }
    if (!imageReady && !(img.complete && img.naturalWidth > 0)) {
      return;
    }

    try {
      glCtx.bindTexture(glCtx.TEXTURE_2D, texture);
      glCtx.texImage2D(
        glCtx.TEXTURE_2D,
        0,
        glCtx.RGBA,
        glCtx.RGBA,
        glCtx.UNSIGNED_BYTE,
        img,
      );
      texUploadedRef.current = true;
    } catch {
      texUploadedRef.current = false;
      emitTelemetry({
        event: 'webgl_texture_error',
        component: 'WaterRipplePortrait',
        webglSupported: false,
        reducedMotion,
      });
      setWebglAvailable(false);
    }
  }, [imageReady, reducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageReady(true);
    }
  }, []);

  useEffect(() => {
    if (imageReady) {
      uploadTextureIfReady();
    }
  }, [imageReady, uploadTextureIfReady]);

  useEffect(() => {
    if (reducedMotion || !webglAvailable) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let gl: WebGLRenderingContext | null = null;
    try {
      gl =
        (canvas.getContext('webgl') as WebGLRenderingContext | null) ||
        (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    if (!gl) {
      emitTelemetry({
        event: 'webgl_unavailable',
        component: 'WaterRipplePortrait',
        webglSupported: false,
        reducedMotion,
      });
      setWebglAvailable(false);
      return;
    }

    const glCtx = gl;
    const vertShader = compileShader(glCtx, glCtx.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragShader = compileShader(glCtx, glCtx.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertShader || !fragShader) {
      if (vertShader) glCtx.deleteShader(vertShader);
      if (fragShader) glCtx.deleteShader(fragShader);
      emitTelemetry({
        event: 'webgl_shader_error',
        component: 'WaterRipplePortrait',
        webglSupported: false,
        reducedMotion,
      });
      setWebglAvailable(false);
      return;
    }

    const program = glCtx.createProgram();
    if (!program) {
      glCtx.deleteShader(vertShader);
      glCtx.deleteShader(fragShader);
      emitTelemetry({
        event: 'webgl_shader_error',
        component: 'WaterRipplePortrait',
        webglSupported: false,
        reducedMotion,
      });
      setWebglAvailable(false);
      return;
    }

    glCtx.attachShader(program, vertShader);
    glCtx.attachShader(program, fragShader);
    glCtx.linkProgram(program);

    if (!glCtx.getProgramParameter(program, glCtx.LINK_STATUS)) {
      glCtx.deleteProgram(program);
      glCtx.deleteShader(vertShader);
      glCtx.deleteShader(fragShader);
      emitTelemetry({
        event: 'webgl_shader_error',
        component: 'WaterRipplePortrait',
        webglSupported: false,
        reducedMotion,
      });
      setWebglAvailable(false);
      return;
    }

    const buffer = glCtx.createBuffer();
    glCtx.bindBuffer(glCtx.ARRAY_BUFFER, buffer);
    glCtx.bufferData(
      glCtx.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      glCtx.STATIC_DRAW,
    );

    const posLoc = glCtx.getAttribLocation(program, 'a_position');
    const ripplesLoc = glCtx.getUniformLocation(program, 'u_ripples');
    const texLoc = glCtx.getUniformLocation(program, 'u_texture');

    const texture = glCtx.createTexture();
    glCtx.bindTexture(glCtx.TEXTURE_2D, texture);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_S, glCtx.CLAMP_TO_EDGE);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_T, glCtx.CLAMP_TO_EDGE);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MIN_FILTER, glCtx.LINEAR);
    glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MAG_FILTER, glCtx.LINEAR);

    glRef.current = glCtx;
    textureRef.current = texture;
    texUploadedRef.current = false;
    uploadTextureIfReady();

    let disposed = false;

    const cleanupResources = () => {
      if (disposed) return;
      disposed = true;
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      ripplesRef.current = [];
      texUploadedRef.current = false;
      glRef.current = null;
      textureRef.current = null;
      glCtx.deleteTexture(texture);
      glCtx.deleteBuffer(buffer);
      glCtx.deleteProgram(program);
      glCtx.deleteShader(vertShader);
      glCtx.deleteShader(fragShader);
    };

    const renderFrame = (now: number) => {
      if (disposed) return;
      if (!texUploadedRef.current) {
        rafIdRef.current = null;
        return;
      }

      const active = ripplesRef.current.filter(
        (r) => now - r.startTime < RIPPLE_DURATION_MS,
      );
      ripplesRef.current = active;

      const rect = canvas.getBoundingClientRect();
      const targetWidth = Math.max(1, Math.floor(rect.width || 640));
      const targetHeight = Math.max(1, Math.floor(rect.height || 480));
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      glCtx.viewport(0, 0, canvas.width, canvas.height);
      glCtx.useProgram(program);

      glCtx.enableVertexAttribArray(posLoc);
      glCtx.bindBuffer(glCtx.ARRAY_BUFFER, buffer);
      glCtx.vertexAttribPointer(posLoc, 2, glCtx.FLOAT, false, 0, 0);

      const packed = new Float32Array(MAX_RIPPLES * 3);
      for (let i = 0; i < MAX_RIPPLES; i++) {
        const r = active[i];
        if (r) {
          const normalizedAge = Math.min(
            0.999,
            Math.max(0.001, (now - r.startTime) / RIPPLE_DURATION_MS),
          );
          packed[i * 3] = r.x;
          packed[i * 3 + 1] = r.y;
          packed[i * 3 + 2] = normalizedAge;
        }
      }

      if (ripplesLoc) glCtx.uniform3fv(ripplesLoc, packed);
      if (texLoc) glCtx.uniform1i(texLoc, 0);

      glCtx.drawArrays(glCtx.TRIANGLES, 0, 6);

      if (active.length > 0) {
        rafIdRef.current = window.requestAnimationFrame(renderFrame);
      } else {
        rafIdRef.current = null;
      }
    };

    const handlePointer = (event: PointerEvent) => {
      if (disposed || !texUploadedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || 1;
      const height = rect.height || 1;
      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / width));
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / height));

      const next = [...ripplesRef.current, { x, y, startTime: performance.now() }];
      if (next.length > MAX_RIPPLES) {
        next.shift();
      }
      ripplesRef.current = next;

      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      emitTelemetry({
        event: 'webgl_context_lost',
        component: 'WaterRipplePortrait',
        webglSupported: false,
        reducedMotion,
      });
      cleanupResources();
      setWebglAvailable(false);
    };

    canvas.addEventListener('pointermove', handlePointer);
    canvas.addEventListener('pointerdown', handlePointer);
    canvas.addEventListener('webglcontextlost', handleContextLost);

    return () => {
      canvas.removeEventListener('pointermove', handlePointer);
      canvas.removeEventListener('pointerdown', handlePointer);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      cleanupResources();
    };
  }, [reducedMotion, webglAvailable, uploadTextureIfReady]);

  const showCanvas = !reducedMotion && webglAvailable;

  return (
    <div className="space-y-2">
      <div className="relative rounded-xl overflow-hidden border border-border-dark bg-primary-deep aspect-[4/3]">
        <img
          ref={imgRef}
          src={heroPortrait}
          width={640}
          height={480}
          alt="تصویر تکنسین لوله‌کشی آبِ آرام با پس‌زمینه موج آب (پیش‌نمایش)"
          onLoad={() => setImageReady(true)}
          className="block w-full h-full object-cover"
        />
        {showCanvas && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full cursor-pointer"
          />
        )}
      </div>
      <p className="text-xs text-on-hero-muted text-center">
        {showCanvas
          ? 'افکت موج آب تعاملی فعال است (حرکت نشانگر روی تصویر)'
          : 'نمایش تصویر ثابت بدون افکت حرکت'}
      </p>
    </div>
  );
}
