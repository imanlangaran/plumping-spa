import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../../App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('T-13: Detail routes and 404 NotFoundView', () => {
  it('renders ServiceDetailPage with ?area= highlight and CTAs', () => {
    renderAt('/services/emergency-leak?area=hawthorne-se');

    expect(
      screen.getByRole('heading', { name: 'رفع ترکیدگی و نشت اضطراری' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('هاوثورن و جنوب‌شرق');
    expect(screen.getByRole('link', { name: /بازگشت به صفحه اصلی/i })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('renders AreaDetailPage with ZIP codes, landmarks, and featured services', () => {
    renderAt('/areas/hawthorne-se');

    expect(
      screen.getByRole('heading', { name: 'هاوثورن و جنوب‌شرق (SE Hawthorne)' }),
    ).toBeInTheDocument();
    expect(screen.getByText('97214, 97215')).toBeInTheDocument();
    expect(screen.getByText('بلوار هاوثورن')).toBeInTheDocument();
  });

  it('renders NotFoundView for invalid service slug, invalid area slug, and unknown route', () => {
    for (const badPath of ['/services/bad-slug', '/areas/bad-slug', '/unknown-path']) {
      const { unmount } = renderAt(badPath);
      expect(
        screen.getByRole('heading', { name: /در فهرست فعلی پیدا نشد/i }),
      ).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /بازگشت به صفحه اصلی/i })).toHaveAttribute(
        'href',
        '/',
      );
      unmount();
    }
  });
});
