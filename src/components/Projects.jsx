import { useState } from 'react'
import RevealOnScroll from './RevealOnScroll'

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Java', value: 'java' },
  { label: 'Web Dev', value: 'web' },
  { label: 'Design', value: 'design' },
]

const PROJECTS = [
  {
    year: '2024', icon: '\uD83C\uDFAE',
    title: 'CCS Quest \u2014 Java 2D Platformer Game',
    role: 'Programmer',
    category: 'java',
    details: [
      'Developed an engaging 8-bit 2D platformer game in Java, featuring dynamic levels, obstacle courses, and classic arcade-style gameplay.',
      'Programmed core game mechanics from scratch, implementing custom physics for gravity, jumping, and precise collision detection.',
      'Engineered a smooth gameplay loop with responsive character controls to deliver a seamless user experience.',
    ],
    tech: ['Java', 'Game Dev', 'Physics Engine'],
  },
  {
    year: '2025', icon: '\uD83D\uDCCB',
    title: 'Magical Desenyos \u2014 Offline Event Management System',
    role: 'Front-End Developer',
    category: 'web',
    details: [
      'Developed a customized, standalone Offline DBMS tailored for an event styling business to streamline operations without internet access.',
      'Designed an intuitive UI to manage client portfolios, track vendor inventory, and coordinate event schedules, aiming to save 30-40% of administrative time.',
      'Integrated automated reporting features for invoice generation, offline payment tracking, and seamless export to Excel or PDF.',
      'Ensured data privacy by implementing password-protection features to secure sensitive financial and client information.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Offline DBMS'],
  },
  {
    year: '2025', icon: '\uD83D\uDED2',
    title: 'WishCart \u2014 Web-Based Universal Shopping Organizer',
    role: 'Front-End Developer & Graphics Designer',
    category: 'web design',
    details: [
      'Spearheaded the UI/UX design and front-end development of a centralized web platform for saving, organizing, and redirecting to product links from various e-commerce sites.',
      'Designed and implemented secure authentication flows (log-in and sign-up) incorporating strict input validation.',
      'Developed an interactive user profile dashboard for managing personal clothing sizes and shopping preferences.',
      'Leveraged intuitive design principles to create a visually engaging and responsive interface across the entire application.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design'],
  },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category.includes(activeFilter))

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <p className="section-label">What I've Built</p>
            <h2 className="section-title">My <span className="text-accent">Projects</span></h2>
            <div className="section-line" />
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="project-filters">
            {FILTERS.map(f => (
              <button
                key={f.value}
                className={`filter-btn${activeFilter === f.value ? ' active' : ''}`}
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </RevealOnScroll>
        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const visible = activeFilter === 'all' || project.category.includes(activeFilter)
            return (
              <div
                key={project.title}
                className={`project-card fade-in${visible ? '' : ' hidden-card'}`}
              >
                <div className="project-year">{project.year}</div>
                <div className="project-icon">{project.icon}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-role">{project.role}</p>
                <ul className="project-details">
                  {project.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
                <div className="project-tech">
                  {project.tech.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}