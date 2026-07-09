/* global gsap, Common, Confetti, SiteData */

const Cake = (() => {
  const CANDLE_COUNT = 5;
  const candleColors = ['#c98b96', '#d4af6a', '#d9ccf0', '#e3b6bd', '#a98fd2'];

  function render() {
    const content = SiteData.content;
    const section = document.createElement('section');
    section.className = 'cake-section';

    section.appendChild(Common.createSectionHeading({ heading: content.cake.heading, subheading: content.cake.subheading }));

    const wrap = document.createElement('div');
    wrap.className = 'cake-wrap';
    section.appendChild(wrap);

    let litCandles = Array(CANDLE_COUNT).fill(true);
    let celebrated = false;
    const flameEls = [];

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 300 260');
    svg.classList.add('cake-svg');

    let candleMarkup = '';
    for (let i = 0; i < CANDLE_COUNT; i += 1) {
      const x = 60 + i * 45;
      candleMarkup += `
        <g>
          <rect x="${x}" y="90" width="10" height="42" rx="2" fill="${candleColors[i]}" />
          <rect x="${x}" y="90" width="10" height="8" fill="#fff8f3" opacity="0.4" />
          <g class="cake-flame" data-index="${i}">
            <ellipse cx="${x + 5}" cy="78" rx="5" ry="10" fill="url(#flameGradient)" />
          </g>
        </g>
      `;
    }

    let drips = '';
    for (let i = 0; i < 6; i += 1) {
      drips += `<path d="M${55 + i * 38} 130 q6 14 0 26 q-6 -12 0 -26 Z" fill="#e3b6bd" opacity="0.8" />`;
    }

    svg.innerHTML = `
      ${candleMarkup}
      <defs>
        <radialGradient id="flameGradient" cx="50%" cy="70%" r="70%">
          <stop offset="0%" stop-color="#fff3c4" />
          <stop offset="60%" stop-color="#d4af6a" />
          <stop offset="100%" stop-color="#c98b96" />
        </radialGradient>
        <linearGradient id="cakeBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fdf0f4" />
          <stop offset="100%" stop-color="#f7d9e3" />
        </linearGradient>
      </defs>
      <rect x="45" y="130" width="210" height="55" rx="10" fill="url(#cakeBody)" stroke="#c98b96" stroke-width="1.5" />
      <rect x="30" y="185" width="240" height="65" rx="10" fill="#fff8f3" stroke="#c98b96" stroke-width="1.5" />
      ${drips}
    `;
    wrap.appendChild(svg);

    svg.querySelectorAll('.cake-flame').forEach((flame) => {
      flameEls.push(flame);
      flame.addEventListener('click', () => {
        const i = Number(flame.dataset.index);
        if (litCandles[i]) blowCandle(i);
      });
      gsap.to(flame, {
        scaleY: 1.15,
        scaleX: 0.92,
        rotation: 3,
        transformOrigin: 'bottom center',
        duration: 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    const actionHost = document.createElement('div');
    wrap.appendChild(actionHost);

    const heartsLayer = document.createElement('div');
    heartsLayer.className = 'cake-hearts';
    heartsLayer.setAttribute('aria-hidden', 'true');
    wrap.appendChild(heartsLayer);

    function renderBlowButton() {
      actionHost.innerHTML = '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cake-blow-btn';
      btn.textContent = 'Blow Out All Candles';
      btn.addEventListener('click', blowAll);
      actionHost.appendChild(btn);
    }

    function renderWish() {
      actionHost.innerHTML = '';
      const wishEl = document.createElement('div');
      wishEl.className = 'cake-wish';
      wishEl.innerHTML = `
        <p class="cake-wish__text text-gradient-gold font-script">${content.cake.afterWish}</p>
        <button type="button" class="cake-wish__reset">Relight the candles</button>
      `;
      actionHost.appendChild(wishEl);
      gsap.to(wishEl, { opacity: 1, y: 0, duration: 0.6 });
      wishEl.querySelector('.cake-wish__reset').addEventListener('click', reset);
    }

    function blowCandle(i) {
      litCandles[i] = false;
      const flame = flameEls[i];
      flame.classList.add('cake-flame--out');
      gsap.killTweensOf(flame);
      gsap.to(flame, { opacity: 0, scale: 0.2, duration: 0.3 });
      checkAllBlown();
    }

    function blowAll() {
      litCandles = litCandles.map(() => false);
      flameEls.forEach((flame) => {
        flame.classList.add('cake-flame--out');
        gsap.killTweensOf(flame);
        gsap.to(flame, { opacity: 0, scale: 0.2, duration: 0.3 });
      });
      checkAllBlown();
    }

    function checkAllBlown() {
      const allBlown = litCandles.every((lit) => !lit);
      if (allBlown && !celebrated) {
        celebrated = true;
        renderWish();
        celebrate();
      }
    }

    function celebrate() {
      const duration = 2200;
      const end = Date.now() + duration;
      (function frame() {
        Confetti.burst({
          particleCount: 4,
          startVelocity: 32,
          spread: 70,
          origin: { x: Math.random(), y: 0.3 },
          colors: ['#c98b96', '#d4af6a', '#d9ccf0', '#f7d9e3'],
        });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();
      Confetti.burst({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#c98b96', '#d4af6a', '#d9ccf0'],
      });

      heartsLayer.innerHTML = '';
      for (let i = 0; i < 10; i += 1) {
        const heart = document.createElement('span');
        heart.textContent = '❤';
        heart.style.left = `${10 + i * 9}%`;
        heartsLayer.appendChild(heart);
        gsap.fromTo(
          heart,
          { opacity: 0, y: 0 },
          {
            opacity: 0,
            y: -260,
            duration: 3,
            delay: i * 0.15,
            ease: 'power1.out',
            onStart: () => gsap.to(heart, { opacity: 1, duration: 0.4, delay: i * 0.15 }),
          }
        );
      }
    }

    function reset() {
      litCandles = Array(CANDLE_COUNT).fill(true);
      celebrated = false;
      flameEls.forEach((flame) => {
        flame.classList.remove('cake-flame--out');
        gsap.killTweensOf(flame);
        gsap.set(flame, { opacity: 1, scale: 1 });
        gsap.to(flame, {
          scaleY: 1.15,
          scaleX: 0.92,
          rotation: 3,
          transformOrigin: 'bottom center',
          duration: 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
      heartsLayer.innerHTML = '';
      renderBlowButton();
    }

    renderBlowButton();
    return section;
  }

  return { render };
})();
