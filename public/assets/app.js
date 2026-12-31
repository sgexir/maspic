'use strict';
const root = document.documentElement;
const theme = document.querySelector('.theme-switch');
const meta = document.querySelector('meta[name=theme-color]');
function updateTheme() {
  const isLight = root.dataset.theme === 'light';
  theme.querySelector('.theme-icon').textContent = isLight ? '☾' : '☼';
  theme.setAttribute('aria-pressed', String(isLight));
  meta.content = isLight ? '#f4f4ef' : '#111312';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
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
document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => {
  const dialog = document.getElementById(button.dataset.dialog);
  if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
});
document.querySelector('.print-button').addEventListener('click', () => window.print());
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = document.querySelectorAll('.reveal');
  root.classList.add('js');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .08 });
  reveal.forEach(el => observer.observe(el));
}
if ('IntersectionObserver' in window) {
  const navLinks = [...nav.querySelectorAll('a')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id)); });
  }, { rootMargin:'-20% 0px -55% 0px' });
  sections.forEach(section => activeObserver.observe(section));
}
