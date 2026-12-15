'use strict';
const portrait = document.querySelector('.portrait img');
if (portrait) {
  const hideBrokenPortrait = () => { portrait.hidden = true; };
  portrait.addEventListener('error', hideBrokenPortrait);
  if (portrait.complete && portrait.naturalWidth === 0) hideBrokenPortrait();
}
const filters = document.querySelector('.filters');
const projects = Array.from(document.querySelectorAll('[data-category]'));
const status = document.querySelector('#filter-status');
if (filters && projects.length) {
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !filters.contains(button)) return;
    const category = button.dataset.filter;
    filters.querySelectorAll('button').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    let shown = 0;
    projects.forEach((project) => {
      project.hidden = category !== 'all' && !project.dataset.category.split(' ').includes(category);
      if (!project.hidden) shown++;
    });
    if (status) status.textContent = `${shown} project${shown === 1 ? '' : 's'} shown.`;
  });
}
