import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ServiceAreasMap } from '../ServiceAreasMap';

function AreaEcho() {
  const loc = useLocation();
  return <div data-testid="area-route">{loc.pathname}</div>;
}

describe('T-11: ServiceAreasMap SVG accessibility & keyboard navigation', () => {
  it('marks decorative river SVG aria-hidden and supports keyboard navigation to /areas/:slug', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <ServiceAreasMap />
        <Routes>
          <Route path="*" element={<AreaEcho />} />
        </Routes>
      </MemoryRouter>,
    );

    const decorativeSvg = container.querySelector('svg[viewBox="0 0 800 500"]');
    expect(decorativeSvg).toHaveAttribute('aria-hidden', 'true');

    const hawthornePin = screen.getByRole('link', {
      name: /محله هاوثورن و جنوب‌شرق/i,
    });
    expect(hawthornePin.className).toContain('focus-visible:ring-2');

    hawthornePin.focus();
    expect(hawthornePin).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(screen.getByTestId('area-route')).toHaveTextContent('/areas/hawthorne-se');
  });
});
