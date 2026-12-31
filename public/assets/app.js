'use strict';
const root = document.documentElement;
const theme = document.querySelector('.theme-switch');
const meta = document.querySelector('meta[name=theme-color]');
function updateTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.querySelector('.theme-icon').textContent = dark ? '☼' : '☾';
  theme.setAttribute('aria-pressed', String(dark));
  meta.content = dark ? '#161e21' : '#f7f5f0';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('maspic-theme', root.dataset.theme); } catch {}
  updateTheme();
});
updateTheme();
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
function closeMenu() { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
toggle.addEventListener('click', () => { const opened = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(opened)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if(e.key==='Escape') closeMenu(); });
document.addEventListener('click', e => { if (!e.target.closest('.header-inner')) closeMenu(); });
document.querySelector('.print-button').addEventListener('click', () => window.print());
if ('IntersectionObserver' in window) {
  const navLinks = [...nav.querySelectorAll('a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if(active) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin:'-20% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));
}
