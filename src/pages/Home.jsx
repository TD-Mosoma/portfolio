import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import profilePhoto from '../assets/profile-4-cutout.png'
const highlights = [
  {
    title: 'Business Information Systems',
    text: 'Final-year BBIS student at STADIO, bridging business needs and technical solutions through systems analysis and design.',
  },
  {
    title: 'Data & AI',
    text: 'Machine Learning intern at FlyRank AI, building and validating models with scikit-learn on real anonymised data.',
  },
  {
    title: 'Software Development',
    text: 'Frontend and full-stack work with React, JavaScript, Node.js, Flask and REST APIs, from idea to live deployment.',
  },
  {
    title: 'Hackathon Achievements',
    text: '3rd place at AfriHack \u201926, Momentum AI Hackathon finalist, and Top 10 finalist at the Learniverse hackathon.',
  },
  {
    title: 'Student-Athlete',
    text: 'Middle-distance track and field athlete who has competed provincially and nationally, and won a provincial bronze medal in 2025.',
  },
  {
    title: 'Academic Achievement',
    text: 'Maintaining an 82% average while mentoring first and second year students as an Academic Mentor.',
  },
]
const testimonials = [
  {
    quote:
      'I have known Tebogo for three years as both a friend and classmate; as our final-year project team leader. His leadership and teamwork demonstrated across multiple hackathons make him a reliable hire who can bring a team together to deliver results.',
    name: 'Benjamin M',
  },
  {
    quote:
      'I had the pleasure of working with Tebogo, a hardworking, ambitious, and highly dedicated professional whose attention to detail, initiative, supportive teamwork, and passion for technology make him a valuable asset to any team.',
    name: 'Unathi M',
  },
  {
    quote:
      'Working with Tebogo has been a genuinely great experience; he brings strong problem-solving skills, initiative, adaptability, and a collaborative mindset that consistently helps a team move forward and deliver results.',
    name: 'Lerato L',
  },
  {
    quote:
      'One of the things I appreciate most about working with Tebogo is his willingness to learn and grow; he consistently brings dedication, a positive attitude, and a genuine desire to improve and contribute to any team.',
    name: 'Matamela M',
  },
]

const featuredSkills = [
  'Problem solving',
  'JavaScript',
  'Business Analysis',
  'AI/ML',
  'Python',
  'Leadership',
  'Software Development',
  'Data analytics',
]
function Home() {
  const [skillsOpen, setSkillsOpen] = useState(false)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [testimonialPaused, setTestimonialPaused] = useState(false)

  useEffect(() => {
    if (testimonials.length < 2 || testimonialPaused) return undefined

    const intervalId = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length)
    }, 4500)

    return () => window.clearInterval(intervalId)
  }, [testimonialPaused])

  const changeTestimonial = (direction) => {
    setTestimonialIndex(
      (current) => (current + direction + testimonials.length) % testimonials.length,
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__content">
          <span className="hero__badge">Final-year BBIS Student · STADIO</span>
          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">Tebogo Mosoma</span>
          </h1>
          <h2 className="hero__headline">
            Business technology student building smart, useful software.
          </h2>
          <p className="hero__intro">
            I combine business analysis, machine learning and frontend development to turn
            real-world problems into working solutions. From leading a 3rd-place hackathon
            team to training ML models at FlyRank AI, I love building technology that
            makes a difference.
          </p>
          <div className="hero__cta">
            <Link to="/projects" className="btn btn--primary">
              View Projects
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Contact Me
            </Link>
            <a href="/Tebogo_Mosoma_CV_updated.pdf" download className="btn btn--ghost">
              ⬇ Download CV
            </a>
          </div>
        </div>
        <div className="hero__image-wrap">
          <button
            type="button"
            className={`hero__photo-btn${skillsOpen ? ' hero__photo-btn--open' : ''}`}
            onClick={() => setSkillsOpen((open) => !open)}
            aria-expanded={skillsOpen}
            aria-label={skillsOpen ? 'Hide skills' : 'Show skills around profile photo'}
          >
            <div className="hero__image-ring">
              <img src={profilePhoto} alt="Tebogo Mosoma" className="hero__image" />
            </div>
            <ul className={`hero__skills-orbit${skillsOpen ? ' hero__skills-orbit--visible' : ''}`} aria-hidden={!skillsOpen}>
              {featuredSkills.map((skill, index) => (
                <li
                  key={skill}
                  className="hero__skill"
                  style={{ '--i': index, '--total': featuredSkills.length }}
                >
                  <span className="hero__skill-label">{skill}</span>
                </li>
              ))}
            </ul>
          </button>
          <p className="hero__photo-hint">
            {skillsOpen ? 'Click photo to hide skills' : 'Click photo to view skills'}
          </p>
        </div>
      </section>
      {/* Quick highlights */}
      <section className="highlights">
        <h2 className="section-title">Quick Highlights</h2>
        <div className="highlights__grid">
          {highlights.map((item) => (
            <article key={item.title} className="card">
              <div className="card__icon">{item.icon}</div>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="testimonials"
        aria-label="Peer testimonials"
        onMouseEnter={() => setTestimonialPaused(true)}
        onMouseLeave={() => setTestimonialPaused(false)}
        onFocus={() => setTestimonialPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setTestimonialPaused(false)
          }
        }}
      >
        <h2 className="section-title">Hear what his peers say about Tebogo</h2>
        <figure className="testimonials__card" aria-live="polite">
          <blockquote key={testimonialIndex} className="testimonials__quote">
            “{testimonials[testimonialIndex].quote}”
          </blockquote>
          <figcaption key={`author-${testimonialIndex}`} className="testimonials__author">
            <span className="testimonials__author-mark" aria-hidden="true">
              {testimonials[testimonialIndex].name.charAt(0)}
            </span>
            <span>{testimonials[testimonialIndex].name}</span>
          </figcaption>
        </figure>
        <div className="testimonials__controls">
          <button
            type="button"
            className="testimonials__control"
            onClick={() => changeTestimonial(-1)}
            aria-label="Previous testimonial"
          >
            ‹
          </button>
          <span className="testimonials__count">
            {testimonialIndex + 1} / {testimonials.length}
          </span>
          <button
            type="button"
            className="testimonials__control"
            onClick={() => changeTestimonial(1)}
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>
      </section>
    </>
  )
}
export default Home
