'use strict';

const reader = document.querySelector('[data-artifact-reader]');
const picker = reader?.querySelector('[data-file-picker]');
if (picker) {
  const buttons = [...picker.querySelectorAll('[data-choose-page]')];
  const pages = [...reader.querySelectorAll('[data-artifact]')];
  const status = picker.querySelector('[data-file-count]');

  function selectPage(selected) {
    for (const [index, page] of pages.entries()) {
      const visible = index === selected;
      page.hidden = !visible;
      buttons[index].setAttribute('aria-pressed', String(visible));
    }
    status.textContent = `${selected + 1} of ${pages.length} excerpts`;
  }

  for (const [index, button] of buttons.entries()) {
    button.addEventListener('click', () => selectPage(index));
  }
  selectPage(0);
  picker.hidden = false;
}

for (const documentReader of document.querySelectorAll('[data-pdf-reader]')) {
  function mountPdf() {
    if (!documentReader.open || documentReader.querySelector('iframe')) return;
    if (navigator.pdfViewerEnabled === false) return;

    const openLink = documentReader.querySelector('[data-open-pdf]');
    const frame = document.createElement('iframe');
    frame.title = documentReader.querySelector('.document-title strong').textContent;
    frame.src = openLink.href;
    documentReader.querySelector('.document-body').append(frame);
  }

  documentReader.addEventListener('toggle', mountPdf);
  mountPdf();
}
