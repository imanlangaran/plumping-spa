import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WaterRipplePortrait } from '../WaterRipplePortrait';

function mockMatchMedia(initialMatches: boolean) {
  let matches = initialMatches;
  const listeners = new Set<(e: MediaQueryListEvent) => void>();

  const mql = {
    get matches() {
      return matches;
    },
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn((event: string, cb: (e: MediaQueryListEvent) => void) => {
      if (event === 'change') listeners.add(cb);
    }),
    removeEventListener: vi.fn((event: string, cb: (e: MediaQueryListEvent) => void) => {
      if (event === 'change') listeners.delete(cb);
    }),
    dispatchEvent: vi.fn(),
  };

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockReturnValue(mql),
  });

  return {
    triggerChange(nextMatches: boolean) {
      matches = nextMatches;
      const evt = { matches: nextMatches, media: mql.media } as MediaQueryListEvent;
      listeners.forEach((cb) => cb(evt));
    },
  };
}

function createMockWebGLContext() {
  return {
    VERTEX_SHADER: 35633,
    FRAGMENT_SHADER: 35632,
    COMPILE_STATUS: 35713,
    LINK_STATUS: 35714,
    ARRAY_BUFFER: 34962,
    STATIC_DRAW: 35044,
    TEXTURE_2D: 3553,
    TEXTURE_WRAP_S: 10242,
    TEXTURE_WRAP_T: 10243,
    TEXTURE_MIN_FILTER: 10241,
    TEXTURE_MAG_FILTER: 10240,
    CLAMP_TO_EDGE: 33071,
    LINEAR: 9729,
    RGBA: 6408,
    UNSIGNED_BYTE: 5121,
    FLOAT: 5126,
    TRIANGLES: 4,
    createShader: vi.fn(() => ({})),
    shaderSource: vi.fn(),
    compileShader: vi.fn(),
    getShaderParameter: vi.fn(() => true),
    deleteShader: vi.fn(),
    createProgram: vi.fn(() => ({})),
    attachShader: vi.fn(),
    linkProgram: vi.fn(),
    getProgramParameter: vi.fn(() => true),
    deleteProgram: vi.fn(),
    createBuffer: vi.fn(() => ({})),
    bindBuffer: vi.fn(),
    bufferData: vi.fn(),
    deleteBuffer: vi.fn(),
    getAttribLocation: vi.fn(() => 0),
    getUniformLocation: vi.fn(() => ({})),
    createTexture: vi.fn(() => ({})),
    bindTexture: vi.fn(),
    texParameteri: vi.fn(),
    texImage2D: vi.fn(),
    deleteTexture: vi.fn(),
    viewport: vi.fn(),
    useProgram: vi.fn(),
    enableVertexAttribArray: vi.fn(),
    vertexAttribPointer: vi.fn(),
    uniform1f: vi.fn(),
    uniform3fv: vi.fn(),
    uniform1i: vi.fn(),
    drawArrays: vi.fn(),
  } as unknown as WebGLRenderingContext;
}

describe('T-05, T-06, T-07: WaterRipplePortrait WebGL1 & fallbacks', () => {
  let getContextSpy: { mockRestore: () => void } | undefined;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    getContextSpy?.mockRestore();
  });

  it('T-05: falls back to static img when WebGL context is null', () => {
    mockMatchMedia(false);
    getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(null);

    const { container } = render(<WaterRipplePortrait />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('width', '640');
    expect(img).toHaveAttribute('height', '480');
    expect(container.querySelector('canvas')).toBeNull();
  });

  it('T-06: handles webglcontextlost cleanly and hides canvas', () => {
    mockMatchMedia(false);
    const mockGl = createMockWebGLContext();
    getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(mockGl as unknown as RenderingContext);

    const { container } = render(<WaterRipplePortrait />);
    const canvas = container.querySelector('canvas');
    expect(canvas).not.toBeNull();

    const lostEvent = new Event('webglcontextlost', { cancelable: true });
    act(() => {
      canvas!.dispatchEvent(lostEvent);
    });

    expect(lostEvent.defaultPrevented).toBe(true);
    expect(container.querySelector('canvas')).toBeNull();
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('T-07: omits canvas under prefers-reduced-motion and tears down on mid-session toggle', () => {
    const mqControl = mockMatchMedia(true);
    const mockGl = createMockWebGLContext();
    getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(mockGl as unknown as RenderingContext);

    const { container, unmount } = render(<WaterRipplePortrait />);
    expect(container.querySelector('canvas')).toBeNull();
    unmount();

    const mqToggle = mockMatchMedia(false);
    const view = render(<WaterRipplePortrait />);
    const canvas = view.container.querySelector('canvas');
    expect(canvas).not.toBeNull();

    fireEvent.pointerMove(canvas!, { clientX: 50, clientY: 50 });

    act(() => {
      mqToggle.triggerChange(true);
    });

    expect(view.container.querySelector('canvas')).toBeNull();
    expect(mqControl).toBeDefined();
  });

  it('packs normalized [0, 1) ripple ages even under large performance.now() timestamps', () => {
    mockMatchMedia(false);
    const mockGl = createMockWebGLContext();
    getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(mockGl as unknown as RenderingContext);

    const perfNowSpy = vi.spyOn(performance, 'now').mockReturnValue(1_000_000);
    const rafCallbacks: FrameRequestCallback[] = [];
    const rafSpy = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((cb) => {
        rafCallbacks.push(cb);
        return rafCallbacks.length;
      });

    const { container } = render(<WaterRipplePortrait />);
    const img = screen.getByRole('img');
    fireEvent.load(img);

    const canvas = container.querySelector('canvas');
    expect(canvas).not.toBeNull();

    fireEvent.pointerMove(canvas!, { clientX: 40, clientY: 60 });
    expect(rafCallbacks.length).toBeGreaterThan(0);

    act(() => {
      rafCallbacks[0](1_000_190);
    });

    const uniformCalls = (mockGl.uniform3fv as ReturnType<typeof vi.fn>).mock.calls;
    expect(uniformCalls.length).toBeGreaterThan(0);
    const packedRipples = uniformCalls[0][1] as Float32Array;
    expect(packedRipples[2]).toBeGreaterThan(0);
    expect(packedRipples[2]).toBeLessThan(1);

    perfNowSpy.mockRestore();
    rafSpy.mockRestore();
  });

  it('falls back cleanly to static img when texImage2D throws', () => {
    mockMatchMedia(false);
    const mockGl = createMockWebGLContext();
    (mockGl.texImage2D as ReturnType<typeof vi.fn>).mockImplementation(() => {
      throw new Error('Texture upload failed');
    });
    getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(mockGl as unknown as RenderingContext);

    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    const { container } = render(<WaterRipplePortrait />);
    fireEvent.load(screen.getByRole('img'));

    expect(container.querySelector('canvas')).toBeNull();
    expect(screen.getByRole('img')).toBeInTheDocument();
    expect(consoleInfoSpy).toHaveBeenCalledWith(
      '[plumbing-spa:telemetry]',
      expect.stringContaining('webgl_texture_error'),
    );

    consoleInfoSpy.mockRestore();
  });
});
