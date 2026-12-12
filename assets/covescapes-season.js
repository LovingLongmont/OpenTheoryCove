(()=>{if(Date.now()<Date.parse("2026-12-26T00:00:00-07:00"))return;
document.querySelectorAll('img[data-regular]').forEach(img=>{
const src=img.dataset.regular,link=img.closest('a[data-cove-edition-preview]');
if(link)link.href=src;
img.src=src;
img.alt=img.alt.replace(" Christmas gift","");});
})();