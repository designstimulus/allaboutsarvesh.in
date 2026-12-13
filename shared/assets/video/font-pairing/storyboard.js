const board = document.querySelector('[data-storyboard]');
const beatButtons = [...board.querySelectorAll('[data-beat]')];
const beatPanels = [...board.querySelectorAll('.beat')];
const status = board.querySelector('[data-beat-status]');

function showBeat(id) {
  for (const button of beatButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.beat === id));
  }
  for (const panel of beatPanels) {
    panel.hidden = panel.id !== id;
  }
}

showBeat(beatButtons[0].dataset.beat);
board.querySelector('.pairing-board__controls').hidden = false;
for (const button of beatButtons) {
  button.addEventListener('click', () => {
    showBeat(button.dataset.beat);
    status.textContent = button.textContent.trim();
  });
}

const motionClips = document.querySelectorAll('[data-motion-clip]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const clipObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || reducedMotion.matches) continue;
      const clip = entry.target;
      clipObserver.unobserve(clip);
      if (!clip.currentTime && clip.paused) clip.play().catch(() => {});
    }
  }, { threshold: .75 });
  motionClips.forEach(clip => clipObserver.observe(clip));
}
