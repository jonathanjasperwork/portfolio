
import { useEffect } from 'react'
import {
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'

import { ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

import { site } from './data/site.js'
import HomePage from './pages/HomePage.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import ResumePage from './pages/ResumePage.jsx'

// Initialize tsParticles once for the application
const initParticles = async (engine) => {
  await loadSlim(engine)
}

function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">

        <NavLink
          className="brand"
          to="/"
          end
          aria-label="Home"
        >
          <span className="brand-label">PORTFOLIO</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/resume" end>Resume</NavLink>
          {/* <NavLink to="/" end>Home</NavLink> */}
          {/* <NavLink to="/work">Work</NavLink> */}
        </div>

        <a
          className="availability"
          href={`mailto:${site.email}`}
        >
          <span className="status-dot" />
          Available for opportunities
        </a>

      </nav>
    </header>
  )
}

function RouteAnnouncer() {
  const location = useLocation()

  useEffect(() => {
    const page = ({
      '/': {
        title: 'Home',
        description: site.intro,
      },
      '/work': {
        title: 'Work',
        description: `Professional experience and career timeline for ${site.name}.`,
      },
      '/projects': {
        title: 'Projects',
        description: `Selected software and creative projects by ${site.name}.`,
      },
      '/resume': {
        title: 'Resume',
        description: `Resume and professional background of ${site.name}.`,
      },      
    })[location.pathname] || {
      title: 'Portfolio',
      description: site.intro,
    }

    const fullTitle = `${page.title} — ${site.name}`

    document.title = fullTitle

    const description = document.querySelector(
      'meta[name="description"]'
    )

    if (description) {
      description.setAttribute(
        'content',
        page.description
      )
    }

    const ogTitle = document.querySelector(
      'meta[property="og:title"]'
    )

    if (ogTitle) {
      ogTitle.setAttribute('content', fullTitle)
    }

    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    )

    if (ogDescription) {
      ogDescription.setAttribute(
        'content',
        page.description
      )
    }

  }, [location.pathname])

  return null
}

function Footer() {
  return (
    <footer className="site-footer wrap">
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>

      <span>
        DESIGNED WITH INTENT <i>·</i> BUILT FOR THE WEB
      </span>
    </footer>
  )
}

export default function App() {
  return (
    <ParticlesProvider init={initParticles}>
      <CustomCursor />
      <RouteAnnouncer />

      <a
        className="skip-link"
        href="#main-content"
      >
        Skip to content
      </a>

      <Navbar />

      <main
        id="main-content"
        className="page-frame"
        tabIndex={-1}
      >
        <Routes>

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/resume"
            element={<ResumePage />}
          />

          <Route
            path="*"
            element={<HomePage />}
          />

        </Routes>
      </main>

      <Footer />

    </ParticlesProvider>
  )
}
