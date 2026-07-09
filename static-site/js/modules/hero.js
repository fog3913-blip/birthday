/* global gsap, Common, SiteData */

const Hero = (() => {
  const balloonColors = ['#e3b6bd', '#d9ccf0', '#d4af6a', '#f7d9e3'];

  function render() {
    const section = document.createElement('section');
    section.className = 'hero';
    section.id = 'hero';

    const orb1 = document.createElement('div');
    orb1.className = 'hero__orb hero__orb--one';
    const orb2 = document.createElement('div');
    orb2.className = 'hero__orb hero__orb--two';
    section.append(orb1, orb2);

    section.appendChild(Common.createFloatingParticles({ kind: 'star', count: 18 }));
    section.appendChild(Common.createFloatingParticles({ kind: 'heart', count: 10 }));

    const balloons = document.createElement('div');
    balloons.className = 'hero__balloons';
    balloons.setAttribute('aria-hidden', 'true');
    balloonColors.forEach((color, i) => {
      const balloon = document.createElement('div');
      balloon.className = 'hero__balloon';
      balloon.style.left = `${12 + i * 22}%`;
      balloon.innerHTML = `
        <svg width="46" height="60" viewBox="0 0 46 60">
          <ellipse cx="23" cy="24" rx="22" ry="26" fill="${color}" opacity="0.85" />
          <path d="M23 50 L23 60" stroke="${color}" stroke-width="1.5" opacity="0.6" />
          <path d="M20 50 Q23 55 26 50" fill="${color}" opacity="0.85" />
        </svg>
      `;
      balloons.appendChild(balloon);
      gsap.fromTo(
        balloon,
        { y: '110vh' },
        { y: '-20vh', duration: 16 + i * 3, delay: i * 2.5, repeat: -1, ease: 'none' }
      );
    });
    section.appendChild(balloons);

    const content = SiteData.content;
    const contentWrap = document.createElement('div');
    contentWrap.className = 'hero__content';
    contentWrap.innerHTML = `
      <p class="hero__name font-script">${content.recipientName}</p>
      <h1 class="hero__title text-gradient-gold">${content.heroTitle}</h1>
      <p class="hero__subtitle">${content.heroSubtitle}</p>
      <button class="hero__cta" type="button">${content.heroCta}</button>
    `;
    section.appendChild(contentWrap);

    const scrollCue = document.createElement('div');
    scrollCue.className = 'hero__scroll-cue';
    scrollCue.innerHTML = `
      <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
        <rect x="1" y="1" width="18" height="30" rx="9" stroke="currentColor" stroke-width="1.5" />
        <circle cx="10" cy="10" r="2.5" fill="currentColor" />
      </svg>
    `;
    section.appendChild(scrollCue);

    // entrance animations
    gsap.to([orb1, orb2], {
      scale: 1.15,
      opacity: 0.7,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.5,
    });
    gsap.to(scrollCue, { y: 10, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    const name = contentWrap.querySelector('.hero__name');
    const title = contentWrap.querySelector('.hero__title');
    const subtitle = contentWrap.querySelector('.hero__subtitle');
    const cta = contentWrap.querySelector('.hero__cta');

    gsap.to(name, { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' });
    gsap.fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, delay: 0.4, ease: 'power2.out' });
    gsap.fromTo(subtitle, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, delay: 0.7, ease: 'power2.out' });
    gsap.fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, delay: 1, ease: 'power2.out' });

    // mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    section.addEventListener('mousemove', (e) => {
      const rect = section.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    gsap.ticker.add(() => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;
      gsap.set([orb1, orb2], { x: currentX * 12, y: currentY * 12 });
      gsap.set(contentWrap, { x: currentX * 26, y: currentY * 26 });
    });

    cta.addEventListener('click', () => {
      document.getElementById('love-letter')?.scrollIntoView({ behavior: 'smooth' });
    });

    return section;
  }

  return { render };
})();
