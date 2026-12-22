import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar } from './components'
import { About, Benefits, Future, Guide, Home, Learn, Quiz, Science, SystemsPage } from './pages'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView()
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function NotFound() {
  return (
    <section className="not-found">
      <div className="content narrow">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The requested page is not in this educational website.</p>
        <Link className="button primary" to="/">Return home</Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <ScrollToTop />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/benefits" element={<Benefits />} />
          <Route path="/systems" element={<SystemsPage />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/science" element={<Science />} />
          <Route path="/future" element={<Future />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
