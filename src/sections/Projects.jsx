import { useState } from 'react'
import useInView from '../hooks/useInView'
import { projects } from '../data/portfolio'
import styles from './Projects.module.css'

export default function Projects() {
  const [ref, inView] = useInView(0.08)

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container" ref={ref}>
        <p className="eyebrow">Work</p>
        <h2 className="section-heading">Selected Projects</h2>
        <p className="lead" style={{ marginBottom: '3.5rem' }}>
          Real-world applications built within cross-functional teams — from architecture to deployment.
        </p>

        <div className={styles.projectList}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} inView={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, inView, index }) {
  const [expanded, setExpanded] = useState(false)
  const isOdd = index % 2 !== 0

  const statusConfig = {
    Completed: { color: '#2d7a4f', bg: 'rgba(45,122,79,0.08)', label: 'Completed' },
    Ongoing:   { color: '#b45309', bg: 'rgba(180,83,9,0.08)',  label: 'In Progress' },
  }
  const status = statusConfig[project.status]

  return (
    <article
      className={`${styles.card} ${isOdd ? styles.cardOdd : ''} ${inView ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Left: number + stack */}
      <div className={styles.cardSide}>
        <span className={styles.projectIndex}>{project.index}</span>
        <div className={styles.stackList}>
          {project.stack.map((t) => (
            <span key={t} className={styles.stackTag}>{t}</span>
          ))}
        </div>
      </div>

      {/* Right: content */}
      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <div className={styles.titleRow}>
            <div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectSubtitle}>{project.subtitle}</p>
            </div>
            <div className={styles.badges}>
              <span className={styles.statusBadge} style={{ color: status.color, background: status.bg }}>
                {project.status === 'Ongoing' ? <PulseIcon /> : <CheckIcon />}
                {status.label}
              </span>
              <span className={styles.teamBadge}>
                <TeamIcon />
                {project.team}
              </span>
            </div>
          </div>

          <p className={styles.description}>{project.description}</p>
        </div>

        {/* Highlights */}
        <div className={`${styles.highlights} ${expanded ? styles.highlightsExpanded : ''}`}>
          <p className={styles.hlTitle}>Key Features</p>
          <ul className={styles.hlList}>
            {project.highlights.map((h) => (
              <li key={h} className={styles.hlItem}>
                <ChevronIcon />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Role + toggle */}
        <div className={styles.cardFooter}>
          <div className={styles.myRole}>
            <span className={styles.roleLabel}>My Role:</span>
            <span className={styles.roleText}>{project.myRole}</span>
          </div>
          <button
            className={styles.toggleBtn}
            onClick={() => setExpanded((p) => !p)}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'Show features'}
            <span className={`${styles.toggleArrow} ${expanded ? styles.arrowUp : ''}`}>↓</span>
          </button>
        </div>
      </div>
    </article>
  )
}

function PulseIcon() {
  return <span className={styles.pulseDot} aria-hidden="true" />
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TeamIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
