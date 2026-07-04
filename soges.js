/* SOGES · comportamento compartilhado */
(function () {
  'use strict';

  // header ganha fundo ao rolar (sem listener de scroll: sentinela + IO)
  const header = document.getElementById('siteHeader');
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:48px;height:1px;width:1px;pointer-events:none;';
  document.body.prepend(sentinel);
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { header.classList.toggle('scrolled', !e.isIntersecting); });
  }, { threshold: 0 }).observe(sentinel);

  // menu mobile
  const burger = document.getElementById('burgerBtn');
  const panel = document.getElementById('mobilePanel');
  if (burger && panel) {
    burger.addEventListener('click', function () {
      const open = panel.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        panel.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // revelação ao entrar na viewport
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  }

  // marca o link ativo da página atual
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a, .mobile-panel a:not(.btn)').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === page) a.classList.add(a.closest('.navlinks') ? 'active' : 'active-page');
  });
})();
