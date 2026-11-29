// The title menu's View Worlds card in the real page: the list, New world kept beside the one you had, switching back
// (smashed blocks and all), deleting, and its look. Usage, from tools/ui: node worldsui.js [outDir]
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const out=process.argv[2]||'shots';fs.mkdirSync(out,{recursive:true});
const three='file:///'+path.resolve(__dirname,'../../../../node_modules/three/build/three.min.js').replace(/\\/g,'/');
let html=fs.readFileSync(path.resolve(__dirname,'../../game/index.html'),'utf8');
html=html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"[^>]*><\/script>/,'<script src="'+three+'"></script>');
fs.writeFileSync(path.resolve(__dirname,'ip.html'),html);
const SAVE_KEY=html.match(/SAVE_KEY='([^']+)'/)[1];
let bad=0;const check=(what,ok,info)=>{if(!ok)bad++;console.log((what+' ').padEnd(56,'.'),ok?'ok':'FAIL',info!==undefined?JSON.stringify(info):'');};
(async()=>{
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(([k])=>{window.GSG_TEST=true;if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({seed:12345}));},[SAVE_KEY]);
const url='file:///'+path.resolve(__dirname,'ip.html').replace(/\\/g,'/');
const open=async()=>{await p.goto(url);await p.waitForTimeout(3500);};
const rows=()=>p.evaluate(()=>Array.from(document.querySelectorAll('#saveList .sv-row')).map(r=>({name:r.querySelector('b').textContent,info:r.querySelector('small').textContent,cur:r.classList.contains('cur'),x:(r.querySelector('.sv-del')||{}).title||''})));
const panel=async()=>{await p.evaluate(()=>document.getElementById('play').click());await p.waitForTimeout(800);return rows();};
// (a row picked, then its Play: the world played comes back through a reload and starts)
const pick=async name=>{await p.evaluate(n=>{for(const r of document.querySelectorAll('#saveList .sv-row'))if(r.querySelector('b').textContent===n)r.querySelector('.sv-file').click();},name);await p.waitForTimeout(200);};
const playPicked=async()=>{await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#saveList .sv-row.sel .sv-play')]);await p.waitForTimeout(4500);};
const inGame=()=>p.evaluate(()=>!window.__gsg('menuOpen'));
const toTitle=async()=>{await p.keyboard.press('Escape');await p.waitForTimeout(600);await p.evaluate(()=>window.__gsg('toTitle')());await p.waitForTimeout(300);};
const seed=()=>p.evaluate(()=>window.__gsg('seed'));
await open();
check('no Browser save / Local save switch, no New world on the menu',await p.evaluate(()=>!document.getElementById('saveSw')&&!document.querySelector('#titleMenu > .tm2 #newWorld')));
check('no View Worlds button',await p.evaluate(()=>!document.getElementById('worldsBtn')));
let r=await panel();check('Play opens the list: this world, playing, with its size',r.length===1&&r[0].cur&&/Playing · \d/.test(r[0].info),r);
check('the card: Import | Export under New world, no Open a save file',await p.evaluate(()=>{const i=document.getElementById('saveImport'),e=document.getElementById('saveExport');return !document.getElementById('saveOpen')&&i.textContent==='Import'&&e.textContent==='Export'&&i.parentNode===e.parentNode&&!!i.offsetParent&&i.getBoundingClientRect().top>document.getElementById('newWorld').getBoundingClientRect().top;}));
check("the picked world's Play is inside its box; a red X beside the box",await p.evaluate(()=>{const row=document.querySelector('#saveList .sv-row.sel'),box=row.querySelector('.sv-box'),pl=box&&box.querySelector('.sv-play'),x=row.querySelector('.sv-del');return !!pl&&box.lastElementChild===pl&&!!x&&x.parentNode===row&&!box.contains(x)&&x.textContent==='\u2715'&&getComputedStyle(x).color==='rgb(192, 57, 43)';}));
check("it's picked, with Play at its right end",await p.evaluate(()=>{const row=document.querySelector('#saveList .sv-row.sel'),b=row&&row.lastElementChild;const bx=row&&row.querySelector('.sv-box'),pb=bx&&bx.lastElementChild;return !!pb&&pb.className==='sv-play'&&pb.textContent==='Play'&&document.activeElement===pb;}));
await p.screenshot({path:out+'/worlds-1.png'});
// the world loaded, its Play: started with no reload
await p.evaluate(()=>window.__noReload=1);await p.click('#saveList .sv-row.sel .sv-play');await p.waitForTimeout(500);
check('Play on the world loaded: started, no reload',await inGame()&&await p.evaluate(()=>window.__noReload===1));await toTitle();
// Split screen: the list too, and its Play starts the world in co-op
await p.evaluate(()=>document.getElementById('playCoop').click());await p.waitForTimeout(500);
check('Split screen opens the list',await p.evaluate(()=>!document.getElementById('savePanel').hidden&&!!document.querySelector('#saveList .sv-row.sel .sv-play')));
await p.click('#saveList .sv-row.sel .sv-play');await p.waitForTimeout(500);
check('its Play: started in split screen',await inGame()&&await p.evaluate(()=>window.__gsg('players[1].active')));
await p.evaluate(()=>window.__gsg('deactivateP2')());await toTitle();
// smash something, so switching back can be checked
await p.evaluate(()=>{const G=window.__gsg,P=G('P1');G('crush')(P.pos.x+20,G('G')+1,P.pos.z+20,4,-4,6);G('save')();});await p.waitForTimeout(6000);
const ed1=await p.evaluate(()=>window.__gsg('chunkEdits').size);
// New world, with a seed typed as words
await p.evaluate(()=>document.getElementById('play').click());await p.waitForTimeout(400);await p.click('#newWorld');await p.waitForTimeout(300);
check("New world's button is Play",await p.evaluate(()=>document.getElementById('confirmYes').textContent)==='Play');
check('New world opens its settings in place of the card',await p.evaluate(()=>!document.getElementById('confirm').hidden&&document.getElementById('savePanel').hidden));
await p.click('#confirmNo');await p.waitForTimeout(300);
check('Cancel goes back to the card',await p.evaluate(()=>document.getElementById('confirm').hidden&&!document.getElementById('savePanel').hidden));
await p.click('#newWorld');await p.fill('#nwSeed','Banana');
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#confirmYes')]);await p.waitForTimeout(3500);
const want=await p.evaluate(()=>window.__gsg('seedFromText')('Banana'));
check('the new world has the seed typed',await seed()===want,await seed());
check("and it's started straight away",await inGame());await toTitle();
r=await panel();check('both listed: Banana playing, World 1 kept with its size',r.length===2&&r[0].name==='Banana'&&r[0].cur&&r[1].name==='World 1'&&/In this browser · \d.* · last played/.test(r[1].info),r);
check('nothing smashed in the new one',await p.evaluate(()=>window.__gsg('chunkEdits').size)===0);
await p.screenshot({path:out+'/worlds-2.png'});
// back to World 1: clicking the row only picks it
await pick('World 1');
check('clicking a row picks it: highlighted, its Play shown, nothing loaded',await p.evaluate(()=>{const s=[...document.querySelectorAll('#saveList .sv-row.sel')];return s.length===1&&s[0].querySelector('b').textContent==='World 1'&&!!s[0].querySelector('.sv-play')&&document.querySelectorAll('#saveList .sv-play').length===1;})&&await seed()===want);
await p.screenshot({path:out+'/worlds-2b-picked.png'});
await playPicked();
check('its Play: World 1, started',await inGame(),await seed());await toTitle();
// Export: the world picked, even one not being played (Banana, as it was put aside)
await panel();await pick('Banana');
const dl=await Promise.all([p.waitForEvent('download',{timeout:15000}).catch(()=>null),p.click('#saveExport')]).then(a=>a[0]);
check('Export: the picked world, named for it',!!dl&&dl.suggestedFilename()==='Banana.json',dl&&dl.suggestedFilename());
if(dl){const fp=out+'/Banana-export.json';await dl.saveAs(fp);const t=await p.evaluate(async(b64)=>{const u=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));return window.__gsg('svFileText')(new Blob([u]));},require('fs').readFileSync(fp).toString('base64'));
  check('the exported file holds Banana',JSON.parse(JSON.parse(t).data[SAVE_KEY]).seed===want);}
await p.evaluate(()=>document.getElementById('play').click());await p.waitForTimeout(300);
check('World 1 back: its seed',await seed()===12345,await seed());
const ed2=await p.evaluate(()=>window.__gsg('chunkEdits').size);
check('World 1 back: its smashed blocks',ed1>0&&ed2===ed1,{before:ed1,after:ed2});
r=await panel();check('World 1 playing, Banana kept',r.length===2&&r[0].name==='World 1'&&r[0].cur&&r[1].name==='Banana',r);
// delete Banana
await p.click('#saveList .sv-row:not(.cur) .sv-del');await p.waitForTimeout(300);
const ask=await p.evaluate(()=>({shown:!document.getElementById('saveAsk').hidden,txt:document.getElementById('saveAskTxt').textContent,yes:document.getElementById('saveAskYes').textContent}));
check('Delete asks first (a browser world: Delete or Cancel, no Forget)',ask.shown&&/Banana/.test(ask.txt)&&ask.yes==='Delete'&&await p.evaluate(()=>document.getElementById('saveAskAlt').hidden),ask);
await p.screenshot({path:out+'/worlds-3-delete.png'});
await p.click('#saveAskYes');await p.waitForTimeout(800);
r=await rows();check('Banana gone',r.length===1&&r[0].name==='World 1',r);
check('and gone from storage',await p.evaluate(()=>window.__gsg("svKv('worlds')").then(L=>L.length)) ===1);
// reload: the list is the same
await open();check('a plain reload stays on the title screen',!(await inGame()));r=await panel();check('after a reload: still just World 1',r.length===1&&r[0].name==='World 1'&&r[0].cur,r);
// Esc closes it
await p.keyboard.press('Escape');await p.waitForTimeout(300);check('Esc closes the card',await p.evaluate(()=>document.getElementById('savePanel').hidden));
// paused, in the game: no list, no Save now, and Esc still resumes
await p.evaluate(()=>document.getElementById('play').click());await p.waitForTimeout(400);await p.click('#saveList .sv-row.sel .sv-play');await p.waitForTimeout(2500);await p.keyboard.press('Escape');await p.waitForTimeout(800);
check('paused: no list, no Save now',await p.evaluate(()=>!document.getElementById('pause').hidden&&!document.getElementById('savePanel').offsetParent&&!document.getElementById('saveNow')));
await p.screenshot({path:out+'/worlds-4-paused.png'});
await p.keyboard.press('Escape');await p.waitForTimeout(500);
check('paused: Esc resumes',await p.evaluate(()=>document.getElementById('pause').hidden));
// ---- a save file (one in the browser's private file system, which has the same handles as a picked file), played, then
// deleted from disk while it's the world being played
await open();
await p.evaluate(async k=>{const G=window.__gsg,root=await navigator.storage.getDirectory(),h=await root.getFileHandle('opfs-world.json',{create:true});
  const d={};d[k]=JSON.stringify({seed:999});const w=await h.createWritable();await w.write(G('svText')(d,Date.now()-5000));await w.close();
  await G('svPut')({id:'f1',name:'opfs-world.json',handle:h,t:Date.now()-60000});},SAVE_KEY);
await open();r=await panel();
const fr=r.find(x=>x.name==='opfs-world.json');
check('a save file is listed, with its size, Delete and Forget',!!fr&&/^File · \d/.test(fr.info)&&fr.x==='Delete',r);
await pick('opfs-world.json');await playPicked();
check('the file played: its seed',await seed()===999,await seed());await toTitle();
r=await panel();
await p.click('#saveList .sv-row.cur .sv-del');await p.waitForTimeout(300);
const ask2=await p.evaluate(()=>document.getElementById('saveAskTxt').textContent);
check("deleting it offers Delete or Forget, and warns it's the one played",/from your computer, or just forget it.*It's the world you're playing/.test(ask2)&&await p.evaluate(()=>!document.getElementById('saveAskYes').hidden&&!document.getElementById('saveAskAlt').hidden&&document.getElementById('saveAskAlt').textContent==='Forget'),ask2);
await p.screenshot({path:out+'/worlds-5-delete-file.png'});
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#saveAskYes')]);await p.waitForTimeout(4500);
check('the file is gone from disk',await p.evaluate(async()=>{const root=await navigator.storage.getDirectory();try{await root.getFileHandle('opfs-world.json');return false;}catch(e){return true;}}));
check('World 1 loaded in its place',await seed()===12345,await seed());
r=await panel();check('the list: just World 1, playing',r.length===1&&r[0].name==='World 1'&&r[0].cur,r);
// ---- a save file forgotten from the question: off the list, the file still on disk
await p.evaluate(async k=>{const G=window.__gsg,root=await navigator.storage.getDirectory(),h=await root.getFileHandle('keep-me.json',{create:true});
  const d={};d[k]=JSON.stringify({seed:5});const w=await h.createWritable();await w.write(G('svText')(d,Date.now()-5000));await w.close();
  await G('svPut')({id:'f2',name:'keep-me.json',handle:h,t:Date.now()-90000});},SAVE_KEY);
await open();r=await panel();
await p.evaluate(()=>{for(const r of document.querySelectorAll('#saveList .sv-row'))if(r.querySelector('b').textContent==='keep-me.json')r.querySelector('.sv-del').click();});await p.waitForTimeout(300);
await p.screenshot({path:out+'/worlds-6-forget.png'});
await p.click('#saveAskAlt');await p.waitForTimeout(800);
r=await rows();check('Forget: off the list',!r.some(x=>x.name==='keep-me.json'),r);
check('and the file is still on disk',await p.evaluate(async()=>{const root=await navigator.storage.getDirectory();try{await root.getFileHandle('keep-me.json');return true;}catch(e){return false;}}));
// ---- the last world, deleted while it's played: a new one is made
await p.click('#saveList .sv-row.cur .sv-del');await p.waitForTimeout(300);
const ask3=await p.evaluate(()=>document.getElementById('saveAskTxt').textContent);
check('deleting the world played warns so',/World 1\? It's the world you're playing\. It can't be undone/.test(ask3),ask3);
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#saveAskYes')]);await p.waitForTimeout(4500);
const s3=await seed();r=await panel();
const e3=await p.evaluate(()=>window.__gsg('chunkEdits').size);
check('a new world in its place, nothing of the old one',s3!==12345&&r.length===1&&r[0].cur&&e3===0,{seed:s3,r,e3});
check('the deleted world is gone from storage',await p.evaluate(()=>window.__gsg("svKv('worlds')").then(L=>L.length===1&&L[0].seed!==12345)));
// ---- New world: no New file buttons; a name typed, kept in site data
check('no New file buttons on the card',await p.evaluate(()=>!document.getElementById('saveNewCopy')&&!document.getElementById('saveNewFresh')));
await p.click('#newWorld');await p.waitForTimeout(300);
check('New world: name box, Site data chosen',await p.evaluate(()=>{const n=document.getElementById('nwName');return !!n&&n.value===''&&/^World \d/.test(n.placeholder)&&!document.getElementById('nwWhere').hidden&&document.getElementById('nwSite').getAttribute('aria-checked')==='true';}));
await p.fill('#nwName','Kiwi Town');await p.fill('#nwSeed','77');
await p.screenshot({path:out+'/worlds-6-new.png'});
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#confirmYes')]);await p.waitForTimeout(3500);
check('named world made: its seed',await seed()===77,await seed());check('and started',await inGame());await toTitle();
r=await panel();check('listed by the name typed, in this browser, playing',r[0]&&r[0].name==='Kiwi Town'&&r[0].cur,r);
// ---- New world in a local file (the picker stood in for by a file in the browser's private file system)
await p.evaluate(()=>{window.__pick=null;window.showSaveFilePicker=async o=>{window.__pick=o;const root=await navigator.storage.getDirectory();return root.getFileHandle('picked.json',{create:true});};});
await p.click('#newWorld');await p.waitForTimeout(300);
await p.fill('#nwName','Mango: Bay');await p.fill('#nwSeed','4242');await p.click('#nwLocal');
check('Local file chosen',await p.evaluate(()=>document.getElementById('nwLocal').getAttribute('aria-checked')==='true'&&document.getElementById('nwSite').getAttribute('aria-checked')==='false'));
await p.screenshot({path:out+'/worlds-7-local.png'});
const picked=p.evaluate(()=>new Promise(res=>{const t=setInterval(()=>{if(window.__pick){clearInterval(t);res(window.__pick.suggestedName);}},20);}));
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#confirmYes')]);
const sug=await picked.catch(()=>null);await p.waitForTimeout(4500);
check('the picker suggests the name typed',sug==='Mango Bay.json',sug);
check('the file world played: its seed',await seed()===4242,await seed());check('and started',await inGame());await toTitle();
r=await panel();check('the file listed, playing; Kiwi Town kept',r.some(x=>x.name==='picked.json'&&x.cur&&/^Playing/.test(x.info))&&r.some(x=>x.name==='Kiwi Town'&&!x.cur),r);
check('the file holds the new world',await p.evaluate(async k=>{const root=await navigator.storage.getDirectory(),h=await root.getFileHandle('picked.json'),t=await window.__gsg('svFileText')(await h.getFile());const o=JSON.parse(t);const d=o.data||o;return JSON.parse(d[k]).seed;},SAVE_KEY)===4242);
console.log(errs.join('\n')||'no page errors');
console.log(bad?'FAILED '+bad:'all ok');await b.close();process.exit(bad?1:0);})();
