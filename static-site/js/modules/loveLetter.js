/* global gsap, Common, SiteData */

const LoveLetter = (() => {
  function typewriter(el, text, speed, onDone) {
    let i = 0;
    el.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'letter-paper__cursor';
    cursor.textContent = '|';
    el.appendChild(cursor);

    const interval = window.setInterval(() => {
      i += 1;
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      if (i >= text.length) {
        window.clearInterval(interval);
        cursor.remove();
        onDone();
      }
    }, speed);
  }

  function render() {
    const section = document.createElement('section');
    section.className = 'letter-section';
    section.id = 'love-letter';

    section.appendChild(Common.createFloatingParticles({ kind: 'petal', count: 14 }));
    section.appendChild(
      Common.createSectionHeading({ heading: 'A Little Letter', subheading: 'Click the envelope to open it' })
    );

    const stage = document.createElement('div');
    stage.className = 'letter-stage';
    section.appendChild(stage);

    const content = SiteData.content;

    function showEnvelope() {
      stage.innerHTML = '';
      const envelope = document.createElement('button');
      envelope.className = 'envelope';
      envelope.type = 'button';
      envelope.setAttribute('aria-label', 'Open the letter');
      envelope.innerHTML = `
        <svg viewBox="0 0 320 200" class="envelope__svg">
          <rect x="4" y="20" width="312" height="176" rx="10" fill="#fdf0f4" stroke="#c98b96" stroke-width="2" />
          <path d="M4 26 L160 130 L316 26" fill="none" stroke="#c98b96" stroke-width="2" />
          <path d="M4 26 L160 130 L316 26 L316 26 Q160 150 4 26 Z" fill="#f7d9e3" opacity="0.55" />
        </svg>
        <p class="envelope__label font-body">Tap to open</p>
      `;
      const sealHost = document.createElement('div');
      sealHost.className = 'envelope__seal';
      sealHost.appendChild(Common.createWaxSeal({ size: 52, animate: false }));
      envelope.appendChild(sealHost);
      stage.appendChild(envelope);

      gsap.fromTo(envelope, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6 });
      gsap.to(sealHost, { scale: 1.06, duration: 1.25, repeat: -1, yoyo: true, ease: 'sine.inOut' });

      envelope.addEventListener('click', () => {
        gsap.to(envelope, {
          opacity: 0,
          scale: 0.9,
          y: -20,
          duration: 0.4,
          onComplete: showLetter,
        });
      });
    }

    function showLetter() {
      stage.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'letter-paper-wrap';
      wrap.innerHTML = `
        <div class="letter-paper glass">
          <div class="letter-paper__lines" aria-hidden="true"></div>
          <p class="letter-paper__greeting font-script">${content.letter.greeting}</p>
          <p class="letter-paper__body font-body"></p>
          <div class="letter-paper__signature-row"></div>
        </div>
      `;
      stage.appendChild(wrap);

      const paper = wrap.querySelector('.letter-paper');
      const body = wrap.querySelector('.letter-paper__body');
      const sigRow = wrap.querySelector('.letter-paper__signature-row');

      gsap.fromTo(
        wrap,
        { opacity: 0, y: 40, rotateX: -15 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.8, ease: 'power2.out' }
      );
      gsap.fromTo(
        paper,
        { scaleY: 0.3 },
        { scaleY: 1, duration: 0.6, ease: 'power2.out', delay: 0.15 }
      );

      window.setTimeout(() => {
        typewriter(body, content.letter.body, 14, () => {
          const sig = document.createElement('p');
          sig.className = 'letter-paper__signature text-gradient-gold animate-glow';
          sig.textContent = content.letter.signature;
          sigRow.appendChild(sig);
          sigRow.appendChild(Common.createWaxSeal({ size: 36, animate: false }));
          gsap.fromTo(sigRow, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8 });
        });
      }, 500);
    }

    showEnvelope();
    return section;
  }

  return { render };
})();
