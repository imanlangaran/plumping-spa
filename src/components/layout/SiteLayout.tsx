import type { ReactNode } from 'react';
import { siteConfig } from '../../config/site';
import { Masthead } from './Masthead';
import { Footer } from './Footer';

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-4 focus:z-50 focus:inline-flex focus:items-center focus:min-h-[44px] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-on-accent focus:font-bold"
      >
        پرش به محتوای اصلی
      </a>

      <div className="bg-primary-deep text-on-hero-muted text-xs py-2 px-4 text-center border-b border-border-dark">
        <span>{siteConfig.cityRegion} — شماره تماس </span>
        <span className="bidi-ltr" dir="ltr">
          {siteConfig.phoneDisplay}
        </span>
        <span> و ایمیل </span>
        <span className="bidi-ltr" dir="ltr">
          {siteConfig.email}
        </span>
        <span> نمونه هستند.</span>
      </div>

      <Masthead />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <Footer />
    </div>
  );
}
