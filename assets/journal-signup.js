const signup = document.getElementById('journal-signup-form');
const wantsLongmont = new URLSearchParams(window.location.search).get('download') === 'loving-longmont';

if (signup) {
  window.addEventListener('message', (event) => {
    if (event.origin !== 'https://tally.so' || event.source !== signup.contentWindow) return;
    let message = event.data;
    if (typeof message === 'string') {
      try { message = JSON.parse(message); } catch { return; }
    }
    if (message?.event !== 'Tally.FormSubmitted' || message.payload?.formId !== '2jAQAb') return;

    if (wantsLongmont && typeof window.gtag === 'function') {
      window.gtag('event', 'loving_longmont_signup', { form_id: '2jAQAb' });
    }
    window.location.assign(wantsLongmont ? 'journal-pages.html#loving-longmont-start-page' : 'journal-pages.html');
  });
}
