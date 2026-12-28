/* ============================================================
   53Studios · script.js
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
      navToggle.setAttribute('aria-label', 'Menüyü aç');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });

    if (document.querySelector('.site-header .site-nav') && document.querySelector('.hero-art')) {
      document.addEventListener('focusin', (event) => {
        if (!siteNav.contains(event.target) && event.target !== navToggle) closeNav();
      });
      window.matchMedia('(max-width: 900px)').addEventListener('change', closeNav);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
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
    const toggle = document.querySelector('.motion-toggle');
    if (toggle && !prefersReducedMotion) {
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        const paused = document.body.classList.toggle('paused');
        toggle.textContent = paused ? 'Animasyonları sürdür' : 'Animasyonları duraklat';
      });
    }
    const words = [
      'bağımsız oyun geliştirme',
      'flutter',
      'unity',
      'kotlin',
      'html5',
      'arcade',
      'rpg',
      'kelime oyunları',
      'çevrim dışı öncelikli',
      'android + web'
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
            const current = link.hash === '#' + entry.target.id;
            link.classList.toggle('is-current', current);
            if (current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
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
    form.hidden = false;
    form.noValidate = true;
    const MAIL_TO = 'hello.53studios@gmail.com';

    const setStatus = (message, isError) => {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.toggle('is-error', Boolean(isError));
    };

    const markField = (input, invalid) => {
      input.setAttribute('aria-invalid', String(invalid));
      const field = input.closest('.field');
      if (field) field.classList.toggle('is-error', invalid);
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.querySelector('#cf-name');
      const email = form.querySelector('#cf-email');
      const subject = form.querySelector('#cf-subject');
      const message = form.querySelector('#cf-message');

      const emailValid = email.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const nameValid = name.value.trim().length > 1;
      const messageValid = message.value.trim().length > 4;

      markField(name, !nameValid);
      markField(email, !emailValid);
      markField(message, !messageValid);

      if (!nameValid || !emailValid || !messageValid) {
        const invalid = !nameValid ? name : !emailValid ? email : message;
        setStatus(!nameValid ? 'Adınız için en az iki karakter girin.'
          : !emailValid ? 'Geçerli bir e-posta adresi girin.' : 'Mesajınız için en az beş karakter girin.', true);
        invalid.focus();
        return;
      }

      const body = [
        `Ad: ${name.value.trim()}`,
        `E-posta: ${email.value.trim()}`,
        '',
        message.value.trim()
      ].join('\n');

      const href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;

      setStatus('Taslak açılmazsa mesajınızı kopyalayıp aşağıdaki e-posta adresini kullanabilirsiniz.', false);
      window.location.href = href;
    });

    form.addEventListener('input', (event) => {
      setStatus('', false);
      if (event.target.matches('input, textarea')) markField(event.target, false);
    });
  }
})();
