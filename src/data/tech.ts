import type { LocalText } from './content'

export interface Tech { name: string; icon: string }

/* ---------------- stack section: grouped, big glyphs, names on hover ---------------- */
export interface StackGroup { key: string; label: LocalText; items: Tech[] }

export const STACK_HEAD = {
  kicker: { ar: 'اللي ببني بيه', en: 'What I build with' } as LocalText,
  title: { ar: 'التقنيات', en: 'Stack' } as LocalText,
  note: {
    ar: 'كل أداة هنا موجودة في مشروع حقيقي فوق، مش لستة من كورس.',
    en: 'Every tool here shows up in a real project above, not a course syllabus.',
  } as LocalText,
}

export const STACK_GROUPS: StackGroup[] = [
  {
    key: 'fe',
    label: { ar: 'الفرونت إند', en: 'Front-end' },
    items: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Redux', icon: 'redux' },
      { name: 'Framer Motion', icon: 'framer' },
      { name: 'GSAP', icon: 'gsap' },
    ],
  },
  {
    key: 'be',
    label: { ar: 'الباك إند والبيانات', en: 'Back-end & data' },
    items: [
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Express', icon: 'express' },
      { name: 'Socket.IO', icon: 'socketdotio' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Google Gemini', icon: 'googlegemini' },
    ],
  },
  {
    key: 'tools',
    label: { ar: 'الأدوات والمنصات', en: 'Tools & platforms' },
    items: [
      { name: 'Vite', icon: 'vite' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Netlify', icon: 'netlify' },
      { name: 'Capacitor', icon: 'capacitor' },
    ],
  },
]

/* ---------------- numbers strip: only figures already in the approved content ---------------- */
export interface Stat { num: string; label: LocalText }
export const STATS: Stat[] = [
  { num: '5,000+', label: { ar: 'مستخدم متزامن على تطبيق شات لحظي', en: 'concurrent users on a realtime chat app' } },
  { num: '8', label: { ar: 'نظام شغال في الإنتاج', en: 'live systems in production' } },
  { num: '2', label: { ar: 'سنة في بناء واجهات React', en: 'years shipping React interfaces' } },
]

/* ---------------- tech glyphs under each job row ---------------- */
export const XP_TAGS: Record<string, Tech[]> = {
  'Codveda Technologies': [
    { name: 'React', icon: 'react' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'Tailwind', icon: 'tailwindcss' },
    { name: 'Bootstrap', icon: 'bootstrap' },
  ],
  ELKAWERA: [
    { name: 'React', icon: 'react' },
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Socket.IO', icon: 'socketdotio' },
  ],
  DEPI: [
    { name: 'Socket.IO', icon: 'socketdotio' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Tailwind', icon: 'tailwindcss' },
  ],
}
