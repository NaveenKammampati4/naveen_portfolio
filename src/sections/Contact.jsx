import { useState } from 'react'
import useInView from '../hooks/useInView'
import { personal } from '../data/portfolio'
import styles from './Contact.module.css'

const INIT = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [form, setForm]       = useState(INIT)
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                               e.email   = 'Enter a valid email.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
    setErrors((p) => ({ ...p, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    const subject = encodeURIComponent(form.subject || `Portfolio message from ${form.name}`)
    const body    = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`)
    setSubmitted(true)
    setForm(INIT)
  }

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container" ref={ref}>
        <p className="eyebrow">Contact</p>
        <h2 className="section-heading">Let's build something<br /><em>together</em></h2>

        <div className={styles.grid}>
          {/* Info panel */}
          <div className={`${styles.infoPanel} ${inView ? styles.visible : ''}`}>
            <p className={styles.infoProse}>
              Whether you have a role in mind, a project idea, or just want to connect —
              I'd love to hear from you. I typically respond within 24 hours.
            </p>

            <div className={styles.contactList}>
              <ContactRow icon={<EmailIcon />} label="Email" href={`mailto:${personal.email}`} value={personal.email} />
              <ContactRow icon={<PhoneIcon />} label="Phone" href={`tel:${personal.phone}`} value={personal.phone} />
              <ContactRow icon={<LinkedInIcon />} label="LinkedIn" href={personal.linkedin} value="naveen-kammampati" external />
              <ContactRow icon={<GitHubIcon />} label="GitHub" href={personal.github} value="naveenkammampati" external />
            </div>

            <div className={styles.availabilityCard}>
              <div className={styles.availHeader}>
                <span className={styles.availDot} />
                <p className={styles.availTitle}>Open to Opportunities</p>
              </div>
              <p className={styles.availDetail}>Full-time · Contract · Remote</p>
              <p className={styles.availLocation}>📍 Based in Bangalore, India</p>
            </div>
          </div>

          {/* Form */}
          <div className={`${styles.formPanel} ${inView ? styles.visible : ''}`} style={{ transitionDelay: '0.15s' }}>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>🎉</div>
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successText}>
                  Your email client should have opened with the message. I'll get back to you soon!
                </p>
                <button className={styles.resetBtn} onClick={() => setSubmitted(false)}>
                  Send another
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.row2}>
                  <Field
                    label="Full Name *"
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    label="Email *"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                    autoComplete="email"
                  />
                </div>

                <Field
                  label="Subject"
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Job opportunity / Collaboration / Just saying hi"
                  value={form.subject}
                  onChange={handleChange}
                />

                <Field
                  label="Message *"
                  id="message"
                  name="message"
                  textarea
                  placeholder="Tell me what's on your mind..."
                  value={form.message}
                  onChange={handleChange}
                  error={errors.message}
                />

                <button type="submit" className={styles.submitBtn}>
                  Send Message
                  <SendIcon />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, id, name, type = 'text', placeholder, value, onChange, error, textarea, autoComplete }) {
  return (
    <div className={styles.fieldWrap}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {textarea ? (
        <textarea
          id={id} name={name} placeholder={placeholder}
          className={`${styles.input} ${styles.textarea} ${error ? styles.inputError : ''}`}
          value={value} onChange={onChange} rows={5}
        />
      ) : (
        <input
          id={id} name={name} type={type} placeholder={placeholder}
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          value={value} onChange={onChange} autoComplete={autoComplete}
        />
      )}
      {error && <p className={styles.errMsg}>{error}</p>}
    </div>
  )
}

function ContactRow({ icon, label, href, value, external }) {
  return (
    <a
      href={href}
      className={styles.contactRow}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span className={styles.rowIcon}>{icon}</span>
      <div>
        <p className={styles.rowLabel}>{label}</p>
        <p className={styles.rowValue}>{value}</p>
      </div>
      {external && <span className={styles.extArrow}>↗</span>}
    </a>
  )
}

function EmailIcon()    { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> }
function PhoneIcon()    { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.18 6.18l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> }
function LinkedInIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> }
function GitHubIcon()   { return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg> }
function SendIcon()     { return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> }
