import { Language } from '../types';

export interface Translations {
  dir: 'ltr' | 'rtl';
  brand: string;
  tagline: string;
  navHome: string;
  navExplore: string;
  navTools: string;
  navAccount: string;
  navPostShort: string;
  navPostFull: string;
  bottomHome: string;
  bottomExplore: string;
  bottomPost: string;
  bottomTools: string;
  bottomAccount: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  tabAll: string;
  tabBuy: string;
  tabRent: string;
  tabPost: string;
  searchPlaceholder: string;
  searchButton: string;
  allTypes: string;
  featuredTitle: string;
  featuredSubtitle: string;
  viewAll: string;
  destinationsTitle: string;
  destinationsSubtitle: string;
  trustTitle: string;
  trustSubtitle: string;
  trust1Title: string;
  trust1Desc: string;
  trust2Title: string;
  trust2Desc: string;
  trust3Title: string;
  trust3Desc: string;
  exploreTitle: string;
  exploreSubtitle: string;
  resultsCount: string;
  filters: string;
  resetFilters: string;
  noResultsTitle: string;
  noResultsDesc: string;
  sortFeatured: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortAreaDesc: string;
  sortNewest: string;
  forSale: string;
  forRent: string;
  perMonth: string;
  perYear: string;
  verified: string;
  beds: string;
  baths: string;
  sqft: string;
  sqm: string;
  yearBuilt: string;
  parking: string;
  furnished: string;
  unfurnished: string;
  backToExplore: string;
  description: string;
  highlights: string;
  contactOwner: string;
  sendInquiry: string;
  scheduleViewing: string;
  inquirySent: string;
  saveProperty: string;
  saved: string;
  share: string;
  linkCopied: string;
  relatedTitle: string;
  postTitle: string;
  postSubtitle: string;
  publishListing: string;
  listingPublished: string;
  toolsTitle: string;
  toolsSubtitle: string;
  mortgageCalc: string;
  yieldCalc: string;
  currencyConv: string;
  accountTitle: string;
  accountSubtitle: string;
  myListings: string;
  savedProperties: string;
  inquiriesTab: string;
  preferencesTab: string;
  signInTitle: string;
  signInBtn: string;
  signOutBtn: string;
  footerAbout: string;
  footerRights: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    dir: 'ltr',
    brand: 'VENDOORA',
    tagline: 'Global Real Estate Marketplace',
    navHome: 'Home',
    navExplore: 'Explore',
    navTools: 'Tools',
    navAccount: 'Account',
    navPostShort: 'Post',
    navPostFull: 'Post Property',
    bottomHome: 'Home',
    bottomExplore: 'Explore',
    bottomPost: 'Post',
    bottomTools: 'Tools',
    bottomAccount: 'Account',
    heroEyebrow: 'Cross-Border Property Discovery',
    heroTitle: 'Find distinguished residences across global capitals.',
    heroSubtitle:
      'Browse verified villas, penthouses, and city residences with instant multi-currency conversion and direct owner communication.',
    tabAll: 'Explore All',
    tabBuy: 'Buy Property',
    tabRent: 'Rent Property',
    tabPost: 'Post Property',
    searchPlaceholder: 'Search city, neighborhood, or title...',
    searchButton: 'Search',
    allTypes: 'All Types',
    featuredTitle: 'Featured residences',
    featuredSubtitle: 'Handpicked homes and investments currently open for purchase or lease.',
    viewAll: 'View all listings',
    destinationsTitle: 'Explore key markets',
    destinationsSubtitle: 'Direct access to active inventory across premier international hubs.',
    trustTitle: 'Built for confident international decisions',
    trustSubtitle: 'Clear numbers, direct owner contact, and effortless regional formatting.',
    trust1Title: 'Direct owner management',
    trust1Desc: 'Publish, update status, and respond to buyer inquiries without hidden listing gates.',
    trust2Title: 'Live currency conversion',
    trust2Desc: 'Compare prices instantly across USD, EUR, GBP, AED, PKR, SAR, and CAD.',
    trust3Title: 'Financial planning tools',
    trust3Desc: 'Model mortgage payments, down payments, and net rental yield before submitting offers.',
    exploreTitle: 'Explore global properties',
    exploreSubtitle: 'Refine by city, transaction purpose, property type, bedrooms, or budget.',
    resultsCount: 'properties found',
    filters: 'Filters',
    resetFilters: 'Reset filters',
    noResultsTitle: 'No matching properties found',
    noResultsDesc: 'Adjust your search query or clear filters to view all available listings.',
    sortFeatured: 'Featured first',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortAreaDesc: 'Largest area',
    sortNewest: 'Newest listed',
    forSale: 'For Sale',
    forRent: 'For Rent',
    perMonth: '/ mo',
    perYear: '/ yr',
    verified: 'Verified',
    beds: 'Beds',
    baths: 'Baths',
    sqft: 'sq ft',
    sqm: 'm²',
    yearBuilt: 'Year built',
    parking: 'Parking',
    furnished: 'Furnished',
    unfurnished: 'Unfurnished',
    backToExplore: 'Back to listings',
    description: 'Overview',
    highlights: 'Key features',
    contactOwner: 'Contact owner',
    sendInquiry: 'Send inquiry',
    scheduleViewing: 'Request viewing',
    inquirySent: 'Inquiry sent and saved to your account.',
    saveProperty: 'Save',
    saved: 'Saved',
    share: 'Share',
    linkCopied: 'Property link copied to clipboard.',
    relatedTitle: 'Similar properties',
    postTitle: 'Post a property',
    postSubtitle: 'Create a detailed listing that immediately appears across the marketplace.',
    publishListing: 'Publish property',
    listingPublished: 'Your property is now live on VENDOORA.',
    toolsTitle: 'Property financial tools',
    toolsSubtitle: 'Estimate monthly financing, rental yield, and cross-currency totals accurately.',
    mortgageCalc: 'Mortgage Calculator',
    yieldCalc: 'Rental Yield & ROI',
    currencyConv: 'Currency Converter',
    accountTitle: 'Owner & buyer account',
    accountSubtitle: 'Manage published listings, saved residences, inquiries, and regional settings.',
    myListings: 'My Listings',
    savedProperties: 'Saved',
    inquiriesTab: 'Inquiries',
    preferencesTab: 'Preferences',
    signInTitle: 'Sign in locally',
    signInBtn: 'Save profile',
    signOutBtn: 'Reset profile',
    footerAbout:
      'Independent global real estate marketplace designed for seamless discovery, transparent pricing, and direct owner-to-buyer connections.',
    footerRights: 'All rights reserved.',
  },
  ur: {
    dir: 'rtl',
    brand: 'VENDOORA',
    tagline: 'عالمی رئیل اسٹیٹ مارکیٹ پلیس',
    navHome: 'ہوم',
    navExplore: 'تلاش کریں',
    navTools: 'ٹولز',
    navAccount: 'اکاؤنٹ',
    navPostShort: 'پوسٹ',
    navPostFull: 'پراپرٹی لگائیں',
    bottomHome: 'ہوم',
    bottomExplore: 'تلاش',
    bottomPost: 'پوسٹ',
    bottomTools: 'ٹولز',
    bottomAccount: 'اکاؤنٹ',
    heroEyebrow: 'عالمی پراپرٹی تلاش',
    heroTitle: 'دنیا بھر کے ممتاز شہروں میں اپنا بہترین گھر تلاش کریں۔',
    heroSubtitle:
      'ملٹی کرنسی کنورژن اور تصدیق شدہ مالکان سے براہِ راست رابطے کے ساتھ ولاز، پینٹ ہاؤسز اور اپارٹمنٹس دیکھیں۔',
    tabAll: 'سب دیکھیں',
    tabBuy: 'خریداری',
    tabRent: 'کرایہ',
    tabPost: 'پراپرٹی لگائیں',
    searchPlaceholder: 'شہر، علاقہ یا پراپرٹی کا نام لکھیں...',
    searchButton: 'تلاش',
    allTypes: 'تمام اقسام',
    featuredTitle: 'نمایاں پراپرٹیز',
    featuredSubtitle: 'خریداری اور کرائے کے لیے منتخب بہترین رہائشی اور تجارتی مواقع۔',
    viewAll: 'تمام لسٹنگز دیکھیں',
    destinationsTitle: 'اہم عالمی مارکیٹس',
    destinationsSubtitle: 'اہم بین الاقوامی شہروں میں دستیاب پراپرٹیز تک فوری رسائی۔',
    trustTitle: 'شفاف اور محفوظ فیصلوں کے لیے تیار',
    trustSubtitle: 'واضح قیمتیں، مالکان سے براہِ راست رابطہ اور آسان حساب کتاب۔',
    trust1Title: 'مالکان کے لیے آسان مینجمنٹ',
    trust1Desc: 'اپنی پراپرٹی فوراً شائع کریں، اسٹیٹس بدلیں اور خریداروں کے پیغامات دیکھیں۔',
    trust2Title: 'لائیو کرنسی کنورژن',
    trust2Desc: 'USD، EUR، GBP، AED، PKR، SAR اور CAD میں قیمتوں کا فوری موازنہ کریں۔',
    trust3Title: 'مالیاتی کیلکولیٹرز',
    trust3Desc: 'ماہانہ قسط، ڈاؤن پیمنٹ اور کرائے کی آمدنی کا درست اندازہ لگائیں۔',
    exploreTitle: 'عالمی پراپرٹیز دریافت کریں',
    exploreSubtitle: 'شہر، قسم، بیڈرومز اور بجٹ کے مطابق نتائج فلٹر کریں۔',
    resultsCount: 'پراپرٹیز دستیاب ہیں',
    filters: 'فلٹرز',
    resetFilters: 'فلٹرز صاف کریں',
    noResultsTitle: 'کوئی پراپرٹی نہیں ملی',
    noResultsDesc: 'تمام دستیاب پراپرٹیز دیکھنے کے لیے تلاش تبدیل کریں یا فلٹرز صاف کریں۔',
    sortFeatured: 'نمایاں پہلے',
    sortPriceAsc: 'قیمت: کم سے زیادہ',
    sortPriceDesc: 'قیمت: زیادہ سے کم',
    sortAreaDesc: 'سب سے بڑا رقبہ',
    sortNewest: 'نئی لسٹنگز',
    forSale: 'برائے فروخت',
    forRent: 'برائے کرایہ',
    perMonth: '/ ماہ',
    perYear: '/ سال',
    verified: 'تصدیق شدہ',
    beds: 'بیڈ',
    baths: 'باتھ',
    sqft: 'مربع فٹ',
    sqm: 'مربع میٹر',
    yearBuilt: 'تعمیر کا سال',
    parking: 'پارکنگ',
    furnished: 'فرنشڈ',
    unfurnished: 'نان فرنشڈ',
    backToExplore: 'واپس لسٹنگز پر جائیں',
    description: 'تفصیل',
    highlights: 'اہم خصوصیات',
    contactOwner: 'مالک سے رابطہ',
    sendInquiry: 'انکوائری بھیجیں',
    scheduleViewing: 'وزٹ بک کریں',
    inquirySent: 'انکوائری محفوظ ہو گئی ہے۔',
    saveProperty: 'محفوظ',
    saved: 'محفوظ شدہ',
    share: 'شیئر',
    linkCopied: 'پراپرٹی کا لنک کاپی ہو گیا۔',
    relatedTitle: 'ملتی جلتی پراپرٹیز',
    postTitle: 'نئی پراپرٹی پوسٹ کریں',
    postSubtitle: 'تفصیل درج کریں تاکہ آپ کی لسٹنگ فوراً مارکیٹ پلیس میں شامل ہو۔',
    publishListing: 'لسٹنگ شائع کریں',
    listingPublished: 'آپ کی پراپرٹی کامیابی سے شائع ہو گئی ہے۔',
    toolsTitle: 'مالیاتی ٹولز',
    toolsSubtitle: 'قسطوں، کرائے کے منافع اور کرنسی کا درست حساب لگائیں۔',
    mortgageCalc: 'مورٹگیج کیلکولیٹر',
    yieldCalc: 'رینٹل ییلڈ',
    currencyConv: 'کرنسی کنورٹر',
    accountTitle: 'میرا اکاؤنٹ',
    accountSubtitle: 'اپنی لسٹنگز، محفوظ پراپرٹیز، انکوائریز اور زبان منظم کریں۔',
    myListings: 'میری لسٹنگز',
    savedProperties: 'محفوظ شدہ',
    inquiriesTab: 'انکوائریز',
    preferencesTab: 'ترتیبات',
    signInTitle: 'مقامی پروفائل بنائیں',
    signInBtn: 'پروفائل محفوظ کریں',
    signOutBtn: 'پروفائل ری سیٹ',
    footerAbout: 'شفاف قیمتوں اور مالکان سے براہِ راست رابطے پر مبنی عالمی رئیل اسٹیٹ پلیٹ فارم۔',
    footerRights: 'جملہ حقوق محفوظ ہیں۔',
  },
  ar: {
    dir: 'rtl',
    brand: 'VENDOORA',
    tagline: 'سوق العقارات العالمي',
    navHome: 'الرئيسية',
    navExplore: 'استكشف',
    navTools: 'الأدوات',
    navAccount: 'حسابي',
    navPostShort: 'أضف',
    navPostFull: 'أضف عقاراً',
    bottomHome: 'الرئيسية',
    bottomExplore: 'استكشف',
    bottomPost: 'أضف',
    bottomTools: 'أدوات',
    bottomAccount: 'حسابي',
    heroEyebrow: 'اكتشف العقارات العالمية',
    heroTitle: 'اعثر على مسكنك المميز في أبرز العواصم العالمية.',
    heroSubtitle:
      'تصفح الفيلات والشقق والبنتهاوس الموثقة مع تحويل فوري للعملات وتواصل مباشر مع الملاك.',
    tabAll: 'الكل',
    tabBuy: 'شراء عقار',
    tabRent: 'إيجار عقار',
    tabPost: 'أضف عقاراً',
    searchPlaceholder: 'ابحث بالمدينة أو الحي أو العنوان...',
    searchButton: 'بحث',
    allTypes: 'جميع الأنواع',
    featuredTitle: 'عقارات مميزة',
    featuredSubtitle: 'خيارات مختارة بعناية للبيع والإيجار في أبرز المدن.',
    viewAll: 'عرض جميع العقارات',
    destinationsTitle: 'أبرز الأسواق العالمية',
    destinationsSubtitle: 'وصول مباشر إلى العقارات النشطة في الوجهات الدولية الرائدة.',
    trustTitle: 'مصمم لقرارات عقارية واثقة',
    trustSubtitle: 'أسعار واضحة وتواصل مباشر وأدوات مالية عملية.',
    trust1Title: 'إدارة مباشرة للملاك',
    trust1Desc: 'انشر عقارك وحدّث حالته وتابع استفسارات المشترين بسهولة.',
    trust2Title: 'تحويل العملات مباشرة',
    trust2Desc: 'قارن الأسعار فوراً بـ USD وEUR وGBP وAED وPKR وSAR وCAD.',
    trust3Title: 'حاسبات مالية دقيقة',
    trust3Desc: 'احسب القسط الشهري والعائد الإيجاري الصافي قبل تقديم العرض.',
    exploreTitle: 'استكشف العقارات العالمية',
    exploreSubtitle: 'صفّ النتائج حسب المدينة والنوع وعدد الغرف والميزانية.',
    resultsCount: 'عقار متاح',
    filters: 'الفلاتر',
    resetFilters: 'إعادة تعيين',
    noResultsTitle: 'لم يتم العثور على عقارات مطابقة',
    noResultsDesc: 'جرّب تعديل البحث أو إعادة تعيين الفلاتر لعرض جميع العقارات.',
    sortFeatured: 'المميزة أولاً',
    sortPriceAsc: 'السعر: من الأقل للأعلى',
    sortPriceDesc: 'السعر: من الأعلى للأقل',
    sortAreaDesc: 'الأكبر مساحة',
    sortNewest: 'الأحدث',
    forSale: 'للبيع',
    forRent: 'للإيجار',
    perMonth: '/ شهرياً',
    perYear: '/ سنوياً',
    verified: 'موثق',
    beds: 'غرف',
    baths: 'حمامات',
    sqft: 'قدم²',
    sqm: 'م²',
    yearBuilt: 'سنة البناء',
    parking: 'مواقف',
    furnished: 'مفروش',
    unfurnished: 'غير مفروش',
    backToExplore: 'العودة إلى العقارات',
    description: 'نظرة عامة',
    highlights: 'أبرز المزايا',
    contactOwner: 'تواصل مع المالك',
    sendInquiry: 'إرسال استفسار',
    scheduleViewing: 'طلب معاينة',
    inquirySent: 'تم إرسال الاستفسار وحفظه في حسابك.',
    saveProperty: 'حفظ',
    saved: 'محفوظ',
    share: 'مشاركة',
    linkCopied: 'تم نسخ رابط العقار.',
    relatedTitle: 'عقارات مشابهة',
    postTitle: 'إضافة عقار جديد',
    postSubtitle: 'أدخل التفاصيل ليظهر عقارك مباشرة في السوق.',
    publishListing: 'نشر العقار',
    listingPublished: 'تم نشر عقارك بنجاح على VENDOORA.',
    toolsTitle: 'الأدوات المالية العقارية',
    toolsSubtitle: 'قدّر التمويل الشهري والعائد الإيجاري وتحويل العملات بدقة.',
    mortgageCalc: 'حاسبة التمويل',
    yieldCalc: 'العائد الإيجاري',
    currencyConv: 'محول العملات',
    accountTitle: 'حساب المالك والمشتري',
    accountSubtitle: 'أدر عقاراتك المنشورة والمفضلة والاستفسارات والتفضيلات.',
    myListings: 'عقاراتي',
    savedProperties: 'المحفوظات',
    inquiriesTab: 'الاستفسارات',
    preferencesTab: 'التفضيلات',
    signInTitle: 'إنشاء ملف محلي',
    signInBtn: 'حفظ الملف',
    signOutBtn: 'إعادة ضبط',
    footerAbout: 'منصة عقارات عالمية مستقلة للبحث الشفاف والتواصل المباشر بين الملاك والمشترين.',
    footerRights: 'جميع الحقوق محفوظة.',
  },
};
