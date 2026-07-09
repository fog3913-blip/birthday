/* global gsap, SiteData */

const MusicPlayer = (() => {
  const icons = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6 6h2v12H6zM20 6v12l-8.5-6z"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M16 6h2v12h-2zM4 6v12l8.5-6z"/></svg>',
    music: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    volume: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
  };

  function formatTime(t) {
    if (!Number.isFinite(t)) return '0:00';
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function render() {
    const tracks = SiteData.playlist;
    const root = document.createElement('div');
    root.className = 'player';

    const audio = document.createElement('audio');
    root.appendChild(audio);

    let trackIndex = 0;
    let isPlaying = false;
    let expanded = false;
    let volume = 0.6;
    audio.volume = volume;

    const panel = document.createElement('div');
    panel.className = 'player__panel glass';
    panel.style.display = 'none';
    root.appendChild(panel);

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'player__toggle glass';
    toggleBtn.setAttribute('aria-label', 'Toggle music player');
    root.appendChild(toggleBtn);

    function renderToggle() {
      toggleBtn.innerHTML = `
        <span class="player__toggle-icon${isPlaying ? ' is-spinning' : ''}">${icons.music}</span>
        <span class="player__mini-btn">${isPlaying ? icons.pause : icons.play}</span>
      `;
      toggleBtn.querySelector('.player__mini-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    function renderPanel() {
      const current = tracks[trackIndex];
      panel.innerHTML = `
        <div class="player__row">
          <div class="player__eq">
            <span></span><span></span><span></span><span></span>
          </div>
          <div class="player__meta">
            <p class="player__title font-body">${current.title}</p>
            <p class="player__artist font-body">${current.artist}</p>
          </div>
        </div>
        <div class="player__seek-row font-body">
          <span class="player__current-time">0:00</span>
          <input type="range" class="player__seek" min="0" max="0" value="0" />
          <span class="player__duration">0:00</span>
        </div>
        <div class="player__controls">
          <button type="button" class="player__icon-btn player__prev" aria-label="Previous track">${icons.prev}</button>
          <button type="button" class="player__play-btn" aria-label="${isPlaying ? 'Pause' : 'Play'}">${isPlaying ? icons.pause : icons.play}</button>
          <button type="button" class="player__icon-btn player__next" aria-label="Next track">${icons.next}</button>
          <div class="player__volume">
            ${icons.volume}
            <input type="range" class="player__volume-slider" min="0" max="1" step="0.01" value="${volume}" aria-label="Volume" />
          </div>
        </div>
        <ul class="player__playlist"></ul>
      `;

      const eqBars = panel.querySelectorAll('.player__eq span');
      eqBars.forEach((bar, i) => {
        gsap.killTweensOf(bar);
        if (isPlaying) {
          gsap.to(bar, {
            height: 20,
            duration: 1 + i * 0.15,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        } else {
          gsap.set(bar, { height: 4 });
        }
      });

      const list = panel.querySelector('.player__playlist');
      tracks.forEach((t, i) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = t.title;
        btn.className = i === trackIndex ? 'is-active' : '';
        btn.addEventListener('click', () => {
          trackIndex = i;
          isPlaying = true;
          loadTrack();
          window.setTimeout(() => audio.play().catch(() => {}), 100);
          renderPanel();
          renderToggle();
        });
        li.appendChild(btn);
        list.appendChild(li);
      });

      panel.querySelector('.player__prev').addEventListener('click', () => changeTrack(-1));
      panel.querySelector('.player__next').addEventListener('click', () => changeTrack(1));
      panel.querySelector('.player__play-btn').addEventListener('click', togglePlay);
      panel.querySelector('.player__seek').addEventListener('input', (e) => {
        const value = Number(e.target.value);
        audio.currentTime = value;
      });
      panel.querySelector('.player__volume-slider').addEventListener('input', (e) => {
        volume = Number(e.target.value);
        audio.volume = volume;
      });

      updateSeekUI();
    }

    function updateSeekUI() {
      const seek = panel.querySelector('.player__seek');
      const cur = panel.querySelector('.player__current-time');
      const dur = panel.querySelector('.player__duration');
      if (!seek) return;
      seek.max = String(audio.duration || 0);
      seek.value = String(audio.currentTime || 0);
      cur.textContent = formatTime(audio.currentTime);
      dur.textContent = formatTime(audio.duration);
    }

    function loadTrack() {
      audio.src = tracks[trackIndex].src;
    }

    function togglePlay() {
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
      } else {
        audio.play().catch(() => {});
        isPlaying = true;
      }
      renderToggle();
      if (expanded) renderPanel();
    }

    function changeTrack(dir) {
      trackIndex = (trackIndex + dir + tracks.length) % tracks.length;
      isPlaying = false;
      loadTrack();
      window.setTimeout(() => {
        audio.play().catch(() => {});
        isPlaying = true;
        renderToggle();
        if (expanded) renderPanel();
      }, 100);
    }

    audio.addEventListener('timeupdate', updateSeekUI);
    audio.addEventListener('loadedmetadata', updateSeekUI);
    audio.addEventListener('ended', () => changeTrack(1));

    toggleBtn.addEventListener('click', () => {
      expanded = !expanded;
      if (expanded) {
        panel.style.display = 'block';
        renderPanel();
        gsap.fromTo(
          panel,
          { opacity: 0, y: 16, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.25 }
        );
      } else {
        gsap.to(panel, {
          opacity: 0,
          y: 16,
          scale: 0.95,
          duration: 0.2,
          onComplete: () => {
            panel.style.display = 'none';
          },
        });
      }
    });

    loadTrack();
    renderToggle();

    return root;
  }

  return { render };
})();
