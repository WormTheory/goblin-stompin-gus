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
const rows=()=>p.evaluate(()=>Array.from(document.querySelectorAll('#saveList .sv-row')).map(r=>({name:r.querySelector('b').textContent,info:r.querySelector('small').textContent,cur:r.classList.contains('cur'),x:(r.querySelector('.sv-x')||{}).textContent||''})));
const panel=async()=>{await p.click('#worldsBtn');await p.waitForTimeout(800);return rows();};
const seed=()=>p.evaluate(()=>window.__gsg('seed'));
await open();
check('no Browser save / Local save switch, no New world on the menu',await p.evaluate(()=>!document.getElementById('saveSw')&&!document.querySelector('#titleMenu > .tm2 #newWorld')));
check('View Worlds is on the menu',await p.evaluate(()=>{const e=document.getElementById('worldsBtn');return !!e&&e.offsetParent!==null&&e.textContent;}));
let r=await panel();check('the card lists this world, playing, with its size',r.length===1&&r[0].cur&&/Playing · \d/.test(r[0].info),r);
await p.screenshot({path:out+'/worlds-1.png'});
// smash something, so switching back can be checked
await p.evaluate(()=>{const G=window.__gsg,P=G('P1');G('crush')(P.pos.x+20,G('G')+1,P.pos.z+20,4,-4,6);G('save')();});await p.waitForTimeout(6000);
const ed1=await p.evaluate(()=>window.__gsg('chunkEdits').size);
// New world, with a seed typed as words
await p.click('#newWorld');await p.waitForTimeout(300);
check('New world opens its settings in place of the card',await p.evaluate(()=>!document.getElementById('confirm').hidden&&document.getElementById('savePanel').hidden));
await p.click('#confirmNo');await p.waitForTimeout(300);
check('Cancel goes back to the card',await p.evaluate(()=>document.getElementById('confirm').hidden&&!document.getElementById('savePanel').hidden));
await p.click('#newWorld');await p.fill('#nwSeed','Banana');
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#confirmYes')]);await p.waitForTimeout(3500);
const want=await p.evaluate(()=>window.__gsg('seedFromText')('Banana'));
check('the new world has the seed typed',await seed()===want,await seed());
r=await panel();check('both listed: Banana playing, World 1 kept with its size',r.length===2&&r[0].name==='Banana'&&r[0].cur&&r[1].name==='World 1'&&/In this browser · \d.* · last played/.test(r[1].info),r);
check('nothing smashed in the new one',await p.evaluate(()=>window.__gsg('chunkEdits').size)===0);
await p.screenshot({path:out+'/worlds-2.png'});
// back to World 1
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#saveList .sv-row:not(.cur) .sv-file')]);await p.waitForTimeout(4500);
check('World 1 back: its seed',await seed()===12345,await seed());
const ed2=await p.evaluate(()=>window.__gsg('chunkEdits').size);
check('World 1 back: its smashed blocks',ed1>0&&ed2===ed1,{before:ed1,after:ed2});
r=await panel();check('World 1 playing, Banana kept',r.length===2&&r[0].name==='World 1'&&r[0].cur&&r[1].name==='Banana',r);
// delete Banana
await p.click('#saveList .sv-row:not(.cur) .sv-x');await p.waitForTimeout(300);
const ask=await p.evaluate(()=>({shown:!document.getElementById('saveAsk').hidden,txt:document.getElementById('saveAskTxt').textContent,yes:document.getElementById('saveAskYes').textContent}));
check('Delete asks first',ask.shown&&/Banana/.test(ask.txt)&&ask.yes==='Delete',ask);
await p.screenshot({path:out+'/worlds-3-delete.png'});
await p.click('#saveAskYes');await p.waitForTimeout(800);
r=await rows();check('Banana gone',r.length===1&&r[0].name==='World 1',r);
check('and gone from storage',await p.evaluate(()=>window.__gsg("svKv('worlds')").then(L=>L.length)) ===1);
// reload: the list is the same
await open();r=await panel();check('after a reload: still just World 1',r.length===1&&r[0].name==='World 1'&&r[0].cur,r);
// Esc closes it
await p.keyboard.press('Escape');await p.waitForTimeout(300);check('Esc closes the card',await p.evaluate(()=>document.getElementById('savePanel').hidden));
// paused, in the game: not there, even left open on the title screen, and Esc still resumes
await p.evaluate(()=>document.getElementById('worldsBtn').click());await p.waitForTimeout(500);check('the card left open on the title screen',await p.evaluate(()=>!document.getElementById('savePanel').hidden));
await p.evaluate(()=>document.getElementById('play').click());await p.waitForTimeout(2500);await p.keyboard.press('Escape');await p.waitForTimeout(800);
check('paused: no View Worlds, no card, no Save now',await p.evaluate(()=>!document.getElementById('pause').hidden&&!document.getElementById('worldsBtn').offsetParent&&!document.getElementById('savePanel').offsetParent&&!document.getElementById('saveNow')));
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
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.evaluate(()=>{for(const r of document.querySelectorAll('#saveList .sv-row'))if(r.querySelector('b').textContent==='opfs-world.json')r.querySelector('.sv-file').click();})]);await p.waitForTimeout(4500);
check('the file played: its seed',await seed()===999,await seed());
r=await panel();
await p.click('#saveList .sv-row.cur .sv-x');await p.waitForTimeout(300);
const ask2=await p.evaluate(()=>document.getElementById('saveAskTxt').textContent);
check("deleting it warns it's the one being played",/from your computer\? It's the world you're playing/.test(ask2),ask2);
await p.screenshot({path:out+'/worlds-5-delete-file.png'});
await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.click('#saveAskYes')]);await p.waitForTimeout(4500);
check('the file is gone from disk',await p.evaluate(async()=>{const root=await navigator.storage.getDirectory();try{await root.getFileHandle('opfs-world.json');return false;}catch(e){return true;}}));
check('World 1 loaded in its place',await seed()===12345,await seed());
r=await panel();check('the list: just World 1, playing',r.length===1&&r[0].name==='World 1'&&r[0].cur,r);
// ---- the last world, deleted while it's played: a new one is made
await p.click('#saveList .sv-row.cur .sv-x');await p.waitForTimeout(300);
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
check('named world made: its seed',await seed()===77,await seed());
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
check('the file world played: its seed',await seed()===4242,await seed());
r=await panel();check('the file listed, playing; Kiwi Town kept',r.some(x=>x.name==='picked.json'&&x.cur&&/^Playing/.test(x.info))&&r.some(x=>x.name==='Kiwi Town'&&!x.cur),r);
check('the file holds the new world',await p.evaluate(async k=>{const root=await navigator.storage.getDirectory(),h=await root.getFileHandle('picked.json'),t=await (await h.getFile()).text();const o=JSON.parse(t);const d=o.data||o;return JSON.parse(d[k]).seed;},SAVE_KEY)===4242);
console.log(errs.join('\n')||'no page errors');
console.log(bad?'FAILED '+bad:'all ok');await b.close();process.exit(bad?1:0);})();
