'use strict';

const form = document.querySelector('[data-filter]');
const query = form.querySelector('[data-query]');
const groups = [...form.querySelectorAll('input[name="group"]')];
const result = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const normalize = text => text.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const projects = [...document.querySelectorAll('[data-project]')].map(card => ({
  card,
  text: normalize(card.textContent)
}));

function update() {
  const group = form.elements.group.value;
  const terms = normalize(query.value).split(/\s+/u).filter(Boolean);
  let visible = 0;

  for (const {card, text} of projects) {
    const match = (!group || group === card.dataset.group) && terms.every(term => text.includes(term));
    card.hidden = !match;
    if (match) visible += 1;
  }

  result.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
  empty.hidden = visible !== 0;

  const url = new URL(location.href);
  if (group) url.searchParams.set('group', group);
  else url.searchParams.delete('group');
  if (query.value.trim()) url.searchParams.set('q', query.value.trim());
  else url.searchParams.delete('q');
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}

const initial = new URLSearchParams(location.search);
query.value = (initial.get('q') || '').slice(0, query.maxLength);
const initialGroup = groups.find(option => option.value === initial.get('group'));
if (initialGroup) initialGroup.checked = true;

form.hidden = false;
update();
query.addEventListener('input', update);
for (const group of groups) group.addEventListener('change', update);
form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.querySelector('[data-clear]').addEventListener('click', () => {
  form.reset();
  update();
  query.focus();
});
