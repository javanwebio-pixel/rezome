import type { FeatureData, TimelineEvent } from './types';

export interface Sublink {
  name: string;
  href: string;
  content?: string;
}

export interface NavLink {
  name: string;
  href: string;
  sublinks?: Sublink[];
  content?: string;
}

export interface CustomThemeColors {
  primary: string;
  primaryHover: string;
  secondary: string;
  background: string;
  cardBackground: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  heroGradient: string;
}

export interface SiteContent {
  theme: string;
  themeColors?: CustomThemeColors;
  header: {
    navLinks: NavLink[];
  };
  hero: {
    title: string;
    subtitle: string;
    // FIX: Add missing description property
    description: string;
    cta_primary: string;
    cta_secondary: string;
    imageUrl: string;
  };
  clients: {
    title: string;
    subtitle: string;
    logos: { name: string; imageUrl: string; }[];
  };
  features: {
    title: string;
    subtitle: string;
    items: FeatureData[];
  };
  softwareShowcase: {
    title: string;
    subtitle: string;
    slides: string[];
  };
  analytics: {
    title: string;
    paragraph: string;
    cta: string;
    imageUrl: string;
    supportPoints: {
        icon: string;
        title: string;
        description: string;
    }[];
  };
  // FIX: Add missing stats property
  stats: {
    experience: { value: string; label: string; };
    customers: { value: string; label: string; };
    team: { value: string; label: string; };
    satisfaction: { value: string; label: string; };
  };
  moreFeatures: {
    title: string;
    items: FeatureData[];
  };
  about: {
    title: string;
    paragraph: string;
    // FIX: Add missing properties
    imageUrl: string;
    cta: string;
    timeline: TimelineEvent[];
  };
  footer: {
    description: string;
    contact: {
      title: string;
      address: string;
      phone: string;
      email: string;
    };
    copyright: string;
  };
}

export const defaultThemeColors: CustomThemeColors = {
  primary: '#009688',
  primaryHover: '#00796B',
  secondary: '#263238',
  background: '#F5F5F5',
  cardBackground: '#ffffff',
  border: '#e5e7eb',
  textPrimary: '#1f2937',
  textSecondary: '#4b5563',
  textOnPrimary: '#ffffff',
  heroGradient: '#E0F2F1',
};

export const siteContent: SiteContent = {
  theme: 'default',
  themeColors: defaultThemeColors,
  header: {
    navLinks: [
      { name: 'صفحه اصلی', href: '/', content: '' },
      { 
        name: 'محصولات', 
        href: '#products',
        content: '',
        sublinks: [
            { name: 'فروشگاهی', href: '#', content: '' },
            { name: 'بازرگانی', href: '#', content: '' },
            { name: 'صنعتی', href: '#', content: '' },
        ]
      },
      { 
        name: 'پشتیبانی', 
        href: '#support',
        content: '',
      },
      { 
        name: 'درباره ما', 
        href: '#mission',
        content: '',
      },
      { 
        name: 'بلاگ',
        href: '#',
        content: '',
      },
      { 
        name: 'تماس با ما', 
        href: '#contact',
        content: '',
      },
    ]
  },
  hero: {
    title: 'سه نیک — حسابداری یکپارچه برای رشد کسب و کار شما',
    subtitle: '(مدیریت مالی، انبار، فروش و گزارشات مالی، همه در یک نرم افزار ساده و قدرتمند)',
    // FIX: Add missing description property with a default value
    description: '',
    cta_primary: 'شروع رایگان',
    cta_secondary: 'درخواست دمو',
    imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop',
  },
  clients: {
    title: 'به جمع صدها مشتری راضی سه نیک بپیوندید',
    subtitle: 'از فروشگاه‌های کوچک تا شرکت‌های بزرگ، سه نیک را کسب‌و‌کارهایی انتخاب می‌کنند که به دقت و شفافیت مالی اهمیت می‌دهند.',
    logos: [
      { name: 'Client 1', imageUrl: 'https://cdn.worldvectorlogo.com/logos/digikala.svg' },
      { name: 'Client 2', imageUrl: 'https://cdn.worldvectorlogo.com/logos/snapp-1.svg' },
      { name: 'Client 3', imageUrl: 'https://cdn.worldvectorlogo.com/logos/cafebazaar.svg' },
      { name: 'Client 4', imageUrl: 'https://cdn.worldvectorlogo.com/logos/irancell.svg' },
      { name: 'Client 5', imageUrl: 'https://cdn.worldvectorlogo.com/logos/bank-melli-iran.svg' },
      { name: 'Client 6', imageUrl: 'https://cdn.worldvectorlogo.com/logos/saman-bank.svg' },
      { name: 'Client 7', imageUrl: 'https://cdn.worldvectorlogo.com/logos/alibaba-ir.svg' },
    ]
  },
  features: {
    title: 'چرا سه نیک؟',
    subtitle: 'انتخاب نرم افزار حسابداری فقط خرید یک برنامه نیست، بلکه انتخاب یک شریک قابل اعتماد برای مدیریت مالی کسب و کار است. سه نیک با ترکیب سادگی، دقت و پشتیبانی حرفه‌ای، تجربه‌ای متفاوت برای شما می‌سازد.',
    items: [
      {
        icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/license.svg',
        title: 'انطباق با قوانین',
        points: [
          'انطباق کامل با سامانه مودیان و قوانین مالیاتی کشور.',
          'به‌روزرسانی‌های مستمر مطابق با آخرین تغییرات قانونی.',
        ],
      },
      {
        icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/mouse.svg',
        title: 'رابط کاربری ساده',
        points: [
          'طراحی شده برای استفاده آسان توسط افراد غیرحسابدار.',
          'دسترسی سریع و روان به تمامی امکانات نرم‌افزار.',
        ],
      },
      {
        icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/headphones.svg',
        title: 'پشتیبانی تخصصی',
        points: [
          'پاسخگویی سریع و حرفه‌ای توسط تیم متخصص.',
          'همراهی کامل در تمام مراحل نصب، راه‌اندازی و استفاده.',
        ],
      },
      {
        icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/puzzle.svg',
        title: 'انعطاف‌پذیری بالا',
        points: [
          'ارائه امکانات ماژولار و قابل توسعه بر اساس نیاز شما.',
          'مناسب برای انواع کسب‌وکارها، از کوچک تا بزرگ.',
        ],
      },
    ]
  },
  softwareShowcase: {
    title: 'با سه نیک بیشتر آشنا شوید',
    subtitle: 'محیط نرم‌افزار، امکانات متنوع و تجربه ما را در کمتر از یک دقیقه ببینید.',
    slides: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1634733620281-9f4c35a6e376?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1611095965942-161b4d3341d3?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2106&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1633355444132-695d5876cd00?q=80&w=2070&auto=format&fit=crop',
    ],
  },
  analytics: {
    title: 'پشتیبانی همیشه در کنار شما',
    paragraph: 'خرید نرم افزار حسابداری فقط شروع کار نیست. آنچه سه نیک را از دیگران متمایز می‌کند، تعهد ما به پشتیبانی واقعی و همیشگی مشتریان است. تیم متخصص ما در تمام مراحل همراه شماست.',
    cta: 'دریافت پشتیبانی',
    imageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=2070&auto=format&fit=crop',
    supportPoints: [
        { icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/download.svg', title: 'نصب و راه‌اندازی رایگان', description: 'تیم ما نرم‌افزار را برای شما نصب و آماده استفاده می‌کند.'},
        { icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/school.svg', title: 'آموزش جامع', description: 'آموزش حضوری، تلفنی و آنلاین برای تسلط کامل شما.'},
        { icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/refresh.svg', title: 'بروزرسانی‌های مداوم', description: 'همیشه مطابق با آخرین قوانین مالی و نیازهای بازار باشید.'},
    ]
  },
  // FIX: Add missing stats property with default values
  stats: {
    experience: { value: '۱۵+', label: 'سال تجربه' },
    customers: { value: '۵۰۰+', label: 'مشتری فعال' },
    team: { value: '۲۰+', label: 'متخصص حرفه‌ای' },
    satisfaction: { value: '۹۸٪', label: 'رضایت مشتریان' },
  },
  moreFeatures: {
      title: 'محصولات و زیرسیستم‌ها',
      items: [
        {
            icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/shopping-cart.svg',
            title: 'نرم افزار فروشگاهی',
            description: 'مدیریت جامع فروش، اتصال به صندوق، گزارشات دقیق و باشگاه مشتریان.'
        },
        {
            icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/building-warehouse.svg',
            title: 'نرم افزار بازرگانی',
            description: 'کنترل خرید و فروش، مدیریت انبار و موجودی، و حسابداری یکپارچه.'
        },
        {
            icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/building-factory-2.svg',
            title: 'نرم افزار صنعتی',
            description: 'محاسبه بهای تمام شده، برنامه‌ریزی تولید، و ردیابی مواد اولیه.'
        },
        {
            icon: 'https://cdn.jsdelivr.net/gh/tabler/tabler-icons@latest/icons/box-multiple.svg',
            title: 'زیرسیستم‌های یکپارچه',
            description: 'شامل حقوق و دستمزد، خزانه‌داری، انبار پیشرفته و سامانه مودیان.'
        }
    ]
  },
  about: {
    title: 'ماموریت ما',
    paragraph: 'ماموریت ما در سه نیک این است که حسابداری را از یک کار پیچیده و خسته‌کننده، به ابزاری ساده، شفاف و قدرتمند برای مدیریت کسب‌وکارها تبدیل کنیم. ما باور داریم هر مدیر، بدون نیاز به دانش تخصصی مالی، باید تصویر روشنی از وضعیت مالی خود داشته باشد و با آرامش برای آینده تصمیم بگیرد. سه نیک آمده تا همین مسیر را برای شما هموار کند.',
    // FIX: Add missing properties with default values
    imageUrl: 'https://images.unsplash.com/photo-1573496130489-93d395de6e18?q=80&w=2070&auto=format&fit=crop',
    cta: 'بیشتر بدانید',
    timeline: [
        { year: '۱۳۸۸', description: 'تاسیس گروه نرم افزاری سه نیک با هدف ارائه راهکارهای مالی.' },
        { year: '۱۳۹۵', description: 'ارائه اولین نسخه نرم افزار یکپارچه حسابداری.' },
        { year: '۱۴۰۲', description: 'انطباق کامل با سامانه مودیان و عبور از مرز ۵۰۰ مشتری فعال.' },
    ],
  },
  footer: {
    description: 'مدیریت مالی، انبار، فروش و گزارشات مالی، همه در یک نرم افزار ساده و قدرتمند.',
    contact: {
        title: 'اطلاعات تماس',
        address: 'یزد، [آدرس دقیق شرکت]',
        phone: 'تلفن: [شماره تماس]',
        email: 'info@senik.com'
    },
    copyright: '© ۱۴۰۳ تمامی حقوق برای گروه نرم افزاری سه نیک محفوظ است.'
  }
};