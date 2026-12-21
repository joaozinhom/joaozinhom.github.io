(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scriptEl =
    document.currentScript || document.querySelector('script[data-sprites-base]');
  const base = (scriptEl && scriptEl.dataset.spritesBase) || 'sprites/';

  const SPRITES = [
    '01-cowboy-bebop.svg',
    '02-rick-and-morty.svg',
    '03a-hotline-miami-1.svg',
    '03b-hotline-miami-2-fans.svg',
    '03c-hotline-miami-2-cast.svg',
    '04-arthur-morgan.svg',
    '05-cyberpunk-edgerunners.svg',
    '06-the-beatles-abbey-road.svg',
    '07-fred-again.svg',
    '08-kanye-mirror-mask.svg',
    '09-layne-staley.svg',
    '10-tame-impala.svg',
    '11-linkin-park.svg',
    '12-red-hot-chili-peppers.svg',
    '13-lotr-fellowship.svg',
    '14-star-wars-vader-r2d2.svg',
    '15-dune-sandworm.svg',
    '16-calvin-and-hobbes.svg',
    '17-sherlock-holmes.svg',
    '18-batman-and-joker.svg',
    '19-helldiver.svg',
    '20-risk-of-rain-acrid.svg',
    '21-daft-punk.svg',
    '22-spider-man.svg',
    '23-marvin-hhgttg.svg',
    '24-httyd-hiccup-toothless.svg',
    '25-shrek.svg',
    '26-smoky-curtain.svg',
    '27-smiling-friends.svg',
  ];

  const SPEED_PX_PER_SEC = 55;
  const FIRST_DELAY_MS = 1500;
  const MIN_GAP_MS = 4000;
  const MAX_GAP_MS = 9000;

  let bag = [];
  let active = false;
  let timerId = null;

  function nextSprite() {
    if (bag.length === 0) {
      bag = SPRITES.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    return bag.pop();
  }

  function scheduleNext(delayMs) {
    clearTimeout(timerId);
    timerId = setTimeout(spawn, delayMs);
  }

  function randomGap() {
    return MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS);
  }

  let track = null;

  function ensureTrack() {
    if (track) return track;
    track = document.createElement('div');
    track.className = 'sprite-track';
    track.setAttribute('aria-hidden', 'true');
    document.body.appendChild(track);
    return track;
  }

  function spawn() {
    if (active || document.hidden) {
      scheduleNext(4000);
      return;
    }

    active = true;
    const container = ensureTrack();
    const walker = document.createElement('div');
    walker.className = 'sprite-walker';

    const img = document.createElement('img');
    img.src = base + nextSprite();
    img.alt = '';
    img.decoding = 'async';

    const leftToRight = Math.random() < 0.5;
    if (!leftToRight) {
      img.style.transform = 'scaleX(-1)';
    }

    walker.appendChild(img);
    container.appendChild(walker);

    let finished = false;
    const cleanup = () => {
      if (finished) return;
      finished = true;
      walker.remove();
      active = false;
      scheduleNext(randomGap());
    };

    const startWalk = () => {
      const vw = window.innerWidth;
      const w = Math.ceil(img.getBoundingClientRect().width) || 128;
      const startX = leftToRight ? -(w + 16) : vw + 16;
      const endX = leftToRight ? vw + 16 : -(w + 16);
      const distance = Math.abs(endX - startX);
      const durationSec = distance / SPEED_PX_PER_SEC;

      walker.style.transition = 'none';
      walker.style.transform = `translate3d(${startX}px, 0, 0)`;
      void walker.offsetWidth;

      walker.style.transition = `transform ${durationSec.toFixed(2)}s linear`;
      walker.style.transform = `translate3d(${endX}px, 0, 0)`;

      walker.addEventListener('transitionend', cleanup, { once: true });
      setTimeout(cleanup, Math.ceil(durationSec * 1000) + 1000);
    };

    img.addEventListener('load', startWalk, { once: true });
    img.addEventListener('error', cleanup, { once: true });
    if (img.complete && img.naturalWidth > 0) {
      startWalk();
    }
  }

  function init() {
    ensureTrack();
    scheduleNext(FIRST_DELAY_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
