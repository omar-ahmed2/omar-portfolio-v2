export type Lang = 'ar' | 'en'

export interface Dict {
  logo: string
  nav: string[]
  eyebrow: string
  name1: string
  name2: string
  subPre: string
  subBold: string
  subMid: string
  subMark: string
  subPost: string
  cta1: string
  cta2: string
  roleLabel: string
  roleDesc: string
  stackCap: string
  expCap: string
  now: string
  nowLong: string
  workKicker: string
  workTitle: string
  visit: string
  expKicker: string
  expTitle: string
  eduH: string
  awH: string
  cKicker: string
  cBig: string
  cSub: string
  cfTitle: string
  cfName: string
  cfMail: string
  cfMsg: string
  cfSend: string
  cMailName: string
  footerName: string
  footerText: string
  footerFont: string
  marquee: string[]
}

export const T: Record<Lang, Dict> = {
  ar: {
    logo: 'عمر',
    nav: ['الرئيسية', 'التقنيات', 'أعمالي', 'خبرتي', 'تواصل'],
    eyebrow: 'مطوّر واجهات أمامية • القاهرة، مصر',
    name1: 'عمر',
    name2: 'أحمد',
    subPre: 'بحوّل الأفكار لواجهات ويب',
    subBold: 'سريعة ومتجاوبة',
    subMid: 'ومركّزة على المستخدم.',
    subMark: 'React.js',
    subPost: 'وTypeScript أدواتي لبناء واجهات بالعربي والإنجليزي.',
    cta1: 'شوف أعمالي',
    cta2: 'كلّمني',
    roleLabel: 'الدور الحالي',
    roleDesc: 'بقود تطوير منصة كورة الشوارع في مصر، من تنظيم البطولات وإدارة الفرق لتقييم اللاعبين وتوثيق نتائج الماتشات.',
    stackCap: 'الأدوات الأساسية',
    expCap: 'الخبرة والتعليم',
    now: 'حالي',
    nowLong: 'حتى الآن',
    workKicker: 'منتجات وتجارب من شغلي',
    workTitle: 'أعمالي',
    visit: 'زيارة الموقع',
    expKicker: 'المشوار لحد دلوقتي',
    expTitle: 'خبرتي',
    eduH: 'التعليم',
    awH: 'جوائز',
    cKicker: 'الخطوة الجاية',
    cBig: 'خلّينا نبني حاجة جامدة',
    cSub: 'عندك فكرة مشروع أو واجهة محتاجة تتعمل صح؟ ابعتلي، برد بسرعة.',
    cfTitle: 'ابعتلي رسالة، توصلني على واتساب على طول',
    cfName: 'اسمك',
    cfMail: 'إيميلك',
    cfMsg: 'رسالتك',
    cfSend: 'ابعت على واتساب',
    cMailName: 'إيميل',
    footerName: 'عمر أحمد',
    footerText: 'صُمم واتبنى بحب للتفاصيل • القاهرة، 2026',
    footerFont: 'بخط ثمانية الرسمي',
    marquee: ['متاح لمشاريع فري لانس', 'واجهات React سريعة', 'تصميم UI/UX', 'كود نضيف وقابل للصيانة', 'من الفكرة للنشر'],
  },
  en: {
    logo: 'Omar',
    nav: ['Home', 'Stack', 'Work', 'Experience', 'Contact'],
    eyebrow: 'Front-End Developer • Cairo, Egypt',
    name1: 'OMAR',
    name2: 'AHMED',
    subPre: 'I turn ideas into',
    subBold: 'fast, responsive',
    subMid: ', user-focused web interfaces.',
    subMark: 'React.js',
    subPost: 'and TypeScript are my tools for bilingual interfaces.',
    cta1: 'See my work',
    cta2: 'Talk to me',
    roleLabel: 'Current role',
    roleDesc: 'I lead development of an Egyptian street-football platform for tournaments, team management, player evaluations and verified match results.',
    stackCap: 'Core stack',
    expCap: 'Experience & education',
    now: 'now',
    nowLong: 'present',
    workKicker: 'Products and demos I built',
    workTitle: 'My Work',
    visit: 'Visit site',
    expKicker: 'The journey so far',
    expTitle: 'Experience',
    eduH: 'Education',
    awH: 'Awards',
    cKicker: 'Next step',
    cBig: "Let's build something great",
    cSub: 'Got a project idea or an interface that needs to be done right? Message me, I reply fast.',
    cfTitle: 'Send me a message, it lands straight on my WhatsApp',
    cfName: 'Your name',
    cfMail: 'Your email',
    cfMsg: 'Your message',
    cfSend: 'Send via WhatsApp',
    cMailName: 'Email',
    footerName: 'Omar Ahmed',
    footerText: 'Designed and built with love for detail • Cairo, 2026',
    footerFont: 'Set in the official Thmanyah typeface',
    marquee: ['Available for freelance', 'Fast React interfaces', 'UI/UX design', 'Clean, maintainable code', 'From idea to launch'],
  },
}

/* ---------------- home mini rows ---------------- */
export interface MiniRow { icon: string; title: LocalText; sub: LocalText; when: LocalText }
export interface LocalText { ar: string; en: string }
export const MINI_ROWS: MiniRow[] = [
  {
    icon: 'briefcase',
    title: { ar: 'ELKAWERA · شريك مؤسس ومدير تقني', en: 'ELKAWERA · Co-Founder & CTO' },
    sub: { ar: 'منصة كورة شوارع باستخدام React وTypeScript', en: 'Street-football platform built with React and TypeScript' },
    when: { ar: 'حالي', en: 'now' },
  },
  {
    icon: 'code-xml',
    title: { ar: 'DEPI · مطوّر واجهات أمامية', en: 'DEPI · Front-End Developer' },
    sub: { ar: 'تطبيق محادثة لحظية باستخدام React وSocket.IO', en: 'Real-time chat app built with React and Socket.IO' },
    when: { ar: '2024 – 2025', en: '2024 – 2025' },
  },
  {
    icon: 'graduation-cap',
    title: { ar: 'هندسة الحاسبات، السنة النهائية', en: 'Computer Engineering, final year' },
    sub: { ar: 'معهد السفوة العالي للهندسة، القاهرة', en: 'Al Safwa High Institute of Engineering, Cairo' },
    when: { ar: '2022 • حتى الآن', en: '2022 • present' },
  },
]

/* ---------------- projects ---------------- */
export interface StackItem { name: string; icon: string }
export interface Project {
  num: string
  meta: string
  name: LocalText
  role: LocalText
  desc: LocalText
  tags: StackItem[]
  url: string
  img: string
}
export const PROJECTS: Project[] = [
  {
    num: '01',
    meta: 'React · TypeScript · PWA',
    name: { ar: 'ELKAWERA', en: 'ELKAWERA' },
    role: { ar: 'شريك مؤسس ومدير تقني', en: 'Co-Founder & CTO' },
    desc: {
      ar: 'منصة لكورة الشوارع في مصر. بقود تطوير تطبيق الويب اللي الكابتن من خلاله يكوّن فريق ويدخل بطولات، واللاعب يقدر يتابع تقييمه ونتايج ماتشاته في كارت اللاعب.',
      en: 'An Egyptian street-football platform. I lead development of the installable web app where captains manage teams and enter tournaments, and players track match results and ratings on verified player cards.',
    },
    tags: [
      { name: 'React', icon: 'react' },
      { name: 'Vite PWA', icon: 'vite' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
    url: 'https://elkawera.com',
    img: '/assets/proj/elkawera.webp',
  },
  {
    num: '02',
    meta: 'React · TypeScript · Capacitor',
    name: { ar: 'فاكر', en: 'Fakkr (فاكر)' },
    role: { ar: 'صاحب الفكرة ومطوّر المنتج', en: 'Creator and product developer' },
    desc: {
      ar: 'تطبيق لتنظيم اليوم بالصوت. قول بالمصري أو بالإنجليزي، وفاكر بيقسّم كلامك لمواعيد ومشاوير وفواتير في كروت منفصلة بتفتكرك في معادها. متاح على الويب وأندرويد.',
      en: 'A voice-first planner I started for Egyptian Arabic and English. It turns a spoken note into separate cards for appointments, errands and bills, with timed reminders. Available on web and Android.',
    },
    tags: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Capacitor', icon: 'capacitor' },
    ],
    url: 'https://fakkrapp.vercel.app/',
    img: '/assets/proj/fakkr.webp',
  },
  {
    num: '03',
    meta: 'React · Gemini AI',
    name: { ar: 'CareerSync', en: 'CareerSync' },
    role: { ar: 'مطوّر الواجهات · نسخة تجريبية', en: 'Front-End Developer · Demo' },
    desc: {
      ar: 'أداة لمراجعة السيرة الذاتية مقارنةً بوصف وظيفة. بنيت الواجهة اللي بتعرض درجة التوافق والكلمات المفتاحية الناقصة واقتراحات لتعديل السيرة الذاتية.',
      en: 'A CV review demo that compares a résumé with a job description. I built the interface for reviewing match scores, missing keywords, and suggested edits.',
    },
    tags: [
      { name: 'React', icon: 'react' },
      { name: 'Google Gemini', icon: 'googlegemini' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind', icon: 'tailwindcss' },
    ],
    url: 'https://career-sync-beta.vercel.app/',
    img: '/assets/proj/careersync.webp',
  },
]

/* ---------------- experience ---------------- */
export interface XpRow { icon: string; co: string; role: LocalText; desc: LocalText; when: LocalText; whenBold: boolean; url: string }
export const XP: XpRow[] = [
  {
    icon: 'briefcase',
    co: 'Codveda Technologies',
    role: { ar: 'متدرّب تطوير واجهات أمامية عن بُعد', en: 'Front-End Developer Intern · Remote' },
    desc: { ar: 'بنيت تطبيقات ويب بصفحة واحدة بتصميم مناسب للموبايل. ربطت الواجهات بـ REST APIs وحسّنت تحميل الصور والأصول قبل النشر على Vercel وNetlify.', en: 'Built mobile-first React single-page apps, connected them to REST APIs, and used image compression and lazy loading before deploying to Vercel and Netlify.' },
    url: 'https://codveda.com/internships/',
    when: { ar: 'بدأت مارس 2026', en: 'Started Mar 2026' },
    whenBold: true,
  },
  {
    icon: 'shield',
    co: 'ELKAWERA',
    role: { ar: 'شريك مؤسس ومدير تقني', en: 'Co-Founder & CTO' },
    desc: { ar: 'بقود تطوير المنتج ومعمارية تطبيق الويب القابل للتثبيت، اللي بيربط تسجيل اللاعبين وإدارة الفرق والبطولات ببطاقات تقييم اللاعبين.', en: 'I lead product development and the installable web app architecture, connecting player registration, team management and tournaments with player rating cards.' },
    url: 'https://elkawera.com/',
    when: { ar: 'حالي', en: 'now' },
    whenBold: true,
  },
  {
    icon: 'code-xml',
    co: 'DEPI',
    role: { ar: 'مطوّر واجهات أمامية · مشروع تدريبي', en: 'Front-End Developer · Program Project' },
    desc: { ar: 'في مبادرة رواد مصر الرقمية طوّرت واجهة تطبيق محادثة لحظية، فيها شاشات للمجموعات وجهات الاتصال والملفات الشخصية، مع حماية المسارات باستخدام JWT.', en: 'For the Digital Egypt Pioneers Initiative, I built a real-time chat interface with screens for groups, contacts and profiles, plus JWT-based session handling and protected routes.' },
    url: 'https://github.com/omar-ahmed2/desktop-real-time-chat-pp',
    when: { ar: '2024 – 2025', en: '2024 – 2025' },
    whenBold: false,
  },
]

export interface EaRow { title: LocalText; sub: LocalText; year: LocalText; url?: string }
export const EDU: EaRow[] = [
  {
    title: { ar: 'هندسة الحاسبات، السنة النهائية', en: 'Computer Engineering, final year' },
    sub: { ar: 'معهد الصفوة العالي للهندسة. من مشاريعي الدراسية تطبيق محادثة عميل وخادم لمادة الشبكات باستخدام Node.js وExpress وSocket.IO.', en: 'Al Safwa High Institute of Engineering. For my computer networks course, I built a client-server chat demo with Node.js, Express and Socket.IO.' },
    url: 'https://github.com/omar-ahmed2/Network-Project',
    year: { ar: '2022 • حتى الآن', en: '2022 • present' },
  },
]
export const AWARDS: EaRow[] = [
  {
    title: { ar: 'أفضل مشروع للترم', en: 'Best Project of the Semester' },
    sub: { ar: 'عن مشروع دراسي لنظام بنكي بلغة C++، ركّزت فيه على التصميم والأمان.', en: 'A coursework award for a C++ banking system, with a focus on design and security.' },
    year: { ar: 'يونيو 2024', en: 'Jun 2024' },
  },
  {
    title: { ar: 'شهادة تقدير، وزارة الاتصالات', en: 'Certificate of Recognition, Ministry of Communications' },
    sub: { ar: 'عن قيادة فريق ساعد في تنسيق حفل تخرج مبادرة رواد مصر الرقمية.', en: 'For leading a volunteer team that helped organize a Digital Egypt Pioneers Initiative graduation event.' },
    year: { ar: 'أكتوبر 2024', en: 'Oct 2024' },
  },
]

/* ---------------- contact ---------------- */
export interface ContactLink { name: string; handle: string; url: string; icon: string; external: boolean }
export const PROFILES = [
  { name: 'GitHub', handle: 'omar-ahmed2', url: 'https://github.com/omar-ahmed2', icon: 'github', external: true },
  { name: 'Instagram', handle: '@omar_ahmed__2004', url: 'https://www.instagram.com/omar_ahmed__2004/', icon: 'instagram', external: true },
  { name: 'TikTok', handle: '@amor._21', url: 'https://www.tiktok.com/@amor._21', icon: 'tiktok', external: true },
]
export const CONTACTS: ContactLink[] = [
  { name: '__mail__', handle: 'omarahmedt2460@gmail.com', url: 'mailto:omarahmedt2460@gmail.com', icon: 'gmail', external: false },
  { name: 'WhatsApp', handle: '+20 111 178 0618', url: 'https://wa.me/201111780618', icon: 'whatsapp', external: true },
  ...PROFILES,
]
export const WHATSAPP_NUMBER = '201111780618'
