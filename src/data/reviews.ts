export interface CustomerReview {
  id: string;
  authorLabel: string;
  neighborhood: string;
  serviceSlug: string;
  rating: 5 | 4;
  quote: string;
  dateLabel: string;
  isPlaceholder: true;
}

export const reviews: CustomerReview[] = [
  {
    id: 'rev-1',
    authorLabel: 'سارا م.',
    neighborhood: 'هاوثورن',
    serviceSlug: 'emergency-leak',
    rating: 5,
    quote:
      '«نیمه‌شب زیر سینک آشپزخانه ترکیدگی داشتیم. کمتر از ۴۰ دقیقه رسیدند، قیمت را قبل از کار گفتند و فضا را کاملاً خشک و تمیز تحویل دادند.»',
    dateLabel: 'نظر نمایشی • آذر ۱۴۰۴',
    isPlaceholder: true,
  },
  {
    id: 'rev-2',
    authorLabel: 'امیرحسین ر.',
    neighborhood: 'پِرل دیستریکت',
    serviceSlug: 'sewer-line-inspection',
    rating: 5,
    quote:
      '«با دوربین فیبر نوری مشکل لوله اصلی را دقیق نشان دادند و بدون تخریب اضافه فاضلاب را شست‌وشو و باز کردند.»',
    dateLabel: 'نظر نمایشی • آبان ۱۴۰۴',
    isPlaceholder: true,
  },
  {
    id: 'rev-3',
    authorLabel: 'نیلوفر ک.',
    neighborhood: 'آلبرتا',
    serviceSlug: 'water-heater-repair',
    rating: 5,
    quote:
      '«برخورد محترمانه، وقت‌شناسی و توضیح روشن درباره نگهداری آبگرمکن. فاکتور نهایی دقیقاً مطابق برآورد اولیه بود.»',
    dateLabel: 'نظر نمایشی • مهر ۱۴۰۴',
    isPlaceholder: true,
  },
];
