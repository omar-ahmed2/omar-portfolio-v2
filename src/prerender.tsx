import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './data/content'
import { languagePath, siteLocation } from './seo'

export { languagePath, origin, seo, structuredProfile } from './seo'

export function render(lang: Lang) {
  return renderToString(<App site={siteLocation(languagePath[lang])} />)
}
