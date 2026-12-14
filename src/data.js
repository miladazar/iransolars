export const actions = [
  {
    id: 'services',
    icon: 'gear',
    label: 'خدمات',
    hint: 'طراحی تا بهره‌برداری',
    c1: '#3ef0c0',
    c2: '#1f9d8b',
  },
  {
    id: 'projects',
    icon: 'plant',
    label: 'پروژه‌ها',
    hint: '۴۲ نیروگاه اجرا شده',
    c1: '#3aa8ff',
    c2: '#1e5fa8',
  },
  {
    id: 'gallery',
    icon: 'image',
    label: 'گالری',
    hint: 'تصاویر نیروگاه‌ها',
    c1: '#ffc857',
    c2: '#c98a1d',
  },
  {
    id: 'shop',
    icon: 'cart',
    label: 'فروشگاه',
    hint: 'خرید پنل و تجهیزات',
    c1: '#fb923c',
    c2: '#b45309',
  },
  {
    id: 'calculator',
    icon: 'calc',
    label: 'محاسبه‌گر هوشمند',
    hint: 'توان و بازگشت سرمایه',
    c1: '#a78bfa',
    c2: '#6d4dd6',
  },
  {
    id: 'clients',
    icon: 'users',
    label: 'شرکت‌های همکار',
    hint: '۲۶ برند، ۹ استان',
    c1: '#4ade80',
    c2: '#1d8a4b',
  },
];

export const stats = [
  { value: 128, suffix: ' مگاوات', label: 'ظرفیت نصب‌شده' },
  { value: 42, suffix: ' پروژه', label: 'در حال بهره‌برداری' },
  { value: 98, suffix: '٪', label: 'رضایت کارفرما' },
];

export const clients = [
  'پارس‌انرژی',
  'خورشید صنعت',
  'مهر پترو',
  'آرین فولاد',
  'داده سبز',
  'نوین کشت',
  'شهرک آفتاب',
  'راه‌سازان آریا',
];

export const services = [
  {
    icon: 'sun',
    title: 'طراحی و مهندسی',
    text: 'سایه‌سنجی، تحلیل سازه و انتخاب آرایه با نرم‌افزار PVsyst برای بیشترین بازده.',
  },
  {
    icon: 'bolt',
    title: 'نصب نیروگاه آن‌گرید',
    text: 'اجرای نیروگاه متصل به شبکه خانگی، تجاری و صنعتی با تحویل کلید در دست.',
  },
  {
    icon: 'battery',
    title: 'ذخیره‌ساز و باتری',
    text: 'طراحی سیستم آف‌گرید و هیبرید با باتری لیتیوم برای پایداری کامل برق.',
  },
  {
    icon: 'monitor',
    title: 'مانیتورینگ هوشمند',
    text: 'پایش لحظه‌ای تولید، تشخیص خطا و گزارش ماهانه در پنل کاربری.',
  },
  {
    icon: 'shield',
    title: 'بهره‌برداری و نگهداشت',
    text: 'شست‌وشوی دوره‌ای، تست حرارتی و سرویس اینورتر با قرارداد سالانه.',
  },
  {
    icon: 'users',
    title: 'مشاوره سرمایه‌گذاری',
    text: 'بررسی توجیه اقتصادی، نرخ بازگشت سرمایه و طرح‌های فروش تضمینی برق.',
  },
];

export const projects = [
  {
    title: 'نیروگاه خورشیدی پارس‌انرژی',
    place: 'یزد، اردکان',
    power: '۲۴ مگاوات',
    year: '۱۴۰۴',
    img: '/img/p1.jpg',
  },
  {
    title: 'سامانه بام کارخانه آرین فولاد',
    place: 'اصفهان',
    power: '۲.۸ مگاوات',
    year: '۱۴۰۳',
    img: '/img/p2.jpg',
  },
  {
    title: 'نیروگاه مهر پترو',
    place: 'خوزستان، ماهشهر',
    power: '۱۵ مگاوات',
    year: '۱۴۰۳',
    img: '/img/p3.jpg',
  },
  {
    title: 'شهرک آفتاب سبز',
    place: 'فارس، شیراز',
    power: '۶ مگاوات',
    year: '۱۴۰۲',
    img: '/img/p4.jpg',
  },
];

export const products = [
  {
    id: 'p550',
    name: 'پنل خورشیدی ۵۵۰ وات مونو',
    spec: 'نیم‌سلول، بازدهی ۲۱٪، گارانتی ۲۵ ساله',
    price: 9800000,
    icon: 'sun',
  },
  {
    id: 'inv5',
    name: 'اینورتر هیبرید ۵ کیلووات',
    spec: 'MPPT دوگانه، پشتیبانی باتری، وای‌فای',
    price: 42500000,
    icon: 'monitor',
  },
  {
    id: 'bat10',
    name: 'باتری لیتیوم ۱۰ کیلووات‌ساعت',
    spec: '۶۰۰۰ چرخه، BMS داخلی، دیوارکوب',
    price: 78000000,
    icon: 'battery',
  },
  {
    id: 'str4',
    name: 'سازه نگهدارنده چهار پنل',
    spec: 'آلومینیوم آنودایز، شیب ۲۵ درجه',
    price: 12400000,
    icon: 'plant',
  },
  {
    id: 'mc4',
    name: 'کابل و کانکتور MC4',
    spec: 'بسته ۱۰ عددی، ضدآب IP68',
    price: 2900000,
    icon: 'bolt',
  },
  {
    id: 'mon',
    name: 'کیت پایش و دنگل وای‌فای',
    spec: 'پایش لحظه‌ای در اپلیکیشن موبایل',
    price: 3600000,
    icon: 'gear',
  },
];

export const gallery = [
  { img: '/img/p1.jpg', caption: 'آرایه خورشیدی، اردکان' },
  { img: '/img/p2.jpg', caption: 'بام خورشیدی صنعتی' },
  { img: '/img/p3.jpg', caption: 'ردیف پنل‌ها در غروب' },
  { img: '/img/p4.jpg', caption: 'بهره‌برداری و پایش' },
];
