"""Synchronize the public storefront. Run from a Git checkout with Python 3.10+."""
from datetime import datetime, timezone
from html import escape, unescape
from pathlib import Path
import re
import subprocess

root = Path(__file__).resolve().parents[1]
home = (root/'index.html').read_text()
header_pattern = r'<header class="site-header(?: otc-home-header)?"[^>]*>.*?</header>'
header = re.search(header_pattern, home, re.S)[0]
footer_pattern = r'<footer class="(?:draft-footer|otc-footer-v2)"[^>]*>.*?</footer>'
footer = '<footer class="otc-footer-v2" id="otc-shared-footer">' + (root/'assets/shared-footer.html').read_text() + '</footer>'
card = re.compile(r'<article\b[^>]*data-page="[^"]+"[^>]*>.*?</article>', re.S)
shelf = re.compile(r'(<div class="[^"]*otc-shelf[^"]*"[^>]*>)(.*?)(?=</div>\s*(?:</div>|</section>|<h2|<!--|<p|</main>))', re.S)

def attr(item, key):
    return unescape(re.search(r'\b'+key+r'="([^"]*)"',item)[1])

def record(match):
    raw = match[0]
    page = attr(raw,'data-page')
    if not (root/page).is_file():
        raise ValueError('Missing product page '+page)
    if 'data-added="' not in raw:
        stamp = subprocess.run(['git','log','-1','--format=%aI','--',page],cwd=root,capture_output=True,text=True).stdout.strip()
        stamp = stamp or datetime.now(timezone.utc).isoformat(timespec='seconds')
        raw = raw.replace('<article ',f'<article data-added="{stamp}" ',1)
    return raw

def sort_cards(match):
    opening, body = match.groups()
    cards = sorted(card.findall(body),key=lambda c:attr(c,'data-title').casefold())
    if not cards: return match[0]
    opening = re.sub(r'data-count="\d+"',f'data-count="{len(cards)}"',opening)
    it = iter(cards)
    return opening+card.sub(lambda _:next(it),body)

def update_spot(s):
    cards = card.findall(s)
    if not cards: return s
    featured = max(cards,key=lambda c:datetime.fromisoformat(attr(c,'data-added').replace('Z','+00:00')))
    page, title = (escape(attr(featured,k)) for k in ['data-page','data-title'])
    image = re.search(r'<img\b[^>]*>',featured)[0]
    src, alt = (escape(attr(image,k)) for k in ['src','alt'])
    def update(m):
        return m[1]+f'<a href="{page}"><img alt="{alt}" src="{src}"/>'+m[2]+title+m[3]
    return re.sub(r'(<aside [^>]*class="collection-spotlight"[^>]*>).*?(<div class="collection-spotlight-caption">.*?<h3>).*?(</h3>)',update,s,count=1,flags=re.S)

for path in root.glob('*.html'):
    old = path.read_text()
    if 'bookshop-studio' not in old or not re.search(header_pattern,old,re.S): continue
    new = re.sub(header_pattern,lambda _:header,old,count=1,flags=re.S)
    new = re.sub(footer_pattern,lambda _:footer,new,count=1,flags=re.S)
    if 'otc-shelf' in new:
        new = update_spot(shelf.sub(sort_cards,card.sub(record,new)))
    if new!=old:
        print('Updated',path.name)
        path.write_text(new)
