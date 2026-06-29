import RevealOnScroll from './RevealOnScroll'

const CATEGORIES = [
  {
    title: 'Development',
    icon: '\u003C/\u003E',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Full Stack', 'GitHub', 'Java'],
  },
  {
    title: 'Design & Tools',
    icon: '\u2605',
    tags: ['UI/UX Design', 'Google Workspace', 'Excel', 'Graphics Design'],
  },
  {
    title: 'Soft Skills',
    icon: '\u2692',
    tags: ['Leadership', 'Team Coordination', 'Organizational Mgmt', 'Adaptability'],
  },
]

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <p className="section-label">What I Work With</p>
            <h2 className="section-title">My <span className="text-accent">Skills</span></h2>
            <div className="section-line" />
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="skills-grid">
            {CATEGORIES.map(cat => (
              <div className="skill-category" key={cat.title}>
                <h3 className="skill-category-title">
                  <span className="skill-icon">{cat.icon}</span> {cat.title}
                </h3>
                <div className="skill-tags">
                  {cat.tags.map(tag => (
                    <span className="skill-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}