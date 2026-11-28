// World codes (core/world-code.js): the World Generator's Copy settings and New world's paste. Round trips, codes that
// can't be read, missing and out-of-range values, the World Generator's sliders matching New world's, and a pasted code
// making the world: its seed, every setting, and both players starting at its spawn.
const {T,E,run,els,pads,errs}=require('./harness.js')();
const fs=require('fs'),path=require('path');
const ok=[];const chk=(n,v)=>{ok.push(!!v);console.log(n.padEnd(60),v?'ok':'BAD');};
for(const f of els.play.L.click)f();pads.length=0;run(0.5);
els.onlineBtn.click=()=>{};   // (the stand-in page's buttons have no click of their own)
const R=T.NW_SL,EDGE=T.WORLD_EDGE,code=(o)=>T.worldCode(o,R,EDGE),read=t=>T.worldCode(t,R,EDGE);

// ---- round trips ----
let s=7;const rnd=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};
let same=0;const N=40;
for(let n=0;n<N;n++){const cfg={};for(const [k,,lo,hi,st] of R)cfg[k]=+(Math.round((lo+rnd()*(hi-lo))/st)*st).toFixed(2);
  const o={seed:Math.floor(rnd()*1e9),cfg,spawn:n%3?[Math.round((rnd()-.5)*8e5),Math.round((rnd()-.5)*8e5)]:null},t=code(o),r=read(t);
  if(r.seed===o.seed&&R.every(([k])=>r.cfg[k]===cfg[k])&&JSON.stringify(r.spawn)===JSON.stringify(o.spawn)&&/^GSG-WG1:[A-Za-z0-9_-]+$/.test(t))same++;}
chk('round trips exactly ('+same+'/'+N+')',same===N);
const C0=code({seed:12345,cfg:Object.assign({},T.WORLD_DEF,{land:1.2,towns:0.5,ter:2}),spawn:[4321,-8765]});
console.log('a code:',C0.length,'characters',C0.slice(0,48)+'…');
chk('every setting is in the code',R.every(([k])=>k in read(C0).cfg));
chk('spaces, line breaks and a lower-case tag are fine',read(' gsg-wg1:'+C0.slice(8,40)+'\n '+C0.slice(40)+'  ').seed===12345);

// ---- codes that can't be read ----
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const bad=[['empty',''],['words','hello there'],['seed alone','12345'],['bad characters','GSG-WG1:{"seed":1}'],['not base64 JSON','GSG-WG1:abcd'],
  ['cut short',C0.slice(0,30)],['newer version','GSG-WG2:'+C0.slice(8)],['an array','GSG-WG1:'+b64([1,2])],['null','GSG-WG1:'+b64(null)]];
for(const [n,t] of bad){const r=read(t);chk('rejected: '+n+' ('+(r.err||'none')+')',typeof r.err==='string'&&r.err.length<30);}

// ---- missing and out-of-range values ----
const m=read('GSG-WG1:'+b64({v:1}));
chk('nothing in it: random seed, defaults, usual start',m.seed===null&&Object.keys(m.cfg).length===0&&m.spawn===null);
const c=read('GSG-WG1:'+b64({v:1,seed:5,cfg:{land:99,towns:-4,rmd:'x',lat:0.333},spawn:[9e9,-9e9]}));
chk('clamped: land 99 -> '+c.cfg.land+', towns -4 -> '+c.cfg.towns,c.cfg.land===2.5&&c.cfg.towns===0.2);
chk('a setting that isn\'t a number is left to its default','rmd' in c.cfg===false);
chk('to its step: 0.333 -> '+c.cfg.lat,c.cfg.lat===0.3);
chk('spawn kept inside the world: '+c.spawn,c.spawn[0]===EDGE-64&&c.spawn[1]===-(EDGE-64));
chk('a broken spawn is left out',read('GSG-WG1:'+b64({v:1,spawn:[1,'a']})).spawn===null&&read('GSG-WG1:'+b64({v:1,spawn:[1]})).spawn===null);

// ---- the World Generator: its sliders are New world's, and its copy of the function (sent as text by the worker) agrees ----
const wg=fs.readFileSync(path.join(__dirname,'../../game/WorldGen/index.html'),'utf8'),mm=/const SEA_S=(\[[\s\S]*?\]\]);/.exec(wg);
const SEA_S=mm?eval(mm[1]):[];
chk('World Generator sliders = New world\'s ('+SEA_S.length+'/'+R.length+')',SEA_S.length===R.length&&SEA_S.every(r=>{const q=R.find(x=>x[0]===r[0]);return q&&q[2]===r[2]&&q[3]===r[3]&&q[4]===r[4];}));
const F=new Function('return ('+String(T.worldCode)+')')();
const D={};for(const r of SEA_S)D[r[0]]=r[5];
const C1=F({seed:12345,cfg:Object.assign({},D,{land:1.2,towns:0.5,ter:2}),spawn:[4321,-8765]},SEA_S,EDGE);
const canon=r=>JSON.stringify([r.seed,Object.keys(r.cfg).sort().map(k=>[k,r.cfg[k]]),r.spawn]);   // (the settings' order is each list's own)
chk('the function sent as text works alone: the same world',canon(read(C1))===canon(read(C0))&&canon(F(C0,SEA_S,EDGE))===canon(read(C0)));
chk('World Generator defaults = WORLD_DEF',SEA_S.every(r=>T.WORLD_DEF[r[0]]===r[5]));
const wk=fs.readFileSync(path.join(__dirname,'../../game/WorldGen/gen-worker.js'),'utf8');
chk('the worker asks for worldCode and WORLD_EDGE',/'worldCode'/.test(wk)&&/'WORLD_EDGE'/.test(wk));

// ---- New world: pasted in the box ----
const nw=els.newWorld,box=els.nwCode,msg=els.nwCodeMsg,seedIn=els.nwSeed,yes=els.confirmYes;
const type=t=>{box.value=t;for(const f of box.L.input)f();};
for(const f of nw.L.click)f();
type('GSG-WG1:garbage!!');
chk('a bad code: says so ("'+msg.textContent+'"), nothing changed',msg.textContent&&E('JSON.stringify(NW.v)')===JSON.stringify(T.WORLD_DEF)&&seedIn.value===''&&E('NW.spawn')===null);
type(C0);
chk('a good code: seed in the box ('+seedIn.value+')',seedIn.value==='12345');
chk('every setting set',E('NW.v.land')===1.2&&E('NW.v.towns')===0.5&&E('NW.v.ter')===2&&E('NW.v.rmd')===1);
chk('spawn shown ("'+msg.textContent+'")',JSON.stringify(E('NW.spawn'))==='[4321,-8765]'&&/4,321/.test(msg.textContent));
for(const f of nw.L.click)f();
chk('opening it again clears it',box.value===''&&E('NW.spawn')===null&&E('NW.v.land')===0);

// ---- the Paste button, from the clipboard; and where the clipboard can't be read ----
(async()=>{
  Object.defineProperty(global,'navigator',{value:{getGamepads:()=>pads,clipboard:{readText:()=>Promise.resolve(C0)}},configurable:true});
  for(const f of els.nwPaste.L.click)f();await new Promise(r=>setTimeout(r,0));
  chk('Paste settings reads the clipboard',seedIn.value==='12345'&&E('NW.v.land')===1.2&&box.value===C0);
  for(const f of nw.L.click)f();
  Object.defineProperty(global,'navigator',{value:{getGamepads:()=>pads,clipboard:{readText:()=>Promise.reject(new Error('blocked'))}},configurable:true});
  for(const f of els.nwPaste.L.click)f();await new Promise(r=>setTimeout(r,0));
  chk('clipboard blocked: asks for the box ("'+msg.textContent+'")',/box/.test(msg.textContent)&&seedIn.value==='');
  Object.defineProperty(global,'navigator',{value:{getGamepads:()=>pads},configurable:true});

  // ---- making the world: the seed, the settings, both players at the spawn ----
  for(const f of nw.L.click)f();type(C0);
  if(!E('players[1].active'))T.activateP2();
  for(const f of yes.L.click)f();
  run(1);
  const P=E('players'),d=p=>Math.hypot(p.pos.x-4321.5,p.pos.z+8764.5);
  chk('seed '+T.seed+', settings in WORLD_CFG',T.seed===12345&&E('WORLD_CFG.land')===1.2&&E('WORLD_CFG.towns')===0.5&&E('WORLD_CFG.ter')===2);
  chk('spawnAt '+JSON.stringify(T.spawnAt),JSON.stringify(T.spawnAt)==='[4321,-8765]');
  chk('Gus starts at the spawn ('+d(P[0]).toFixed(1)+' blocks off, y '+P[0].pos.y.toFixed(1)+')',d(P[0])<12&&P[0].pos.y>0);
  chk('Gertie beside him ('+d(P[1]).toFixed(1)+' blocks off the spawn, '+Math.hypot(P[1].pos.x-P[0].pos.x,P[1].pos.z-P[0].pos.z).toFixed(1)+' from Gus)',P[1].active&&d(P[1])<12&&P[1].pos.y>0&&Math.hypot(P[1].pos.x-P[0].pos.x,P[1].pos.z-P[0].pos.z)>1);
  chk('the save keeps the spawn',JSON.stringify(E('saveObj()').spawn)==='[4321,-8765]');
  chk('the ships\' way back lands at it',(()=>{const q=T.spawnPoint();return Math.hypot(q.x-4321.5,q.z+8764.5)<12;})());
  // (and a plain new world afterwards starts at the usual place again)
  for(const f of nw.L.click)f();for(const f of yes.L.click)f();run(0.5);
  chk('a plain new world: usual start',T.spawnAt===null&&Math.hypot(P[0].pos.x-10.5,P[0].pos.z-10.5)<4);
  console.log('errors',errs.length,errs.slice(0,4));
  const pass=ok.every(Boolean)&&errs.length===0;console.log(pass?'all ok':'FAILED');process.exit(pass?0:1);
})();
