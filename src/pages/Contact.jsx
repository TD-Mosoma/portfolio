import { useState } from 'react'
import profilePhoto from '../assets/profile-2.jpeg'

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/tebogodanny19@gmail.com'

const contactLinks = [
  {
    icon: 'email',
    label: 'Email',
    value: 'tebogodanny19@gmail.com',
    href: 'mailto:tebogodanny19@gmail.com',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/tebogo-mosoma',
    href: 'https://www.linkedin.com/in/tebogo-mosoma-bb9b02351',
  },
  {
    icon: 'github',
    label: 'GitHub',
    value: 'github.com/TD-Mosoma',
    href: 'https://github.com/TD-Mosoma',
  },
]

function ContactIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.16-2.99-.12-.29-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.68V9h3.44v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.23 0Z"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="M3 5.5h18v13H3z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="m3.5 6 8.5 7 8.5-7"
      />
    </svg>
  )
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _replyto: formData.email,
          _subject: `New portfolio contact message from ${formData.name}`,
          _template: 'table',
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="ct">
      <header className="ct__header">
        <span className="hero__badge">Contact</span>
        <h1 className="about__title">
          Let&apos;s <span className="gradient-text">connect</span>
        </h1>
        <p className="ct__lead">
          I&apos;m open to graduate programmes, internships and entry-level roles, and
          always happy to talk about tech, hackathons or collaborations. Send me a
          message and I&apos;ll get back to you.
        </p>
      </header>

      <div className="ct__layout">
        {/* Left: photo + links */}
        <aside className="ct__side">
          <div className="ct__photo-wrap">
            <img src={profilePhoto} alt="Tebogo Mosoma" className="ct__photo" />
          </div>

          <div className="ct__links">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="ct__link"
              >
                <span className="ct__link-icon">
                  <ContactIcon type={link.icon} />
                </span>
                <span className="ct__link-text">
                  <span className="ct__link-label">{link.label}</span>
                  <span className="ct__link-value">{link.value}</span>
                </span>
                <span className="ct__link-arrow">↗</span>
              </a>
            ))}
          </div>

          <a href="/Tebogo_Mosoma_CV_updated.pdf" download className="btn btn--ghost btn--sm">
            ⬇ Download CV
          </a>
        </aside>

        {/* Right: form */}
        <section className="ct__form-card">
          <h2 className="ct__form-title">Send me a message</h2>

          <form onSubmit={handleSubmit} className="ct__form">
            <label className="ct__field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>

            <label className="ct__field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="ct__field">
              <span>Message</span>
              <textarea
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can I help?"
                required
              />
            </label>

            {/* Honeypot field to catch spam bots (leave hidden) */}
            <input
              type="text"
              name="_gotcha"
              tabIndex="-1"
              autoComplete="off"
              className="ct__honeypot"
              onChange={handleChange}
            />

            <button
              type="submit"
              className="btn btn--primary ct__submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="ct__status ct__status--success">
                ✓ Thanks! Your message has been sent and I&apos;ll reply soon.
              </p>
            )}
            {status === 'error' && (
              <p className="ct__status ct__status--error">
                Something went wrong. Please try again, or email me directly at
                tebogodanny19@gmail.com.
              </p>
            )}
          </form>
        </section>
      </div>
    </div>
  )
}

export default Contact