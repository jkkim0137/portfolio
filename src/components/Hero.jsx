import { useEffect, useRef } from 'react'

export default function Hero() {
  const itemsRef = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return
      setTimeout(() => el.classList.add('is-visible'), 200 + i * 150)
    })
  }, [])

  const scrollTo = (href) => {
    const target = document.querySelector(href)
    if (!target) return
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 72,
      behavior: 'smooth',
    })
  }

  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <p className="hero__sub fade-up" ref={el => itemsRef.current[0] = el}>
          안녕하세요
        </p>
        <h1 className="hero__title fade-up" ref={el => itemsRef.current[1] = el}>
          저는 <span>웹 퍼블리셔</span><br />김진경입니다.
        </h1>
        <p className="hero__desc fade-up" ref={el => itemsRef.current[2] = el}>
          경력 13년, HTML/CSS부터 Vue.js·React까지<br />
          웹 표준과 접근성을 기반으로 완성도 높은 UI를 구현합니다.
        </p>
        <div className="hero__btns fade-up" ref={el => itemsRef.current[3] = el}>
          <button className="btn btn--primary" onClick={() => scrollTo('#works')}>
            포트폴리오 보기
          </button>
          <button className="btn btn--outline" onClick={() => scrollTo('#contact')}>
            연락하기
          </button>
        </div>
      </div>
      <div className="hero__bg" />
    </section>
  )
}
