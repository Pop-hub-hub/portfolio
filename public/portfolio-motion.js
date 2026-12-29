/* Lightweight progressive motion: no framework, network request, or timer loop. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let initialized = false;
  let observer;
  let scrollFrame = 0;

  function initialize() {
    const main = document.getElementById('main');
    if (!main || initialized) return Boolean(main);
    initialized = true;

    const header = document.querySelector('.site-header');
    const navigation = [...document.querySelectorAll('.main-nav a[href^="#"]')];
    const sections = ['home', 'work', 'experience', 'skills', 'contact']
      .map((id) => document.getElementById(id)).filter(Boolean);

    function updateScrollState() {
      scrollFrame = 0;
      const travel = document.documentElement.scrollHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0;
      header?.style.setProperty('--scroll-progress', progress.toFixed(4));
      const marker = (header?.getBoundingClientRect().height || 72) + 110;
      let current = 'home';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
      }
      if (travel > 0 && travel - window.scrollY < 20) current = 'contact';
      for (const link of navigation) {
        const active = link.getAttribute('href') === '#' + current;
        link.classList.toggle('is-current', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }

    function onScroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollState();

    const targets = [...document.querySelectorAll(
      '.proof-item, .section-heading, .case-card, .public-card, .experience-intro, .timeline-item, .skill-card, .certification-strip, .contact-grid > div'
    )];
    function cancelReveals() {
      observer?.disconnect();
      targets.forEach(el => el.classList.remove('reveal-pending'));
      document.documentElement.classList.remove('motion-enhanced');
    }
    if (!reducedMotion.matches) {
      document.documentElement.classList.add('motion-enhanced');
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        }, { rootMargin: '0px 0px 32px 0px', threshold: 0.08 });

        targets.forEach((el, index) => {
          // Keep the first viewport visible even if the observer is delayed.
          if (el.getBoundingClientRect().top < window.innerHeight + 20) return;
          el.style.setProperty('--reveal-delay', (index % 3) * 65 + 'ms');
          el.classList.add('reveal-pending');
          observer.observe(el);
        });
      }
    }

    reducedMotion.addEventListener?.('change', (e) => {
      if (e.matches) cancelReveals();
    });

    const portrait = document.querySelector('.portrait-panel');
    if (portrait && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      portrait.addEventListener('pointermove', (event) => {
        if (reducedMotion.matches) return;
        const r = portrait.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        portrait.style.setProperty('--tilt-x', (-y * 7).toFixed(2) + 'deg');
        portrait.style.setProperty('--tilt-y', (x * 7).toFixed(2) + 'deg');
      }, { passive: true });
      portrait.addEventListener('pointerleave', () => {
        portrait.style.removeProperty('--tilt-x');
        portrait.style.removeProperty('--tilt-y');
      });
    }
    return true;
  }

  // Angular inserts the template asynchronously. The static preview uses the
  // same script and initializes immediately at the end of its document.
  if (!initialize()) {
    const root = document.querySelector('app-root') || document.body;
    const boot = new MutationObserver(() => {
      if (initialize()) boot.disconnect();
    });
    boot.observe(root, { childList: true, subtree: true });
  }
})();
