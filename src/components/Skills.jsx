import { useFadeIn } from '../hooks/useFadeIn'
import { skillsData } from '../data/skillsData'

export default function Skills() {
  const headerRef = useFadeIn()
  const gridRef = useFadeIn(100)

  return (
    <section className="skills section section--dark" id="skills">
      <div className="container">
        <div className="section__header fade-up" ref={headerRef}>
          <span className="section__label">What I Do</span>
          <h2 className="section__title">기술 스택</h2>
        </div>
        <div className="skills__grid fade-up" ref={gridRef}>
          {skillsData.map(skill => (
            <div className="skill-card" key={skill.id}>
              <div className="skill-card__icon">{skill.icon}</div>
              <h3 className="skill-card__title">
                {skill.title}
                <span className={`skill-card__level skill-card__level--${skill.levelClass}`}>
                  {skill.level}
                </span>
              </h3>
              <ul className="skill-card__list">
                {skill.items.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
