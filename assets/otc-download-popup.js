(()=>{
"use strict";
const key="otc-free-download-access-v1",formId="2jAQAb",links=[...document.querySelectorAll("a[data-otc-download]")];
let unlocked=false;
function hasAccess(){
 if(unlocked)return true;
 for(const kind of ["localStorage","sessionStorage"]){try{if(window[kind].getItem(key)==="granted")return true}catch{}}
 return false;
}
function grant(){
 unlocked=true;
 for(const kind of ["localStorage","sessionStorage"]){try{window[kind].setItem(key,"granted")}catch{}}
}
function track(name,file){
 if(typeof window.gtag==="function")window.gtag("event",name,{edition:file.id,asset_name:file.name,source_site:"opentheorycove.com"});
}
function selectedFile(a){
 const url=new URL(a.href,location.href);
 if(url.origin!==location.origin||!/^\/(?:downloads\/loving-longmont-[a-z-]+\.zip|assets\/journal-pages\/journal-page-(?:0[1-9]|1[0-5])\.pdf)$/.test(url.pathname))return null;
 return {id:a.dataset.otcDownload,href:url.href,name:url.pathname.split("/").pop(),title:a.closest("article")?.querySelector("h3")?.textContent.trim()||"Free download"};
}
const dialog=document.createElement("dialog");
dialog.id="otc-download-dialog";
dialog.setAttribute("aria-labelledby","otc-dl-title");
dialog.innerHTML='<div class="otc-dl-head"><h2 id="otc-dl-title">Get your free download</h2><button type="button" class="otc-dl-close" aria-label="Close download form">×</button></div><p id="otc-dl-product"></p><p id="otc-dl-instructions">Enter your email once to download this file and unlock all free downloads in this browser. Joining mailing lists is optional.</p><div id="otc-dl-body"></div><div id="otc-dl-success" hidden><p role="status">Thank you! Your download is starting. You can now download any of our free files without signing up again in this browser.</p><p>If the download doesn’t start automatically, use the link below.</p><a id="otc-dl-fallback" download>Download your file</a></div>';
document.body.append(dialog);
const style=document.createElement("style");
style.textContent='#otc-download-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;border:1px solid #c1d9cf;border-radius:14px;padding:22px;width:min(560px,calc(100vw - 28px));max-height:calc(100dvh - 24px);background:#fff;color:#173f40;box-shadow:0 18px 60px #0005;font:16px/1.45 Arial,sans-serif;overflow:auto;text-align:left}#otc-download-dialog::backdrop{background:#071b27b3}#otc-download-dialog .otc-dl-head{display:flex;justify-content:space-between;align-items:center;gap:12px}#otc-download-dialog h2{font:normal 26px/1.2 Georgia,serif;margin:0;color:#173f40}#otc-download-dialog p{margin:10px 0;color:#173f40;text-align:left}#otc-download-dialog .otc-dl-close{border:0;border-radius:6px;background:#e8efeb;color:#173f40;font-size:27px;width:36px;height:36px;cursor:pointer;flex:none}#otc-dl-product{font-weight:700}#otc-dl-body iframe{display:block;border:0;width:100%;height:min(530px,57dvh);background:#fff}#otc-dl-fallback{display:inline-block;padding:12px 16px;border-radius:6px;background:#1c5752;color:#fff;font-weight:700;text-decoration:none}#otc-download-dialog [hidden]{display:none!important}';
document.head.append(style);
const body=dialog.querySelector("#otc-dl-body"),success=dialog.querySelector("#otc-dl-success"),fallback=dialog.querySelector("#otc-dl-fallback"),instructions=dialog.querySelector("#otc-dl-instructions");
let iframe=null,selected=null,opener=null,completed=false;
function start(file){
 const a=document.createElement("a");a.href=file.href;a.download=file.name;document.body.append(a);a.click();a.remove();
 track(file.name.endsWith(".zip")?"loving_longmont_download":"free_journal_download",file);
}
function open(file,trigger){
 selected=file;opener=trigger;completed=false;
 dialog.querySelector("#otc-dl-product").textContent=file.title;
 instructions.hidden=false;success.hidden=true;body.hidden=false;body.replaceChildren();fallback.removeAttribute("href");
 iframe=document.createElement("iframe");iframe.title="Open Theory Cove free download email form";
 iframe.src="https://tally.so/embed/"+formId+"?alignLeft=1&hideTitle=1&transparentBackground=1";
 body.append(iframe);dialog.showModal();track("free_download_form_open",file);
}
dialog.querySelector(".otc-dl-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>{body.replaceChildren();iframe=null;selected=null;opener?.focus();opener=null;});
links.forEach(a=>a.addEventListener("click",event=>{
 const file=selectedFile(a);if(!file)return;
 event.preventDefault();
 if(hasAccess()){start(file);return;}
 if(!dialog.open)open(file,a);
}));
window.addEventListener("message",event=>{
 if(event.origin!=="https://tally.so"||!iframe||event.source!==iframe.contentWindow||!dialog.open||!selected||completed)return;
 let msg=event.data;if(typeof msg==="string"){try{msg=JSON.parse(msg)}catch{return}}
 if(msg?.event!=="Tally.FormSubmitted"||msg.payload?.formId!==formId)return;
 completed=true;const file=selected;grant();track("free_download_signup",file);
 fallback.href=file.href;fallback.download=file.name;body.hidden=true;instructions.hidden=true;success.hidden=false;
 start(file);fallback.focus();
});
// Collection selector: render both category choices immediately, then expose only the selected collection.
const categoryNav=document.querySelector("[data-otc-collections]");
if(categoryNav){
 const categories=[...categoryNav.querySelectorAll("a")],panels=categories.map(a=>document.getElementById(a.hash.slice(1)));
 function show(id){panels.forEach((panel,i)=>{if(!panel)return;panel.hidden=panel.id!==id;if(panel.hidden)categories[i].removeAttribute("aria-current");else categories[i].setAttribute("aria-current","true")})}
 function fromLocation(scroll){
  const hash=location.hash.slice(1),legacy=new URLSearchParams(location.search).get("download");
  const id=hash==="loving-longmont-start-page"||legacy==="loving-longmont"&&hash!=="journal-pages"&&!/^print-/.test(hash)?"loving-longmont-start-page":hash==="journal-pages"||/^print-/.test(hash)?"journal-pages":"";
  show(id);
  if(scroll&&id){const target=document.getElementById(hash)||document.getElementById(id);requestAnimationFrame(()=>target?.scrollIntoView({block:"start"}));}
 }
 categories.forEach(a=>a.addEventListener("click",event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();history.pushState(null,"",location.pathname+a.hash);show(a.hash.slice(1));
 }));
 window.addEventListener("hashchange",()=>fromLocation(true));
 window.addEventListener("popstate",()=>fromLocation(false));
 fromLocation(Boolean(location.hash));
 const preview=document.querySelector("#main.free-cove dialog");
 if(preview){
  document.querySelectorAll("#main .zoom").forEach(button=>button.addEventListener("click",()=>{const img=button.querySelector("img"),full=preview.querySelector("img");full.src=img.src;full.alt=img.alt;preview.showModal();}));
  preview.querySelector("button").addEventListener("click",()=>preview.close());
 }
}
const frames=document.querySelectorAll(".ll-preview-frame");
function fit(el){const frame=el.querySelector("iframe");if(frame&&el.clientWidth&&el.clientHeight)frame.style.transform="scale("+Math.min(el.clientWidth/1440,el.clientHeight/994)+")";}
frames.forEach(fit);
if(typeof ResizeObserver==="function"){const obs=new ResizeObserver(entries=>entries.forEach(e=>fit(e.target)));frames.forEach(e=>obs.observe(e));}else window.addEventListener("resize",()=>frames.forEach(fit));
})();