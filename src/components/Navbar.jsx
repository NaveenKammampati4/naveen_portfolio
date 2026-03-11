import { useState, useEffect } from 'react'
import { navLinks, personal } from '../data/portfolio'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [activeSection, setActive] = useState('')

  // Detect scroll position for sticky style
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight active nav link based on scroll
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          {/* Logo / monogram */}
          <a href="#hero" className={styles.logo} onClick={close} aria-label="Back to top">
            <span className={styles.logoMono}>NK</span>
            <span className={styles.logoName}>{personal.firstName} {personal.lastName}</span>
          </a>

          {/* Desktop nav */}
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${activeSection === link.href.replace('#', '') ? styles.active : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className={styles.navEnd}>
            <a href={`mailto:${personal.email}`} className={styles.hireCta}>
              Hire Me
            </a>
            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span className={`${styles.hLine} ${menuOpen ? styles.hLine1Open : ''}`} />
              <span className={`${styles.hLine} ${menuOpen ? styles.hLine2Open : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`} aria-hidden={!menuOpen}>
        <nav className={styles.drawerNav} aria-label="Mobile navigation">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              style={{ animationDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
              onClick={close}
            >
              <span className={styles.drawerIndex}>0{i + 1}</span>
              {link.label}
            </a>
          ))}
          <a href={`mailto:${personal.email}`} className={styles.drawerEmail} onClick={close}>
            {personal.email}
          </a>
        </nav>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div className={styles.overlay} onClick={close} aria-hidden="true" />
      )}
    </>
  )
}
