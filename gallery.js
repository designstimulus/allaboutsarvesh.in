const deck = document.querySelector('.case-deck');
const controls = document.querySelector('.case-gallery-controls');
const previous = controls.querySelector('.case-gallery-controls__previous');
const next = controls.querySelector('.case-gallery-controls__next');
const position = controls.querySelector('.case-gallery-controls__position');
const openingCard = deck.firstElementChild;
const moreCard = deck.querySelector('.case-card--more');
const cardPanels = [...deck.querySelectorAll('.case-card__info')];
const projectCount = deck.children.length - 1;
const coverMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
let currentCard = openingCard;
let draggingCard;
let previewCard = null;
let galleryVisible = false;

function updateCoverPreview() {
  const nextPreview = galleryVisible && currentCard !== moreCard && coverMotion.matches &&
    !document.hidden && !document.body.classList.contains('paused') ? currentCard : null;
  if (nextPreview === previewCard) return;

  previewCard?.classList.remove('is-previewing');
  const previousVideo = previewCard?.querySelector('video[src]');
  if (previousVideo) {
    previousVideo.classList.remove('is-playing');
    previousVideo.removeAttribute('src');
    previousVideo.load();
  }
  previewCard = nextPreview;
  previewCard?.classList.add('is-previewing');

  const video = previewCard?.querySelector('video');
  if (!video) return;
  video.src = video.dataset.src;
  video.play().catch(() => {});
}

function centerCard(card, behavior = 'instant') {
  deck.scrollTo({
    left: card.offsetLeft + (card.offsetWidth - deck.clientWidth) / 2,
    behavior,
  });
}

function updateCurrentCard() {
  const cards = [...deck.children];
  const center = deck.scrollLeft + deck.clientWidth / 2;

  let closestDistance = Infinity;
  for (const card of cards) {
    const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
    if (distance < closestDistance) {
      currentCard = card;
      closestDistance = distance;
    }
  }

  deck.querySelector('.is-current')?.classList.remove('is-current');
  currentCard.classList.add('is-current');
  const index = cards.indexOf(currentCard);
  const label = currentCard === moreCard ? 'More' : `${index + 1} of ${projectCount}`;
  if (position.textContent !== label) position.textContent = label;
  previous.setAttribute('aria-disabled', String(index === 0));
  next.setAttribute('aria-disabled', String(index === cards.length - 1));
  updateCoverPreview();
}

function browse(card) {
  if (!card) return;
  centerCard(card);
  updateCurrentCard();
}

previous.addEventListener('click', () => browse(currentCard.previousElementSibling));
next.addEventListener('click', () => browse(currentCard.nextElementSibling));
moreCard.addEventListener('toggle', () => {
  if (moreCard.open) browse(moreCard);
});
deck.addEventListener('scroll', updateCurrentCard, { passive: true });
new ResizeObserver(() => browse(currentCard)).observe(deck);

deck.addEventListener('focusin', event => {
  const card = event.target.closest('.case-card');
  if (card && event.target.matches(':focus-visible')) browse(card);
});

deck.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const card = event.target.closest('.case-card');
  if (!card) return;
  const neighbor = event.key === 'ArrowLeft' ? card.previousElementSibling : card.nextElementSibling;
  if (!neighbor) return;
  event.preventDefault();
  neighbor.querySelector('a, summary').focus({ preventScroll: true });
});

for (const card of deck.querySelectorAll('.case-card:not(.case-card--more)')) {
  card.draggable = true;
  const link = card.querySelector('.case-card__open');
  link.draggable = false;
  card.querySelector('img').draggable = false;

  card.addEventListener('dragstart', event => {
    draggingCard = card;
    card.classList.add('is-dragging');
    event.dataTransfer.setData('text/plain', link.href);
    event.dataTransfer.effectAllowed = 'move';
  });
  card.addEventListener('dragend', () => {
    card.classList.remove('is-dragging');
    deck.querySelector('.is-drop-target')?.classList.remove('is-drop-target');
    draggingCard = undefined;
  });
  card.addEventListener('dragover', event => {
    if (!draggingCard || draggingCard === card) return;
    event.preventDefault();
    card.classList.add('is-drop-target');
  });
  card.addEventListener('dragleave', event => {
    if (!card.contains(event.relatedTarget)) card.classList.remove('is-drop-target');
  });
  card.addEventListener('drop', event => {
    if (!draggingCard || draggingCard === card) return;
    event.preventDefault();
    card.classList.remove('is-drop-target');
    if (draggingCard.offsetLeft < card.offsetLeft) card.after(draggingCard);
    else card.before(draggingCard);
    browse(draggingCard);
  });
}

function equalizeCardPanels() {
  const heights = cardPanels.map(panel => {
    const { paddingBlockStart, paddingBlockEnd, rowGap } = getComputedStyle(panel);
    const items = [...panel.children];
    const contentHeight = items.reduce((sum, item) => sum + item.getBoundingClientRect().height, 0);
    return contentHeight + parseFloat(paddingBlockStart) + parseFloat(paddingBlockEnd) +
      parseFloat(rowGap) * (items.length - 1);
  });
  const panelHeight = `${Math.ceil(Math.max(...heights))}px`;
  if (deck.style.getPropertyValue('--case-info-height') !== panelHeight) {
    deck.style.setProperty('--case-info-height', panelHeight);
  }
}

const panelObserver = new ResizeObserver(equalizeCardPanels);
for (const panel of cardPanels) {
  for (const item of panel.children) panelObserver.observe(item);
}
equalizeCardPanels();
controls.hidden = false;
browse(openingCard);

for (const video of deck.querySelectorAll('.case-card__art video')) {
  video.addEventListener('playing', () => {
    video.classList.toggle('is-playing', !video.paused && previewCard?.contains(video));
  });
  video.addEventListener('pause', () => video.classList.remove('is-playing'));
  video.addEventListener('ended', () => video.classList.remove('is-playing'));
}

new IntersectionObserver(([entry]) => {
  galleryVisible = entry.intersectionRatio >= .5;
  updateCoverPreview();
}, { threshold: .5 }).observe(deck);
coverMotion.addEventListener('change', updateCoverPreview);
document.addEventListener('visibilitychange', updateCoverPreview);
document.querySelector('.motion-toggle').addEventListener('click', updateCoverPreview);

if (location.hash === '#work') {
  requestAnimationFrame(() => document.querySelector('#work').scrollIntoView({ behavior: 'instant' }));
}
