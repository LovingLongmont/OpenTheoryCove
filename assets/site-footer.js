(() => {
  const footer = document.getElementById('otc-shared-footer');
  if (!footer) return;
  function updateYear() {
    const year = footer.querySelector('[data-otcf-year]');
    if (year) year.textContent = new Date().getFullYear();
  }
  updateYear();
  fetch('/assets/shared-footer.html', {cache:'no-cache'})
    .then(response => {
      if (!response.ok) throw Error('Footer unavailable');
      return response.text();
    })
    .then(markup => {
      if (!markup.includes('otcf-inner')) return;
      footer.innerHTML = markup;
      updateYear();
    }).catch(() => {}); // Retain the local navigation if offline.
})();

if(document.querySelector('main :is(.download-grid,.slovak-grid,.journal-interior,.journal-visuals,[id$="look-inside"],#printable-preview) img') && !document.querySelector('.gator-image-dialog,script[src*="book-viewer.js"]')){
 const viewer=document.createElement('script');
 viewer.src='/assets/journal-preview.js';
 document.head.append(viewer);
}
