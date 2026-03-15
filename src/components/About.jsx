import { useFadeIn } from '../hooks/useFadeIn'

export default function About() {
  const headerRef = useFadeIn()
  const contentRef = useFadeIn(100)

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section__header fade-up" ref={headerRef}>
          <span className="section__label">About Me</span>
          <h2 className="section__title">소개</h2>
        </div>
        <div className="about__content about__content--solo fade-up" ref={contentRef}>
          <div className="about__text">
            <p>
              2011년부터 UI 퍼블리싱을 시작하여 13년간 대기업·공공기관·이커머스 등
              다양한 도메인에서 웹 표준과 접근성을 준수한 마크업을 구현해 왔습니다.
              디자인 시안을 픽셀 단위로 정확하게 구현하며,
              크로스 브라우징 및 반응형 웹에 강점이 있습니다.
            </p>
            <p>
              HTML/CSS 기반 퍼블리싱부터 Vue.js·React를 활용한 프론트엔드 개발까지
              경험을 넓혀왔으며, 디자인, 개발팀과의 원활한 협업을 지향합니다.
            </p>
            <ul className="about__info">
              <li><strong>이름</strong> 김진경</li>
              <li><strong>직함</strong> UI 퍼블리셔 (고급)</li>
              <li><strong>경력</strong> 13년</li>
              <li><strong>이메일</strong> jkkim01378@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
