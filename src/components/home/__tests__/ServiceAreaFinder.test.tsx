import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ServiceAreaFinder } from '../ServiceAreaFinder';

function LocationEcho() {
  const loc = useLocation();
  return <div data-testid="location-echo">{`${loc.pathname}${loc.search}`}</div>;
}

function renderFinder() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <ServiceAreaFinder />
      <Routes>
        <Route path="*" element={<LocationEcho />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('T-08 & T-09: ServiceAreaFinder routing and validation', () => {
  it('T-08: routes to /services/:slug?area=:areaSlug when both are selected', async () => {
    const user = userEvent.setup();
    renderFinder();

    await user.selectOptions(
      screen.getByLabelText('نوع خدمت مورد نیاز'),
      'emergency-leak',
    );
    await user.selectOptions(screen.getByLabelText('محله شما'), 'hawthorne-se');
    await user.click(screen.getByRole('button', { name: 'بررسی پوشش و جزئیات' }));

    expect(screen.getByTestId('location-echo')).toHaveTextContent(
      '/services/emergency-leak?area=hawthorne-se',
    );
  });

  it('T-09: routes to /areas/:slug for area-only and shows status hint when empty', async () => {
    const user = userEvent.setup();
    renderFinder();

    const serviceSelect = screen.getByLabelText('نوع خدمت مورد نیاز');
    const submitBtn = screen.getByRole('button', { name: 'بررسی پوشش و جزئیات' });

    await user.click(submitBtn);
    expect(serviceSelect).toHaveFocus();
    expect(screen.getByRole('status')).toHaveTextContent(
      'لطفاً حداقل یک خدمت یا یک محله را انتخاب کنید.',
    );
    expect(screen.getByTestId('location-echo')).toHaveTextContent('/');

    await user.selectOptions(screen.getByLabelText('محله شما'), 'pearl-nw');
    await user.click(submitBtn);
    expect(screen.getByTestId('location-echo')).toHaveTextContent('/areas/pearl-nw');
  });
});
