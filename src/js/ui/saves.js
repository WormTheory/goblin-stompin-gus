// ---------- Your worlds: the card the title screen's Play opens ----------
// A world is kept either in this browser or in a file on this computer that the player picks, through the File System
// Access API (Chrome and Edge on a computer only). There can be as many of each as they like, and they switch between
// them from the list. Either way the game itself still plays from localStorage: the working copy is SAVE_KEY and the few
// keys kept beside it (SV_KEYS). For a file that's just a copy of it, written back to it as the game saves (svTick). The
// browser worlds not being played are put aside in IndexedDB, which has far more room than localStorage (kv 'bw:'+id,
// listed in kv 'worlds'), and switching brings one back and reloads, the way the Testing Environment does. The files'
// handles are kept in IndexedDB too, so next time the game opens the same file again (the browser asks once a session
// whether the game may still change it, on the first click or key press).
const SV_MODE_KEY='goblin-stompin-gus-savemode';
const SV_KEYS=()=>[SAVE_KEY,POS_KEY,OBIT_KEY,MAP_KEY,TENV_PARK,PLAY_KEY];   // (a function: some of these are declared further on)
// (b: the browser world being played, an id in worlds; sizes: the size of the world being played, by id, as last measured)
const SV={mode:'browser',cur:null,b:null,t:0,can:false,why:'',files:[],worlds:[],sizes:{},rec:null,perm:'',err:'',block:false,busy:false,last:null,status:'',ask:null};
try{const o=JSON.parse(localStorage.getItem(SV_MODE_KEY)||'null');if(o&&o.mode==='local'&&o.cur){SV.mode='local';SV.cur=String(o.cur);SV.t=+o.t||0;}else if(o&&o.b)SV.b=String(o.b);}catch(e){}
// (whether this browser can save to files at all, and if not, why not, in words for the menu)
{let top=true;try{top=window.top===window.self;}catch(e){top=false;}
 if(typeof window.showSaveFilePicker!=='function'||typeof window.showOpenFilePicker!=='function'||!window.indexedDB)
   SV.why=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||'')?"Local saves need Chrome or Edge on a computer: phones and tablets can't keep saving to a file. Your game saves in this browser, but you can export it to a file and import it again.":"This browser can't keep saving to a file by itself (only Chrome and Edge on a computer can), so your game saves in the browser. But you can export your world to a file whenever you like, to keep it safe or carry it to another browser or computer, and import it again.";
 else if(!top)SV.why='Local saves only work with the game open in its own tab or window. Open it on its own to use them.';
 else SV.can=true;}
function svSaveMode(){try{localStorage.setItem(SV_MODE_KEY,JSON.stringify(SV.mode==='local'?{mode:'local',cur:SV.cur,t:SV.t}:{mode:'browser',b:SV.b}));}catch(e){}}
// ---- IndexedDB: 'files' holds each known save file ({id, name, handle, t}), 'kv' the browser save while it's put aside.
// (An old version played from the website's /v/X/ gets a database of its own, as its localStorage keys are kept apart.) ----
const SV_DB='gsg-saves'+(m=>m?'-v'+m[1]:'')(typeof location!=='undefined'&&/\/v\/([^/]+)\//.exec(location.pathname||''));
function svDb(){return new Promise((ok,no)=>{const r=indexedDB.open(SV_DB,1);
  r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('files'))d.createObjectStore('files',{keyPath:'id'});if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
function svIdb(store,mode,fn){return svDb().then(db=>new Promise((ok,no)=>{const tx=db.transaction(store,mode),r=fn(tx.objectStore(store));let out;
  if(r)r.onsuccess=()=>{out=r.result;};tx.oncomplete=()=>{db.close();ok(out);};tx.onerror=tx.onabort=()=>{db.close();no(tx.error);};}));}
const svFiles=()=>svIdb('files','readonly',s=>s.getAll()).then(a=>(a||[]).sort((x,y)=>(y.t||0)-(x.t||0)));
const svPut=rec=>svIdb('files','readwrite',s=>s.put(rec));
const svForget=id=>svIdb('files','readwrite',s=>s.delete(id));
const svKv=(k,v)=>v===undefined?svIdb('kv','readonly',s=>s.get(k)):svIdb('kv','readwrite',s=>v===null?s.delete(k):s.put(v,k));
// ---- the browser worlds: their list ({id, name, seed, t: last played, size}), and the one played put aside ----
const svNewId=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const svWorldsPut=()=>svKv('worlds',SV.worlds.map(w=>Object.assign({},w)));
// (a save's size as a file would have it: what export writes, near enough)
function svBytes(d){let n=0;for(const k in d)try{n+=new Blob([d[k]]).size;}catch(e){n+=String(d[k]).length;}return n;}
// (the seed in a save's world, read without unpacking the whole of it)
function svSeedOf(d){const m=d&&typeof d[SAVE_KEY]==='string'&&/"seed":(-?\d+)/.exec(d[SAVE_KEY]);return m?+m[1]:null;}
// (a name for a new one: the seed if it was typed as words, otherwise the next "World N")
function svName(txt){txt=String(txt||'').trim();if(txt&&!/^-?\d+$/.test(txt))return txt.slice(0,40);
  let n=0;for(const w of SV.worlds){const m=/^World (\d+)$/.exec(w.name);if(m)n=Math.max(n,+m[1]);}return 'World '+(n+1);}
// (the browser world being played, put aside with the rest: d is it as it is this moment)
async function svPark(d){let w=SV.worlds.find(x=>x.id===SV.b);
  if(!w){w={id:SV.b||svNewId(),name:svName(''),t:0};SV.worlds.push(w);SV.b=w.id;}   // (not in the list yet: put in it now, rather than lost)
 
  await svKv('bw:'+w.id,d);w.t=Date.now();w.size=svBytes(d);w.seed=svSeedOf(d);await svWorldsPut();}
// ---- a city too big for localStorage. A site gets about 5 MB of it, shared with every other version played from the same
// website, and a long rampage's smashed blocks can outgrow that: a save that didn't fit simply wasn't made, so the city kept
// going back to how it was the last time it fitted. Now, once it doesn't fit, its smashed blocks (nearly all of a big save)
// go in IndexedDB, which has far more room, and the rest stays in localStorage with a note of which copy of them goes with it
// (ed2db). load() sees the note and the blocks are read back in just after the page loads (worldLoadBig), with saving held
// off until they are. ----
const WB_ID=()=>'world:'+SAVE_KEY;
// (one at a time: two saves overlapping, the debounced one, an export and a carrier's, could finish out of order and leave
// localStorage naming a copy of the blocks that IndexedDB no longer had. The first starts at once, as before, so a save as
// the page closes still reaches localStorage; any made while one's still going wait their turn.)
let WB_Q=Promise.resolve(),WB_N=0;
// (each chunk's smashed blocks are a record of their own, keyed WB_ID()+'|'+chunk, beside a note under WB_ID() naming which
// copy they are. A save writes only the chunks that changed since the last one it wrote (WB.saved, what IndexedDB holds),
// in one transaction with the note, over one connection kept open: copying and writing every chunk each time made a hitch
// every few seconds in a long rampage's city. Before anything's known of what's there (the first save since the page
// loaded a small world, or after one failed), it clears them all and writes the lot. An older save, with all the chunks
// in the note as ed2, still loads, and is rewritten this way the first time it's saved.)
let WB_DB=null;
function wbDb(){if(!WB_DB)WB_DB=svDb().then(db=>{db.onversionchange=()=>{db.close();WB_DB=null;};db.onclose=()=>{WB_DB=null;};return db;},e=>{WB_DB=null;throw e;});return WB_DB;}
function wbTx(mode,fn){return wbDb().then(db=>new Promise((ok,no)=>{let tx;try{tx=db.transaction('kv',mode);}catch(e){WB_DB=null;no(e);return;}
  const out=fn(tx.objectStore('kv'));tx.oncomplete=()=>ok(out);tx.onerror=tx.onabort=()=>no(tx.error);}));}
const wbRange=()=>IDBKeyRange.bound(WB_ID()+'|',WB_ID()+'|￿');
function wbWrite(t,ed2){const was=WB.saved,id=WB_ID()+'|',has=k=>Object.prototype.hasOwnProperty.call(ed2,k);WB.saved=null;   // (not known again till this one's done)
  return wbTx('readwrite',s=>{
    if(!was)s.delete(wbRange());
    for(const k in ed2)if(!was||was.get(k)!==ed2[k])s.put(ed2[k],id+k);
    if(was)for(const k of was.keys())if(!has(k))s.delete(id+k);
    s.put({t,parts:1},WB_ID());
  }).then(()=>{WB.saved=new Map(Object.entries(ed2));});}
// (the smashed blocks back as one ed2, or null if there are none)
function wbRead(){const R=wbRange();return wbTx('readonly',s=>({a:s.get(WB_ID()),ks:s.getAllKeys(R),vs:s.getAll(R)})).then(({a,ks,vs})=>{
  const n=a.result;if(!n)return null;if(n.ed2&&typeof n.ed2==='object')return n.ed2;if(!n.parts)return null;
  const ed2={},L=WB_ID().length+1;ks.result.forEach((k,i)=>{ed2[String(k).slice(L)]=vs.result[i];});
  WB.saved=new Map(Object.entries(ed2));return ed2;});}
function worldPut(o){WB_N++;const run=()=>worldPut0(o),p=WB_N===1?run():WB_Q.then(run,run),done=()=>{WB_N--;};WB_Q=p.then(done,done);return p;}
async function worldPut0(o){
  if(!WB.on||!o.ed2){try{localStorage.setItem(SAVE_KEY,JSON.stringify(o));return;}catch(e){if(!window.indexedDB||!o.ed2)throw e;WB.on=true;}}
  const t=Date.now()+'-'+Math.random().toString(36).slice(2,8);
  await wbWrite(t,o.ed2);
  const small=Object.assign({},o,{ed2db:t});delete small.ed2;
  localStorage.setItem(SAVE_KEY,JSON.stringify(small));
}
async function worldLoadBig(){
  const want=WB.pending;if(!want)return;let ed2=null;try{ed2=await wbRead();}catch(e){}
  // (a copy other than the one named is the newest one written, so it's taken rather than thrown away; with none at all,
  // nothing's saved straight away, so the save isn't overwritten with no smashed blocks)
  const got=!!(ed2&&typeof ed2==='object');if(got){editsUnpack(ed2);worldRefresh();}
  else try{flashLabel("Couldn't find all of this world's smashed blocks");}catch(e){}
  WB.pending=null;if(got)save();
}
// (the chunks already built while the smashed blocks were being read, and their neighbours, built again with them)
function worldRefresh(){
  const S=new Set();
  for(const k of chunkEdits.keys()){const cx=Math.floor(k/65536)-32768,cz=(k%65536)-32768;for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++)S.add(ckey(cx+dx,cz+dz));}
  for(const k of S)if(chunks.has(k)){chunks.delete(k);gfxRecC.delete(k);}
  lastK=-1;
  for(const k of S)if(meshes.has(k))buildChunk(Math.floor(k/65536)-32768,(k%65536)-32768);
  farDirty=true;
}
// ---- the working copy, and a save file's contents ----
// (where you're standing, the obituary and the map, saved now; the world itself is taken live, by svData)
function svFlush(){if(saveBlocked)return;
  try{savePos();}catch(e){}try{playSave();}catch(e){}try{saveExplored();}catch(e){}
  try{if(obits&&obitSeed===seed)localStorage.setItem(OBIT_KEY,JSON.stringify({seed,total:obitTotal,list:obitList()}));}catch(e){}}
// (and the world too, wherever it goes)
async function svFlushAll(){if(saveBlocked||WB.pending)return;clearTimeout(saveTimer);svFlush();flushNotes(Infinity);await worldPut(saveObj({tenv:TENV||undefined}));}
// (everything a save file holds: the world as it is this moment, and the other keys as they're kept)
function svData(){if(WB.pending)throw new Error("Just a moment: the world's still loading.");
  const d={};for(const k of SV_KEYS()){try{const v=localStorage.getItem(k);if(v!==null)d[k]=v;}catch(e){}}
  if(!saveBlocked){flushNotes(Infinity);d[SAVE_KEY]=saveText({tenv:TENV||undefined});}
  return d;}
async function svApply(d){
  for(const k of SV_KEYS()){if(k===SAVE_KEY)continue;if(d&&typeof d[k]==='string')localStorage.setItem(k,d[k]);else localStorage.removeItem(k);}
  if(d&&typeof d[SAVE_KEY]==='string')await worldPut(JSON.parse(d[SAVE_KEY]));else localStorage.removeItem(SAVE_KEY);
}
// (ds: the data already as JSON, when it's been made once for something else: a big city's is tens of megabytes)
const svText=(d,t,ds)=>JSON.stringify({game:"Goblin-Stompin' Gus",kind:'save',version:GAME_VER,key:SAVE_KEY,t,data:0}).replace(/0\}$/,()=>(ds||JSON.stringify(d))+'}');
// (a save file is written gzipped, where the browser can (CompressionStream: Chrome, Edge, Firefox, Safari 16.4 on): a city's
// smashed blocks pack down to about a sixth, so a long rampage's world that came to 20 MB or more is a few MB on disk, quicker
// to write and read and kinder to the browser. Reading takes either, gzipped or plain JSON as before, told apart by the first
// two bytes, which no JSON starts with.)
async function svPack(text){const b=new Blob([text],{type:'application/json'});if(typeof CompressionStream!=='function')return b;
  try{return await new Response(b.stream().pipeThrough(new CompressionStream('gzip'))).blob();}catch(e){return b;}}
async function svFileText(f){const h=new Uint8Array(await f.slice(0,2).arrayBuffer());
  if(h[0]!==0x1f||h[1]!==0x8b)return f.text();
  if(typeof DecompressionStream!=='function')throw new Error("This browser can't read a packed save file.");
  try{return await new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).text();}catch(e){throw new Error("That save file is damaged: it couldn't be unpacked.");}}
// (a file read back: {empty} for a new file, otherwise its contents; a file that isn't a save, or is one from a version whose
// cities are built differently, throws with a reason to show)
function svParse(text){if(!String(text||'').trim())return {empty:true};let o=null;try{o=JSON.parse(text);}catch(e){}
  if(!o||o.kind!=='save'||!o.data||typeof o.data!=='object')throw new Error("That file isn't a Goblin-Stompin' Gus save.");
  if(o.key!==SAVE_KEY)throw new Error('That save is from version '+(o.version||'?')+", whose worlds are built differently, so it can't be opened in this version.");
  return o;}
async function svRead(h){const f=await h.getFile();return svParse(await svFileText(f));}
let svQ=Promise.resolve();   // (one write at a time, in order)
// (written as one blob: a string that size went across to the browser in one piece; packed first, see svPack)
function svWrite(h,text){const q=svQ.catch(()=>{}).then(async()=>{const data=await svPack(text);text=null;const w=await h.createWritable();try{await w.write(data);await w.close();}catch(e){try{await w.abort();}catch(e2){}throw e;}});svQ=q;return q;}
// (what went wrong, in a few words for the menu: the error's own name too, as a message alone can be empty)
const svWhy=e=>e?[e.name&&e.name!=='Error'?e.name:'',e.message||''].filter(Boolean).join(': '):'';
async function svPerm(h,ask){const o={mode:'readwrite'};try{let s=await h.queryPermission(o);if(s!=='granted'&&ask)s=await h.requestPermission(o);return s;}catch(e){return 'denied';}}
function svReload(){clearTimeout(saveTimer);saveBlocked=true;location.reload();}
// ---- Local save, while playing: the working copy goes to the file whenever the game saves, and every few seconds if
// anything else has changed (where you're standing, the obituary, the map). Not in the Testing Environment, whose
// empty world isn't the city in the file, and not as a guest in someone else's online game. ----
// (One write in flight at most: a big city's file takes a moment to pack and write, and ticks coming quicker than that used to
// queue up copy after copy of it, tens of megabytes each. One asked for meanwhile is made once that's done, with the world as
// it is then.)
function svTick(force){
  if(SV.mode!=='local'||!SV.rec||SV.perm!=='granted'||SV.block||SV.busy||saveBlocked||WB.pending||TENV||netGuest())return;
  if(SV.writing){SV.again=SV.again||force||1;return;}
  const d=svData(),s=JSON.stringify(d);if(s===SV.last&&!force)return;SV.last=s;const t=Date.now(),rec=SV.rec;
  SV.writing=true;
  svWrite(rec.handle,svText(d,t,s)).then(()=>{SV.t=t;svSaveMode();if(SV.err){SV.err='';svUi();}},e=>{SV.last=null;
    if(!SV.err){SV.err="Couldn't save to "+rec.name+(e?' ('+svWhy(e)+')':'')+'. Your game is still kept in this browser.';svUi();try{flashLabel("Can't save to your save file");}catch(e2){}}})
  .finally(()=>{SV.writing=false;const a=SV.again;SV.again=0;if(a)svTick(a===true);});
}
{const s0=save;let t=null;save=function save(){s0();if(SV.mode==='local'){clearTimeout(t);t=setTimeout(()=>svTick(),1500);}};}
{const iv=setInterval(()=>svTick(),10000);if(iv&&iv.unref)iv.unref();}   // (unref: the tests' Node can still finish)
document.addEventListener('visibilitychange',()=>{if(document.hidden){svFlush();svTick();}});   // (the world itself is saved as it changes)
// (opened again in a new session: the file's own copy wins if it's newer than the one kept here, say from playing on
// another computer; otherwise what's kept here is written to it)
async function svSync(){
  if(!SV.rec)return;let o;
  try{o=await svRead(SV.rec.handle);}catch(e){SV.block=true;SV.err="Can't use "+SV.rec.name+': '+(svWhy(e)||'it could not be read')+' Pick another file, or switch to Browser save.';svUi();return;}
  if(!o.empty&&(+o.t||0)>SV.t&&JSON.stringify(o.data)!==JSON.stringify(svData())){
    try{await svApply(o.data);}catch(e){SV.block=true;SV.err="This browser hasn't room to load "+SV.rec.name+'.';svUi();return;}
    SV.t=+o.t||Date.now();svSaveMode();try{flashLabel('Loading '+SV.rec.name+', saved more recently than this copy');}catch(e){}
    setTimeout(svReload,600);return;}
  svFlush();svTick(true);svUi();
}
// (asking the browser to let the game change the file again: it needs a click or a key press to ask)
async function svConnect(ask){
  if(SV.mode!=='local'||!SV.rec||SV.perm==='granted')return;
  const s=await svPerm(SV.rec.handle,ask);if(s===SV.perm&&s!=='granted')return;SV.perm=s;
  if(s==='granted'){SV.err='';await svSync();}
  else if(ask&&s==='denied'){SV.err="The browser wasn't allowed to change "+SV.rec.name+", so your game is only being kept in this browser for now. Pick it in Local saves to try again.";}
  svUi();
}
{const ask=()=>{if(SV.mode==='local'&&SV.rec&&SV.perm!=='granted'&&!SV.asked){SV.asked=true;svConnect(true);}};
 document.addEventListener('click',ask,true);document.addEventListener('keydown',e=>{if(e.key!=='Escape')ask();},true);}
// ---- switching ----
async function svGo(fn){if(SV.busy)return;SV.busy=true;SV.status='';SV.ok='';svUi();try{await fn();}catch(e){SV.status=e&&e.name==='AbortError'?'':(e&&e.message||String(e));}SV.busy=false;svUi();}
// Local save, in the file rec: data is what goes in it (null: whatever the file has already)
async function svUseLocal(rec,data){
  if(TENV)throw new Error('Leave the Testing Environment first: your world is parked while you\'re in it.');
  if(await svPerm(rec.handle,true)!=='granted')throw new Error('The browser needs your permission to save in '+rec.name+'. Pick it again and choose Allow (or "Allow on every visit").');
  let o=null;if(!data){o=await svRead(rec.handle);if(o.empty)data={};}
  // (put the browser world aside, or write the last file's last moments to it, before the working copy is swapped)
  const now=SV.mode==='local'&&SV.rec&&SV.rec.id===rec.id?null:await svLeave();
  const d=data||o.data,t=data?Date.now():(+o.t||Date.now());
  if(data)await svWrite(rec.handle,svText(d,t));
  try{await svApply(d);}catch(e){if(now&&SV.mode==='browser'){try{await svApply(now);}catch(e2){}}throw new Error("This browser hasn't room to load that save.");}
  rec.t=Date.now();rec.size=svBytes(d);await svPut(rec);
  SV.mode='local';SV.cur=rec.id;SV.b=null;SV.t=t;svSaveMode();svReload();
}
// (whatever's being played, put away before another is brought in: a browser world aside with the rest, a file's last
// moments written to it)
async function svLeave(){
  if(SV.gone)return null;   // (the world played has just been deleted: nothing of it to keep)
  if(TENV)throw new Error('Leave the Testing Environment first: your world is parked while you\'re in it.');
  if(saveBlocked)throw new Error("Not while you're in someone else's online game.");
  if(WB.pending)throw new Error("Just a moment: the world's still loading.");
  svFlush();const now=svData();
  if(SV.mode==='browser')await svPark(now);
  else if(SV.rec&&SV.perm==='granted'&&!SV.block){try{await svWrite(SV.rec.handle,svText(now,Date.now()));SV.rec.size=svBytes(now);await svPut(SV.rec);}catch(e){}}
  return now;}
// a browser world, brought back to be played
async function svUseBrowser(w){
  if(SV.mode==='browser'&&SV.b===w.id)return;
  const now=await svLeave(),d=await svKv('bw:'+w.id);
  try{await svApply(d&&typeof d==='object'?d:{});}catch(e){if(now)try{await svApply(now);}catch(e2){}throw new Error("This browser hasn't room to load "+w.name+'.');}
  await svKv('bw:'+w.id,null);w.t=Date.now();await svWorldsPut();
  SV.mode='browser';SV.cur=null;SV.b=w.id;SV.t=0;svSaveMode();svReload();
}
// a new browser world (New world's settings: cfg, seed sd, spawn sp; txt the seed as typed), the one played kept in the list
async function svNewWorld(cfg,sd,sp,txt,name){
  await svLeave();
  const w={id:svNewId(),name:String(name||'').trim().slice(0,40)||svName(txt),seed:sd,t:Date.now(),size:0};
  SV.worlds.push(w);await svWorldsPut();
  for(const k of SV_KEYS())localStorage.removeItem(k);
  SV.mode='browser';SV.cur=null;SV.b=w.id;SV.t=0;svSaveMode();
  if(!freshWorld([],undefined,cfg,sd,sp))throw new Error("This browser hasn't room for a new world.");
}
// a new world in a file: the browser's picker, opened straight from the click (it won't open later), named for it
function svNewWorldFile(cfg,sd,sp,name){
  const p=window.showSaveFilePicker({suggestedName:svFileName(name)+'.json',types:SV_TYPES,id:'gsg-saves'});
  return (async()=>{const h=await p,r=await svRec(h);r.name=h.name;const d={};d[SAVE_KEY]=JSON.stringify(freshSave([],undefined,cfg,sd,sp));await svUseLocal(r,d);})();}
// a browser world gone for good (asked first)
async function svDelete(w){const cur=SV.mode==='browser'&&SV.b===w.id;if(cur)svGone();
  await svKv('bw:'+w.id,null);SV.worlds=SV.worlds.filter(x=>x.id!==w.id);await svWorldsPut();SV.ok='Deleted '+w.name+'.';
  if(cur)await svNext();}
// (a save file deleted from the computer, where the browser can: FileSystemHandle.remove, Chrome and Edge. It needs leave
// to change the file, asked for straight from the click)
const svCanRemove=r=>!!(r&&r.handle&&typeof r.handle.remove==='function');
async function svDeleteFile(r){
  if(await svPerm(r.handle,true)!=='granted')throw new Error("The browser wasn't allowed to delete "+r.name+'.');
  const cur=SV.mode==='local'&&SV.cur===r.id;if(cur)svGone();
  try{await r.handle.remove();}catch(e){if(cur)SV.gone=false,saveBlocked=false;throw new Error("Couldn't delete "+r.name+(e&&e.message?': '+e.message:'.'));}
  await svForget(r.id);SV.files=SV.files.filter(f=>f.id!==r.id);SV.ok='Deleted '+r.name+'.';
  if(cur)await svNext();}
// (taken off the list; the one being played gets its last moments first, then another's brought in)
async function svForgetFile(r){const cur=SV.mode==='local'&&SV.cur===r.id;
  if(cur){await svLeave();svGone();}
  await svForget(r.id);SV.files=SV.files.filter(f=>f.id!==r.id);
  if(cur)await svNext();}
// (the world being played is going: nothing saves it again from here on, the working copy or its file)
function svGone(){SV.gone=true;clearTimeout(saveTimer);saveBlocked=true;}
// (and then the world played most lately is brought in, or with none left, a new one, so there's always a world)
async function svNext(){
  const L=[...SV.worlds.map(w=>({w,t:w.t})),...(SV.can?SV.files:[]).map(r=>({r,t:r.t}))].sort((a,b)=>(b.t||0)-(a.t||0));
  for(const n of L){try{if(n.w)return await svUseBrowser(n.w);return await svUseLocal(n.r,null);}catch(e){}}
  const w={id:svNewId(),name:svName(''),seed:null,t:Date.now(),size:0};SV.worlds.push(w);await svWorldsPut();
  for(const k of SV_KEYS())localStorage.removeItem(k);
  SV.mode='browser';SV.cur=null;SV.b=w.id;SV.t=0;svSaveMode();
  if(!freshWorld([]))location.reload();}
// (a file picked from the browser's own picker: the one already listed if it's the same file)
async function svRec(h){for(const r of SV.files){try{if(await r.handle.isSameEntry(h))return r;}catch(e){}}
  return {id:(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)),name:h.name,handle:h,t:Date.now()};}
const SV_TYPES=[{description:"Goblin-Stompin' Gus save",accept:{'application/json':['.json']}}];
// ---- the menu: the card that pops out beside Play listing every world, in this browser and in files ----
const svEl=id=>document.getElementById(id);
function svWhen(t){if(!t)return '';const d=new Date(t),n=new Date();
  return (d.toDateString()===n.toDateString()?'today':d.toLocaleDateString(undefined,{day:'numeric',month:'short'}))+' at '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});}
function svSize(n){return !(n>0)?'':n<1024?n+' B':n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(n<10485760?1:0)+' MB';}
// (the world being played, measured as its file would be; the files, as they are on disk where the browser lets the game
// look, else as they were last written. Measured each time the card opens)
async function svMeasure(){
  if(SV.mode==='browser'&&SV.b&&!WB.pending)try{SV.sizes[SV.b]=svBytes(svData());}catch(e){}
  for(const r of SV.files){try{if(await r.handle.queryPermission({mode:'read'})==='granted')r.size=(await r.handle.getFile()).size;}catch(e){}}
  if(SV.mode==='local'&&SV.rec&&!WB.pending)try{if(!SV.rec.size)SV.rec.size=svBytes(svData());}catch(e){}
  svUi();}
// (are you sure? one question at a time under the list, deleting a world: yes, and for a save file a second answer, Forget:
// off the list, the file kept. Either can be left out, yes as null)
function svAsk(txt,yes,fn,alt,altFn){SV.ask=fn;SV.askAlt=altFn||null;svEl('saveAskTxt').textContent=txt;
  const y=svEl('saveAskYes'),a=svEl('saveAskAlt');y.hidden=!yes;if(yes)y.textContent=yes;y.classList.toggle('sv-danger',yes==='Delete');
  a.hidden=!alt;if(alt)a.textContent=alt;svEl('saveAsk').hidden=false;
  const b=svEl('saveAskNo');if(inputKind==='pad')padFocus(b);else b.focus();}
function svAskClose(){SV.ask=null;SV.askAlt=null;svEl('saveAsk').hidden=true;}
// (a world's delete: the red X beside its box)
function svDelBtn(fn){const b=document.createElement('button');b.type='button';b.className='sv-del';b.textContent='\u2715';b.title='Delete';b.setAttribute('aria-label','Delete');b.disabled=SV.busy;b.addEventListener('click',fn);return b;}
function svUi(){
  const L=svEl('saveList');if(!L)return;
  svEl('saveIntro').textContent=SV.can?'':SV.why;
  // (export works everywhere; import is for browsers without Local save, since Open a save file does the same there)
  svEl('saveExport').disabled=SV.busy;svEl('saveImport').disabled=SV.busy;svEl('newWorld').disabled=SV.busy;
  // every world: the one being played first, then the last played
  const rows=[...SV.worlds.map(w=>({w,cur:SV.mode==='browser'&&w.id===SV.b,t:w.t})),...(SV.can?SV.files:[]).map(r=>({r,cur:SV.mode==='local'&&r.id===SV.cur,t:r.t}))];
  if(!rows.some(x=>x.cur)&&SV.mode==='browser')rows.push({w:{id:null,name:'This world',seed},cur:true});   // (no list to keep it in: no IndexedDB)
  rows.sort((a,b)=>(b.cur-a.cur)||((b.t||0)-(a.t||0)));
  L.textContent='';L.hidden=false;
  // (picked: the one played, till another's clicked)
  const key=x=>x.w?'w:'+x.w.id:'f:'+x.r.id,sel=SV.sel&&rows.some(x=>key(x)===SV.sel)?SV.sel:rows.length?key(rows[0]):null;
  SV.selRow=null;
  for(const x of rows){const row=document.createElement('div'),on=key(x)===sel;row.className='sv-row'+(x.cur?' cur':'')+(on?' sel':'');if(on)SV.selRow=x;
    const box=document.createElement('div');box.className='sv-box';
    const go=document.createElement('button');go.type='button';go.className='sv-file';go.disabled=SV.busy;
    const nm=document.createElement('b'),inf=document.createElement('small');go.append(nm,inf);box.append(go);row.append(box);
    const playing=x.cur?" It's the world you're playing.":'';
    if(x.w){const w=x.w,sz=svSize(x.cur?SV.sizes[w.id]:w.size);nm.textContent=w.name;
      inf.textContent=[x.cur?'Playing':'In this browser',sz,x.cur?'':'last played '+svWhen(w.t)].filter(Boolean).join(' · ');
      if(w.id)row.append(svDelBtn(()=>svAsk('Delete '+w.name+'?'+playing+" It can't be undone.",'Delete',()=>svGo(()=>svDelete(w)))));}
    else{const r=x.r,sz=svSize(r.size);nm.textContent=r.name;
      inf.textContent=x.cur?['Playing',sz,SV.perm==='granted'?'saved '+(svWhen(SV.t)||'just now'):'Play to let the game save to it'].filter(Boolean).join(' · '):['File',sz,'last played '+svWhen(r.t)].filter(Boolean).join(' · ');
      // (a save file: deleted from the computer where the browser can, or forgotten: off the list, the file kept)
      const fg=()=>svGo(()=>svForgetFile(r)),cur=x.cur?' Another world is loaded instead.':'';
      row.append(svDelBtn(()=>svCanRemove(r)
        ?svAsk('Delete '+r.name+' from your computer, or just forget it (off this list)?'+playing+" Deleting can't be undone.",'Delete',()=>svGo(()=>svDeleteFile(r)),'Forget',fg)
        :svAsk('Forget '+r.name+'? It comes off this list; the file stays.'+playing+cur,null,null,'Forget',fg)));}
    go.addEventListener('click',()=>{SV.sel=key(x);svUi();svPlayFocus();});
    if(on){const pb=document.createElement('button');pb.type='button';pb.className='sv-play';pb.textContent='Play';pb.disabled=SV.busy||netOn();pb.addEventListener('click',()=>svPlay(x));box.append(pb);}
    L.append(row);}
  const st=svEl('saveStatus');st.textContent=SV.busy?'Just a moment…':(SV.status||SV.err||SV.ok||'');
  st.classList.toggle('bad',!!(SV.status||SV.err)&&!SV.busy);
  try{seedLine();}catch(e){}
  try{titlePopPlace();}catch(e){}
}
// (the line under the menu and at the foot of the pause menu: the version, the city's seed and where it's saved)
function seedLine(){const sn=svEl('seedNote');if(!sn)return;
  const where=SV.mode==='local'&&SV.rec?(SV.perm==='granted'&&!SV.block?' · saving to '+SV.rec.name:' · saving in this browser until '+SV.rec.name+' can be reached'):'';   // (a browser save goes without saying)
  const t=TENV?`Testing Environment · ${TENV.boxes.length} structure${TENV.boxes.length===1?'':'s'} spawned · seed ${seed}`:`World seed ${seed}${worldCfgSent()?' · custom':''} · endless${where}`;
  sn.textContent='';const v=document.createElement('span');v.className='sn-ver';v.textContent='Version '+GAME_VER+' · ';sn.append(v,t);}
// ---- The title screen's Play and Split screen (SV.coop): the worlds to choose from. A row clicked is picked, and its Play (at the row's right end)
// starts it: the one loaded just starts, another is brought in (a reload) and started as the page comes back (SV_GO).
// Online, in the Testing Environment, or with no list to keep (no IndexedDB), Play just starts ----
const svPlayList=()=>atTitle&&!!window.indexedDB&&!TENV&&!netOn();
function svListToggle(coop){
  if(!svEl('savePanel').hidden&&SV.coop===!!coop){titlePop(null);return;}
  SV.coop=!!coop;svAskClose();SV.ok='';SV.status='';SV.sel=null;titlePop('savePanel');svUi();svMeasure();
  if(SV.mode==='local'&&SV.perm!=='granted')svConnect(true);
  svPlayFocus();}
function svPlayFocus(){const b=svEl('saveList').querySelector('.sv-play');if(!b)return;if(inputKind==='pad')padFocus(b);else b.focus({preventScroll:true});}
function svPlay(x){
  if(x.cur){const go=()=>{titlePop(null);startPlay(SV.coop?'coop':'solo',inputKind==='pad');};
    if(x.r&&SV.perm!=='granted'){svGo(()=>svConnect(true)).then(go);return;}
    go();return;}
  svGoOn();svGo(()=>x.w?svUseBrowser(x.w):svUseLocal(x.r,null));}
// (a world chosen, or a new one made, reloads the page: it's started as the page comes back, if that's within a minute)
const SV_GO='gsg-play-on-load';
// (with how: Split screen's in co-op)
function svGoOn(){try{sessionStorage.setItem(SV_GO,Date.now()+(SV.coop?' coop':''));}catch(e){}}
{let v='';try{v=sessionStorage.getItem(SV_GO)||'';sessionStorage.removeItem(SV_GO);}catch(e){}
  const t=parseInt(v,10)||0;
  if(t&&Date.now()-t<60000)setTimeout(()=>{if(atTitle&&menuOpen)startPlay(/coop$/.test(v)?'coop':'solo');},0);}
{
  svEl('saveAskYes').addEventListener('click',()=>{const fn=SV.ask;svAskClose();if(fn)fn();});
  svEl('saveAskAlt').addEventListener('click',()=>{const fn=SV.askAlt;svAskClose();if(fn)fn();});
  svEl('saveAskNo').addEventListener('click',()=>{svAskClose();const b=svEl('newWorld');if(inputKind==='pad')padFocus(b);else b.focus();});
}
// ---- Export and import: a save file downloaded by hand, and one read back in. They're the same files Local save writes,
// so they open in either. Any browser can do this, Firefox and phones too, where Local save can't. ----
// (asking the browser not to clear the game's storage when the disk gets low: Firefox asks the player, Chrome decides
// for itself; once is enough)
let svPersistAsked=false;
function svPersist(){if(svPersistAsked)return;svPersistAsked=true;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}}
function svExportName(){const d=new Date(),z=n=>String(n).padStart(2,'0');return 'gus-world-'+seed+'-'+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'.json';}
// (the world picked in the list: the one played as it is this moment, another browser world as it was put aside, a save
// file as it is on the disk)
async function svExport(x){
  if(saveBlocked)throw new Error("In someone else's online game it's their world: they can export it.");
  let d,t=Date.now(),name=svExportName();
  if(!x||x.cur){await svFlushAll();d=svData();}
  else if(x.w){d=await svKv('bw:'+x.w.id);if(!d||typeof d!=='object')throw new Error("Couldn't read "+x.w.name+'.');t=x.w.t||t;name=svFileName(x.w.name)+'.json';}
  else{await svPerm(x.r.handle,true);const o=await svRead(x.r.handle);if(o.empty)throw new Error(x.r.name+' is empty.');d=o.data;t=+o.t||t;name=x.r.name;}
  const url=URL.createObjectURL(await svPack(svText(d,t)));
  const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  SV.status='';SV.ok='Exported '+name+' (look in your Downloads).';
}
// (a file name from a world's name: no characters a disk won't take)
const svFileName=n=>String(n||'').trim().replace(/[\\/:*?"<>|]+/g,'').slice(0,40)||'gus-world';
// (an imported file becomes a world of its own in this browser, beside the others, and is played straight away)
async function svImport(f){
  if(!f)return;if(f.size>200e6)throw new Error("That file's too big to be a save.");
  const o=svParse(await svFileText(f));if(o.empty)throw new Error("That file's empty.");
  if(!window.indexedDB)throw new Error("This browser can't keep another world.");
  const now=await svLeave(),w={id:svNewId(),name:String(f.name).replace(/\.json$/i,'').slice(0,40)||svName(''),seed:svSeedOf(o.data),t:Date.now(),size:f.size};
  try{await svApply(o.data);}catch(e){try{await svApply(now);}catch(e2){}throw new Error("This browser hasn't room to load "+f.name+'.');}
  SV.worlds.push(w);await svWorldsPut();
  SV.mode='browser';SV.cur=null;SV.b=w.id;SV.t=0;svSaveMode();SV.ok='Loading '+f.name+'…';svUi();setTimeout(svReload,400);
}
{const inp=svEl('saveImportFile');
 svEl('saveExport').addEventListener('click',()=>{if(SV.busy)return;svPersist();const x=SV.selRow;svGo(()=>svExport(x));});
 // Import: where the browser can (SV.can) the file's opened as a save file of the list's, played and saved back to, as Open
 // a save file was; elsewhere a copy's taken in as a browser world. (The picker must open straight from the click)
 svEl('saveImport').addEventListener('click',()=>{if(SV.busy)return;svPersist();
   if(SV.can){const p=window.showOpenFilePicker({types:SV_TYPES,id:'gsg-saves'});
     svGo(async()=>{const [h]=await p,r=await svRec(h);if(SV.mode==='local'&&r.id===SV.cur)return;await svUseLocal(r,null);});return;}
   inp.value='';inp.click();});
 inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];svGo(()=>svImport(f));});}
// (getting going: the known files and browser worlds, and the one in use. The first time, the browser's one world goes in
// the list, and so does one an older version put aside while a file was in use)
async function svWorldsInit(){
  let L=await svKv('worlds');const first=!Array.isArray(L);SV.worlds=first?[]:L;
  if(first){const old=await svKv('browser');
    if(old&&typeof old==='object'&&Object.keys(old).length){const w={id:svNewId(),name:svName(''),seed:svSeedOf(old),t:Date.now()-1,size:svBytes(old)};
      await svKv('bw:'+w.id,old);SV.worlds.push(w);await svKv('browser',null);}}
  if(SV.mode==='browser'&&!SV.worlds.some(w=>w.id===SV.b)){
    const w={id:svNewId(),name:svName(''),seed,t:Date.now()};SV.worlds.push(w);SV.b=w.id;svSaveMode();}
  else{const w=SV.worlds.find(w=>w.id===SV.b);if(w&&w.seed!==seed)w.seed=seed;}
  await svWorldsPut();}
(async()=>{
  await null;   // (once the whole script has run, load() included)
  if(WB.pending)await worldLoadBig();
  if(window.indexedDB&&!TENV&&!saveBlocked)try{await svWorldsInit();}catch(e){}
  if(SV.can)try{SV.files=await svFiles();}catch(e){SV.files=[];}
  if(SV.mode==='local'){SV.rec=SV.files.find(r=>r.id===SV.cur)||null;
    if(!SV.rec){SV.err=SV.can?"The save file in use last time isn't known any more: open it again, or pick another.":SV.why;}
    else{SV.perm=await svPerm(SV.rec.handle,false);if(SV.perm==='granted')await svSync();}}
  svUi();
})();
svUi();
