# Builds game/index.html, the one playable file, from src/: page.html with style.css and the scripts in src/js dropped in.
# It also builds game/version.json (the version and build id, for open copies of the game to check for an update) and
# game/patch-notes/index.html, the patch notes page on the website, from src/patch-notes.md, the same notes
# the menu's Patch notes tab shows, so the two can't drift apart. And what makes it installable as an app: game/sw.js (the
# service worker, src/sw.js with this build's id in it), game/manifest.webmanifest and game/icons/ (copied from src/).
# The scripts are one program split into files, not separate modules: they're joined in the order src/js/ORDER.txt gives
# and all share one scope, so any file can call anything in any other. (Order only matters for code that runs as the page loads.)
# Usage: python tools/build.py           -> rebuild (the test tools do this for themselves)
#        python tools/build.py --check   -> just say whether game/index.html is up to date; exit 1 if not
#        python tools/build.py --force   -> rebuild even over hand edits to the built files
import sys,os,hashlib
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'src')
OUT=os.path.join(ROOT,'game','index.html')
NOTES_OUT=os.path.join(ROOT,'game','patch-notes','index.html')
MARK_CSS='/* build: style.css */\n'
MARK_JS='// build: js\n'
MARK_NOTES='<!-- build: patch-notes -->'
MARK_LATEST='<!-- build: patch-notes-latest -->'
MARK_TOC='<!-- build: patch-notes-toc -->'
MARK_VER='{{GSG_VERSION}}'
MARK_BUILD='{{GSG_BUILD}}'
VERSION_OUT=os.path.join(ROOT,'game','version.json')
SW_OUT=os.path.join(ROOT,'game','sw.js')
MANIFEST_OUT=os.path.join(ROOT,'game','manifest.webmanifest')
ICONS=('icon-192.png','icon-512.png')
BANNER='<!-- Built by tools/build.py from src/: edit there, not here. sha256:%s -->\n'

def rd(p):
  # (Explicit utf-8 and \n, because Windows otherwise reads as cp1252 and writes \r\n, which breaks the tests' closing-line regex.)
  s=open(p,encoding='utf-8',newline='').read().replace('\r\n','\n')
  return s if s.endswith('\n') else s+'\n'

def order():
  names=[l.strip() for l in rd(os.path.join(SRC,'js','ORDER.txt')).split('\n')]
  names=[n for n in names if n and not n.startswith('#')]
  # (A file left off the list would silently vanish from the game, and a name listed twice would declare everything twice.)
  have={os.path.relpath(os.path.join(d,f),os.path.join(SRC,'js')).replace('\\','/') for d,_,fs in os.walk(os.path.join(SRC,'js')) for f in fs if f.endswith('.js')}
  for why,bad in (('in src/js but not in ORDER.txt',have-set(names)),('in ORDER.txt but not in src/js',set(names)-have)):
    if bad:sys.exit('build: '+why+': '+', '.join(sorted(bad)))
  if len(set(names))!=len(names):sys.exit('build: a file is listed twice in ORDER.txt')
  return names

# ---- patch notes: src/patch-notes.md, in a small, fixed kind of Markdown ----
# "## " starts an update (its id is made from the heading, so links to it keep working), "### " a section in it,
# a line that's all **bold** a little heading, "- " a bullet; anything else is a paragraph. Inline: **bold**, `code`, [text](url).
# (Written out here rather than using a Markdown library, so the build still needs nothing but Python.)
import re,html as H
def inline(t):
  t=H.escape(t,quote=False)
  t=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',t)
  t=re.sub(r'`(.+?)`',r'<code>\1</code>',t)
  return re.sub(r'\[(.+?)\]\((\S+?)\)',lambda m:'<a href="%s">%s</a>'%(H.escape(m.group(2)),m.group(1)),t)
def slug(t):return re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-')
def notes():
  # -> (html of all the updates, [(id, heading)] of each update, newest first)
  # Every update is a <details> that folds away to its heading: the newest starts open, the older ones start closed,
  # under an "Earlier updates" line (each <summary> has tabindex so the menu's controller navigation can reach it).
  # An older update headed "Version X" gets a "Play X" link to the website's copy of that version, which the Pages
  # workflow builds from the git tag vX (tools/archive_versions.py); the page's own script points it at the right place.
  out,ups,para,items,sec=[],[],[],[],False
  def flush():
    if para:out.append('<p>'+inline(' '.join(para))+'</p>');para.clear()
    if items:out.append('<ul>'+''.join('<li>'+inline(i)+'</li>' for i in items)+'</ul>');items.clear()
  for l in rd(os.path.join(SRC,'patch-notes.md')).split('\n'):
    l=l.rstrip()
    if l.startswith('# ') or not l:flush();continue
    if l.startswith('## '):
      flush()
      if sec:out.append('</details>')
      t=l[3:].strip();ups.append((slug(t),t));sec=True
      if len(ups)==2:out.append('<p class="pn-earlier">Earlier updates</p>')
      v=re.fullmatch(r'Version (\S+)',t)
      play='<a class="pn-play" data-ver="%s" href="v/%s/" tabindex="0">Play %s</a>'%((H.escape(v.group(1)),)*3) if v and len(ups)>1 else ''
      out.append('<details class="pn-up pn-fold%s" id="%s"%s><summary tabindex="0"><h2>%s</h2>%s<span class="pn-tog" aria-hidden="true"></span></summary>'%(' pn-new' if len(ups)==1 else '',slug(t),' open' if len(ups)==1 else '',inline(t),play))
    elif l.startswith('### '):flush();out.append('<h3>'+inline(l[4:].strip())+'</h3>')
    elif re.fullmatch(r'\*\*[^*]+\*\*',l):flush();out.append('<h4>'+inline(l[2:-2])+'</h4>')
    elif l.startswith('- '):
      if para:flush()
      items.append(l[2:].strip())
    elif items and l.startswith('  '):items[-1]+=' '+l.strip()
    else:
      if items:flush()
      para.append(l.strip())
  flush()
  if sec:out.append('</details>')
  if not ups:sys.exit('build: src/patch-notes.md has no "## " update headings')
  return '\n'.join(out)+'\n',ups

def one(html,mark,what,name):
  if html.count(mark)!=1:sys.exit('build: '+name+' must have the marker '+mark+' exactly once')
  return html.replace(mark,what)

# ---- assets: src/assets/<kind>/*.json, the models and animations the editor (tools/editor/) makes ----
# Each kind's _order.json lists its files in order (like ORDER.txt: a file left off it, or listed but missing, stops the
# build). They're written into the game as one line, const ASSETS={kind:{name:{...}}}, ahead of every script, and
# src/js/core/assets.js turns them into the tables the game reads. A file's note is for whoever edits it, so it's left out.
import json
ASSET_KINDS=('weapons','clips','bodies','grips','props','fixtures','moves','sites','vehicles')
def assets():
  out={}
  for kind in ASSET_KINDS:
    d=os.path.join(SRC,'assets',kind)
    try:names=json.loads(rd(os.path.join(d,'_order.json')))['order']
    except Exception as e:sys.exit('build: src/assets/'+kind+'/_order.json: '+str(e))
    have={f[:-5] for f in os.listdir(d) if f.endswith('.json') and f!='_order.json'}
    for why,bad in (('in src/assets/'+kind+' but not in its _order.json',have-set(names)),('in src/assets/'+kind+'/_order.json but has no file',set(names)-have)):
      if bad:sys.exit('build: '+why+': '+', '.join(sorted(bad)))
    if len(set(names))!=len(names):sys.exit('build: a name is listed twice in src/assets/'+kind+'/_order.json')
    out[kind]={}
    for n in names:
      try:v=json.loads(rd(os.path.join(d,n+'.json')))
      except Exception as e:sys.exit('build: src/assets/'+kind+'/'+n+'.json: '+str(e))
      if not isinstance(v,dict):sys.exit('build: src/assets/'+kind+'/'+n+'.json: not an object')
      v.pop('note',None);out[kind][n]=v
  return 'const ASSETS='+json.dumps(out,separators=(',',':'),ensure_ascii=False).replace('</','<\\/')+';\n'   # (no </script> inside a string can end the page's script)

def page():
  html=rd(os.path.join(SRC,'page.html'))
  if html.count(MARK_CSS)!=1 or html.count(MARK_JS)!=1:sys.exit('build: page.html must have each build marker exactly once')
  body,ups=notes()
  html=one(html,MARK_NOTES,body,'page.html')
  html=one(html,MARK_LATEST,inline(ups[0][1]),'page.html')
  html=html.replace(MARK_CSS,rd(os.path.join(SRC,'style.css')))
  html=html.replace(MARK_JS,assets()+''.join(rd(os.path.join(SRC,'js',n)) for n in order()))
  # (the game's version and this build's id, which the running game compares with game/version.json to offer an update)
  ver,bid=version_info(ups,html)
  for mark,val in ((MARK_VER,ver),(MARK_BUILD,bid)):html=one(html,mark,val,'src/js')
  return html

def version_info(ups,html):
  # -> (the newest "Version X" in the notes, an id that changes whenever anything in the built page does)
  ver=next((m.group(1) for m in (re.fullmatch(r'Version (\S+)',t) for _,t in ups) if m),'?')
  return ver,hashlib.sha256(html.encode('utf-8')).hexdigest()[:12]

def built_ids(html):
  ver=re.search(r"GAME_VER='([^']*)',GAME_BUILD='([^']*)'",html)
  return ver.group(1),ver.group(2)

def version_json(html):
  # game/version.json, served beside the game: what's been published there, for an open copy of the game to check against
  return '{"version":"%s","build":"%s"}\n'%built_ids(html)

def service_worker(html):
  # (a new build id makes it a new worker, which caches the new game and drops the old)
  return one(rd(os.path.join(SRC,'sw.js')),MARK_BUILD,built_ids(html)[1],'src/sw.js')

def notes_page():
  # (the website's own page of them, at <site>/patch-notes/)
  html=rd(os.path.join(SRC,'patch-notes.html'))
  body,ups=notes()
  html=one(html,MARK_NOTES,body,'patch-notes.html')
  return one(html,MARK_TOC,''.join('<li><a href="#%s">%s</a></li>'%(i,inline(t)) for i,t in ups),'patch-notes.html')

def stamp(body):return BANNER%hashlib.sha256(body.encode('utf-8')).hexdigest()

def hand_edited(old):
  # (The file carries the hash of what was built; a mismatch means someone changed it since, and rebuilding would lose that.)
  head,_,body=old.partition('\n')
  return head+'\n'!=stamp(body)

def built():
  # -> (path, contents): an HTML page (a str not in PLAIN) gets the banner; bytes, and the files in PLAIN, are written as they are
  html=page()
  return ((OUT,html),(NOTES_OUT,notes_page()),(VERSION_OUT,version_json(html)),(SW_OUT,service_worker(html)),
    (MANIFEST_OUT,rd(os.path.join(SRC,'manifest.webmanifest'))))+tuple(
    (os.path.join(ROOT,'game','icons',f),open(os.path.join(SRC,'icons',f),'rb').read()) for f in ICONS)
PLAIN=('.json','.js','.webmanifest')
def plain(out,new):return isinstance(new,bytes) or out.endswith(PLAIN)
def final(out,new):return new if plain(out,new) else stamp(new)+new
def same(out,new):
  # (is the file there already, exactly as it would be written?)
  if not os.path.exists(out):return False
  if isinstance(new,bytes):return open(out,'rb').read()==new
  return open(out,encoding='utf-8',newline='').read()==final(out,new)
def rel(p):return os.path.relpath(p,ROOT).replace('\\','/')

def build(force=False):
  changed=False
  for out,new in built():
    if plain(out,new):
      # (no banner on these: they're only ever written by the build, so they're simply rewritten)
      if not same(out,new):
        os.makedirs(os.path.dirname(out),exist_ok=True)
        if isinstance(new,bytes):open(out,'wb').write(new)
        else:open(out,'w',encoding='utf-8',newline='').write(new)
        changed=True
      continue
    new=stamp(new)+new
    old=None
    if os.path.exists(out):old=open(out,encoding='utf-8',newline='').read()
    if old==new:continue
    if old is not None and not force and hand_edited(old):
      f=rel(out);sys.exit('build: '+f+' was edited by hand. The source is in src/ now: move those edits there (see "git diff --text '+f+'"), then "git checkout '+f+'" or build with --force.')
    os.makedirs(os.path.dirname(out),exist_ok=True)
    open(out,'w',encoding='utf-8',newline='').write(new)
    changed=True
  return changed

if __name__=='__main__':
  if '--check' in sys.argv:
    stale=[rel(out) for out,new in built() if not same(out,new)]
    print('game/ is up to date' if not stale else ' and '.join(stale)+(' is' if len(stale)<2 else ' are')+' out of date: run python tools/build.py')
    sys.exit(0 if not stale else 1)
  print('built game/' if build('--force' in sys.argv) else 'game/ already up to date')
