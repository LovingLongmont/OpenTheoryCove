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
