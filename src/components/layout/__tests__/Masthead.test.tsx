import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Masthead } from '../Masthead';
import { services } from '../../../data/services';
import { areas } from '../../../data/areas';

function renderMasthead(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Masthead />
      <Routes>
        <Route path="/" element={<div data-testid="route-home">home</div>} />
        <Route path="/services/:slug" element={<div data-testid="route-service">service</div>} />
        <Route path="/areas/:slug" element={<div data-testid="route-area">area</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('T-02, T-03, T-04: Masthead sticky CTA, mega-menus, and mobile drawer', () => {
  it('T-02: renders sticky masthead with Farsi brand link and Call now pill', () => {
    const { container } = renderMasthead();
    const header = container.querySelector('header');
    expect(header).toHaveClass('sticky', 'top-0');

    const brandLink = screen.getByRole('link', { name: /صفحه اصلی لوله‌کشی آبِ آرام/i });
    expect(brandLink).toHaveAttribute('href', '/');

    const callLink = screen.getByRole('link', { name: /تماس فوری/i });
    expect(callLink).toHaveAttribute('href', 'tel:+15035550148');
  });

  it('T-03: opens mega-menu, closes on Escape restoring focus, and navigates on item click', async () => {
    const user = userEvent.setup();
    renderMasthead();

    const servicesTrigger = screen.getByRole('button', { name: /^خدمات$/i });
    expect(servicesTrigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(servicesTrigger);
    expect(servicesTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'فهرست خدمات' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(servicesTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(servicesTrigger).toHaveFocus();

    const areasTrigger = screen.getByRole('button', { name: /^محدوده خدمات$/i });
    await user.click(areasTrigger);
    expect(areasTrigger).toHaveAttribute('aria-expanded', 'true');

    const areaItem = screen.getByRole('link', { name: /هاوثورن و جنوب‌شرق/i });
    await user.click(areaItem);
    expect(areasTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByTestId('route-area')).toBeInTheDocument();
  });

  it('T-04: toggles mobile drawer listing all services, areas, tel: and mailto: CTAs', async () => {
    const user = userEvent.setup();
    renderMasthead();

    const toggleBtn = screen.getByRole('button', { name: /باز کردن منوی موبایل/i });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    const drawer = screen.getByRole('region', { name: 'منوی موبایل' });
    expect(drawer).toBeInTheDocument();

    for (const service of services) {
      expect(drawer).toHaveTextContent(service.name);
    }
    for (const area of areas) {
      expect(drawer).toHaveTextContent(area.name);
    }

    expect(drawer.querySelector('a[href="tel:+15035550148"]')).toBeInTheDocument();
    expect(
      drawer.querySelector('a[href="mailto:hello@stillwaterplumbing.example"]'),
    ).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
  });
});
