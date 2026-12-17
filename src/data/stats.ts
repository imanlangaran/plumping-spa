export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export const stats: StatItem[] = [
  {
    id: 'eta',
    value: 'کمتر از ۴۵ دقیقه',
    label: 'میانگین زمان اعزام در محدوده پورتلند',
  },
  {
    id: 'availability',
    value: '۲۴/۷ شبانه‌روزی',
    label: 'پاسخگویی مستقیم تلفنی بدون صف انتظار',
  },
  {
    id: 'rating',
    value: '۴.۹ از ۵',
    label: 'میانگین رضایت مشتریان نمونه',
  },
  {
    id: 'pricing',
    value: '۱۰۰٪ شفاف',
    label: 'اعلام هزینه قطعی پیش از شروع تعمیر',
  },
];
