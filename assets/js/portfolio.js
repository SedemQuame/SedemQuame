'use strict';

const root = document.documentElement;
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
const desktop = matchMedia('(min-width: 801px)');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#1b1b19' : '#faf9f6';
}

theme.hidden = false;
syncTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('sedem-theme', root.dataset.theme); } catch {}
});

function setMenu(open) {
  menu.hidden = desktop.matches;
  nav.hidden = !open && !desktop.matches;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

setMenu(false);
desktop.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(nav.hidden));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('.masthead').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const toggle = document.querySelector('#toggle-projects');
const more = document.querySelector('#other-projects');
toggle.hidden = false;
function setProjects(show) {
  more.hidden = !show;
  toggle.setAttribute('aria-expanded', String(show));
  toggle.querySelector('span').textContent = show ? 'Show fewer projects' : 'View all projects';
  document.querySelector('#projects-title').textContent = show ? 'All projects' : 'Selected projects';
}
const showAll = location.hash === '#projects' && new URLSearchParams(location.search).get('projects') === 'all';
setProjects(showAll || location.hash === '#other-projects');
toggle.addEventListener('click', () => {
  setProjects(more.hidden);
  document.querySelector('#projects').scrollIntoView({block: 'start'});
});
window.addEventListener('hashchange', () => {
  if (location.hash === '#other-projects') setProjects(true);
});

const clock = document.querySelector('#clock');
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Accra', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
function tick() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = localTime.format(now) + ' GMT';
}
tick();
setInterval(tick, 15000);
document.querySelector('#year').textContent = new Date().getFullYear();
