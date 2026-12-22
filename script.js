/* ============================================================
   53 Studios · script.js
   Navigation, reveal animations, marquee, contact form.
   ============================================================ */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobile menu ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- marquee ribbon ---------- */
  const ribbonTrack = document.getElementById('ribbon-track');
  if (ribbonTrack) {
    const words = [
      'indie game dev',
      'flutter',
      'kotlin',
      'html5',
      'arcade',
      'rpg',
      'word games',
      'offline first',
      'android + web',
      'ship it'
    ];
    const copy = words.map((word) => `<span>${word}</span>`).join('');
    ribbonTrack.innerHTML = copy + copy;
  }

  /* ---------- active nav highlight ---------- */
  const navLinks = [...document.querySelectorAll('.nav-list a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- hero stat counters ---------- */
  const statEls = document.querySelectorAll('[data-count]');

  if (statEls.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const target = Number(el.dataset.count) || 0;
          const duration = 700;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
            if (progress < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  }

  /* ---------- contact form ---------- */
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  if (form) {
    const MAIL_TO = 'hello.53studios@gmail.com';

    const setStatus = (message, isError) => {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.toggle('is-error', Boolean(isError));
    };

    const markField = (input, invalid) => {
      const field = input.closest('.field');
      if (field) field.classList.toggle('is-error', invalid);
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.querySelector('#cf-name');
      const email = form.querySelector('#cf-email');
      const subject = form.querySelector('#cf-subject');
      const message = form.querySelector('#cf-message');

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const nameValid = name.value.trim().length > 1;
      const messageValid = message.value.trim().length > 4;

      markField(name, !nameValid);
      markField(email, !emailValid);
      markField(message, !messageValid);

      if (!nameValid || !emailValid || !messageValid) {
        setStatus('Please fill in every field with a valid value.', true);
        return;
      }

      const body = [
        `Name: ${name.value.trim()}`,
        `Email: ${email.value.trim()}`,
        '',
        message.value.trim()
      ].join('\n');

      const href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;

      setStatus('Opening your email client…', false);
      window.location.href = href;

      window.setTimeout(() => {
        setStatus(`If nothing opened, email ${MAIL_TO} directly.`, false);
      }, 1600);
    });

    form.addEventListener('input', (event) => {
      if (event.target.matches('input, textarea')) markField(event.target, false);
    });
  }
})();
