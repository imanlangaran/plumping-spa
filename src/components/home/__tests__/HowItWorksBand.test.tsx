import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HowItWorksBand } from '../HowItWorksBand';
import { processSteps } from '../../../data/processSteps';

describe('T-12: HowItWorksBand reduced-motion static state', () => {
  it('renders all 4 Farsi steps at static 100% progress when prefers-reduced-motion is reduce', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockReturnValue({
        matches: true,
        media: '(prefers-reduced-motion: reduce)',
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }),
    });

    const { container } = render(<HowItWorksBand />);
    const section = container.querySelector('#how-it-works');
    expect(section).toHaveAttribute('data-reduced-motion', 'true');

    const progressFill = screen.getByTestId('process-progress-fill');
    expect(progressFill).toHaveStyle({ transform: 'scaleX(1.000)' });

    for (const step of processSteps) {
      expect(screen.getByText(step.title)).toBeInTheDocument();
    }
  });
});
