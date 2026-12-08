'use strict';

const sectionNav = document.querySelector('[data-section-nav]');
if (sectionNav) {
  const sections = [...sectionNav.querySelectorAll('a[href^="#"]')]
    .map(link => ({link, target: document.getElementById(decodeURIComponent(link.hash.slice(1)))}))
    .filter(entry => entry.target);
  const header = document.querySelector('.page-bar');
  let current;
  let frame;

  function updateCurrentSection() {
    frame = undefined;
    const threshold = header.getBoundingClientRect().bottom + 84;
    const active = sections.findLast(entry => entry.target.getBoundingClientRect().top <= threshold) || sections[0];
    if (active === current) return;
    current?.link.removeAttribute('aria-current');
    active?.link.setAttribute('aria-current', 'location');
    current = active;
  }

  function scheduleUpdate() {
    if (frame === undefined) frame = requestAnimationFrame(updateCurrentSection);
  }

  updateCurrentSection();
  addEventListener('scroll', scheduleUpdate, {passive: true});
  addEventListener('resize', scheduleUpdate);
  addEventListener('pageshow', scheduleUpdate);
}

function showResult(panel, {title, detail, tone = ''}) {
  panel.querySelector('strong').textContent = title;
  panel.querySelector('p').textContent = detail;
  panel.dataset.tone = tone;
}

const reservationDemo = document.querySelector('[data-reservation-demo]');
if (reservationDemo) {
  const panel = reservationDemo.querySelector('[data-result-panel]');
  reservationDemo.addEventListener('change', ({target}) => {
    const tones = {revised: 'saved', conflict: 'review'};
    showResult(panel, {title: target.dataset.result, detail: target.dataset.detail, tone: tones[target.value]});
  });
  reservationDemo.hidden = false;
}

const reconciliationDemo = document.querySelector('[data-reconciliation-demo]');
if (reconciliationDemo && typeof summarizeEvidence === 'function') {
  const inputs = reconciliationDemo.querySelector('form');
  const {reference, expected, observed} = inputs.elements;
  const panel = reconciliationDemo.querySelector('[data-result-panel]');
  const statuses = {
    Matched: {detail: 'One reference and two equal amounts.', tone: 'saved'},
    'Review ID': {detail: 'The same reference appears twice. Review the record match before using either amount.', tone: 'review'},
    'Review amount': {detail: 'The amounts differ. Keep the record open for review.', tone: 'review'}
  };

  function checkEvidence() {
    const row = {reference: reference.value, expectedCents: expected.valueAsNumber, observedCents: observed.valueAsNumber};
    const rows = reference.value === 'EX-1052' ? [row, {...row}] : [row];
    const [{status}] = summarizeEvidence(rows);
    showResult(panel, {title: status, ...statuses[status]});
  }

  inputs.addEventListener('submit', event => {
    event.preventDefault();
    checkEvidence();
  });
  inputs.addEventListener('input', () => showResult(panel, {title: 'Ready to check', detail: 'Run the check to review the current values.'}));
  checkEvidence();
  reconciliationDemo.hidden = false;
}
