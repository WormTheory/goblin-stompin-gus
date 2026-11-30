// Real screenshots of ski slopes (how the piste meets the mountain round it) and of big sites beside hills.
// Usage, from tools/ui after build_3d.py: node skishot.js outDir [seed]   (N=how many ski slopes, default 3;
// SPOTS=name@x,z,dx,dz;... other spots, looked at from 70 back along -dx,-dz and 50 up; SKIP_SKI=1 only the spots)
const {chromium}=require('playwright');
const fs=require('fs');
const out=process.argv[2]||'../../work/skishots',seed=+(process.argv[3]||1),N=+(process.env.N||3),WAIT=+(process.env.WAIT||22000);
let html=fs.readFileSync(process.env.T3||'t3.html','utf8');
html=html.replace('window.__G={','window.__G={G0:G,landTop,bigPlainsAt,plainsH,WX,wxSet,wxLocal,set tod(v){tod=v},set dayN(v){dayN=v},');
fs.writeFileSync('t3sk.html',html);
const SAVE_KEY=html.match(/SAVE_KEY='([^']+)'/)[1];
(async()=>{fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1100,height:620}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(([k,s])=>{localStorage.setItem(k,JSON.stringify({seed:s}));localStorage.setItem('goblin-stompin-gus-view','400');localStorage.setItem('goblin-stompin-gus-detail','400');},[SAVE_KEY,seed]);
await p.goto('file://'+process.cwd()+'/t3sk.html');await p.waitForTimeout(2500);
await p.evaluate(()=>(document.getElementById('play').click(),(document.querySelector('#savePanel:not([hidden]) .sv-play')||{click(){}}).click()));await p.waitForTimeout(1500);
if(errs.length)console.log('ERR',errs);
await p.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}canvas{visibility:visible!important}'});
const cap=tx=>p.evaluate(tx=>{let d=document.getElementById('__cap');if(!d){d=document.createElement('div');d.id='__cap';d.style.cssText='position:fixed;left:0;right:0;bottom:0;padding:6px 10px;background:rgba(0,0,0,.72);color:#fff;font:15px/1.3 Arial,sans-serif;visibility:visible!important;z-index:99';document.body.appendChild(d);}d.textContent=tx;},tx);
const hold=(x,y,z,tx,ty,tz)=>p.evaluate(([x,y,z,tx,ty,tz])=>{clearInterval(window.__hold);const G=window.__G,P=G.players[0];const clr=()=>{for(let i=0;i<60&&(G.WX.type!=='clear'||G.wxLocal(x,z,y)!=='clear');i++)G.wxSet('clear',true);G.WX.snowC=0;G.WX.snowCover=0;};clr();G.dayN=45;
  const dx=tx-x,dz=tz-z,L=Math.hypot(dx,dz)||1,yaw=Math.atan2(-dx,-dz),pitch=Math.atan2(ty-y,L);
  window.__hold=setInterval(()=>{G.tod=0.25;clr();P.pos.set(x,y,z);P.vy=0;P.cam.yaw=yaw;P.cam.pitch=pitch;P.hp=999;P.root.visible=false;},20);},[x,y,z,tx,ty,tz]);
const shot=async(nm,x,y,z,tx,ty,tz,tx2)=>{await hold(x,y,z,tx,ty,tz);await p.waitForTimeout(WAIT);await cap(tx2);await p.screenshot({path:out+'/'+nm+'.png'});console.log(nm,Math.round(x),Math.round(z));};
const skis=process.env.SKIP_SKI?[]:await p.evaluate(N=>{const G=window.__G,res=[],seen=new Set();
  for(let r=1;r<=500&&res.length<N;r++)for(let i=-r;i<=r&&res.length<N;i++)for(const [px,pz] of [[i,-r],[i,r],[-r,i],[r,i]]){const B=G.bigPlainsAt(px,pz);if(!B||B.kind!=='ski')continue;
    const k=B.ax+','+B.az;if(seen.has(k))continue;seen.add(k);res.push([B.ax*32,B.az*32,B.w*32,B.h*32,!!B.flip]);}
  return res;},N);
let si=0;for(const [X,Z,W,L,fl] of skis){si++;const g=await p.evaluate(()=>window.__G.G0);
  // (from the front, across the side, and from behind the top: where it meets the mountain)
  const f=fl?-1:1,cz=fl?Z+L:Z,mz=Z+L/2;
  await shot('ski'+si+'-front',X+W/2,g+40,cz-f*70,X+W/2,g+15,mz,'Ski slope '+si+' from the foot ('+X+', '+Z+')');
  await shot('ski'+si+'-side',X-70,g+45,mz,X+W/2,g+15,mz,'Ski slope '+si+' from the side');
  await shot('ski'+si+'-top',X+W/2+50,g+75,(fl?Z:Z+L)+f*50,X+W/2,g+25,mz,'Ski slope '+si+' from behind the top');}
// big town sites with a block in the sea (SEA=how many, the nearest first; FIND=x,z to look at those spots in another build)
const seas=process.env.FIND?process.env.FIND.split(';').map(q=>q.split(',').map(Number)):!+process.env.SEA?[]:await p.evaluate(N=>{const G=window.__G,res=[],seen=new Set();
  for(let r=1;r<=200&&res.length<N;r++)for(let i=-r;i<=r&&res.length<N;i++)for(const [px,pz] of [[i,-r],[i,r],[-r,i],[r,i]]){const S=G.superOf(px,pz);if(!S||S.kind==='hood'||S.kind==='theme'||!G.seaPlot(px,pz))continue;
    const k=S.ax+','+S.az;if(seen.has(k))continue;seen.add(k);res.push([(S.ax+S.w/2)*32,(S.az+S.h/2)*32,S.kind]);}
  return res;},+process.env.SEA);
let ei=0;for(const [x,z,kd] of seas){ei++;const g=await p.evaluate(()=>window.__G.G0);await shot('sea'+ei,x-90,g+70,z-90,x,g,z,(kd||'site')+' by the sea ('+Math.round(x)+', '+Math.round(z)+')');}
for(const q of (process.env.SPOTS||'').split(';').filter(Boolean)){const [nm,r]=q.split('@'),[x,z,dx,dz]=r.split(',').map(Number);
  const g=await p.evaluate(()=>window.__G.G0);await shot(nm,x-dx*70,g+50,z-dz*70,x+dx*30,g+6,z+dz*30,nm.replace(/-/g,' ')+' ('+x+', '+z+')');}
console.log(errs.join('\n')||'no errors');await b.close();fs.unlinkSync('t3sk.html');})();
