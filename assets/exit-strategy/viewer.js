// Full-size viewer for the app screens on the Exit Strategy page.
// Without this script each tile is a plain link to its image, so nothing breaks.
(function () {
  var dialog = document.getElementById('es-viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var title = dialog.querySelector('#es-viewer-title');
  var body = dialog.querySelector('.es-viewer-body');
  var img = document.createElement('img');
  body.appendChild(img);

  document.querySelectorAll('a.es-shot').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      var thumb = link.querySelector('img');
      title.textContent = link.getAttribute('data-title') || '';
      img.src = link.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      if (link.hasAttribute('data-wide')) dialog.setAttribute('data-wide', '');
      else dialog.removeAttribute('data-wide');
      dialog.showModal();
      body.scrollTop = 0;
    });
  });

  dialog.querySelector('.es-viewer-close').addEventListener('click', function () { dialog.close(); });
  // A click on the dimmed area around the viewer closes it.
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
})();
