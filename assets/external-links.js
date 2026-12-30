/* Site rule: external HTTP(S) links open in a new tab; internal navigation remains unchanged. */
(() => {
  const host = value => value.toLowerCase().replace(/^www\./, '');
  const external = anchor => {
    const raw = anchor.getAttribute('href');
    if (!raw || raw.startsWith('#')) return false;
    try {
      const url = new URL(raw, document.baseURI);
      if (!['http:', 'https:'].includes(url.protocol)) return false;
      if (host(url.hostname) !== host(location.hostname)) return true;
      const base = document.currentScript?.dataset.siteBase || "/";
      return base !== '/' && url.pathname !== base.replace(/\/$/, '') && !url.pathname.startsWith(base);
    } catch { return false; }
  };
  function update(a) {
    if (!external(a)) return;
    if (a.target !== '_blank') a.target = '_blank';
    const rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
    if (!rel.some(x => x.toLowerCase() === 'noopener')) a.setAttribute('rel', [...rel, 'noopener'].join(' '));
  }
  function scan(root) {
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.matches?.('a[href]')) update(root);
    root.querySelectorAll?.('a[href]').forEach(update);
  }
  scan(document);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') { if (record.target.matches?.('a[href]')) update(record.target); }
      else for (const node of record.addedNodes) scan(node);
    }
  }).observe(document.documentElement, { subtree:true, childList:true, attributes:true, attributeFilter:['href'] });
  document.addEventListener('click', event => {
    const anchor = event.target.closest?.('a[href]');
    if (anchor) update(anchor);
  }, true);
})();


/* Site-wide visual preference: omit decorative arrows from labelled links.
   Preserve standalone arrow navigation, disclosure controls, stars, and link destinations. */
(() => {
  const arrow = '[←↑→↓↔↕↖↗↘↙↩↪⇐⇒⇧⇩⟵⟶⟷⤴⤵➔➜➝➞➟➠➤➥➦➧➨➩➪➫➬➭➮➯➱➲➳➵➸➺➻➼➽➾‹›«»❮❯❬❭▸►◂◀]';
  const any = new RegExp(arrow + '[\\uFE0E\\uFE0F]?', 'gu');
  const start = new RegExp('^\\s*(?:' + arrow + '[\\uFE0E\\uFE0F]?\\s*)+', 'u');
  const end = new RegExp('(?:\\s*' + arrow + '[\\uFE0E\\uFE0F]?)+\\s*$', 'u');
  const only = new RegExp('^\\s*(?:' + arrow + '[\\uFE0E\\uFE0F]?\\s*)+$', 'u');
  const style = document.createElement('style');
  style.id = 'labelled-link-arrow-preference';
  style.textContent = '[data-link-arrow-before]::before,[data-link-arrow-after]::after{content:none!important;display:none!important}[data-link-arrow-decoration]{display:none!important}';
  document.head.appendChild(style);
  function removeDecorativeArrows(link) {
    if (!link.matches('a[href]') || link.matches('[aria-expanded],[role="button"],[role="tab"],[role="menuitemcheckbox"],[role="menuitemradio"]') || link.closest('[aria-roledescription="carousel"]')) return;
    // An arrow-only link may itself be a back/next control. Leave it intact.
    if (!/[\p{L}\p{N}]/u.test(link.textContent.replace(any, ''))) return;
    const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node; (node = walker.nextNode()); ) nodes.push(node);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,code,pre,[contenteditable=true]')) continue;
      const value = node.nodeValue;
      if (only.test(value)) {
        if (parent !== link && parent.children.length === 0 && only.test(parent.textContent) && parent.matches('span,i,b,em,strong,small')) {
          if (!parent.hasAttribute('data-link-arrow-decoration')) parent.setAttribute('data-link-arrow-decoration','');
          node.nodeValue = '';
        } else if (value) node.nodeValue = '';
      } else {
        const cleaned = value.replace(start,'').replace(end,'');
        if (value !== cleaned) node.nodeValue = cleaned;
      }
    }
    // CSS-generated arrow glyphs are removed selectively, not other pseudo-elements.
    for (const side of ['before','after']) {
      const attr = 'data-link-arrow-' + side;
      if (link.hasAttribute(attr)) continue;
      const content = getComputedStyle(link, '::' + side).content;
      const raw = content && content.replace(/^["']|["']$/g,'');
      if (raw && only.test(raw)) link.setAttribute(attr,'');
    }
  }
  function scan(root) {
    const el = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (el) {
      const parent = el.closest('a[href]');
      if (parent) removeDecorativeArrows(parent);
    }
    root.querySelectorAll?.('a[href]').forEach(removeDecorativeArrows);
  }
  function init() {
    scan(document);
    const pending = new Set();
    let frame = 0;
    const flush = () => {
      frame = 0;
      for (const root of pending) if (root.isConnected) scan(root);
      pending.clear();
    };
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') pending.add(record.target);
        else {
          if (record.target.closest?.('a[href]')) pending.add(record.target);
          for (const node of record.addedNodes) pending.add(node);
        }
      }
      if (pending.size && !frame) frame = requestAnimationFrame(flush);
    }).observe(document.body, {subtree:true, childList:true, characterData:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();


/* General search is network-wide; dedicated page/directory filters stay local. */
(() => {
  const endpoint='https://lovingcolorado.org/search.html';
  const selector='header form[role="search"], form.lln-search, header form.search, form#searchForm';
  const searchUrl=q=>endpoint+'?q='+encodeURIComponent(q.trim());
  function normalize(form){
    const input=form.querySelector('input[name="q"]');
    if(!input)return;
    form.action=endpoint; form.method='get';
    input.placeholder='Search all websites';
    const label=form.querySelector('label');
    if(label)label.textContent='Search all websites';
    input.setAttribute('aria-label','Search all websites');
  }
  function init(){document.querySelectorAll(selector).forEach(normalize)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  document.addEventListener('submit',e=>{
    const form=e.target;
    if(!form.matches?.(selector))return;
    const input=form.querySelector('input[name="q"]');
    if(!input)return;
    e.preventDefault();e.stopImmediatePropagation();
    location.assign(input.value.trim()?searchUrl(input.value):endpoint);
  },true);
  document.addEventListener('input',e=>{
    const input=e.target,form=input.closest?.(selector);
    if(!form||input.name!=='q')return;
    const out=form.querySelector('.results');if(!out)return;
    e.stopImmediatePropagation();out.replaceChildren();
    const q=input.value.trim();if(!q)return;
    const a=document.createElement('a');a.href=searchUrl(q);a.textContent='Search all websites for “'+q+'”';
    // A search submission is navigation, not an outbound result link.
    a.setAttribute('data-open-same-tab','');out.append(a);
  },true);
  if(location.hostname.replace(/^www\./,'')!=='lovingcolorado.org'&&/\/search\.html$/.test(location.pathname)){
    const q=new URLSearchParams(location.search).get('q');if(q?.trim())location.replace(searchUrl(q));
  }
})();
