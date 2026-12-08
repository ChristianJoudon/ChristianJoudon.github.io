'use strict';

const form = document.querySelector('[data-filter]');
const query = form.querySelector('[data-query]');
const group = form.querySelector('[data-group-select]');
const result = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
const normalize = text => text.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const projects = [...document.querySelectorAll('[data-project]')].map(card => ({card, text: normalize(card.textContent)}));

function update() {
  const words = normalize(query.value).split(/\s+/u).filter(Boolean);
  let visible = 0;
  for (const {card, text} of projects) {
    const match = (!group.value || group.value === card.dataset.group) && words.every(word => text.includes(word));
    card.hidden = !match;
    if (match) visible += 1;
  }
  result.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
  empty.hidden = visible !== 0;
}

form.hidden = false;
query.addEventListener('input', update);
group.addEventListener('change', update);
form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.querySelector('[data-clear]').addEventListener('click', () => { form.reset(); update(); query.focus(); });
