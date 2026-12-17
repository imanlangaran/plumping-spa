import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ServicesExplorer } from '../ServicesExplorer';
import { services } from '../../../data/services';

describe('T-10: ServicesExplorer category filtering', () => {
  it('filters visible service cards by category tab and links to /services/:slug', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ServicesExplorer />
      </MemoryRouter>,
    );

    const allTab = screen.getByRole('tab', { name: 'همه خدمات' });
    expect(allTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(services.length);

    const emergencyTab = screen.getByRole('tab', { name: 'اورژانسی' });
    await user.click(emergencyTab);
    expect(emergencyTab).toHaveAttribute('aria-selected', 'true');
    expect(allTab).toHaveAttribute('aria-selected', 'false');

    const emergencyCards = screen.getAllByRole('article');
    expect(emergencyCards).toHaveLength(1);
    const detailLink = screen.getByRole('link', { name: /جزئیات/i });
    expect(detailLink).toHaveAttribute('href', '/services/emergency-leak');
  });
});
