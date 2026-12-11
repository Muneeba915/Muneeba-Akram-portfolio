// Small enhancements only. The site still works without JavaScript.
document.documentElement.classList.add('js');

// Mobile menu toggle
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('nav-menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Fade-in sections on scroll
const sections = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  sections.forEach(s => io.observe(s));
} else {
  sections.forEach(s => s.classList.add('is-visible'));
}

// Placeholder GitHub links do nothing until you add the real repository URL
document.querySelectorAll('a[aria-disabled="true"]').forEach(a =>
  a.addEventListener('click', e => e.preventDefault()));

// Contact form is design only (no backend)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('form-note').textContent =
    'This form is for design only and is not connected to a server. Please email me directly.';
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Skill category filter
const chips = document.querySelectorAll('.chip');
const skillCards = document.querySelectorAll('.skill');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
  chip.classList.add('is-active');
  chip.setAttribute('aria-pressed', 'true');
  const f = chip.dataset.filter;
  skillCards.forEach(card => { card.hidden = !(f === 'all' || card.dataset.cat === f); });
}));
