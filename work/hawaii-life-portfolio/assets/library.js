'use strict';

if (navigator.pdfViewerEnabled !== false) {
  let activeLink;
  let activePanel;

  for (const link of document.querySelectorAll('[data-inline-pdf]')) {
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();

      const wasOpen = activeLink === link;
      activePanel?.remove();
      activeLink?.setAttribute('aria-expanded', 'false');
      activeLink = undefined;
      activePanel = undefined;
      if (wasOpen) return;

      const file = link.closest('.library-file');
      const frame = document.createElement('iframe');
      frame.title = file.querySelector('h3').textContent;
      frame.src = link.href;

      const newTab = document.createElement('a');
      newTab.href = link.href;
      newTab.target = '_blank';
      newTab.rel = 'noopener';
      newTab.textContent = 'Open PDF in a new tab';

      activePanel = document.createElement('div');
      activePanel.className = 'library-viewer';
      activePanel.append(newTab, frame);
      file.append(activePanel);

      activeLink = link;
      link.setAttribute('aria-expanded', 'true');
    });
  }
}
