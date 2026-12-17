export interface ProcessStep {
  numberLabel: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    numberLabel: '۱',
    title: 'تماس یا ارسال ایمیل',
    description: 'مشکل خود را شرح دهید تا نزدیک‌ترین تکنسین با تجهیزات کامل هماهنگ شود.',
  },
  {
    numberLabel: '۲',
    title: 'بررسی و اعلام هزینه قطعی',
    description: 'پیش از باز کردن حتی یک آچار، مبلغ دقیق و زمان اجرا به شما اعلام می‌شود.',
  },
  {
    numberLabel: '۳',
    title: 'تعمیر اصولی با قطعات استاندارد',
    description: 'انجام کار مطابق کدهای فنی با قطعات دارای ضمانت و تست نشتی.',
  },
  {
    numberLabel: '۴',
    title: 'بازبینی و تحویل تمیز',
    description: 'تست نهایی فشار آب همراه با شما و نظافت کامل محیط پیش از خروج.',
  },
];
