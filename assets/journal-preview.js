(()=>{
 if(document.querySelector('dialog.otc-pages'))return;
 const images=[...document.querySelectorAll('main :is(.download-grid,.slovak-grid,.journal-interior,.journal-visuals,[id$="look-inside"],#printable-preview) img')].filter(img=>!img.closest('dialog,button'));
 if(!images.length||!window.HTMLDialogElement)return;
 const style=document.createElement('style');
 style.textContent=`
 html:has(.otc-pages[open]){overflow:hidden}
 dialog.otc-pages{padding:12px;border:0;border-radius:12px;box-sizing:border-box;background:#faf6ec;color:#11333b;width:min(1100px,96vw);max-width:96vw;max-height:96dvh;margin:auto}
 .otc-pages::backdrop{background:#071d23df}
 .otc-pages .sheet{height:74vh;height:74dvh;overflow:auto;background:#eae5da}
 .otc-pages .sheet img{display:block;width:100%;height:100%;object-fit:contain;cursor:zoom-in}
 .otc-pages .sheet.expanded img{width:max(150%,1000px);height:auto;max-width:none;max-height:none;cursor:zoom-out}
 .otc-pages .tools{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin-top:10px}
 .otc-pages .tools button{background:#154d46;color:white;font:600 14px Arial;padding:10px;border:none;border-radius:7px;cursor:pointer}
 .otc-pages .tools button:focus-visible{outline:3px solid #bd7538}
 .otc-pages .caption{font:16px/1.3 Georgia;text-align:center;margin:0 0 8px;max-height:8dvh;overflow:auto}
 @media(max-height:550px),(max-width:380px){.otc-pages .sheet{height:58dvh}}
 `;
 document.head.append(style);
 const dlg=document.createElement('dialog');
 dlg.className='otc-pages';dlg.setAttribute('aria-label','Journal preview');
 dlg.innerHTML='<div class="caption" aria-live="polite"></div><div class="sheet"><img alt=""></div><div class="tools"><button type="button">Previous</button><button type="button">Zoom in</button><button type="button">Next</button><button type="button" autofocus>Close</button></div>';
 document.body.append(dlg);
 const [prev,zoom,next,close]=dlg.querySelectorAll('button'),sheet=dlg.querySelector('.sheet'),photo=sheet.firstChild;
 let index=0;
 function resize(big){
  sheet.classList.toggle('expanded',big);zoom.textContent=big?'Zoom out':'Zoom in';sheet.scrollTo(0,0);
 }
 function show(n){
  index=(n+images.length)%images.length;
  const img=images[index];photo.src=img.currentSrc||img.src;photo.alt=img.alt;
  dlg.firstChild.textContent=(index+1)+' / '+images.length+' · '+(img.closest('figure')?.querySelector('figcaption')?.textContent||img.alt);
  resize(false);
 }
 prev.hidden=next.hidden=images.length===1;
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
 close.onclick=()=>dlg.close();
 zoom.onclick=photo.onclick=()=>resize(!sheet.classList.contains('expanded'));
 dlg.onkeydown=e=>{if(!sheet.classList.contains('expanded')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}};
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 images.forEach((img,i)=>{
  const el=img.closest('a')||img;
  el.style.cursor=img.style.cursor='zoom-in';
  el.setAttribute('aria-haspopup','dialog');
  el.setAttribute('aria-label','Enlarge '+(img.alt||'journal preview '+(i+1)));
  if(el===img){el.tabIndex=0;el.setAttribute('role','button');el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}}
  el.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(i);dlg.showModal()});
 });
})();