import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { siteConfig } from '../config/site';
import { HeroSection } from '../components/home/HeroSection';
import { StatsRow } from '../components/home/StatsRow';
import { ServicesExplorer } from '../components/home/ServicesExplorer';
import { HowItWorksBand } from '../components/home/HowItWorksBand';
import { ServiceAreasMap } from '../components/home/ServiceAreasMap';
import { ReviewsBand } from '../components/home/ReviewsBand';
import { ClosingCtaBand } from '../components/home/ClosingCtaBand';

export function HomePage() {
  useDocumentTitle(
    `${siteConfig.businessName} | خدمات شبانه‌روزی لوله‌کشی در پورتلند (نسخه نمایشی)`,
    'خدمات شبانه‌روزی ۲۴/۷ لوله‌کشی، رفع ترکیدگی، لوله‌بازکنی پرفشار و تعمیر آبگرمکن در پورتلند با اعلام هزینه شفاف پیش از شروع کار.',
  );

  return (
    <>
      <HeroSection />
      <StatsRow />
      <ServicesExplorer />
      <HowItWorksBand />
      <ServiceAreasMap />
      <ReviewsBand />
      <ClosingCtaBand />
    </>
  );
}
