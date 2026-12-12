// The HTML already contains the featured card. Respect real timestamps for later additions.
(() => {
 const spot=document.querySelector('.collection-spotlight');
 if (!spot) return;
 const cards=Array.from(document.querySelectorAll('.otc-shelf article[data-added]'))
   .filter(el=>Number.isFinite(Date.parse(el.dataset.added)))
   .sort((a,b)=>Date.parse(b.dataset.added)-Date.parse(a.dataset.added));
 const latest=cards[0];
 if (!latest || !latest.dataset.page || !latest.dataset.title || !latest.querySelector('img')) return;
 const link=spot.querySelector('a'), image=spot.querySelector('img');
 link.href=latest.dataset.page;
 image.src=latest.querySelector('img').src;
 image.alt=latest.querySelector('img').alt;
 spot.querySelector('h3').textContent=latest.dataset.title;
})();
