const photos = [
  // Tiles are arranged left to right across seven lanes.
  ['./assets/grid/grid-gotham-billboard.webp', 1.778],
  ['./assets/grid/grid-introduce-the-tool.webp', 1],
  ['./assets/grid/grid-ui-focus.webp', 16 / 9, './assets/grid/grid-ui-focus.mp4'],
  ['./assets/grid/grid-typetester-ai.webp', 16 / 9, './assets/grid/grid-typetester-ai.mp4'],
  ['./assets/grid/grid-monotype-connect-pro.webp', 16 / 9, './assets/grid/grid-monotype-connect-pro.mp4'],
  ['./assets/grid/grid-monotype-connect-graphic-rights.webp', 16 / 9],
  ['./assets/grid/grid-creative-characters-title.webp', 1, './assets/grid/grid-creative-characters-opener.mp4'],

  ['./assets/grid/grid-accessibility-webinar.webp', 1],
  ['./assets/grid/grid-creative-characters-ximena-collage.webp', 1, './assets/grid/grid-creative-characters-ximena-collage.mp4'],
  ['./assets/grid/grid-calling-all-type-billboard.webp', 1.8],
  ['./assets/grid/grid-font-licensing.webp', 16 / 9, './assets/grid/grid-font-licensing.mp4'],
  ['./assets/grid/grid-see-the-matches.webp', 1],
  ['./assets/grid/grid-monotype-more-choice.webp', 16 / 9],
  ['./assets/grid/grid-upload-a-photo.webp', 1],

  ['./assets/grid/grid-monotype-exhibition-stand.webp', 3 / 4],
  ['./assets/grid/grid-monotype-welcome-booth.webp', 3 / 4],
  ['./assets/grid/grid-monotype-tech-talks.webp', 1280 / 855],
  null,
  ['./assets/grid/grid-barcelona-design-week-print.webp', 1280 / 851],
  ['./assets/grid/grid-monotype-event-display.webp', 4 / 3],
  null,

  ['./assets/grid/grid-gotham-poster-wall.webp', 1.778],
  ['./assets/grid/grid-french-market-ad.webp', 1],
  ['./assets/grid/grid-find-fonts-faster.webp', 16 / 9, './assets/grid/grid-find-fonts-faster.mp4'],
  ['./assets/grid/grid-monotype-type-collection.webp', 16 / 9],
  ['./assets/grid/grid-vextor-watch-dial.webp', 1.25],
  ['./assets/grid/grid-gotham-t-shirt.webp', 1.778],
  ['./assets/grid/grid-word-reveal.webp', 1, './assets/grid/grid-word-reveal.mp4'],

  null,
  ['./assets/grid/grid-monotype-collaborate-deliver.webp', 16 / 9],
  ['./assets/grid/grid-winter-cabin-motion.webp', 1, './assets/grid/grid-winter-cabin-motion.mp4'],
  ['./assets/grid/grid-monotype-design-teams.webp', 16 / 9, './assets/grid/grid-monotype-design-teams.mp4'],
  ['./assets/grid/grid-font-pairing-square.webp', 1, './assets/grid/grid-font-pairing-square.mp4'],
  ['./assets/grid/grid-idea-improvisation-theatre.webp', 1.8],
  ['./assets/grid/grid-monotype-enterprise-connector.webp', 2, './assets/grid/grid-monotype-enterprise-connector.mp4'],

  ['./assets/grid/grid-graffica-type.webp', 0.754],
  ['./assets/grid/grid-gotham-street-signs.webp', 1.778],
  ['./assets/grid/grid-webinar-banner.webp', 1.8],
  ['./assets/grid/grid-gotham-at-night.webp', 1.8],
  ['./assets/grid/grid-tall-small-type-posters.webp', 1.8],
  ['./assets/grid/grid-ad-post-07.webp', 1],
  ['./assets/grid/grid-font-pairing-wide.webp', 16 / 9, './assets/grid/grid-font-pairing-wide.mp4'],

  ['./assets/grid/grid-artwork.webp', 16 / 9, './assets/grid/grid-artwork.mp4'],
  ['./assets/grid/grid-ad-post-11.webp', 1],
  ['./assets/grid/grid-type-potential.webp', 16 / 9, './assets/grid/grid-type-potential.mp4'],
  ['./assets/grid/grid-monotype-blue-cap.webp', 1.8],
  ['./assets/grid/grid-vextor-watch-movement.webp', 1.25],
  ['./assets/grid/grid-idea-my-colorful-world.webp', 1.8],
  ['./assets/grid/grid-font-family-notebook.webp', 1.8],

  ['./assets/grid/grid-monotype-graphic-rights-keychain.webp', 16 / 9],
  ['./assets/grid/grid-helvet-display.webp', 1.333],
  ['./assets/grid/grid-type-collection-hero.webp', 16 / 9],
  null,
  ['./assets/grid/grid-object-brand-board.webp', 1.5],
  ['./assets/grid/grid-playhaus-hero.webp', 16 / 9],
  ['./assets/grid/grid-monotype-fonts-smartwatch.webp', 16 / 9],

  ['./assets/grid/grid-playhaus-2.webp', 0.645],
  ['./assets/grid/grid-vextor-watch-lifestyle.webp', 1.25],
  ['./assets/grid/grid-first-draft.webp', 16 / 9],
  ['./assets/grid/grid-vextor-watch-strap.webp', 1.5],
  ['./assets/grid/grid-open-house-flyer-03.webp', 1],
  ['./assets/grid/grid-storytellers-huddle.webp', 1],
  ['./assets/grid/grid-ad-post-06-copy-5.webp', 1],

  ['./assets/grid/grid-vextor-box-and-watch.webp', 1.25],
  ['./assets/grid/grid-vextor-identity.webp', 1.5],
  ['./assets/grid/grid-gotham-04-02.webp', 0.8],
  ['./assets/grid/grid-ad-post-12.webp', 1],
  ['./assets/grid/grid-vextor-campaign-board.webp', 1.5],
];
let seed = 17;
const rand = () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};
const collage = document.querySelector('.collage');

function updateGridMediaFit(media) {
  const sourceWidth = media.naturalWidth ?? media.videoWidth;
  const sourceHeight = media.naturalHeight ?? media.videoHeight;
  const { clientWidth, clientHeight } = media;
  const fittedWidth = sourceHeight ? clientHeight * sourceWidth / sourceHeight : clientWidth;
  const hasSideSpace = clientHeight > 0 && fittedWidth < clientWidth - 1;
  media.classList.toggle('has-side-space', hasSideSpace);
}

const gridMediaSizes = new ResizeObserver(entries => {
  for (const { target } of entries) updateGridMediaFit(target);
});

const gridImages = new IntersectionObserver((entries, observer) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    target.src = target.dataset.src;
    observer.unobserve(target);
  }
}, { rootMargin: '100px 0px' });

const columnCount = 7;
for (let column = 0; column < columnCount; column++) {
  const lane = document.createElement('div');
  lane.className = 'lane';
  lane.style.setProperty('--lane-offset', `${Math.round(rand() * 42 - 21)}px`);

  for (let index = column; index < photos.length; index += columnCount) {
    const tile = photos[index];
    if (!tile) continue;
    const [imagePath, ratio, videoPath] = tile;
    const row = Math.floor(index / columnCount);
    const card = document.createElement('article');
    card.className = 'card';
    card.style.aspectRatio = ratio;
    card.style.setProperty('--delay', `${column * 40 + row * 45}ms`);

    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.dataset.src = imagePath;
    image.addEventListener('load', () => updateGridMediaFit(image));
    card.append(image);
    gridImages.observe(image);
    gridMediaSizes.observe(image);

    if (videoPath) {
      const clip = document.createElement('video');
      clip.muted = true;
      clip.loop = true;
      clip.playsInline = true;
      clip.preload = 'none';
      clip.dataset.src = videoPath;
      clip.addEventListener('loadedmetadata', () => updateGridMediaFit(clip));
      clip.addEventListener('playing', () => clip.classList.add('has-playing-video'));
      for (const event of ['pause', 'waiting', 'error', 'emptied']) {
        clip.addEventListener(event, () => clip.classList.remove('has-playing-video'));
      }
      card.append(clip);
      gridMediaSizes.observe(clip);
    }
    lane.append(card);
  }
  collage.append(lane);
}
const lanes = [...collage.children];
const gridClips = [...collage.querySelectorAll('video')];
const visibleGridClips = new Set();
const hero = document.querySelector('.animated-grid');
const allowMotion = matchMedia('(prefers-reduced-motion: no-preference)');
const toggle = hero.querySelector('.motion-toggle');
const motionIcon = toggle.querySelector('.portfolio-icon');
const motionLabel = toggle.querySelector('.motion-toggle__label');
let paused = false;
let gridVisible = false;
let gridReadyForVideo = false;
let gridRevealing = false;
let driftFrame = 0;
let pendingClipStart = 0;
const maxPlayingClips = 2;

function requestDrift() {
  if (!driftFrame && gridVisible && !gridRevealing && !paused && allowMotion.matches) {
    driftFrame = requestAnimationFrame(drift);
  }
}

function drift(now) {
  driftFrame = 0;
  if (!gridVisible || gridRevealing || paused || !allowMotion.matches) return;
  const time = now / 1000;
  lanes.forEach((lane, index) => {
    lane.style.setProperty('--drift-x', `${Math.sin(time * .22 + index * .72) * 12}px`);
    lane.style.setProperty('--drift-y', `${Math.cos(time * .31 + index * .72) * 18}px`);
  });
  requestDrift();
}

function syncGridClips() {
  clearTimeout(pendingClipStart);
  const selected = gridReadyForVideo && !gridRevealing && allowMotion.matches
    ? [...visibleGridClips].slice(0, maxPlayingClips)
    : [];
  const canPlay = !paused && !document.hidden;
  for (const clip of gridClips) {
    if (!clip.hasAttribute('src')) continue;
    if (selected.includes(clip)) {
      if (!canPlay) clip.pause();
      continue;
    }
    clip.classList.remove('has-playing-video');
    clip.removeAttribute('src');
    clip.load();
  }

  const clipsToStart = canPlay ? selected.filter(clip => clip.paused) : [];
  if (!clipsToStart.length) return;
  // Let scrolling settle before fetching newly visible video.
  pendingClipStart = setTimeout(() => {
    for (const clip of clipsToStart) {
      if (!clip.hasAttribute('src')) clip.src = clip.dataset.src;
      clip.play().catch(() => {});
    }
  }, 180);
}

const clipVisibility = .6;
const clipObserver = new IntersectionObserver(entries => {
  for (const { target, intersectionRatio } of entries) {
    if (intersectionRatio >= clipVisibility) visibleGridClips.add(target);
    else visibleGridClips.delete(target);
  }
  syncGridClips();
}, { threshold: clipVisibility });
gridClips.forEach(clip => clipObserver.observe(clip));

const gridVideoVisibility = .55;
new IntersectionObserver(([entry]) => {
  gridVisible = entry.isIntersecting;
  gridReadyForVideo = entry.intersectionRatio >= gridVideoVisibility;
  requestDrift();
  syncGridClips();
}, { threshold: [0, gridVideoVisibility] }).observe(hero);
document.addEventListener('visibilitychange', syncGridClips);
allowMotion.addEventListener('change', () => {
  requestDrift();
  syncGridClips();
});
toggle.addEventListener('click', () => {
  paused = !paused;
  document.body.classList.toggle('paused', paused);
  motionIcon.classList.toggle('portfolio-icon--play', paused);
  motionIcon.classList.toggle('portfolio-icon--pause', !paused);
  motionLabel.textContent = paused ? 'Play motion' : 'Pause motion';
  requestDrift();
  syncGridClips();
});
const clampProgress = progress => Math.max(0, Math.min(1, progress));

const gridArt = collage.parentElement;
let lastPointerX;
let railOffset = 0;

gridArt.addEventListener('pointerleave', () => { lastPointerX = undefined; });
gridArt.addEventListener('pointermove', event => {
  const previousX = lastPointerX;
  lastPointerX = event.pointerType === 'mouse' ? event.clientX : undefined;
  if (previousX === undefined || lastPointerX === undefined || paused || gridRevealing || !allowMotion.matches) return;

  const width = gridArt.clientWidth;
  const travel = Math.max(0, collage.offsetWidth - width);
  if (!width) return;

  const delta = lastPointerX - previousX;
  railOffset = Math.max(0, Math.min(travel, railOffset + delta * travel / width));
  document.documentElement.style.setProperty('--rail-x', `${-railOffset}px`);
});
if (CSS.supports('position', 'sticky')) {
  const stage = hero.closest('.work-stage');
  const work = document.getElementById('work');
  const [first, , , , fifth] = lanes[0].children;
  let gridTravel = 0;
  let runway = 0;
  let revealDistance = 0;

  document.documentElement.classList.add('has-scroll-grid');

  function updateStage() {
    const distance = -stage.getBoundingClientRect().top;
    const progress = runway ? clampProgress(distance / runway) : 0;
    const reveal = allowMotion.matches && revealDistance
      ? clampProgress((distance - runway) / revealDistance)
      : 0;
    const gridExitEnd = .5;
    const workSlideEnd = .9;
    const gridExit = clampProgress(reveal / gridExitEnd);
    const workEntry = clampProgress((reveal - gridExitEnd) / (workSlideEnd - gridExitEnd));
    collage.style.setProperty('--grid-scroll-y', `${-gridTravel * progress}px`);
    stage.style.setProperty('--grid-exit', gridExit);
    stage.classList.toggle('is-grid-revealed', gridExit === 1);
    work.style.setProperty('--work-entry', workEntry);
    work.style.setProperty('--work-slide', 1 - workEntry);
    work.classList.toggle('is-work-waiting', workEntry === 0);

    const revealing = reveal > 0;
    if (revealing !== gridRevealing) {
      gridRevealing = revealing;
      stage.classList.toggle('is-grid-revealing', revealing);
      requestDrift();
      syncGridClips();
    }
  }

  function measureRunway() {
    const viewport = hero.clientHeight;
    const fiveCardHeight = fifth.offsetTop + fifth.offsetHeight - first.offsetTop;
    const shortestLane = Math.min(...lanes.map(lane => {
      const last = lane.lastElementChild;
      return last.offsetTop + last.offsetHeight;
    }));
    gridTravel = Math.min(fiveCardHeight, Math.max(0, shortestLane - viewport));
    runway = Math.min(gridTravel, viewport * .85);
    stage.style.setProperty('--grid-runway', `${runway}px`);
    const anchorClearance = parseFloat(getComputedStyle(work).scrollMarginTop) || 0;
    revealDistance = Math.max(0, stage.offsetHeight - viewport - runway - anchorClearance);
    updateStage();
  }

  window.addEventListener('scroll', updateStage, { passive: true });
  new ResizeObserver(measureRunway).observe(hero);
  allowMotion.addEventListener('change', measureRunway);
  measureRunway();
}
