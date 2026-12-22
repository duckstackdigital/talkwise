// Used only at build time, by scripts/prerender.mjs.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export { llmsText, structuredData } from '@/lib/seo'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
