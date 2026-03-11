import { personal } from '../data/portfolio'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Decorative texture lines */}
      <div className={styles.lines} aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={styles.line} style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Left column */}
        <div className={styles.leftCol}>
          {/* Availability badge */}
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>Open to opportunities</span>
          </div>

          {/* Giant display name */}
          <h1 className={styles.heroName}>
            <span className={styles.firstName}>{personal.firstName}</span>
            <span className={styles.lastName}>{personal.lastName}</span>
          </h1>

          {/* Role tag */}
          <div className={styles.roleTag}>
            <span className={styles.roleIcon}>{ '/>' }</span>
            <span>{personal.title}</span>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn}>
              See My Projects
              <ArrowRight />
            </a>
            <a href={`mailto:${personal.email}`} className={styles.secondaryBtn}>
              Get In Touch
            </a>
          </div>

          {/* Social row */}
          <div className={styles.socials}>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <LinkedInIcon />
              LinkedIn
            </a>
            <span className={styles.socialDivider} aria-hidden="true">·</span>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </div>

        {/* Right column — info card */}
        <div className={styles.rightCol}>
          <div className={styles.infoCard}>
            <div className={styles.cardTop}>
              {/* Avatar monogram */}
              <div className={styles.avatarCircle}>
                <span className={styles.avatarLetters}>NK</span>
                <div className={styles.avatarOrbit} aria-hidden="true" />
              </div>
              <div className={styles.cardMeta}>
                <p className={styles.cardName}>{personal.name}</p>
                <p className={styles.cardTitle}>{personal.title}</p>
                <p className={styles.cardLocation}>
                  <PinIcon /> {personal.location}
                </p>
              </div>
            </div>

            <div className={styles.divider} />

            <dl className={styles.statGrid}>
              <div className={styles.stat}>
                <dt className={styles.statLabel}>Experience</dt>
                <dd className={styles.statValue}>1+ yr</dd>
              </div>
              <div className={styles.stat}>
                <dt className={styles.statLabel}>Projects</dt>
                <dd className={styles.statValue}>2+</dd>
              </div>
              <div className={styles.stat}>
                <dt className={styles.statLabel}>Stack</dt>
                <dd className={styles.statValue}>Full</dd>
              </div>
              <div className={styles.stat}>
                <dt className={styles.statLabel}>Status</dt>
                <dd className={`${styles.statValue} ${styles.statAvailable}`}>Available</dd>
              </div>
            </dl>

            <div className={styles.divider} />

            <div className={styles.techPills}>
              {['Spring Boot', 'React.js', 'Java', 'MySQL', 'Flutter'].map((t) => (
                <span key={t} className={styles.techPill}>{t}</span>
              ))}
            </div>
          </div>

          {/* Floating accent element */}
          <div className={styles.floatingLabel} aria-hidden="true">
            <span className={styles.floatingText}>Full · Stack · Developer</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ArrowRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M2 7.5h11M9 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}
