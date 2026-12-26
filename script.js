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
        toggle.textContent = paused ? 'Resume animations' : 'Pause animations';
      });
    }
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

  /* ---------- latest APK links (auto-synced from GitHub) ----------
     Files in /surumler are matched by prefix:
       metro    → metro-kacamagi*.apk
       krazgard → krazgard*.apk
       mino     → mino*.apk
     The newest version found becomes the download link, so a fresh
     upload to GitHub shows up on the site without editing the HTML. */
  const apkPrefixes = { metro: 'metro-kacamagi', krazgard: 'krazgard', mino: 'mino' };

  if (document.querySelector('[data-apk]')) {
    const API_URL = 'https://api.github.com/repos/53Studios/53studios.github.io/contents/surumler';
    const CACHE_KEY = 'apk-list-v5';
    const CACHE_TTL = 10 * 60 * 1000;

    const versionParts = (name) => (name.match(/\d+/g) || []).map(Number);

    const byNewest = (a, b) => {
      const va = versionParts(a.name);
      const vb = versionParts(b.name);
      for (let i = 0; i < Math.max(va.length, vb.length); i += 1) {
        const diff = (vb[i] || 0) - (va[i] || 0);
        if (diff !== 0) return diff;
      }
      return b.name.localeCompare(a.name);
    };

    const applyApkList = (files) => {
      Object.entries(apkPrefixes).forEach(([key, prefix]) => {
        const matches = files.filter(
          (file) => file.name.startsWith(prefix) && file.name.toLowerCase().endsWith('.apk')
        );
        if (!matches.length) return;

        matches.sort(byNewest);
        const latest = matches[0];
        const version = versionParts(latest.name).join('.');
        const mb = latest.size ? Math.max(1, Math.round(latest.size / 1048576)) : null;

        document.querySelectorAll(`[data-apk="${key}"]`).forEach((el) => {
          if (el.classList.contains('showcase-file')) {
            el.textContent = `${prefix} · ${version ? `build ${version}` : 'latest build'}`;
            return;
          }

          if (!el.pathname.endsWith(`/${latest.name}`)) el.href = `surumler/${latest.name}`;

          let badge = el.querySelector('.apk-ver');
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'apk-ver';
            el.insertBefore(badge, el.querySelector('[aria-hidden]') || null);
          }
          badge.textContent = version ? `v${version}` : mb ? `${mb} MB` : 'latest';
          if (mb) el.title = `${latest.name} · ${mb} MB`;
        });
      });
    };

    const loadApkList = async () => {
      try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (cached && Array.isArray(cached.files) && Date.now() - cached.t < CACHE_TTL) {
          applyApkList(cached.files);
          return;
        }
      } catch (_) { /* corrupted cache — refetch */ }

      try {
        const res = await fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data)) return;

        const files = data
          .filter((item) => item.type === 'file')
          .map((item) => ({ name: item.name, size: item.size || 0 }));

        applyApkList(files);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), files }));
        } catch (_) { /* storage full or blocked — fine */ }
      } catch (_) {
        /* offline or rate-limited: the static links stay in place */
      }
    };

    loadApkList();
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
        setStatus(!nameValid ? 'Enter at least two characters for your name.'
          : !emailValid ? 'Enter a valid email address.' : 'Enter at least five characters for your message.', true);
        invalid.focus();
        return;
      }

      const body = [
        `Name: ${name.value.trim()}`,
        `Email: ${email.value.trim()}`,
        '',
        message.value.trim()
      ].join('\n');

      const href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;

      setStatus('If no draft opens, copy your message and use the email address below.', false);
      window.location.href = href;
    });

    form.addEventListener('input', (event) => {
      setStatus('', false);
      if (event.target.matches('input, textarea')) markField(event.target, false);
    });
  }
})();
