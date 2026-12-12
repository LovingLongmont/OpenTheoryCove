(()=>{
 const items=[...document.querySelectorAll('.wear a')], box=document.createElement('dialog');
 box.className='wear-view';box.setAttribute('aria-label','Product photos');
 box.innerHTML='<div><button>Previous</button><button>Close ×</button><button>Next</button></div><img alt=""><p aria-live="polite"></p>';
 document.body.append(box);
 let i=0;
 function view(n){
 i=(n+items.length)%items.length;
 const img=box.querySelector('img');
 img.src=items[i].href;img.alt=items[i].firstChild.alt;
 box.lastChild.textContent=(i+1)+' / '+items.length+' · '+img.alt
 }
 const [prev,close,next]=box.querySelectorAll('button');
 prev.onclick=()=>view(i-1);next.onclick=()=>view(i+1);close.onclick=()=>box.close();
 box.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()};
 items.forEach((a,n)=>a.onclick=e=>{e.preventDefault();view(n);box.showModal()})
})();
