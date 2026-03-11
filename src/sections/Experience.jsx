import useInView from '../hooks/useInView'
import { experience, education } from '../data/portfolio'
import styles from './Experience.module.css'

export default function Experience() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container" ref={ref}>
        <p className="eyebrow">Career</p>
        <h2 className="section-heading">Experience &amp; Education</h2>

        <div className={styles.grid}>
          {/* Work experience */}
          <div className={`${styles.col} ${inView ? styles.visible : ''}`}>
            <p className={styles.colLabel}>
              <WorkIcon /> Work Experience
            </p>

            <div className={styles.timeline}>
              {experience.map((job, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <div className={styles.jobHeader}>
                      <div>
                        <h3 className={styles.jobRole}>{job.role}</h3>
                        <p className={styles.jobCompany}>{job.company}</p>
                      </div>
                      <div className={styles.jobMeta}>
                        <span className={styles.jobPeriod}>{job.period}</span>
                        <span className={styles.jobLocation}>{job.location}</span>
                      </div>
                    </div>

                    <ul className={styles.bulletList}>
                      {job.bullets.map((b, j) => (
                        <li key={j} className={styles.bullet}>
                          <span className={styles.bulletDot} aria-hidden="true" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className={`${styles.col} ${inView ? styles.visible : ''}`} style={{ transitionDelay: '0.15s' }}>
            <p className={styles.colLabel}>
              <EducationIcon /> Education
            </p>

            <div className={styles.timeline}>
              {education.map((edu, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <div className={styles.jobHeader}>
                      <div>
                        <h3 className={styles.jobRole}>{edu.degree}</h3>
                        <p className={styles.jobCompany}>{edu.institution}</p>
                      </div>
                      <div className={styles.jobMeta}>
                        <span className={styles.jobPeriod}>{edu.period}</span>
                        <span className={styles.jobLocation}>{edu.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Highlight box */}
            <div className={styles.highlightBox}>
              <p className={styles.hlLabel}>Key Strengths</p>
              <div className={styles.strengthGrid}>
                {[
                  { icon: '🔐', text: 'JWT & Spring Security' },
                  { icon: '🧩', text: 'Microservices Design' },
                  { icon: '🗄️', text: 'Multi-tenant Databases' },
                  { icon: '⚛️', text: 'React.js Frontends' },
                  { icon: '📡', text: 'RESTful API Design' },
                  { icon: '🔁', text: 'RBAC Implementation' },
                ].map((s) => (
                  <div key={s.text} className={styles.strengthItem}>
                    <span>{s.icon}</span>
                    <span>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WorkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  )
}

function EducationIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}
