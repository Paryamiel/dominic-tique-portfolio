import { useEffect, useRef, useCallback } from 'react'
import RevealOnScroll from './RevealOnScroll'

const STATS = [
  { target: 3, label: 'Projects Built' },
  { target: 12, label: 'Technologies' },
  { target: 4, label: 'Years of Study' },
  { target: 1, label: 'Leadership Role' },
]

function AnimatedStat({ target, label }) {
  const elRef = useRef(null)
  const hasAnimated = useRef(false)

  const animate = useCallback(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true
    const startTime = performance.now()
    const duration = 1500
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      elRef.current.textContent = Math.round(eased * target)
      if (progress < 1) requestAnimationFrame(update)
    }
    requestAnimationFrame(update)
  }, [target])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) animate() },
      { threshold: 0.5 }
    )
    observer.observe(elRef.current.parentElement)
    return () => observer.disconnect()
  }, [animate])

  return (
    <div className="stat-card">
      <span className="stat-number" ref={elRef}>0</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <p className="section-label">Get to Know Me</p>
            <h2 className="section-title">About <span className="text-accent">Me</span></h2>
            <div className="section-line" />
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="about-content">
            <p>
              I'm a dedicated 4th-year Computer Science student and previously Year-Level Head Captain,
              recognized for a strong track record of peer leadership and organizational management.
              I am proficient in building intuitive, responsive front-end web experiences using
              HTML, CSS, and JavaScript. Equipped with foundational data management skills in Excel,
              I seek an On-the-Job Training (OJT) position to apply my adaptability in coding and
              my proven team-coordination skills to impactful tech projects.
            </p>
            <p>
              My experience blends technical development with leadership — from managing teams as
              Year-Level Head Captain to engineering full-stack applications and interactive games.
              I thrive in collaborative environments where I can contribute both technical expertise
              and organizational direction to deliver meaningful results.
            </p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="about-stats">
            {STATS.map(s => <AnimatedStat key={s.label} target={s.target} label={s.label} />)}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}