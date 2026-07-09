/* global gsap, Common, SiteData */

const Gallery = (() => {
  function render() {
    const section = document.createElement('section');
    section.className = 'gallery-section';

    section.appendChild(
      Common.createSectionHeading({ heading: "Moments We've Made", subheading: 'A little collection of us' })
    );

    const grid = document.createElement('div');
    grid.className = 'gallery-grid';
    section.appendChild(grid);

    const photos = SiteData.photos;
    const sizeClass = { tall: 'gallery-item--tall', wide: 'gallery-item--wide', square: '' };

    let lightbox = null;
    let activeIndex = null;

    photos.forEach((photo, i) => {
      const item = document.createElement('button');
      item.type = 'button';
      const rotClass = `gallery-item--rot-${(i % 6) + 1}`;
      item.className = `gallery-item ${sizeClass[photo.size]} ${rotClass}`.trim();
      item.innerHTML = `
        <div class="gallery-item__card">
          <img class="gallery-item__img" src="${photo.src}" alt="${photo.caption}" loading="lazy" />
          <p class="gallery-item__caption font-script">${photo.caption}</p>
        </div>
      `;
      item.addEventListener('click', () => openLightbox(i));
      grid.appendChild(item);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(item, { opacity: 1, y: 0, duration: 0.6, delay: (i % 6) * 0.08, ease: 'power2.out' });
              observer.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(item);
    });

    function openLightbox(index) {
      activeIndex = index;
      lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = `
        <button class="lightbox__btn lightbox__close" aria-label="Close">&times;</button>
        <button class="lightbox__btn lightbox__prev" aria-label="Previous photo">&#8249;</button>
        <button class="lightbox__btn lightbox__next" aria-label="Next photo">&#8250;</button>
        <div class="lightbox__card">
          <img src="" alt="" />
          <p class="font-script"></p>
        </div>
      `;
      document.body.appendChild(lightbox);
      document.addEventListener('keydown', handleKey);

      updateLightboxContent();
      gsap.to(lightbox, { opacity: 1, duration: 0.3 });

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
      lightbox.querySelector('.lightbox__prev').addEventListener('click', (e) => {
        e.stopPropagation();
        step(-1);
      });
      lightbox.querySelector('.lightbox__next').addEventListener('click', (e) => {
        e.stopPropagation();
        step(1);
      });
    }

    function updateLightboxContent() {
      const card = lightbox.querySelector('.lightbox__card');
      const img = card.querySelector('img');
      const caption = card.querySelector('p');
      const photo = photos[activeIndex];
      img.src = photo.src;
      img.alt = photo.caption;
      caption.textContent = photo.caption;
      gsap.fromTo(card, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.35 });
    }

    function step(dir) {
      activeIndex = (activeIndex + dir + photos.length) % photos.length;
      updateLightboxContent();
    }

    function handleKey(e) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    }

    function closeLightbox() {
      gsap.to(lightbox, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => {
          lightbox.remove();
          lightbox = null;
          activeIndex = null;
        },
      });
      document.removeEventListener('keydown', handleKey);
    }

    return section;
  }

  return { render };
})();
