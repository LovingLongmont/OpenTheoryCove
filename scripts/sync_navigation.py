from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
source=(root/'index.html').read_text()
header=re.search(r'<header class="site-header otc-home-header">[\s\S]*?</header>',source).group()
styles='\n'.join(x for x in re.findall(r'<style\b[^>]*>[\s\S]*?</style>',source) if 'otc-home-header' in x)
script=next(x for x in re.findall(r'<script\b[^>]*>[\s\S]*?</script>',source) if 'otc-menu' in x)
count=0
for p in root.glob('*.html'):
    if p.name=='index.html': continue
    old=p.read_text()
    if 'bookshop-studio' not in old or not re.search(r'<header class="site-header"[^>]*>[\s\S]*?</header>',old) or '</head>' not in old or '</body>' not in old: continue
    new=re.sub(r'<header class="site-header"[^>]*>[\s\S]*?</header>',lambda m:header,old,count=1)
    new=re.sub(r'<!-- OTC NAV STYLE START -->[\s\S]*?<!-- OTC NAV STYLE END -->','',new)
    new=re.sub(r'<!-- OTC NAV SCRIPT START -->[\s\S]*?<!-- OTC NAV SCRIPT END -->','',new)
    new=new.replace('</head>','<!-- OTC NAV STYLE START -->'+styles+'<!-- OTC NAV STYLE END --></head>',1)
    new=new.replace('</body>','<!-- OTC NAV SCRIPT START -->'+script+'<!-- OTC NAV SCRIPT END --></body>',1)
    if new!=old: p.write_text(new); count+=1
print(f'Updated {count} pages')
