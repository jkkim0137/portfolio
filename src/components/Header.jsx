import { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#works', label: 'Works' },
  { href: '#contact', label: 'Contact' },
]

const smoothScroll = (href) => {
  const target = document.querySelector(href)
  if (!target) return
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - 72,
    behavior: 'smooth',
  })
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    smoothScroll(href)
  }

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`} id="header">
      <div className="container header__inner">
        <a href="#hero" className="header__logo" onClick={e => handleNavClick(e, '#hero')}>
          DEV<span>.</span>
        </a>
        <nav className={`nav${open ? ' is-open' : ''}`}>
          <ul className="nav__list">
            {NAV_ITEMS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav__link${activeId === href.slice(1) ? ' is-active' : ''}`}
                  onClick={e => handleNavClick(e, href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          className={`hamburger${open ? ' is-open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
