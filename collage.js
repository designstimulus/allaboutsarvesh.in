const photos = [
  // Tiles are arranged left to right across seven lanes.
  ['./shared/assets/selected-work/gotham-billboard.webp', 1.778],
  ['./shared/assets/video/what-the-fonts/introduce-the-tool.webp', 1],
  ['./shared/assets/video/monotype-motion/ui-focus.jpg', 16 / 9, './shared/assets/video/monotype-motion/ui-focus.mp4'],
  ['./shared/assets/home-grid/monotype-saas/typetester-ai.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/typetester-ai.mp4'],
  ['./shared/assets/home-grid/monotype-saas/monotype-connect-pro.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/monotype-connect-pro.mp4'],
  ['./shared/assets/home-grid/monotype-connect-graphic-rights.webp', 16 / 9],
  ['./shared/assets/selected-work/creative-characters-title.webp', 1, './shared/assets/video/creative-characters-opener.mp4'],

  ['./shared/assets/selected-work/accessibility-webinar.webp', 1],
  ['./shared/assets/video/creative-characters-ximena-collage.jpg', 1, './shared/assets/video/creative-characters-ximena-collage.mp4'],
  ['./shared/assets/home-grid/calling-all-type-billboard.webp', 1.8],
  ['./shared/assets/home-grid/monotype-saas/font-licensing.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/font-licensing.mp4'],
  ['./shared/assets/video/what-the-fonts/see-the-matches.webp', 1],
  ['./shared/assets/home-grid/monotype-more-choice.webp', 16 / 9],
  ['./shared/assets/video/what-the-fonts/upload-a-photo.webp', 1],

  ['./assets/grid/monotype-exhibition-stand.jpg', 3 / 4],
  ['./assets/grid/monotype-welcome-booth.jpg', 3 / 4],
  ['./assets/grid/monotype-tech-talks.jpg', 1280 / 855],
  null,
  ['./assets/grid/barcelona-design-week-print.jpg', 1280 / 851],
  ['./assets/grid/monotype-event-display.jpg', 4 / 3],
  null,

  ['./shared/assets/selected-work/gotham-poster-wall.webp', 1.778],
  ['./shared/assets/selected-work/french-market-ad.webp', 1],
  ['./shared/assets/home-grid/monotype-saas/find-fonts-faster.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/find-fonts-faster.mp4'],
  ['./shared/assets/home-grid/vextor-technical-visuals.webp', 1.8],
  ['./shared/assets/home-grid/vextor-watch-dial.webp', 1.25],
  ['./shared/assets/selected-work/gotham-t-shirt.webp', 1.778],
  ['./shared/assets/video/monotype-motion/word-reveal.jpg', 1, './shared/assets/video/monotype-motion/word-reveal.mp4'],

  null,
  ['./shared/assets/home-grid/monotype-collaborate-deliver.webp', 16 / 9],
  ['./shared/assets/home-grid/winter-cabin-motion.webp', 1, './shared/assets/home-grid/winter-cabin-motion.mp4'],
  ['./shared/assets/home-grid/monotype-saas/monotype-design-teams.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/monotype-design-teams.mp4'],
  ['./shared/assets/home-grid/monotype-saas/font-pairing-square.webp', 1, './shared/assets/home-grid/monotype-saas/font-pairing-square.mp4'],
  ['./shared/assets/home-grid/idea-improvisation-theatre.webp', 1.8],
  ['./shared/assets/home-grid/monotype-saas/monotype-enterprise-connector.webp', 2, './shared/assets/home-grid/monotype-saas/monotype-enterprise-connector.mp4'],

  ['./shared/assets/selected-work/graffica-type.webp', 0.754],
  ['./shared/assets/selected-work/gotham-street-signs.webp', 1.778],
  ['./shared/assets/selected-work/webinar-banner.webp', 1.8],
  ['./shared/assets/selected-work/gotham-at-night.webp', 1.8],
  ['./shared/assets/home-grid/tall-small-type-posters.webp', 1.8],
  ['./shared/assets/home-grid/ad-post-07.webp', 1],
  ['./shared/assets/home-grid/monotype-saas/font-pairing-wide.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/font-pairing-wide.mp4'],

  ['./shared/assets/video/monotype-motion/artwork.jpg', 16 / 9, './shared/assets/video/monotype-motion/artwork.mp4'],
  ['./shared/assets/home-grid/ad-post-11.webp', 1],
  ['./shared/assets/home-grid/monotype-saas/type-potential.webp', 16 / 9, './shared/assets/home-grid/monotype-saas/type-potential.mp4'],
  ['./shared/assets/home-grid/monotype-blue-cap.webp', 1.8],
  ['./shared/assets/home-grid/vextor-watch-movement.webp', 1.25],
  ['./shared/assets/home-grid/idea-my-colorful-world.webp', 1.8],
  ['./shared/assets/home-grid/font-family-notebook.webp', 1.8],

  ['./shared/assets/home-grid/monotype-graphic-rights-keychain.webp', 16 / 9],
  ['./shared/assets/home-grid/helvet-display.webp', 1.333],
  ['./shared/assets/selected-work/static-graphic-rights/type-collection-hero.webp', 16 / 9],
  null,
  ['./shared/assets/home-grid/object-brand-board.webp', 1.5],
  ['./shared/assets/home-grid/playhaus-hero.webp', 16 / 9],
  ['./shared/assets/home-grid/monotype-fonts-smartwatch.webp', 16 / 9],

  ['./shared/assets/home-grid/playhaus-2.webp', 0.645],
  ['./shared/assets/home-grid/vextor-watch-lifestyle.webp', 1.25],
  ['./shared/assets/selected-work/static-graphic-rights/first-draft.png', 16 / 9],
  ['./shared/assets/home-grid/vextor-watch-strap.webp', 1.5],
  ['./shared/assets/home-grid/open-house-flyer-03.webp', 1],
  ['./shared/assets/selected-work/after-school/flyer-covers/storytellers-huddle.webp', 1],
  ['./shared/assets/home-grid/ad-post-06-copy-5.webp', 1],

  ['./shared/assets/home-grid/vextor-box-and-watch.webp', 1.25],
  ['./shared/assets/home-grid/vextor-identity.webp', 1.5],
  ['./shared/assets/home-grid/gotham-04-02.webp', 0.8],
  ['./shared/assets/home-grid/ad-post-12.webp', 1],
  ['./shared/assets/home-grid/vextor-campaign-board.webp', 1.5],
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
const maxPlayingClips = 1;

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
    lane.style.setProperty('--drift-x', `${Math.sin(time * .16 + index * .72) * 3}px`);
    lane.style.setProperty('--drift-y', `${Math.cos(time * .22 + index * .72) * 5}px`);
  });
  requestDrift();
}

function syncGridClips() {
  clearTimeout(pendingClipStart);
  const canPlay = gridReadyForVideo && !gridRevealing && !document.hidden && !paused &&
    allowMotion.matches;
  const playing = canPlay ? [...visibleGridClips].slice(0, maxPlayingClips) : [];
  for (const clip of gridClips) {
    if (!playing.includes(clip) && !clip.paused) clip.pause();
  }
  const clipsToStart = playing.filter(clip => clip.paused);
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
