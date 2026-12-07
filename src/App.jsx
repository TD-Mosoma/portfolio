import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SEO from './components/SEO'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

const pageMetadata = {
  '/': {
    title: 'Tebogo Mosoma | Software Developer, Business Technology & AI',
    description:
      'Meet Tebogo Mosoma, a South African Business Information Systems graduate building software and practical solutions across business technology, data and AI.',
  },
  '/about': {
    title: 'About Tebogo Mosoma | Skills, Experience & Achievements',
    description:
      'Learn about Tebogo Mosoma’s Business Information Systems background, software development skills, AI experience, hackathon achievements and leadership.',
  },
  '/projects': {
    title: 'Projects | Tebogo Mosoma – Software, AI & Business Systems',
    description:
      'Explore software development, AI and business technology projects built or contributed to by Tebogo Mosoma, including UbuntuLink and Royal Hub.',
  },
  '/contact': {
    title: 'Contact Tebogo Mosoma | Software Development Opportunities',
    description:
      'Contact Tebogo Mosoma about graduate opportunities, internships, software development, business technology and collaboration.',
  },
}

function App() {
  const location = useLocation()
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const metadata = pageMetadata[location.pathname] || pageMetadata['/']

  return (
    <>
      <Navbar
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <SEO {...metadata} path={location.pathname} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
