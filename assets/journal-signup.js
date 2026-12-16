const signup = document.getElementById('journal-signup-form');
const defaultLongmont = new URLSearchParams(window.location.search).get('download') === 'loving-longmont';

if (signup) {
  window.addEventListener('message', (event) => {
    if (event.origin !== 'https://tally.so' || event.source !== signup.contentWindow) return;
    let message = event.data;
    if (typeof message === 'string') {
      try { message = JSON.parse(message); } catch { return; }
    }
    if (message?.event !== 'Tally.FormSubmitted' || message.payload?.formId !== '2jAQAb') return;

    if(!window.otcGrantDownloadAccess?.()){alert("Please allow browser storage to access the downloads.");return;}
    const panel=signup.closest('#journal-signup');
    const wantsLongmont=panel?.dataset.category ? panel.dataset.category==='loving-longmont-start-page' : defaultLongmont;
    const selected=panel?.dataset.selected || '';
    const journalTarget=/^print-(0[1-9]|1[0-5])$/.test(selected)?'journal-pages.html#'+selected:'journal-pages.html';
    if (wantsLongmont && typeof window.gtag === 'function') {
      window.gtag('event', 'loving_longmont_signup', { form_id: '2jAQAb' });
    }
    window.location.assign(wantsLongmont ? 'journal-pages.html#loving-longmont-start-page' : journalTarget);
  });
}
