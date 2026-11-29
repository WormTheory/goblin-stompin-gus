// Real 3D check of the input prompt over a vehicle (ui/prompts.js): a goblin walks up to a car, the prompt shows its
// button and verb; gone on getting in, on walking away; none for Gus; split screen with both players as goblins.
// Usage, from tools/ui: node ipshot.js <outDir>
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const out=process.argv[2]||'shots';fs.mkdirSync(out,{recursive:true});
const three='file:///'+path.resolve(__dirname,'../../../../node_modules/three/build/three.min.js').replace(/\\/g,'/');
let html=fs.readFileSync(path.resolve(__dirname,'../../game/index.html'),'utf8');
html=html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"[^>]*><\/script>/,'<script src="'+three+'"></script>');
fs.writeFileSync(path.resolve(__dirname,'ip.html'),html);
const SAVE_KEY=html.match(/SAVE_KEY='([^']+)'/)[1];
(async()=>{
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1280,height:720}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200));});
await p.addInitScript(([k])=>{window.GSG_TEST=true;if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({seed:12345}));},[SAVE_KEY]);
await p.goto('file:///'+path.resolve(__dirname,'ip.html').replace(/\\/g,'/'));await p.waitForTimeout(3000);
await p.evaluate(()=>(document.getElementById('play').click(),(document.querySelector('#savePanel:not([hidden]) .sv-play')||{click(){}}).click()));await p.waitForTimeout(12000);
const st=i=>p.evaluate(i=>{const G=window.__gsg,P=G('players')[i],e=P.prm&&P.prm.el;
  const feed=Array.from((P.ui.feed||{children:[]}).children).map(c=>c._s).join(' / ');
  if(!e)return{shown:false,feed};const r=e.getBoundingClientRect(),v=P.ui.view.getBoundingClientRect();
  return{shown:!e.hidden,text:e.textContent,glyph:(e.querySelector('.g')||{}).className,inView:r.left>=v.left-1&&r.right<=v.right+1&&r.top>=v.top-1&&r.bottom<=v.bottom+1,feed};},i);
// beside the nearest parked-up car, facing it
const beside=i=>p.evaluate(i=>{const G=window.__gsg,P=G('players')[i],cars=G('cars');
  const c=cars.filter(c=>c.alive&&c.g.visible&&!c.svcPool&&!c.police&&c!==window.__c0).sort((a,b)=>Math.hypot(a.pos.x-P.pos.x,a.pos.z-P.pos.z)-Math.hypot(b.pos.x-P.pos.x,b.pos.z-P.pos.z))[0];
  if(!c)return null;c.speed=0;const h=c.heading,s=i?-1:1;P.pos.set(c.pos.x-s*Math.cos(h)*(c.hx+0.7),c.pos.y+0.1,c.pos.z+s*Math.sin(h)*(c.hx+0.7));P.vy=0;P.state='walk';
  P.cam.yaw=Math.atan2(c.pos.x-P.pos.x,c.pos.z-P.pos.z)+Math.PI+0.5;P.cam.pitch=-0.25;if(!i)window.__c0=c;return c.veh+(c.drv?' (driven)':'');},i);
const away=i=>p.evaluate(i=>{const P=window.__gsg('players')[i];P.pos.x+=25;P.vy=0;},i);
const tap=async k=>{await p.keyboard.down(k);await p.waitForTimeout(250);await p.keyboard.up(k);};
const log=(...a)=>console.log(...a);
await p.evaluate(()=>{const G=window.__gsg;G('setGobP')(G('P1'),true);});await p.waitForTimeout(800);
let car=null;for(let k=0;k<20&&!car;k++){car=await beside(0);if(!car)await p.waitForTimeout(1000);}
log('goblin beside',car);await p.waitForTimeout(600);log(' ',JSON.stringify(await st(0)));
await p.screenshot({path:out+'/prompt-goblin.png'});
// a controller's button: the pad's glyph in place of the key
await p.evaluate(()=>{const P=window.__gsg('P1');window.__pad=P.pad;});
const padG=await p.evaluate(()=>{const G=window.__gsg,P=G('P1');const o=P.pad;P.pad={index:0};const g=G('promptGlyph')(P,'use');P.pad=o;return g;});log('  on a controller the glyph would be',padG);
await tap('KeyF');await p.waitForTimeout(1200);log('after F: in',await p.evaluate(()=>{const P=window.__gsg('P1');return P.drv?P.drv.k:'no';}),JSON.stringify(await st(0)));
await p.waitForTimeout(2500);log('  feed after getting in:',(await st(0)).feed);
await tap('KeyF');await p.waitForTimeout(1200);log('after F again (out beside it):',JSON.stringify(await st(0)));
await away(0);await p.waitForTimeout(600);log('walked away:',JSON.stringify(await st(0)));
// Gus himself: no prompt (only a goblin gets in)
await p.evaluate(()=>{const G=window.__gsg;G('setGobP')(G('P1'),false);});await p.waitForTimeout(500);
await beside(0);await p.waitForTimeout(600);log('Gus beside a car:',JSON.stringify(await st(0)));
// a long fall: no "Ouch" or "Bad landing"
await p.evaluate(()=>{const P=window.__gsg('P1');P.pos.y+=40;P.vy=0;P.peakY=P.pos.y;P.state='fall';P.grounded=false;});await p.waitForTimeout(4000);
log('Gus after a 40 m fall: hp',await p.evaluate(()=>window.__gsg('P1').hp),'feed:',(await st(0)).feed);
// split screen, both goblins
await p.evaluate(()=>{const G=window.__gsg;G('activateP2')();G('setGobP')(G('P1'),true);G('setGobP')(G('P2'),true);});await p.waitForTimeout(1500);
log('split',await p.evaluate(()=>window.__gsg('split')));
await p.evaluate(()=>{window.__c0=null;});await beside(0);await p.waitForTimeout(200);log('P2 beside',await beside(1));await p.waitForTimeout(800);
log('  P1',JSON.stringify(await st(0)));log('  P2',JSON.stringify(await st(1)));
await p.screenshot({path:out+'/prompt-split.png'});
// pausing takes it down
await p.evaluate(()=>{window.__gsg('P1').paused=true;});await p.waitForTimeout(500);log('P1 paused:',JSON.stringify(await st(0)));
await p.evaluate(()=>{window.__gsg('P1').paused=false;});await p.waitForTimeout(500);log('P1 unpaused:',JSON.stringify(await st(0)));
log(errs.join('\n')||'no errors');await b.close();})();
