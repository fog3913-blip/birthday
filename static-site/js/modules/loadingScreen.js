/* global gsap, Common, SiteData */

const LoadingScreen = (() => {
  function render(onComplete) {
    const root = document.createElement('div');
    root.className = 'loading-screen';
    root.id = 'loading-screen';

    const stars = document.createElement('div');
    stars.className = 'loading-screen__stars';
    stars.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 40; i += 1) {
      const star = document.createElement('span');
      star.className = 'loading-screen__star animate-twinkle';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      const size = 1 + Math.random() * 2;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      stars.appendChild(star);
    }
    root.appendChild(stars);

    const phaseHost = document.createElement('div');
    root.appendChild(phaseHost);
    document.body.appendChild(root);

    const content = SiteData.content;

    function showPhase(el) {
      phaseHost.innerHTML = '';
      phaseHost.appendChild(el);
      gsap.fromTo(el, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1 });
    }

    function phase0() {
      const el = document.createElement('div');
      el.className = 'loading-screen__phase';
      el.innerHTML = `
        <p class="loading-screen__line1">${content.loadingText}</p>
        <p class="loading-screen__subtext">${content.loadingSubtext}</p>
      `;
      showPhase(el);
    }

    function phase1() {
      const el = document.createElement('div');
      el.className = 'loading-screen__phase';
      const seal = Common.createWaxSeal({ size: 64, animate: false });
      seal.style.margin = '0 auto 1.5rem';
      el.appendChild(seal);
      const h1 = document.createElement('h1');
      h1.className = 'loading-screen__title text-gradient-gold';
      h1.textContent = 'Happy Birthday';
      el.appendChild(h1);
      const heart = document.createElement('span');
      heart.className = 'loading-screen__heart';
      heart.textContent = '❤️';
      el.appendChild(heart);
      showPhase(el);
      gsap.fromTo(seal, { scale: 0, rotate: -25 }, { scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(2)', delay: 0.15 });
    }

    function phase2() {
      const el = document.createElement('div');
      el.className = 'loading-screen__phase loading-screen__progress-wrap';
      el.innerHTML = `
        <div class="loading-screen__progress-track">
          <div class="loading-screen__progress-fill"></div>
        </div>
        <p class="loading-screen__progress-label">Unwrapping your surprise</p>
      `;
      showPhase(el);
      const fill = el.querySelector('.loading-screen__progress-fill');
      gsap.fromTo(fill, { width: '0%' }, { width: '100%', duration: 0.9, ease: 'power1.inOut' });
    }

    phase0();
    const t1 = window.setTimeout(phase1, 2200);
    const t2 = window.setTimeout(phase2, 4200);
    const t3 = window.setTimeout(() => {
      gsap.to(root, {
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          root.remove();
          onComplete();
        },
      });
    }, 5200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }

  return { render };
})();
