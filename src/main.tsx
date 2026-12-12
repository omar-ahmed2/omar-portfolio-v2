import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { siteLocation } from './seo'
import './styles/looks.css'
import './styles/index.css'

const root = document.getElementById('root')!
const site = siteLocation(window.location.pathname, window.location.search)
const app = <React.StrictMode><App site={site} /></React.StrictMode>

// Query-only presentation previews and Vite dev aren't prerendered.
if (root.hasChildNodes() && !window.location.search && document.documentElement.lang === site.lang) {
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
