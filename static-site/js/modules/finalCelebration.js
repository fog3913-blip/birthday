/* global gsap, Common, SiteData */

const FinalCelebration = (() => {
  const colors = ['#e3b6bd', '#d4af6a', '#d9ccf0', '#f7d9e3'];

  function render() {
    const content = SiteData.content;
    const section = document.createElement('section');
    section.className = 'final-section';

    section.appendChild(Common.createFloatingParticles({ kind: 'star', count: 50 }));
    section.appendChild(Common.createFloatingParticles({ kind: 'heart', count: 12 }));

    const fireworksLayer = document.createElement('div');
    fireworksLayer.className = 'final-fireworks';
    fireworksLayer.setAttribute('aria-hidden', 'true');
    section.appendChild(fireworksLayer);

    const lanternsLayer = document.createElement('div');
    lanternsLayer.className = 'final-lanterns';
    lanternsLayer.setAttribute('aria-hidden', 'true');
    section.appendChild(lanternsLayer);

    const contentWrap = document.createElement('div');
    contentWrap.className = 'final-content';
    const sealHost = document.createElement('div');
    sealHost.style.margin = '0 auto 2rem';
    sealHost.appendChild(Common.createWaxSeal({ size: 54 }));
    contentWrap.appendChild(sealHost);

    const line1 = document.createElement('p');
    line1.className = 'final-line1';
    line1.textContent = content.final.line1;
    contentWrap.appendChild(line1);

    const line2 = document.createElement('h2');
    line2.className = 'final-line2 text-gradient-gold animate-glow';
    line2.textContent = `${content.final.line2} ❤️`;
    contentWrap.appendChild(line2);

    section.appendChild(contentWrap);

    let started = false;
    let fireworkInterval = null;

    function spawnFirework() {
      const left = 15 + Math.random() * 70;
      const top = 15 + Math.random() * 40;
      const color = colors[Math.floor(Math.random() * colors.length)];

      const fw = document.createElement('div');
      fw.className = 'firework';
      fw.style.left = `${left}%`;
      fw.style.top = `${top}%`;
      fireworksLayer.appendChild(fw);

      for (let i = 0; i < 10; i += 1) {
        const angle = (i / 10) * Math.PI * 2;
        const dot = document.createElement('span');
        dot.style.backgroundColor = color;
        fw.appendChild(dot);
        gsap.to(dot, {
          x: Math.cos(angle) * 44,
          y: Math.sin(angle) * 44,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.out',
        });
      }
      gsap.fromTo(fw, { scale: 0, opacity: 1 }, { scale: 1.4, opacity: 0, duration: 1.4, ease: 'power2.out' });

      window.setTimeout(() => fw.remove(), 1500);
    }

    function spawnLanterns() {
      for (let i = 0; i < 6; i += 1) {
        const lantern = document.createElement('div');
        lantern.className = 'lantern';
        lantern.style.left = `${8 + i * 16}%`;
        lantern.innerHTML = `
          <svg width="34" height="44" viewBox="0 0 34 44">
            <rect x="4" y="8" width="26" height="30" rx="6" fill="#d4af6a" opacity="0.85" />
            <rect x="10" y="2" width="14" height="6" rx="2" fill="#c98b96" />
            <rect x="10" y="38" width="14" height="4" rx="2" fill="#c98b96" />
            <ellipse cx="17" cy="23" rx="9" ry="12" fill="#fff3c4" opacity="0.5" />
          </svg>
        `;
        lanternsLayer.appendChild(lantern);

        gsap.set(lantern, { y: '110%', opacity: 0 });
        const tl = gsap.timeline({ repeat: -1, delay: i * 1.4 });
        tl.to(lantern, { y: '-30%', duration: 14 + i * 2, ease: 'none' }, 0);
        tl.to(lantern, { opacity: 1, duration: 0.1 }, 0);
        tl.to(lantern, { opacity: 1, duration: (14 + i * 2) * 0.8 }, 0.1);
        tl.to(lantern, { opacity: 0, duration: (14 + i * 2) * 0.1 }, (14 + i * 2) * 0.9);
      }
    }

    function start() {
      if (started) return;
      started = true;
      fireworkInterval = window.setInterval(spawnFirework, 1100);
      spawnLanterns();

      gsap.to(line1, { opacity: 1, y: 0, duration: 1.2 });
      window.setTimeout(() => {
        gsap.to(line2, { opacity: 1, scale: 1, duration: 1.3, ease: 'power2.out' });
      }, 3200);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            start();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(section);

    return section;
  }

  return { render };
})();
