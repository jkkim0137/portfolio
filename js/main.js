/* ===================================================
   main.js — Portfolio Site
=================================================== */

// ── 1. Header: 스크롤 시 border 표시 ──────────────────
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

// ── 2. 햄버거 메뉴 ────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('is-open');
  nav.classList.toggle('is-open', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 메뉴 링크 클릭 시 닫기
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('is-open');
    nav.classList.remove('is-open');
  });
});

// ── 3. 활성 네비게이션 하이라이트 ─────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle(
        'is-active',
        link.getAttribute('href') === `#${entry.target.id}`
      );
    });
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ── 4. 스크롤 페이드인 애니메이션 ─────────────────────
const fadeElements = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    // 자식 요소에 순차 딜레이 적용
    const delay = entry.target.closest('.skills__grid, .works__grid')
      ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
      : 0;
    setTimeout(() => {
      entry.target.classList.add('is-visible');
    }, delay);
    fadeObserver.unobserve(entry.target);
  });
}, {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.1
});

fadeElements.forEach(el => fadeObserver.observe(el));

// ── 5. 부드러운 앵커 스크롤 ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = header.offsetHeight;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── 6. 히어로 섹션 요소 순차 등장 ─────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const heroItems = document.querySelectorAll('.hero .fade-up');
  heroItems.forEach((el, i) => {
    setTimeout(() => el.classList.add('is-visible'), 200 + i * 150);
  });
});
