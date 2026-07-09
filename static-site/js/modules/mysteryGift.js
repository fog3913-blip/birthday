/* global gsap, Common, SiteData, qrcode */

const MysteryGift = (() => {
  function render() {
    const content = SiteData.content;
    const gift = content.gift;
    const section = document.createElement('section');
    section.className = 'gift-section';

    section.appendChild(Common.createSectionHeading({ heading: gift.heading, subheading: gift.subheading }));

    const stage = document.createElement('div');
    stage.className = 'gift-stage';
    section.appendChild(stage);

    function showBox() {
      stage.innerHTML = '';
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'gift-box';
      box.setAttribute('aria-label', 'Open your gift');
      box.innerHTML = `
        <svg viewBox="0 0 220 200" class="gift-box__svg">
          <defs>
            <linearGradient id="boxGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e3b6bd" />
              <stop offset="100%" stop-color="#c98b96" />
            </linearGradient>
          </defs>
          <rect x="20" y="60" width="180" height="30" rx="6" fill="#d4af6a" />
          <rect x="35" y="90" width="150" height="95" rx="8" fill="url(#boxGrad)" />
          <rect x="100" y="60" width="20" height="125" fill="#fff8f3" opacity="0.85" />
          <rect x="20" y="105" width="180" height="18" fill="#fff8f3" opacity="0.85" />
          <path d="M110 60 C90 40 60 44 70 62 C78 74 100 66 110 60 C120 66 142 74 150 62 C160 44 130 40 110 60 Z" fill="#fff8f3" />
          <circle cx="110" cy="60" r="6" fill="#d4af6a" />
        </svg>
        <p class="gift-box__label font-body">Tap to unwrap</p>
      `;
      stage.appendChild(box);
      gsap.fromTo(box, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 });

      box.addEventListener('click', () => {
        gsap.to(box, {
          opacity: 0,
          scale: 0.8,
          y: -30,
          duration: 0.35,
          onComplete: showReveal,
        });
      });
    }

    function showReveal() {
      stage.innerHTML = '';
      const reveal = document.createElement('div');
      reveal.className = 'gift-reveal glass';
      stage.appendChild(reveal);

      const seal = Common.createWaxSeal({ size: 44, animate: false });
      seal.style.margin = '0 auto 1.25rem';
      reveal.appendChild(seal);

      if (gift.revealType === 'message') {
        const p = document.createElement('p');
        p.className = 'gift-reveal__message';
        p.textContent = gift.message;
        reveal.appendChild(p);
      } else if (gift.revealType === 'image' && gift.imageUrl) {
        const img = document.createElement('img');
        img.className = 'gift-reveal__media';
        img.src = gift.imageUrl;
        img.alt = 'Your surprise';
        reveal.appendChild(img);
      } else if (gift.revealType === 'video' && gift.videoUrl) {
        const video = document.createElement('video');
        video.className = 'gift-reveal__media';
        video.src = gift.videoUrl;
        video.controls = true;
        reveal.appendChild(video);
      } else if (gift.revealType === 'qrcode' && gift.qrValue) {
        const qrWrap = document.createElement('div');
        qrWrap.className = 'gift-reveal__qr';
        const qr = qrcode(0, 'M');
        qr.addData(gift.qrValue);
        qr.make();
        qrWrap.innerHTML = qr.createSvgTag(4, 0);
        reveal.appendChild(qrWrap);
      }

      gsap.fromTo(
        reveal,
        { opacity: 0, scale: 0.85, rotateY: -20 },
        { opacity: 1, scale: 1, rotateY: 0, duration: 0.7, ease: 'power2.out' }
      );
    }

    showBox();
    return section;
  }

  return { render };
})();
