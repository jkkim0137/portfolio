import { useFadeIn } from '../hooks/useFadeIn'

export default function Contact() {
  const headerRef = useFadeIn()
  const contentRef = useFadeIn(100)

  return (
    <section className="contact section section--dark" id="contact">
      <div className="container">
        <div className="section__header fade-up" ref={headerRef}>
          <span className="section__label">Get In Touch</span>
          <h2 className="section__title">연락하기</h2>
        </div>
        <div className="contact__content fade-up" ref={contentRef}>
          <p className="contact__desc">
            새로운 프로젝트나 협업 제안이 있으시면 언제든지 연락주세요.<br />
            빠른 시일 내에 답변 드리겠습니다.
          </p>
          <div className="contact__links">
            <a href="mailto:jkkim01378@gmail.com" className="contact__item">
              <span className="contact__item-icon">📧</span>
              <span>jkkim01378@gmail.com</span>
            </a>
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="contact__item">
              <span className="contact__item-icon">🐙</span>
              <span>GitHub</span>
            </a>
          </div>
          <a href="mailto:jkkim01378@gmail.com" className="btn btn--primary contact__cta">
            이메일 보내기
          </a>
        </div>
      </div>
    </section>
  )
}
