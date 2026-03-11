import useInView from '../hooks/useInView'
import { skills } from '../data/portfolio'
import styles from './Skills.module.css'

const categories = [
  {
    key: 'backend',
    label: 'Backend',
    description: 'Server-side logic and API design',
    accent: '#1e2d4a',
  },
  {
    key: 'frontend',
    label: 'Frontend',
    description: 'UI development and user experience',
    accent: '#c1440e',
  },
  {
    key: 'database',
    label: 'Database',
    description: 'Data modelling and query optimization',
    accent: '#2d7a4f',
  },
]

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container" ref={ref}>
        <p className="eyebrow">Technical Skills</p>
        <h2 className="section-heading">What I work with</h2>
        <p className="lead" style={{ marginBottom: '3rem' }}>
          A focused skill set built through real project delivery — not just tutorials.
        </p>

        {/* Skill category cards */}
        <div className={styles.catGrid}>
          {categories.map((cat, i) => (
            <SkillCard
              key={cat.key}
              category={cat}
              items={skills[cat.key]}
              inView={inView}
              delay={i * 0.12}
            />
          ))}
        </div>

        {/* Tools belt */}
        <div className={`${styles.toolsRow} ${inView ? styles.toolsVisible : ''}`} style={{ transitionDelay: '0.4s' }}>
          <p className={styles.toolsLabel}>Dev Tools &amp; Utilities</p>
          <div className={styles.toolChips}>
            {skills.tools.map((tool) => (
              <div key={tool.name} className={styles.toolChip}>
                <span className={styles.toolIcon}>{tool.icon}</span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Flutter note */}
        <div className={`${styles.flutterNote} ${inView ? styles.toolsVisible : ''}`} style={{ transitionDelay: '0.5s' }}>
          <span className={styles.flutterIcon}>📱</span>
          <div>
            <p className={styles.flutterTitle}>Flutter (Beginner)</p>
            <p className={styles.flutterDesc}>
              Currently using Flutter in the <strong>Sramik</strong> project for cross-platform mobile development.
              Actively growing this skill in a production context.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillCard({ category, items, inView, delay }) {
  return (
    <div
      className={`${styles.card} ${inView ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className={styles.cardHeader} style={{ '--cat-accent': category.accent }}>
        <p className={styles.catLabel}>{category.label}</p>
        <p className={styles.catDesc}>{category.description}</p>
      </div>
      <div className={styles.barList}>
        {items.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            inView={inView}
            delay={delay + i * 0.06}
          />
        ))}
      </div>
    </div>
  )
}

function SkillBar({ name, level, inView, delay }) {
  return (
    <div className={styles.barItem}>
      <div className={styles.barMeta}>
        <span className={styles.barName}>{name}</span>
        <span className={styles.barPct}>{level}%</span>
      </div>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{
            width: inView ? `${level}%` : '0%',
            transitionDelay: `${delay}s`,
          }}
        />
      </div>
    </div>
  )
}
