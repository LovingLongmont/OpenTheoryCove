(()=>{
const files=[["journal-page-01.pdf", 1988090, 3378614430, "UEsDBBQAAAAAAAlCjV2ekGHJ+lUeAPpVHgATAAAAam91cm5hbC1wYWdlLTAxLnBkZg=="], ["journal-page-02.pdf", 1725230, 3055085862, "UEsDBBQAAAAAAAlCjV0m6Ri2LlMaAC5TGgATAAAAam91cm5hbC1wYWdlLTAyLnBkZg=="], ["journal-page-03.pdf", 1910809, 3619146898, "UEsDBBQAAAAAAApCjV2SzLfXGSgdABkoHQATAAAAam91cm5hbC1wYWdlLTAzLnBkZg=="], ["journal-page-04.pdf", 1462117, 3150504808, "UEsDBBQAAAAAAApCjV1o48i7ZU8WAGVPFgATAAAAam91cm5hbC1wYWdlLTA0LnBkZg=="], ["journal-page-05.pdf", 1951574, 3403618161, "UEsDBBQAAAAAAApCjV1xF9/KVscdAFbHHQATAAAAam91cm5hbC1wYWdlLTA1LnBkZg=="], ["journal-page-06.pdf", 1940676, 4004768301, "UEsDBBQAAAAAAApCjV0t6rPuxJwdAMScHQATAAAAam91cm5hbC1wYWdlLTA2LnBkZg=="], ["journal-page-07.pdf", 1747758, 1028786352, "UEsDBBQAAAAAAApCjV2wCFI9LqsaAC6rGgATAAAAam91cm5hbC1wYWdlLTA3LnBkZg=="], ["journal-page-08.pdf", 1897117, 3873547162, "UEsDBBQAAAAAAApCjV2ao+HmnfIcAJ3yHAATAAAAam91cm5hbC1wYWdlLTA4LnBkZg=="], ["journal-page-09.pdf", 1822619, 1427482817, "UEsDBBQAAAAAAApCjV3BqBVVm88bAJvPGwATAAAAam91cm5hbC1wYWdlLTA5LnBkZg=="], ["journal-page-10.pdf", 1973089, 3332145515, "UEsDBBQAAAAAAApCjV1rgZzGYRseAGEbHgATAAAAam91cm5hbC1wYWdlLTEwLnBkZg=="], ["journal-page-11.pdf", 2020261, 645895084, "UEsDBBQAAAAAAApCjV2sk38mpdMeAKXTHgATAAAAam91cm5hbC1wYWdlLTExLnBkZg=="], ["journal-page-12.pdf", 1897280, 3246760757, "UEsDBBQAAAAAAApCjV01o4XBQPMcAEDzHAATAAAAam91cm5hbC1wYWdlLTEyLnBkZg=="], ["journal-page-13.pdf", 1875445, 3344351607, "UEsDBBQAAAAAAApCjV13wVbH9Z0cAPWdHAATAAAAam91cm5hbC1wYWdlLTEzLnBkZg=="], ["journal-page-14.pdf", 1897076, 1510005824, "UEsDBBQAAAAAAApCjV1A3ABadPIcAHTyHAATAAAAam91cm5hbC1wYWdlLTE0LnBkZg=="], ["journal-page-15.pdf", 1987931, 3806619886, "UEsDBBQAAAAAAApCjV3uaOTiW1UeAFtVHgATAAAAam91cm5hbC1wYWdlLTE1LnBkZg=="]];
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const button=document.getElementById('journal-bundle'),message=document.getElementById('bundle-status');
button.onclick=async()=>{
 button.disabled=true;
 try{
 const parts=[];
 for(const [i,[name,size,crc,header]] of files.entries()){
 message.textContent='Preparing page '+(i+1)+' of 15…';
 const response=await fetch('/assets/journal-pages/'+name);
 if(!response.ok) throw Error();
 const bytes=new Uint8Array(await response.arrayBuffer());
 let check=-1;
 for(const b of bytes){check^=b;for(let n=0;n<8;n++)check=(check>>>1)^((check&1)?0xedb88320:0)}
 if(bytes.length!==size||(~check>>>0)!==crc)throw Error();
 parts.push(decode(header),bytes);
 }
 parts.push(decode("UEsBAhQDFAAAAAAACUKNXZ6QYcn6VR4A+lUeABMAAAAAAAAAAAAAAKSBAAAAAGpvdXJuYWwtcGFnZS0wMS5wZGZQSwECFAMUAAAAAAAJQo1dJukYti5TGgAuUxoAEwAAAAAAAAAAAAAApIErVh4Aam91cm5hbC1wYWdlLTAyLnBkZlBLAQIUAxQAAAAAAApCjV2SzLfXGSgdABkoHQATAAAAAAAAAAAAAACkgYqpOABqb3VybmFsLXBhZ2UtMDMucGRmUEsBAhQDFAAAAAAACkKNXWjjyLtlTxYAZU8WABMAAAAAAAAAAAAAAKSB1NFVAGpvdXJuYWwtcGFnZS0wNC5wZGZQSwECFAMUAAAAAAAKQo1dcRffylbHHQBWxx0AEwAAAAAAAAAAAAAApIFqIWwAam91cm5hbC1wYWdlLTA1LnBkZlBLAQIUAxQAAAAAAApCjV0t6rPuxJwdAMScHQATAAAAAAAAAAAAAACkgfHoiQBqb3VybmFsLXBhZ2UtMDYucGRmUEsBAhQDFAAAAAAACkKNXbAIUj0uqxoALqsaABMAAAAAAAAAAAAAAKSB5oWnAGpvdXJuYWwtcGFnZS0wNy5wZGZQSwECFAMUAAAAAAAKQo1dmqPh5p3yHACd8hwAEwAAAAAAAAAAAAAApIFFMcIAam91cm5hbC1wYWdlLTA4LnBkZlBLAQIUAxQAAAAAAApCjV3BqBVVm88bAJvPGwATAAAAAAAAAAAAAACkgRMk3wBqb3VybmFsLXBhZ2UtMDkucGRmUEsBAhQDFAAAAAAACkKNXWuBnMZhGx4AYRseABMAAAAAAAAAAAAAAKSB3/P6AGpvdXJuYWwtcGFnZS0xMC5wZGZQSwECFAMUAAAAAAAKQo1drJN/JqXTHgCl0x4AEwAAAAAAAAAAAAAApIFxDxkBam91cm5hbC1wYWdlLTExLnBkZlBLAQIUAxQAAAAAAApCjV01o4XBQPMcAEDzHAATAAAAAAAAAAAAAACkgUfjNwFqb3VybmFsLXBhZ2UtMTIucGRmUEsBAhQDFAAAAAAACkKNXXfBVsf1nRwA9Z0cABMAAAAAAAAAAAAAAKSBuNZUAWpvdXJuYWwtcGFnZS0xMy5wZGZQSwECFAMUAAAAAAAKQo1dQNwAWnTyHAB08hwAEwAAAAAAAAAAAAAApIHedHEBam91cm5hbC1wYWdlLTE0LnBkZlBLAQIUAxQAAAAAAApCjV3uaOTiW1UeAFtVHgATAAAAAAAAAAAAAACkgYNnjgFqb3VybmFsLXBhZ2UtMTUucGRmUEsFBgAAAAAPAA8AzwMAAA+9rAEAAA=="));
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob(parts,{type:'application/zip'}));
 link.download="Open-Theory-Cove-Journal-Pages.zip";link.textContent='Save ZIP';
 message.replaceChildren('Your pages are ready. ',link);link.click();
 setTimeout(()=>{URL.revokeObjectURL(link.href);link.remove();message.textContent='';button.disabled=false},120000);
 }catch{message.textContent='Could not assemble the ZIP. Try again or download individual pages below.';button.disabled=false}
};
})();