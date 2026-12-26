import { useEffect, type ComponentType } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Faqs } from './pages/Faqs'
import { Home } from './pages/Home'
import { HowItWorks } from './pages/HowItWorks'
import { Services } from './pages/Services'
import { useScrollReveal } from './useScrollReveal'

// Each path also has its own index.html (listed in vite.config.ts), which
// carries that page's title and search description.
const pages: Record<string, ComponentType> = {
  '/': Home,
  '/about/': About,
  '/services/': Services,
  '/how-it-works/': HowItWorks,
  '/faqs/': Faqs,
  '/contact/': Contact,
}

const requested = window.location.pathname
  .replace(/index\.html$/, '')
  .replace(/\/?$/, '/')
const path = requested in pages ? requested : '/'
const Page = pages[path]

function App() {
  useScrollReveal()

  // The target of a link such as /services/#firewall only exists once React
  // has rendered, so scroll to it here.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" tabIndex={-1}>
        <Page />
      </main>
      <Footer />
    </>
  )
}

export default App
