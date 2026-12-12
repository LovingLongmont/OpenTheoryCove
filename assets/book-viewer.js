(() => {
 const dlg=document.createElement('dialog');
 dlg.className='book-dialog';
 dlg.setAttribute('aria-label','Book preview');
 dlg.innerHTML='<header><strong></strong><button type="button">Close ×</button></header><div class="zoom"><img alt=""></div><nav aria-label="Preview controls"><button>Previous</button><button>Zoom in</button><button>Next</button></nav><div aria-live="polite"></div>';
 document.body.append(dlg);
 const [close,prev,zoom,next]=dlg.querySelectorAll('button'), frame=dlg.querySelector('.zoom'), photo=dlg.querySelector('img');
 let pages=[], index=0, title='';
 function enlarge(on){
   frame.classList.toggle('big',on);
   zoom.textContent=on?'Zoom out':'Zoom in';
   frame.scrollTo(0,0);
 }
 function show(i){
   index=(i+pages.length)%pages.length;
   enlarge(false);
   const page=pages[index];
   dlg.querySelector('strong').textContent=title;
   photo.alt=page.alt;
   photo.src=page.src;
   dlg.lastElementChild.textContent=(index+1)+' / '+pages.length+' · '+page.alt;
 }
 function open(name,items,i){
   pages=items;title=name;show(i);dlg.showModal();
 }
 close.onclick=()=>dlg.close();
 prev.onclick=()=>show(index-1);
 next.onclick=()=>show(index+1);
 zoom.onclick=photo.onclick=()=>enlarge(!frame.classList.contains('big'));
 dlg.onkeydown=e=>{
   if(frame.classList.contains('big'))return;
   if(e.key==='ArrowRight')next.click();
   if(e.key==='ArrowLeft')prev.click();
 };
 dlg.onclick=e=>{if(e.target===dlg && !dlg.matches(':hover'))dlg.close()};
 document.querySelectorAll('[data-pages]').forEach(button=>{
   const card=button.closest('article'),cover=card.querySelector('img');
   const samples=button.dataset.pages.split(' ').map((src,i)=>({src,alt:'Interior sample '+(i+1)}));
   button.hidden=false;
   button.onclick=()=>open(card.querySelector('h2').textContent,[cover,...samples],1);
 });
 const trigger=document.querySelector('.open-book');
 if(!trigger)return;
 const items=[...document.querySelectorAll('.product-gallery img,.asin-look-inside-grid img,.look-spread img')];
 const name=document.querySelector('main h1').textContent;
 trigger.hidden=false;
 trigger.onclick=()=>open(name,items,items.findIndex(img=>!img.closest('.product-gallery')));
 items.forEach((img,i)=>{
   if(img.closest('a'))return;
   img.tabIndex=0;img.setAttribute('role','button');img.style.cursor='zoom-in';
   img.setAttribute('aria-label','Enlarge '+img.alt);
   img.onclick=()=>open(name,items,i);
   img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}};
 });
})();
