import { useState } from 'react'
import logo from '../assets/logo.png'
import { navLinks } from '../content'

// The Get in Touch button already leads to the Contact page.
const headerLinks = navLinks.filter((link) => link.href !== '/contact/')

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)

  return (
    <header
      className="site-header"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      onBlur={(e) => {
        // Tabbing on to the page behind closes the full-screen menu.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false)
        }
      }}
    >
      <div className="wrap header-row">
        <a className="wordmark" href="/">
          <img src={logo} alt="" width="52" height="52" />
          <div>
            Charvijit <span>Network Solutions</span>
          </div>
        </a>
        <nav
          id="site-nav"
          className={open ? 'open' : ''}
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          {headerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.href === path ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
          {/* Shown in the phone menu, where the button beside it is hidden. */}
          <a className="button primary nav-cta" href="/contact/">
            Get in Touch
          </a>
        </nav>
        <a className="button primary header-cta" href="/contact/">
          Get in Touch
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M3 7h18M3 12h18M3 17h18'} />
          </svg>
        </button>
      </div>
    </header>
  )
}
