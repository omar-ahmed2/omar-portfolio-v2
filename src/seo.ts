import { PROJECTS, PROFILES, type Lang } from './data/content'

export const origin = 'https://omar-portfolio-v2.vercel.app'
export const languagePath = { en: '/', ar: '/ar/' } as const
export const seo = {
  en: {
    title: 'Omar Ahmed | React Front-End Developer in Cairo',
    description: 'Omar Ahmed is a React front-end developer in Cairo, Egypt, and co-founder and CTO of ELKAWERA. Explore his projects, tech stack, and experience.',
    name: 'Omar Ahmed',
    jobTitle: 'Front-End Developer',
    locale: 'en_US',
  },
  ar: {
    title: 'عمر أحمد | مطوّر واجهات React في القاهرة',
    description: 'عمر أحمد مطوّر واجهات أمامية باستخدام React في القاهرة، مصر، وشريك مؤسس والمدير التقني لمنصة ELKAWERA. تعرّف على مشاريعه وخبرته والتقنيات التي يستخدمها.',
    name: 'عمر أحمد',
    jobTitle: 'مطوّر واجهات أمامية',
    locale: 'ar_EG',
  },
} as const

export interface SiteLocation { lang: Lang; query: URLSearchParams }

export function siteLocation(pathname: string, search = ''): SiteLocation {
  const query = new URLSearchParams(search)
  return { lang: pathname === '/ar' || pathname === '/ar/' || query.get('lang') === 'ar' ? 'ar' : 'en', query }
}

export function languageHref(lang: Lang, query: URLSearchParams) {
  const preserved = new URLSearchParams(query)
  preserved.delete('lang')
  const suffix = preserved.toString()
  return languagePath[lang] + (suffix ? `?${suffix}` : '')
}

export function structuredProfile(lang: Lang) {
  const local = seo[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${origin}${languagePath[lang]}#profile`,
    url: origin + languagePath[lang],
    name: local.title,
    description: local.description,
    inLanguage: lang,
    mentions: PROJECTS.map(project => ({
      '@type': 'SoftwareApplication',
      name: project.name[lang],
      url: project.url,
      description: project.desc[lang],
    })),
    mainEntity: {
      '@type': 'Person',
      '@id': `${origin}/#omar-ahmed`,
      url: `${origin}/`,
      name: local.name,
      alternateName: [seo[lang === 'ar' ? 'en' : 'ar'].name, 'عمر احمد'],
      jobTitle: local.jobTitle,
      description: local.description,
      image: `${origin}/assets/portrait/omar-fade-660.webp`,
      sameAs: PROFILES.map(profile => profile.url),
      homeLocation: { '@type': 'City', name: 'Cairo', containedInPlace: { '@type': 'Country', name: 'Egypt' } },
      worksFor: { '@type': 'Organization', name: 'ELKAWERA', url: 'https://elkawera.com/' },
      knowsAbout: ['React', 'TypeScript', 'Front-End Development'],
    },
  }
}

// The in-page switch keeps the same head tags as a direct visit to the new URL.
export function applyLocaleHead(lang: Lang) {
  const local = seo[lang]
  const url = origin + languagePath[lang]
  document.title = local.title
  const set = (selector: string, value: string, attr = 'content') => document.head.querySelector(selector)?.setAttribute(attr, value)
  set('link[rel="canonical"]', url, 'href')
  set('meta[name="description"]', local.description)
  for (const [key, value] of Object.entries({
    site_name: local.name, title: local.title, description: local.description, url,
    'image:alt': local.name, locale: local.locale, 'locale:alternate': seo[lang === 'ar' ? 'en' : 'ar'].locale,
  })) set(`meta[property="og:${key}"]`, value)
  for (const [key, value] of Object.entries({ title: local.title, description: local.description, 'image:alt': local.name })) {
    set(`meta[name="twitter:${key}"]`, value)
  }
  const profile = document.head.querySelector('script[type="application/ld+json"]')
  if (profile) profile.textContent = JSON.stringify(structuredProfile(lang))
}
