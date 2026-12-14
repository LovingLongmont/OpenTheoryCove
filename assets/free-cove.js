(()=>{
 const root=document.querySelector('.free-cove');
 const categories=[...root.querySelectorAll('nav a')];
 const panels=categories.map(a=>document.getElementById(a.hash.slice(1)));
 const zip='loving-longmont-start-page';
 const form=root.querySelector('#journal-signup');
 const dialog=root.querySelector('dialog');
 let chosen='';
 function show(id){
   panels.forEach((panel,i)=>{
     panel.hidden=panel.id!==id;
     if(panel.hidden)panel.querySelector('video')?.pause();
     categories[i].setAttribute('aria-pressed',String(!panel.hidden));
     if(panel.hidden)categories[i].removeAttribute('aria-current');
     else categories[i].setAttribute('aria-current','true');
   });
   if(form)form.dataset.category=id;
 }
 function load(){
   const hash=location.hash.slice(1);
   const query=new URLSearchParams(location.search);
   const id=hash===zip||(!hash.match(/^(journal-pages|print-)/)&&query.get('download')==='loving-longmont')?zip:'journal-pages';
   show(id);
   if(hash && document.getElementById(hash)) document.getElementById(hash).scrollIntoView();
 }
 categories.forEach(a=>a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   chosen='';
   history.replaceState(null,'',location.pathname+a.hash);
   show(a.hash.slice(1));
 }));
 root.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{
   const img=button.querySelector('img');
   const full=dialog.querySelector('img');
   full.src=img.src;full.alt=img.alt;
   dialog.showModal();
 }));
 dialog.querySelector('button').onclick=()=>dialog.close();
 if(form)root.querySelectorAll('a[href="#journal-signup"]').forEach(a=>a.addEventListener('click',()=>{
   chosen=a.closest('article')?.id||'';
   form.dataset.selected=chosen;
   form.querySelector('h2').textContent='Get '+(a.closest('article')?.querySelector('h3').textContent||'the Loving Longmont start page');
 }));
 categories.forEach(a=>a.addEventListener('click',()=>{
   if(form){form.dataset.selected='';form.querySelector('h2').textContent='Access the free downloads'}
 }));
 window.addEventListener('hashchange',()=>{if(location.hash!=='#journal-signup')load()});
 load();
})();