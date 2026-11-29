// Real screenshots of farmland far off and up close from the same spots, to set the far view (render/far-city.js,
// farCountry: farCrops, farOrchard) against the blocks it stands for: the nearest field of leafy rows, field of flowers,
// orchard and farm to the start, each from the south (across the rows) and from the east (along them). Chunks are drawn
// only DETAIL blocks round the camera, so run it twice and compare the pairs: DETAIL=48 has the fields all far view,
// DETAIL=320 all blocks.
// Usage, from tools/ui after build_3d.py: node farmshot.js outDir [seed]
//   DETAIL=48|320   DAY=45 (31 to 60 summer, 75 autumn, 87 the leaves coming down, 105 winter)   ONLY=veg,flower,orchard,farm
//   VIEWS=s,e (also hi: from high up, lo: from the ground, mid: 650 blocks off through a long lens with the world flat)
const {chromium}=require('playwright');
const fs=require('fs');
const out=process.argv[2]||'farmshots',seed=+(process.argv[3]||1),E=k=>process.env[k];
const DETAIL=E('DETAIL')||'48',DAY=+(E('DAY')||45),ONLY=(E('ONLY')||'').split(',').filter(Boolean),WANT=(E('VIEWS')||'s,e').split(',');
// (each camera: where it stands from the middle of the field's block, how high, which way it looks, and its lens)
const VIEWS={s:{dx:0,dz:95,alt:28,yaw:0,pitch:-0.28},e:{dx:95,dz:0,alt:28,yaw:Math.PI/2,pitch:-0.28},hi:{dx:0,dz:80,alt:90,yaw:0,pitch:-0.84},
  lo:{dx:0,dz:95,alt:3.2,yaw:0,pitch:-0.02},mid:{dx:0,dz:650,alt:70,yaw:0,pitch:-0.107,fov:12,flat:true}};
const html=fs.readFileSync('t3.html','utf8'),SAVE_KEY=html.match(/SAVE_KEY='([^']+)'/)[1];
(async()=>{fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:960,height:540}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
// (GSG_TEST: the game then gives window.__gsg, which reads or sets any of its names)
await p.addInitScript(([k,s,d])=>{localStorage.setItem(k,JSON.stringify({seed:s}));localStorage.setItem('goblin-stompin-gus-view','2400');localStorage.setItem('goblin-stompin-gus-detail',d);window.GSG_TEST=true;},[SAVE_KEY,seed,DETAIL]);
await p.goto('file://'+process.cwd()+'/t3.html');await p.waitForTimeout(3000);
await p.evaluate(()=>(document.getElementById('play').click(),(document.querySelector('#savePanel:not([hidden]) .sv-play')||{click(){}}).click()));await p.waitForTimeout(4000);
await p.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}canvas{visibility:visible!important}'});
// the nearest of each kind to the start
const T=await p.evaluate(()=>{const g=window.__gsg,farmlandOf=g('farmlandOf'),farmK=g('farmK'),CELL=g('CELL'),P=g('players')[0];
  const cx=Math.floor(P.pos.x/CELL),cz=Math.floor(P.pos.z/CELL),best={};
  for(let px=cx-90;px<=cx+90;px++)for(let pz=cz-90;pz<=cz+90;pz++){const F=farmlandOf(px,pz),k=F?(F.kind==='orchard'?'orchard':F.crop?'flower':'veg'):farmK(px,pz)!==null?'farm':null;if(!k)continue;
    const d=Math.hypot(px-cx,pz-cz);if(!best[k]||d<best[k].d)best[k]={k,px,pz,d};}
  return Object.values(best);});
for(const t of T){if(ONLY.length&&!ONLY.includes(t.k))continue;
  for(const vn of WANT){const v=VIEWS[vn];if(!v)continue;
    const c={x:t.px*32+16+v.dx,z:t.pz*32+16+v.dz,alt:v.alt,yaw:v.yaw,pitch:v.pitch,fov:v.fov||0,flat:!!v.flat};
    await p.evaluate(([c,DAY])=>{const g=window.__gsg,G0=g('G'),P=g('players')[0],WX=g('WX'),wxSet=g('wxSet'),wxLocal=g('wxLocal'),CURVE_U=g('CURVE_U');clearInterval(window.__hold);
      if(window.__curve===undefined)window.__curve=CURVE_U.value;
      const step=()=>{g('tod=0.3');g('dayN='+DAY);for(let i=0;i<20&&(WX.type!=='clear'||wxLocal(P.pos.x,P.pos.z,P.pos.y)!=='clear');i++)wxSet('clear',true);WX.snowC=0;WX.snowCover=0;
        CURVE_U.value=c.flat?0:window.__curve;P.pos.set(c.x,G0+c.alt,c.z);P.vy=0;P.cam.yaw=c.yaw;P.cam.pitch=c.pitch;P.hp=999;P.root.visible=false;P.tkFov=c.fov;};
      step();window.__hold=setInterval(step,4);},[c,DAY]);
    // (the far rings' builds get a few milliseconds a frame, which at this renderer's frame rate is minutes: they're run
    // out here; then wait till the chunks have stopped coming, at least as many as DETAIL takes)
    const need=Math.PI*(DETAIL/16)**2*0.8;let last='',same=0;const t0=Date.now();
    while(Date.now()-t0<150000){await p.waitForTimeout(1500);
      const st=await p.evaluate(()=>{const g=window.__gsg,LODS=g('LODS'),farCommit=g('farCommit');
        for(const L of LODS){let n=0;while(L.job&&n++<2e7){const r=L.job.next();if(r.done){L.job=null;farCommit(L);}}}
        return g('meshes.size')+'|'+g('rebuildQ.size')+'|'+LODS.map(L=>L.B.m.count+L.G.m.count).join(',');});
      if(st===last&&parseInt(st)>=need){if(++same>=3)break;}else same=0;last=st;}
    const f=out+'/'+t.k+'-'+vn+'-d'+DETAIL+'-day'+DAY+'.png';
    try{await p.screenshot({path:f,timeout:120000});console.log(f,'(chunks|waiting|boxes in each ring: '+last+')');}catch(e){console.log('FAILED',f,String(e).slice(0,80));}}}
console.log(errs.length?'page errors: '+errs.slice(0,5).join(' | '):'no page errors');await b.close();})();
