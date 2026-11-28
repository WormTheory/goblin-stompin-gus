// ---- A world's settings as one line of text: the seed, every World Generator setting and where you start, so a world
// made in the World Generator can be copied and pasted into New world. 'GSG-WG1:' then the JSON in base64url (letters,
// digits, - and _ only, so chat apps and mail can't curl its quotes or break it in two). The World Generator uses this
// very function: its worker sends worldCode.toString() (game/WorldGen/gen-worker.js), so it must use nothing outside
// itself. R is the sliders' list (NW_SL, or the World Generator's SEA_S: [key, name, lowest, highest, step, ...]) and
// lim how far out a spawn may be (WORLD_EDGE).
//   worldCode({seed,cfg,spawn},R,lim) -> the text, with every setting in R (cfg's, or 1/0 where it has none)
//   worldCode(text,R,lim) -> {seed,cfg,spawn} or {err}: a missing seed is null (a random one), a missing setting is left
//   out (the caller's default), spawn [x,z] in blocks or null; numbers clamped to R's ranges and steps ----
function worldCode(x,R,lim){
  const TAG='GSG-WG',VER=1;
  if(typeof x!=='string'){
    const o={v:VER},c=x&&x.cfg||{};if(x&&Number.isSafeInteger(x.seed))o.seed=x.seed;o.cfg={};
    for(const r of R){const k=r[0],v=c[k];o.cfg[k]=typeof v==='number'&&isFinite(v)?v:(r[2]<0?0:1);}
    if(x&&Array.isArray(x.spawn)&&x.spawn.length===2&&x.spawn.every(Number.isFinite))o.spawn=x.spawn.map(Math.round);
    return TAG+VER+':'+btoa(JSON.stringify(o)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
  const t=x.replace(/\s+/g,''),m=/^GSG-WG(\d+):([A-Za-z0-9_-]*)$/i.exec(t);
  if(!m)return {err:/^GSG-WG\d+:/i.test(t)?'Garbled code':'Not a world code'};
  if(+m[1]!==VER)return {err:+m[1]>VER?'Code from a newer version':'Unknown code version'};
  let o;try{o=JSON.parse(atob(m[2].replace(/-/g,'+').replace(/_/g,'/')));}catch(e){return {err:'Garbled code'};}
  if(!o||typeof o!=='object'||Array.isArray(o))return {err:'Garbled code'};
  const out={seed:Number.isSafeInteger(o.seed)?o.seed:null,cfg:{},spawn:null},c=o.cfg&&typeof o.cfg==='object'?o.cfg:{};
  for(const r of R){const v=c[r[0]];if(typeof v!=='number'||!isFinite(v))continue;
    out.cfg[r[0]]=+(Math.round(Math.max(r[2],Math.min(r[3],v))/r[4])*r[4]).toFixed(2);}
  const s=o.spawn,L=Math.max(0,(lim||0)-64);
  if(Array.isArray(s)&&s.length===2&&s.every(Number.isFinite))out.spawn=s.map(v=>Math.round(Math.max(-L,Math.min(L,v))));
  return out;
}
