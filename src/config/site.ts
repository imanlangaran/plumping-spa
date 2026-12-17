export interface SiteConfig {
  isPlaceholder: true;
  businessName: string;
  cityRegion: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: `tel:${string}`;
  email: string;
  emailHref: `mailto:${string}`;
  hours: string;
  licenseLabel: string;
  addressPlaceholder: string;
  demoNotice: string;
}

export const siteConfig: SiteConfig = {
  isPlaceholder: true,
  businessName: 'لوله‌کشی آبِ آرام',
  cityRegion: 'پورتلند، اورگن (نسخه نمایشی)',
  tagline: 'لوله‌کشی مطمئن، تمیز و بدون دردسر برای خانه شما',
  phoneDisplay: '(503) 555-0148',
  phoneHref: 'tel:+15035550148',
  email: 'hello@stillwaterplumbing.example',
  emailHref: 'mailto:hello@stillwaterplumbing.example',
  hours: 'پاسخگویی شبانه‌روزی ۲۴/۷ در تمام روزهای هفته',
  licenseLabel: 'پروانه کسب نمونه (OR CCB #000000)',
  addressPlaceholder: '۱۴۲۰ بلوار هاوثورن، پورتلند، اورگن (آدرس نمایشی)',
  demoNotice: 'نسخه نمایشی — نام کسب‌وکار، شماره تماس، ایمیل و نظرات نمونه هستند.',
};
