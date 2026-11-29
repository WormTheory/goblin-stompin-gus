// Split-screen pause menus on each player's own half, and the map's button (M, D-pad up), in the real page (stub 3D).
// Start opens the whole menu over that player's half of the screen, and only they stop: the other plays on. Both can be
// in their menus at once (the city stops then): one is live, the other a still copy that comes alive the moment its
// player does something in it, keeping where they were. M or D-pad up opens the Map straight away (as
// whoever pressed it), and the button again or B goes back to the game. Two pretend controllers stand in for the players.
// Usage (from tools/ui, after: python3 ../build_ui.py ../../game/index.html ui.html): node halfmenu.js [outDir]
const {chromium}=require('playwright');const out=process.argv[2]||'shots';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
await p.addInitScript(()=>{window.GSG_TEST=true;const mk=i=>({index:i,id:'pad'+i,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))});
  window.__pads=[mk(0),mk(1)];navigator.getGamepads=()=>window.__pads;
  window.__tap=async(i,btn)=>{const B=window.__pads[i].buttons[btn];B.pressed=true;B.value=1;await new Promise(r=>setTimeout(r,120));B.pressed=false;B.value=0;await new Promise(r=>setTimeout(r,120));};});
await p.goto('file://'+process.cwd()+'/ui.html');await p.waitForTimeout(1500);
const tap=(i,btn)=>p.evaluate(([i,btn])=>window.__tap(i,btn),[i,btn]);
const st=()=>p.evaluate(()=>{const G=window.__gsg,pe=document.getElementById('pause'),r=pe.getBoundingClientRect(),snap=i=>{const q=window.__gsg('players')[i];return q.msnap?'still:'+q.mst.tab:'';};
  return {menu:!pe.hidden,half:pe.classList.contains('half'),rect:pe.hidden?'':[r.left,r.top,r.width,r.height].map(Math.round).join(','),who:G('menuBy')?G('charName(menuBy)'):'',
    tab:G('curTab'),playing:G('playing'),p1:G('P1.paused')?'paused':'plays',p2:G('P2.paused')?'paused':'plays',p1snap:snap(0),p2snap:snap(1),snaps:document.querySelectorAll('.pause.msnap').length};});
const say=async(t)=>console.log(t.padEnd(44),JSON.stringify(await st()));
let ok=true;const want=async(t,f)=>{const s=await st();const g=f(s);if(!g)ok=false;console.log((g?'ok   ':'FAIL ')+t.padEnd(40),JSON.stringify(s));};
// (alone first: M and D-pad up)
await p.click('#play');await p.evaluate(()=>(document.querySelector('#savePanel:not([hidden]) .sv-play')||{click(){}}).click());await p.waitForTimeout(500);
await p.evaluate(()=>{const ok=document.getElementById('pause').hidden;if(!ok)window.__gsg('startPlay')('solo');});await p.waitForTimeout(300);
await say('playing solo');
await p.keyboard.down('KeyM');await p.waitForTimeout(80);await p.keyboard.up('KeyM');await p.waitForTimeout(300);await want('solo: M opens the map',s=>s.menu&&s.tab==='map'&&!s.half);
await p.keyboard.down('KeyM');await p.waitForTimeout(80);await p.keyboard.up('KeyM');await p.waitForTimeout(300);await want('solo: M again, back to the game',s=>!s.menu);
await tap(0,12);await p.waitForTimeout(300);await want('solo: D-pad up opens the map',s=>s.menu&&s.tab==='map');
await tap(0,1);await p.waitForTimeout(300);await want('solo: B back to the game',s=>!s.menu);
await tap(0,9);await p.waitForTimeout(300);await want('solo: Start opens the menu (whole screen)',s=>s.menu&&s.tab==='game'&&!s.half);
await tap(0,9);await p.waitForTimeout(300);
// (split screen)
await p.evaluate(()=>window.__gsg('startPlay')('coop'));await p.waitForTimeout(500);await say('playing split screen');
await tap(1,9);await p.waitForTimeout(300);await want('P2 Start: their menu on the right half',s=>s.menu&&s.half&&s.who==='Gertie'&&s.rect.startsWith('800,0,800')&&s.p1==='plays'&&s.playing);
await p.screenshot({path:out+'/half-p2-menu.png'});
await tap(0,0);await p.waitForTimeout(200);await want('P1 A: still plays (no menu change)',s=>s.who==='Gertie'&&s.p1==='plays');
await tap(0,9);await p.waitForTimeout(300);await want('P1 Start: both in menus, the city stops',s=>s.who==='Gus'&&s.p2snap==='still:game'&&s.rect.startsWith('0,0,800')&&!s.playing&&s.snaps===1);
await tap(0,5);await p.waitForTimeout(300);await say('P1 RB: a screen of theirs');
await tap(1,5);await p.waitForTimeout(300);await want('P2 RB: their menu live, Gus’s kept still',s=>s.who==='Gertie'&&s.rect.startsWith('800,0,800')&&s.p1snap!==''&&s.p1snap!=='still:game'&&s.tab!=='game');
await p.screenshot({path:out+'/half-both.png'});
const p1tab=(await st()).p1snap.slice(6);
await tap(0,4);await p.waitForTimeout(300);await say('P1 LB: Gus’s live again, one screen back');
await want('  (Gus’s menu came back where it was)',s=>s.who==='Gus'&&s.p2snap!=='');
await tap(0,9);await p.waitForTimeout(300);await want('P1 Start: Gus plays, Gertie’s menu live',s=>s.who==='Gertie'&&s.p1==='plays'&&s.p2==='paused'&&s.playing&&s.snaps===0&&s.rect.startsWith('800,0,800'));
await tap(1,9);await p.waitForTimeout(300);await want('P2 Start: both play',s=>!s.menu&&s.p1==='plays'&&s.p2==='plays');
await tap(1,12);await p.waitForTimeout(300);await want('P2 D-pad up: their map, right half',s=>s.menu&&s.tab==='map'&&s.who==='Gertie'&&s.half&&s.p1==='plays');
await p.screenshot({path:out+'/half-p2-map.png'});
await p.keyboard.down('KeyM');await p.waitForTimeout(80);await p.keyboard.up('KeyM');await p.waitForTimeout(300);await want('P1 M (keyboard): Gus’s map too',s=>s.who==='Gus'&&s.tab==='map'&&s.p2snap==='still:map');
await p.keyboard.down('KeyM');await p.waitForTimeout(80);await p.keyboard.up('KeyM');await p.waitForTimeout(300);await want('P1 M again: Gus plays, Gertie’s map live',s=>s.who==='Gertie'&&s.tab==='map'&&s.p1==='plays');
await tap(1,1);await p.waitForTimeout(300);await want('P2 B: back to the game',s=>!s.menu&&s.p2==='plays');
await tap(1,9);await p.waitForTimeout(300);await tap(0,9);await p.waitForTimeout(300);
await p.keyboard.down('Escape');await p.waitForTimeout(80);await p.keyboard.up('Escape');await p.waitForTimeout(400);
await want('both menus, Esc (Gus’s keyboard): Gus plays',s=>s.who==='Gertie'&&s.p1==='plays'&&s.p2==='paused'&&s.snaps===0);
await tap(1,9);await p.waitForTimeout(300);
await p.setViewportSize({width:900,height:1400});await p.waitForTimeout(300);
await tap(1,9);await p.waitForTimeout(300);await want('portrait: P2 menu on the bottom half',s=>s.half&&s.rect.startsWith('0,700,900,700'));
await p.screenshot({path:out+'/half-p2-tb.png'});
await tap(1,9);await p.waitForTimeout(300);
// (player two in a window of their own: their menu's there, full size, and never the old Paused card)
await p.setViewportSize({width:1280,height:720});await p.waitForTimeout(300);
await p.evaluate(()=>{window.__gsg('W2').mode='win';});
const popP=p.waitForEvent('popup');await p.evaluate(()=>window.__gsg('w2Open')());const w2=await popP;await w2.setViewportSize({width:1280,height:720});await p.waitForTimeout(800);
const w2st=async()=>({...(await st()),w2menu:await w2.evaluate(()=>{const m=document.getElementById('pause');return m?(m.dataset.tab+(m.classList.contains('away')?' away':'')+' '+Math.round(m.getBoundingClientRect().width)):'';}),away:await p.evaluate(()=>document.getElementById('pause').classList.contains('away')),
  card:await p.evaluate(()=>window.__gsg('players').map(q=>q.ui.ppause.hidden?'':'CARD').join(''))});
const want2=async(t,f)=>{const s=await w2st();const g=f(s);if(!g)ok=false;console.log((g?'ok   ':'FAIL ')+t.padEnd(40),JSON.stringify(s));};
await want2('second window open',s=>!s.menu&&s.p1==='plays');
await tap(1,9);await p.waitForTimeout(400);await want2('P2 Start: their menu in their window',s=>s.who==='Gertie'&&s.away&&s.w2menu==='game 1280'&&!s.card&&s.p1==='plays');
await w2.screenshot({path:out+'/w2-p2-menu.png'});
await tap(1,5);await p.waitForTimeout(400);await want2('P2 RB: their window follows',s=>s.who==='Gertie'&&s.w2menu.startsWith(s.tab+' ')&&s.tab!=='game');
await tap(0,9);await p.waitForTimeout(400);await want2('P1 Start: both menus, city stops',s=>s.who==='Gus'&&!s.away&&s.p2snap!==''&&s.w2menu.startsWith(s.p2snap.slice(6)+' ')&&!s.playing&&!s.card);
await p.screenshot({path:out+'/w2-p1-menu.png'});
await tap(1,4);await p.waitForTimeout(400);await want2('P2 LB: theirs live again',s=>s.who==='Gertie'&&s.away&&s.p1snap!=='');
await tap(1,9);await p.waitForTimeout(400);await want2('P2 Start: P2 plays, Gus’s menu live',s=>s.who==='Gus'&&s.w2menu===''&&s.p2==='plays');
await tap(0,9);await p.waitForTimeout(400);await want2('P1 Start: both play',s=>!s.menu&&!s.card);
await tap(1,12);await p.waitForTimeout(400);await want2('P2 D-pad up: map in their window',s=>s.w2menu.startsWith('map')&&s.p1==='plays');
await tap(1,1);await p.waitForTimeout(400);await want2('P2 B: back to the game',s=>!s.menu&&s.w2menu==='');
// (Leave game: only in player two's menu; player two goes, and player one's menu, if up, is theirs full screen)
await tap(0,9);await p.waitForTimeout(300);await tap(1,9);await p.waitForTimeout(400);
const lv=()=>p.evaluate(()=>{const b=document.getElementById('leaveBtn');return !!(b&&b.offsetParent);});
await want2('P2 menu up again',s=>s.who==='Gertie');const lvP2=await lv();
await p.evaluate(()=>document.getElementById('leaveBtn').click());await p.waitForTimeout(500);
const solo=await p.evaluate(()=>({coop:window.__gsg('inCoop')(),half:document.getElementById('pause').classList.contains('half'),away:document.getElementById('pause').classList.contains('away')}));
await want2('Leave: Gus’s menu, full screen',s=>s.who==='Gus'&&!s.card&&s.w2menu==='');const lvP1=await lv();
if(!lvP2||lvP1||solo.coop||solo.half||solo.away){ok=false;console.log('FAIL Leave game',lvP2,lvP1,JSON.stringify(solo));}else console.log('ok   Leave game');
console.log(errs.join('\n')||'no errors');console.log(ok&&!errs.length?'halfmenu: passed':'halfmenu: FAILED');await b.close();process.exit(ok&&!errs.length?0:1);})();
