const navigation = document.querySelector('.portfolio-nav');
const menuToggle = navigation.querySelector('.portfolio-nav__toggle');
const compactLayout = window.matchMedia('(max-width: 600px)');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
}

function isMenuOpen() {
  return menuToggle.getAttribute('aria-expanded') === 'true';
}

menuToggle.hidden = false;
menuToggle.addEventListener('click', () => setMenuOpen(!isMenuOpen()));
compactLayout.addEventListener('change', () => setMenuOpen(false));

document.addEventListener('click', event => {
  if (!isMenuOpen()) return;
  if (!navigation.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('focusin', event => {
  if (!navigation.contains(event.target)) setMenuOpen(false);
});

navigation.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !isMenuOpen()) return;
  setMenuOpen(false);
  menuToggle.focus();
});

const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]:not([href="#top"])')];
const sections = sectionLinks.map(link => document.querySelector(link.getAttribute('href')));
let activeSection = -1;
let updateScheduled = false;

function updateActiveSection() {
  updateScheduled = false;
  const readingLine = window.innerHeight * .25;
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const nextSection = atPageEnd
    ? sections.length - 1
    : sections.findLastIndex(section => section.getBoundingClientRect().top <= readingLine);

  if (nextSection === activeSection) return;
  sectionLinks[activeSection]?.removeAttribute('aria-current');
  sectionLinks[nextSection]?.setAttribute('aria-current', 'location');
  activeSection = nextSection;
}

function scheduleActiveSectionUpdate() {
  if (updateScheduled) return;
  updateScheduled = true;
  requestAnimationFrame(updateActiveSection);
}

window.addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true });
window.addEventListener('resize', scheduleActiveSectionUpdate);
scheduleActiveSectionUpdate();
