import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppErrorBoundary } from '../AppErrorBoundary';

function ThrowingChild(): never {
  throw new Error('Simulated render failure');
}

describe('T-14: AppErrorBoundary fallback & non-PII telemetry', () => {
  it('catches render errors and renders Farsi recovery card with Call now and Reload', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(
      <AppErrorBoundary>
        <ThrowingChild />
      </AppErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /بارگذاری مجدد صفحه/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /تماس فوری/i })).toHaveAttribute(
      'href',
      'tel:+15035550148',
    );
    expect(consoleInfoSpy).toHaveBeenCalledWith(
      '[plumbing-spa:telemetry]',
      expect.stringContaining('render_error_caught'),
    );

    consoleErrorSpy.mockRestore();
    consoleInfoSpy.mockRestore();
  });
});
