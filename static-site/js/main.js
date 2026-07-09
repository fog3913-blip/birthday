/* global gsap, Common, LoadingScreen, Hero, LoveLetter, Gallery, Cake, MiniGame, MysteryGift, FinalCelebration, MusicPlayer */

(function main() {
  function buildApp() {
    Common.initScrollProgress();
    Common.initCursorTrail();
    Common.initThemeToggle();

    const main = document.createElement('main');
    main.appendChild(Hero.render());
    main.appendChild(LoveLetter.render());
    main.appendChild(Gallery.render());
    main.appendChild(Cake.render());
    main.appendChild(MiniGame.render(() => {}));
    main.appendChild(MysteryGift.render());
    main.appendChild(FinalCelebration.render());
    document.body.appendChild(main);

    document.body.appendChild(MusicPlayer.render());
  }

  document.addEventListener('DOMContentLoaded', () => {
    LoadingScreen.render(buildApp);
  });
})();
