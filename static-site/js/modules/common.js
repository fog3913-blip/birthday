/* global gsap */

/**
 * Reusable, framework-free building blocks shared across sections.
 * Each helper returns/creates real DOM nodes so callers can just
 * append them wherever they're needed.
 */
const Common = (() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---------------- Wax Seal (signature motif) ---------------- */
  function createWaxSeal({ size = 56, className = '', animate = true } = {}) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', `wax-seal ${className}`.trim());
    svg.innerHTML = `
      <defs>
        <radialGradient id="sealGradient-${size}-${Math.random().toString(36).slice(2)}" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#e3b6bd" />
          <stop offset="55%" stop-color="#c98b96" />
          <stop offset="100%" stop-color="#9c5f6b" />
        </radialGradient>
      </defs>
    `;
    const gradId = svg.querySelector('radialGradient').id;
    svg.innerHTML += `
      <circle cx="50" cy="50" r="46" fill="url(#${gradId})" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#d4af6a" stroke-width="1.5" opacity="0.6" />
      <path d="M14 60 Q10 72 18 82 Q26 90 34 84" fill="url(#${gradId})" opacity="0.9" />
      <path d="M80 55 Q92 60 90 72 Q88 82 78 80" fill="url(#${gradId})" opacity="0.9" />
      <path d="M50 68 C34 56 30 44 38 37 C43 33 49 35 50 42 C51 35 57 33 62 37 C70 44 66 56 50 68 Z"
            fill="none" stroke="#fff8f3" stroke-width="3" stroke-linejoin="round" opacity="0.85" />
    `;

    if (animate) {
      gsap.set(svg, { scale: 0, rotate: -25, transformOrigin: '50% 50%' });
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(svg, { scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(2)' });
              observer.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(svg);
    }

    return svg;
  }

  /* ---------------- Section Heading ---------------- */
  function createSectionHeading({ heading, subheading = '', light = false } = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'section-heading';

    const title = document.createElement('h2');
    title.className = `section-heading__title${light ? ' is-light' : ''}`;
    title.textContent = heading;
    wrap.appendChild(title);

    const rule = document.createElement('div');
    rule.className = `section-heading__rule${light ? ' is-light' : ''}`;
    rule.innerHTML = '<span></span><span class="section-heading__dot"></span><span></span>';
    wrap.appendChild(rule);

    if (subheading) {
      const sub = document.createElement('p');
      sub.className = `section-heading__subtitle${light ? ' is-light' : ''}`;
      sub.textContent = subheading;
      wrap.appendChild(sub);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(wrap, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(wrap);

    return wrap;
  }

  /* ---------------- Floating Particles ---------------- */
  const GLYPH = { star: '✦', heart: '❤', petal: '❀', sparkle: '✧' };
  const COLOR_CLASS = {
    star: 'particles__item--star',
    heart: 'particles__item--heart',
    petal: 'particles__item--petal',
    sparkle: 'particles__item--sparkle',
  };

  function createFloatingParticles({ kind = 'star', count = 24, className = '' } = {}) {
    const field = document.createElement('div');
    field.className = `particles ${className}`.trim();
    field.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < count; i += 1) {
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const size = 8 + Math.random() * 16;
      const duration = 4 + Math.random() * 6;
      const delay = Math.random() * 5;
      const opacity = 0.35 + Math.random() * 0.5;

      const span = document.createElement('span');
      span.className = `particles__item ${COLOR_CLASS[kind]}`;
      span.textContent = GLYPH[kind];
      span.style.left = `${left}%`;
      span.style.top = `${top}%`;
      span.style.fontSize = `${size}px`;
      span.style.opacity = String(opacity * 0.4);
      field.appendChild(span);

      gsap.to(span, {
        y: -22,
        opacity,
        duration,
        delay,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    return field;
  }

  /* ---------------- Scroll Progress ---------------- */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);

    const setProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      gsap.to(bar, { scaleX: progress, duration: 0.15, ease: 'power1.out', overwrite: true });
    };

    window.addEventListener('scroll', setProgress, { passive: true });
    window.addEventListener('resize', setProgress);
    setProgress();
  }

  /* ---------------- Cursor Trail ---------------- */
  function initCursorTrail() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (reduceMotion || isTouch) return;

    const layer = document.createElement('div');
    layer.className = 'cursor-trail';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);

    let lastSpawn = 0;
    window.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastSpawn < 90) return;
      lastSpawn = now;

      const heart = document.createElement('span');
      heart.className = 'cursor-trail__heart';
      heart.textContent = '❤';
      heart.style.left = `${e.clientX - 6}px`;
      heart.style.top = `${e.clientY - 6}px`;
      layer.appendChild(heart);

      window.setTimeout(() => heart.remove(), 900);
    });
  }

  /* ---------------- Theme Toggle ---------------- */
  function initThemeToggle() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let theme = prefersDark ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', theme === 'dark');

    const btn = document.createElement('button');
    btn.className = 'theme-toggle glass';
    btn.setAttribute('aria-label', 'Switch to dark mode');
    btn.innerHTML = iconFor(theme);
    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', theme === 'dark');
      btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
      gsap.fromTo(
        btn.firstElementChild,
        { rotate: -90, opacity: 0 },
        { rotate: 0, opacity: 1, duration: 0.35 }
      );
      btn.innerHTML = iconFor(theme);
    });

    function iconFor(mode) {
      return mode === 'light'
        ? '<span>' + moonIcon() + '</span>'
        : '<span>' + sunIcon() + '</span>';
    }
    function moonIcon() {
      return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    function sunIcon() {
      return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
    }
  }

  return {
    createWaxSeal,
    createSectionHeading,
    createFloatingParticles,
    initScrollProgress,
    initCursorTrail,
    initThemeToggle,
  };
})();
