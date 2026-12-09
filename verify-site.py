from pathlib import Path
from urllib.parse import urlsplit,urljoin,unquote
from html.parser import HTMLParser
from collections import Counter
root=Path("dist").resolve()
class Page(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True); self.ids=[];self.refs=[]
 def handle_starttag(self,tag,items):
  a=dict(items)
  if "id" in a:self.ids.append(a["id"])
  for k in ("href","src","poster"):
   if a.get(k) and tag!="base":self.refs.append((tag,k,a[k]))
files=list(root.rglob("*.html")); pages={}
for p in files:
 s=Page();s.feed(p.read_text());pages[p.resolve()]=s
bad=[];anchors=0
for p,x in pages.items():
 rt="/"+str(p.relative_to(root));rt=rt.removesuffix("index.html")
 for k,v in Counter(x.ids).items():
  if v>1:bad.append((rt,'duplicate id',k))
 for tag,key,a in x.refs:
  u=urlsplit(urljoin(rt,a))
  if u.scheme or u.netloc or a.startswith(('data:','//')):continue
  base=unquote(u.path)
  q=(root/base.lstrip('/')).resolve()
  if q.is_dir():q=q/'index.html'
  if not q.exists():
   bad.append((rt,'missing target',a));continue
  if u.fragment and q in pages:
   anchors+=1
   if unquote(u.fragment) not in pages[q].ids:bad.append((rt,'missing anchor',a))
print(len(files),'HTML files;',anchors,'local anchor references;',len(bad),'issues')
for q in bad: print(*q,sep=' | ')
raise SystemExit(bool(bad))
