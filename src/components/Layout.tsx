import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { useTheme } from '../lib/theme'
import { MoonIcon, SearchIcon, SunIcon } from './Icons'

const links = [
  { to: '/', label: 'home', end: true, kind: undefined },
  { to: '/movies', label: 'movies', kind: 'movie' },
  { to: '/anime', label: 'anime', kind: 'anime' },
  { to: '/web-series', label: 'web series', kind: 'web_series' },
]

export default function Layout({ children }: { children: ReactNode }) {
  const { session } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [theme, setTheme] = useTheme()
  const [q, setQ] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const [indicator, setIndicator] = useState<CSSProperties>({ opacity: 0 })
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // Slide the highlight under whichever link is active.
  useLayoutEffect(() => {
    const place = () => {
      const active = navRef.current?.querySelector<HTMLElement>('a.active')
      const band = active?.dataset.kind ? `var(--${active.dataset.kind === 'web_series' ? 'web' : active.dataset.kind})` : 'var(--label-ink)'
      setIndicator(
        active
          ? ({ opacity: 1, width: active.offsetWidth, transform: `translateX(${active.offsetLeft}px)`, '--ind': band } as CSSProperties)
          : { opacity: 0 },
      )
    }
    place()
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [pathname])

  function search(e: FormEvent) {
    e.preventDefault()
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <>
      <div className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <header className="topnav">
          <Link to="/" className="logo">
            <span className="logo-chevron" aria-hidden="true">›</span>favscreen
          </Link>

          <nav className="nav-links" aria-label="Main" ref={navRef}>
            <span className="nav-indicator" style={indicator} aria-hidden="true" />
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} data-kind={l.kind}>
                {l.kind && <span className="nav-tab" aria-hidden="true" />}
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-right">
            <form className="topsearch" role="search" onSubmit={search}>
              <SearchIcon size={16} />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="search titles"
                aria-label="Search all titles"
              />
            </form>

            <Link to="/search" className="nav-search-icon" aria-label="Search all titles" title="Search">
              <SearchIcon size={17} />
            </Link>
            {session ? (
              <>
                <Link to="/user" className="nav-cta">favourites <span aria-hidden="true">↗</span></Link>
                <Link to="/user" className="avatar" title="Your profile" aria-label="Your profile">
                  {session.user.email?.charAt(0).toUpperCase() ?? '?'}
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-text">log in</Link>
                <Link to="/register" className="nav-cta">register <span aria-hidden="true">↗</span></Link>
              </>
            )}

            <div className="theme-toggle" role="group" aria-label="Colour theme">
              <button
                className={theme === 'dark' ? 'on' : ''}
                aria-pressed={theme === 'dark'}
                aria-label="Dark theme"
                title="Dark theme"
                onClick={() => setTheme('dark')}
              >
                <MoonIcon size={15} />
              </button>
              <button
                className={theme === 'light' ? 'on' : ''}
                aria-pressed={theme === 'light'}
                aria-label="Light theme"
                title="Light theme"
                onClick={() => setTheme('light')}
              >
                <SunIcon size={15} />
              </button>
            </div>
          </div>
        </header>
      </div>
      <main className={isHome ? 'home' : 'page'} key={pathname}>{children}</main>
    </>
  )
}
