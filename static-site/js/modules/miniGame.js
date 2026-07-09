/* global gsap, Common, Confetti, SiteData */

const MiniGame = (() => {
  const GOAL = 15;
  const GAME_DURATION = 22;
  const hueColor = { rose: '#c98b96', gold: '#d4af6a', lavender: '#a98fd2' };
  let uid = 0;

  function render(onWin) {
    const content = SiteData.content;
    const section = document.createElement('section');
    section.className = 'game-section';

    section.appendChild(Common.createSectionHeading({ heading: content.game.heading, subheading: content.game.subheading }));

    const wrap = document.createElement('div');
    wrap.className = 'game-frame-wrap';
    section.appendChild(wrap);

    const frame = document.createElement('div');
    frame.className = 'game-frame glass';
    wrap.appendChild(frame);

    const hud = document.createElement('div');
    hud.className = 'game-hud font-body';
    hud.innerHTML = `<span>❤️ <span class="score">0</span> / ${GOAL}</span><span>⏱ <span class="time">${GAME_DURATION}</span>s</span>`;
    frame.appendChild(hud);
    const scoreEl = hud.querySelector('.score');
    const timeEl = hud.querySelector('.time');

    const heartsLayer = document.createElement('div');
    frame.appendChild(heartsLayer);

    const overlayHost = document.createElement('div');
    frame.appendChild(overlayHost);

    let status = 'idle';
    let score = 0;
    let timeLeft = GAME_DURATION;
    let spawnTimer = null;
    let countdownTimer = null;
    let wonNotified = false;

    function stopAll() {
      if (spawnTimer) window.clearInterval(spawnTimer);
      if (countdownTimer) window.clearInterval(countdownTimer);
      spawnTimer = null;
      countdownTimer = null;
    }

    function renderIdle() {
      overlayHost.innerHTML = '';
      const el = document.createElement('div');
      el.className = 'game-overlay';
      el.innerHTML = `<p class="instructions font-body">${content.game.instructions}</p>`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'game-btn font-body';
      btn.textContent = 'Start Game';
      btn.addEventListener('click', startGame);
      el.appendChild(btn);
      overlayHost.appendChild(el);
    }

    function renderWon() {
      overlayHost.innerHTML = '';
      const el = document.createElement('div');
      el.className = 'game-overlay game-overlay--won glass-dark';
      el.style.opacity = '0';
      el.innerHTML = `<p class="font-script">${content.game.winMessage}</p>`;
      overlayHost.appendChild(el);
      gsap.to(el, { opacity: 1, duration: 0.4 });
    }

    function renderLost() {
      overlayHost.innerHTML = '';
      const el = document.createElement('div');
      el.className = 'game-overlay game-overlay--lost glass-dark';
      el.style.opacity = '0';
      el.innerHTML = `<p class="message font-body">${content.game.loseMessage}</p>`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'game-btn font-body';
      btn.textContent = 'Try Again';
      btn.addEventListener('click', startGame);
      el.appendChild(btn);
      overlayHost.appendChild(el);
      gsap.to(el, { opacity: 1, duration: 0.4 });
    }

    function startGame() {
      score = 0;
      timeLeft = GAME_DURATION;
      wonNotified = false;
      status = 'playing';
      heartsLayer.innerHTML = '';
      scoreEl.textContent = '0';
      timeEl.textContent = String(GAME_DURATION);
      overlayHost.innerHTML = '';
      stopAll();

      spawnTimer = window.setInterval(spawnHeart, 650);
      countdownTimer = window.setInterval(() => {
        timeLeft -= 1;
        timeEl.textContent = String(Math.max(timeLeft, 0));
        if (timeLeft <= 0) {
          window.clearInterval(countdownTimer);
          countdownTimer = null;
          finish();
        }
      }, 1000);
    }

    function spawnHeart() {
      const hues = ['rose', 'gold', 'lavender'];
      const hue = hues[Math.floor(Math.random() * hues.length)];
      const left = 6 + Math.random() * 86;
      const size = 26 + Math.random() * 18;
      const duration = 3.2 + Math.random() * 2;
      const id = uid++;

      const heart = document.createElement('button');
      heart.type = 'button';
      heart.setAttribute('aria-label', 'Catch heart');
      heart.className = 'game-heart-btn';
      heart.textContent = '❤';
      heart.style.left = `${left}%`;
      heart.style.fontSize = `${size}px`;
      heart.style.color = hueColor[hue];
      heart.dataset.id = id;
      heartsLayer.appendChild(heart);

      gsap.to(heart, { bottom: '105%', opacity: 1, duration, ease: 'none' });

      heart.addEventListener('click', () => catchHeart(heart));

      window.setTimeout(() => {
        if (heart.isConnected) heart.remove();
      }, duration * 1000);
    }

    function catchHeart(heart) {
      if (!heart.isConnected) return;
      gsap.to(heart, {
        opacity: 0,
        scale: 1.4,
        duration: 0.2,
        onComplete: () => heart.remove(),
      });
      score += 1;
      scoreEl.textContent = String(score);

      if (status === 'playing' && score >= GOAL && !wonNotified) {
        wonNotified = true;
        stopAll();
        status = 'won';
        Confetti.burst({ particleCount: 100, spread: 90, origin: { y: 0.5 } });
        renderWon();
        onWin();
      }
    }

    function finish() {
      stopAll();
      status = score >= GOAL ? 'won' : 'lost';
      if (status === 'won') {
        if (!wonNotified) {
          wonNotified = true;
          Confetti.burst({ particleCount: 100, spread: 90, origin: { y: 0.5 } });
          onWin();
        }
        renderWon();
      } else {
        renderLost();
      }
    }

    renderIdle();
    return section;
  }

  return { render };
})();
