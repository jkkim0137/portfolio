import { useFadeIn } from '../hooks/useFadeIn'
import { worksData } from '../data/worksData'

function WorkCard({ work }) {
  const handleImgError = (e) => {
    e.target.style.display = 'none'
    e.target.nextElementSibling.style.display = 'flex'
  }

  return (
    <article className="work-card">
      <div className={`work-card__thumb${work.isLogo ? ' work-card__thumb--logo' : ''}`}>
        {work.thumb ? (
          <img
            src={work.thumb}
            alt={work.client}
            loading="lazy"
            onError={handleImgError}
          />
        ) : null}
        <div className="work-card__thumb-placeholder" style={{ display: work.thumb ? 'none' : 'flex' }}>
          {work.client}
        </div>
      </div>
      <div className="work-card__info">
        <span className="work-card__tag">{work.tag}</span>
        <h3 className="work-card__title">{work.title}</h3>
        <p className="work-card__desc">{work.desc}</p>
        <span className="work-card__period">{work.period}</span>
      </div>
    </article>
  )
}

export default function Works() {
  const headerRef = useFadeIn()
  const gridRef = useFadeIn(100)

  return (
    <section className="works section" id="works">
      <div className="container">
        <div className="section__header fade-up" ref={headerRef}>
          <span className="section__label">Portfolio</span>
          <h2 className="section__title">작업물</h2>
        </div>
        <div className="works__grid fade-up" ref={gridRef}>
          {worksData.map(work => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      </div>
    </section>
  )
}
