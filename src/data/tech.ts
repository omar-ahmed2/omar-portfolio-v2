import type { LocalText } from './content'

export interface Tech { name: string; icon: string }

/* ---------------- stack section: grouped, big glyphs, names on hover ---------------- */
export interface StackGroup { key: string; label: LocalText; items: Tech[] }

export const STACK_HEAD = {
  kicker: { ar: 'اللي ببني بيه', en: 'What I build with' } as LocalText,
  title: { ar: 'التقنيات', en: 'Stack' } as LocalText,
  note: {
    ar: 'بستخدم React وTypeScript للواجهات، وSocket.IO للمحادثة اللحظية، وCapacitor عشان فاكر يشتغل على أندرويد.',
    en: 'React and TypeScript for front-end work, Socket.IO for real-time chat, and Capacitor to bring Fakkr to Android.',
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

/* ---------------- factual keywords in the existing hero strip ---------------- */
export const HIGHLIGHTS = [
  { value: 'React', label: { ar: 'واجهات ويب بالعربي والإنجليزي', en: 'Bilingual web interfaces' } },
  { value: 'PWA', label: { ar: 'تطبيق ويب قابل للتثبيت لمنصة ELKAWERA', en: 'Installable web app at ELKAWERA' } },
  { value: 'Web', label: { ar: 'وأندرويد لتطبيق فاكر', en: 'and Android for Fakkr' } },
] as const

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
    { name: 'Tailwind CSS', icon: 'tailwindcss' },
  ],
  DEPI: [
    { name: 'React', icon: 'react' },
    { name: 'Socket.IO', icon: 'socketdotio' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Tailwind', icon: 'tailwindcss' },
  ],
}
