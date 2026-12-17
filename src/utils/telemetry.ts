export interface TelemetryPayload {
  event: string;
  component: string;
  webglSupported?: boolean;
  reducedMotion?: boolean;
}

/**
 * Emits strictly non-PII diagnostic events in development/test.
 * Never logs personal identifiers, phone numbers, emails, or cookies.
 */
export function emitTelemetry(payload: TelemetryPayload): void {
  if (import.meta.env.DEV || import.meta.env.MODE === 'test') {
    console.info('[plumbing-spa:telemetry]', JSON.stringify(payload));
  }
}
