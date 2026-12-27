import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'
import { loadContent } from './content/loadContent.ts'
import { ContentContext } from './content/useContent.ts'
import LanguageProvider from './i18n/LanguageProvider.tsx'

const content = loadContent()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContentContext value={content}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ContentContext>
  </StrictMode>,
)
