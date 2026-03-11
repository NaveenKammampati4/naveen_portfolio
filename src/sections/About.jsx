import useInView from '../hooks/useInView'
import { personal } from '../data/portfolio'
import styles from './About.module.css'

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        {/* Section header */}
        <div className={`${styles.header} ${inView ? styles.visible : ''}`} ref={ref}>
          <p className="eyebrow">About Me</p>
          <h2 className="section-heading">Building software that<br /><em>actually matters</em></h2>
        </div>

        <div className={styles.body}>
          {/* Left — large quote / statement */}
          <div className={`${styles.statement} ${inView ? styles.visible : ''}`} style={{ transitionDelay: '0.1s' }}>
            <blockquote className={styles.quote}>
              "I write code that scales, interfaces that delight, and systems that teams can trust."
            </blockquote>
            <p className={styles.prose}>
              I'm a Full Stack Developer based in Bangalore with over a year of professional experience
              at <strong>Middleware Talents Pvt. Ltd.</strong> My work spans designing secure backend
              architectures in Spring Boot to building responsive, user-focused interfaces with React.js.
            </p>
            <p className={styles.prose}>
              I've contributed hands-on to production systems — from multi-tenant HR platforms to
              contractor management apps — always bringing clean code, RESTful design principles,
              and JWT-secured communication to the table.
            </p>
          </div>

          {/* Right — fact cards */}
          <div className={`${styles.facts} ${inView ? styles.visible : ''}`} style={{ transitionDelay: '0.2s' }}>
            <FactCard emoji="🎓" label="Education" value="B.Tech — Joginpally B.R Engineering College, Hyderabad (2020–2023)" />
            <FactCard emoji="🏢" label="Current Company" value="Middleware Talents Pvt. Ltd., Bangalore" />
            <FactCard emoji="📅" label="Experience" value="Software Engineer since Aug 2024 (1+ year)" />
            <FactCard emoji="🌍" label="Location" value="Bangalore, Karnataka, India" />
            <FactCard emoji="🔧" label="Focus Areas" value="Spring Boot · REST APIs · React.js · Microservices · JWT Auth" />
          </div>
        </div>
      </div>
    </section>
  )
}

function FactCard({ emoji, label, value }) {
  return (
    <div className={styles.factCard}>
      <span className={styles.factEmoji} aria-hidden="true">{emoji}</span>
      <div>
        <p className={styles.factLabel}>{label}</p>
        <p className={styles.factValue}>{value}</p>
      </div>
    </div>
  )
}
