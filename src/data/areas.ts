export interface ServiceArea {
  slug: string;
  name: string;
  shortPinLabel: string;
  quadrant: 'NW' | 'NE' | 'SE' | 'SW' | 'North' | 'Metro South';
  shortSummary: string;
  coverageDetails: string;
  zipCodes: string[];
  arrivalWindow: string;
  landmarks: string[];
  /** Normalized coordinates inside the 800x500 SVG river map viewBox */
  mapPin: { x: number; y: number };
  featuredServiceSlugs: string[];
}

export const areas: ServiceArea[] = [
  {
    slug: 'hawthorne-se',
    name: 'هاوثورن و جنوب‌شرق (SE Hawthorne)',
    shortPinLabel: 'هاوثورن',
    quadrant: 'SE',
    shortSummary: 'پوشش کامل خانه‌های تاریخی و آپارتمان‌های شرق ویلامت',
    coverageDetails:
      'پوشش کامل خانه‌های تاریخی و آپارتمان‌های شرق رودخانه ویلامت با تجهیزات آماده در خودروی سیار برای اعزام سریع.',
    zipCodes: ['97214', '97215'],
    arrivalWindow: '۲۵ تا ۴۰ دقیقه',
    landmarks: ['بلوار هاوثورن', 'پارک لورل‌هرست', 'خیابان دیویژن'],
    mapPin: { x: 560, y: 285 },
    featuredServiceSlugs: ['emergency-leak', 'drain-cleaning', 'water-heater-repair'],
  },
  {
    slug: 'pearl-nw',
    name: 'پِرل دیستریکت و شمال‌غرب (NW Pearl)',
    shortPinLabel: 'پِرل',
    quadrant: 'NW',
    shortSummary: 'خدمات تخصصی برج‌های مسکونی، واحدهای اداری و نوساز',
    coverageDetails:
      'خدمات تخصصی برای برج‌های مسکونی، واحدهای اداری و ساختمان‌های نوساز غرب ویلامت با هماهنگی مدیریت ساختمان.',
    zipCodes: ['97209', '97210'],
    arrivalWindow: '۳۰ تا ۴۵ دقیقه',
    landmarks: ['پارک جیمیسون', 'خیابان ۲۳ شمال‌غرب', 'ایستگاه یونیون'],
    mapPin: { x: 265, y: 175 },
    featuredServiceSlugs: ['emergency-leak', 'fixture-installation', 'sewer-line-inspection'],
  },
  {
    slug: 'alberta-ne',
    name: 'آلبرتا و شمال‌شرق (NE Alberta)',
    shortPinLabel: 'آلبرتا',
    quadrant: 'NE',
    shortSummary: 'اعزام سریع برای نوسازی لوله، آبگرمکن و رفع ریشه درختان',
    coverageDetails:
      'اعزام سریع تکنسین برای نوسازی لوله، تعمیر آبگرمکن و رفع گرفتگی ناشی از ریشه درختان در محله‌های شمال‌شرق.',
    zipCodes: ['97211', '97212'],
    arrivalWindow: '۳۰ تا ۵۰ دقیقه',
    landmarks: ['خیابان هنر آلبرتا', 'پارک آلبرتا', 'خیابان میسیسیپی'],
    mapPin: { x: 545, y: 155 },
    featuredServiceSlugs: ['pipe-repiping', 'water-heater-repair', 'drain-cleaning'],
  },
  {
    slug: 'sellwood-se',
    name: 'سِل‌وود و مورلند (SE Sellwood)',
    shortPinLabel: 'سِل‌وود',
    quadrant: 'SE',
    shortSummary: 'سرویس ویژه خانه‌های ویلایی همراه با بازرسی دوربین فاضلاب',
    coverageDetails:
      'سرویس ویژه خانه‌های ویلایی جنوب‌شرق پورتلند همراه با بازرسی دوربین فاضلاب و تنظیم فشار آب.',
    zipCodes: ['97202'],
    arrivalWindow: '۳۵ تا ۵۰ دقیقه',
    landmarks: ['پل سِل‌وود', 'پارک اوکس باتم', 'مورلند'],
    mapPin: { x: 515, y: 405 },
    featuredServiceSlugs: ['sewer-line-inspection', 'drain-cleaning', 'emergency-leak'],
  },
  {
    slug: 'st-johns-north',
    name: 'سنت‌جانز و شمال پورتلند (North St. Johns)',
    shortPinLabel: 'سنت‌جانز',
    quadrant: 'North',
    shortSummary: 'پاسخگویی سریع در شبه‌جزیره شمالی پورتلند',
    coverageDetails:
      'پاسخگویی سریع در شبه‌جزیره شمالی پورتلند برای تعمیرات اضطراری، لوله‌بازکنی و نصب شیرآلات.',
    zipCodes: ['97203'],
    arrivalWindow: '۴۰ تا ۶۰ دقیقه',
    landmarks: ['پل سنت‌جانز', 'پارک کاتدرال', 'خیابان لمبارد'],
    mapPin: { x: 205, y: 95 },
    featuredServiceSlugs: ['emergency-leak', 'fixture-installation', 'water-heater-repair'],
  },
  {
    slug: 'hillsdale-sw',
    name: 'هیلزدیل و جنوب‌غرب (SW Hillsdale)',
    shortPinLabel: 'هیلزدیل',
    quadrant: 'SW',
    shortSummary: 'خدمات لوله‌کشی خانه‌های شیب‌دار و تنظیم فشار آب',
    coverageDetails:
      'خدمات تخصصی لوله‌کشی برای خانه‌های شیب‌دار جنوب‌غرب، تنظیم فشار آب و تعمیر شیرآلات و پمپ.',
    zipCodes: ['97239', '97219'],
    arrivalWindow: '۳۵ تا ۵۵ دقیقه',
    landmarks: ['هیلزدیل', 'تایرون کریک', 'مارکوام هیل'],
    mapPin: { x: 255, y: 345 },
    featuredServiceSlugs: ['pipe-repiping', 'emergency-leak', 'fixture-installation'],
  },
];

export function getAreaBySlug(slug: string): ServiceArea | undefined {
  return areas.find((item) => item.slug === slug);
}
