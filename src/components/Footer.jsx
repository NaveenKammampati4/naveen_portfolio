import { personal, navLinks } from '../data/portfolio'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <a href="#hero" className={styles.logo}>
            <span className={styles.logoBox}>NK</span>
            <span className={styles.logoText}>{personal.name}</span>
          </a>
          <p className={styles.tagline}>{personal.title} · Bangalore, India</p>
        </div>

        {/* Nav */}
        <nav className={styles.footerNav} aria-label="Footer navigation">
          <p className={styles.navGroupLabel}>Navigation</p>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={styles.footerLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Contact */}
        <div className={styles.contactGroup}>
          <p className={styles.navGroupLabel}>Get in Touch</p>
          <a href={`mailto:${personal.email}`} className={styles.footerLink}>{personal.email}</a>
          <a href={`tel:${personal.phone}`} className={styles.footerLink}>{personal.phone}</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>LinkedIn ↗</a>
          <a href={personal.github}   target="_blank" rel="noopener noreferrer" className={styles.footerLink}>GitHub ↗</a>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>© {year} {personal.name}. Built with React + Vite.</p>
        <p className={styles.copy}>Made with ♥ in Bangalore</p>
      </div>
    </footer>
  )
}
