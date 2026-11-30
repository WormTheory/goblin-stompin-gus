// ---------- Game feel: score pop-ups, damage numbers, the Settlement razed card ----------
// Points are given out through award(), which also puts the line in the wreck feed (flashLabel) and floats the points up
// from where they were earned (hudPop).
// (score numbers, the points floating up from where they were earned, and damage numbers over the goblins. Each off until
// switched on in Options, kept in this browser on its own. They were one switch, POPS_KEY: anyone who'd
// turned that off starts with both off, and with the health bars off too, see popsMigrate)
const POPS_KEY='goblin-stompin-gus-pops',DMGPOP_KEY='goblin-stompin-gus-pop-dmg',SCOREPOP_KEY='goblin-stompin-gus-pop-score';
let DMGPOP_ON=false,SCOREPOP_ON=false,POPS_OLD_OFF=false;
try{POPS_OLD_OFF=localStorage.getItem(POPS_KEY)==='0';SCOREPOP_ON=localStorage.getItem(SCOREPOP_KEY)==='1';
  DMGPOP_ON=localStorage.getItem(DMGPOP_KEY)==='1';
  // (the old combo system's switch and the Shouts switch are gone: their keys tidied away)
  localStorage.removeItem('goblin-stompin-gus-combo');localStorage.removeItem('goblin-stompin-gus-pop-shout');}catch(e){}
// points for something a player did: who gets them (the nearest player to x,z unless said), the feed line if there's
// a label, the pop-up if there's a place
function award(pts,label,x,y,z,who,o){
  o=o||{};
  if(who===undefined){const n=x!=null?nearestPlayer(x,z):null;who=n&&n.p||null;}
  const got=Math.round(pts);
  score+=got;
  if(label)flashLabel(label+'  +'+got,who);
  if(x!=null&&got>0&&o.pop!==false)hudPop(x,y,z,'+'+got,'pts',who);
  return got;
}
// ---- pop-ups: pooled, placed on screen from a spot in the world each frame, floating up and fading ----
// kind: 'pts' (yolk +points), 'dmg' (tomato -damage). Only drawn in the view of the player they're for.
const POPS={el:null,pool:[],live:[],max:20,v:null,sndT:0};
function hudPop(x,y,z,txt,kind,who){
  if(!SCOREPOP_ON&&kind==='pts'||!DMGPOP_ON&&kind==='dmg')return;
  // (a seat someone else plays online has no view here. On a guest, though, its own hippo is a mirror of the host's, so
  // it has p.net too, and its pop-ups, passed on by the host, are just as much its own)
  const p=who||P1;if(!p.active||p.net&&!(p===P1&&p.net.mirror))return;
  if(!POPS.el){POPS.el=document.getElementById('pops');if(!POPS.el)return;}
  let P=POPS.live.length>=POPS.max?POPS.live.shift():POPS.pool.pop();
  if(!P){P={el:document.createElement('div')};POPS.el.appendChild(P.el);}
  P.x=x;P.y=y;P.z=z;P.p=p;P.t=0;P.kind=kind;P.life=0.95;
  P.el.className='pop px '+kind;P.el.textContent=txt;P.el.style.display='';P.dx=(POPS.n=(POPS.n||0)+1)*37%27-13;   // (a little sideways drift, not from Math.random: that would shift the game's own dice)
  POPS.live.push(P);
  // (a little blip for points, at most one every 70 ms)
  try{const T=NET_FX&&NET_FX.tone||tone,now=performance.now();
    if(kind==='pts'&&now-POPS.sndT>70){POPS.sndT=now;T('triangle',660,900,0.05,0.025);}}catch(e){}
}
function popTick(dt){
  if(!POPS.live.length)return;
  if(!POPS.v)try{POPS.v=new THREE.Vector3();}catch(e){return;}
  const calm=reduceMotion();
  for(let i=POPS.live.length-1;i>=0;i--){const P=POPS.live[i];P.t+=dt;
    if(P.t>=P.life||!P.p.active){P.el.style.display='none';POPS.live.splice(i,1);POPS.pool.push(P);continue;}
    const V=P.p.ui.view,vl=parseFloat(V.style.left)||0,vt=parseFloat(V.style.top)||0,vw=parseFloat(V.style.width)||innerWidth,vh=parseFloat(V.style.height)||innerHeight;
    let sx,sy;
    if(P.x==null){sx=vl+vw/2;sy=vt+vh*0.4;}
    else{const v=POPS.v.set(P.x,P.y,P.z);try{v.project(P.p.camera);}catch(e){continue;}
      if(!(v.z<1)||Math.abs(v.x)>1.2||Math.abs(v.y)>1.2){P.el.style.opacity='0';continue;}
      sx=vl+(v.x+1)/2*vw;sy=vt+(1-v.y)/2*vh;}
    const k=P.t/P.life,rise=calm?0:48*k,a=k<0.7?1:1-(k-0.7)/0.3;
    const sc=calm?1:P.t<0.12?0.5+P.t/0.12*0.7:P.t<0.24?1.2-(P.t-0.12)/0.12*0.2:1;
    P.el.style.opacity=a.toFixed(2);
    P.el.style.transform='translate('+(sx+P.dx*k).toFixed(1)+'px,'+(sy-rise).toFixed(1)+'px) translate(-50%,-50%) scale('+sc.toFixed(2)+')';}
}
// ---- the Settlement razed bar, round the top of each player's minimap: how much of the place they're in is knocked down.
// Left, it stays WK_HOLD seconds on the last place's figure, then fades out (WK_FADE); a new place takes over at once ----
const WK_HOLD=5,WK_FADE=1;
function wreckHud(p,dt){
  const u=p.ui;if(!u.wreck)return;u.wreckT=(u.wreckT||0)-dt;if(u.wreckT>0)return;const step=0.25-u.wreckT;u.wreckT=0.25;
  let S=null,v=null;try{S=placeOf(p);v=S&&setListC.has(S.rx+','+S.rz)?setDestroyed(S):null;}catch(e){}
  if(v!=null){u.wkS=S;u.wkHold=WK_HOLD;}
  else if(u.wkS&&u.wkHold>-WK_FADE){u.wkHold-=step;try{v=setDestroyed(u.wkS);}catch(e){v=null;}}   // (just left: the place it was)
  const on=v!=null&&playing&&!(u.wkHold<=-WK_FADE);if(!on)u.wkS=null;
  if(u.wreck.hidden===on)u.wreck.hidden=!on;
  const fade=on&&u.wkHold<=0;if(u.wreck.classList.contains('wkout')!==fade)u.wreck.classList.toggle('wkout',fade);
  if(!on)return;
  let nm='';try{nm=setName(u.wkS);}catch(e){}
  const pc=Math.round(v*100),t=(nm||'Settlement')+' razed',k=t+pc;
  if(u.wreckK!==k){u.wreckK=k;
    // (about 22 letters fit along the bar's arc: a longer line splits in two, the name on a longer arc above, which
    // takes 32, past the longest setName gives, 'Gristleborough-on-the-Marsh' at 27; anything longer is shrunk to fit)
    const one=t+'  '+pc+'%',two=one.length>22&&u.wkT2,fit=(el,s,n)=>{el.textContent=s;const tp=el.parentNode;if(tp&&tp.style)tp.style.fontSize=s.length>n?Math.max(8,15*n/s.length).toFixed(1)+'px':'';};
    if(two){fit(u.wkT2,nm||'Settlement',32);fit(u.wkT,'razed  '+pc+'%',22);}else{fit(u.wkT,one,22);if(u.wkT2)u.wkT2.textContent='';}
    if(u.wreck.classList.contains('wk2')!==!!two)u.wreck.classList.toggle('wk2',!!two);   // (the controls column and chat move up for it)
    u.wkFill.setAttribute('stroke-dasharray',pc+' 200');u.wkFill.style.visibility=pc?'':'hidden';}   // (the bar is an arc over the minimap, filled by its dash)
}
// (Options: reduced motion, kept in this browser; the system's own setting turns it on too, see reduceMotion)
const CALM_KEY='goblin-stompin-gus-calm';
{let on=false;try{on=localStorage.getItem(CALM_KEY)==='1';}catch(e){}
 const t=document.getElementById('calmTog'),set=v=>{on=v;try{document.body.classList.toggle('calm',v);}catch(e){}if(t)t.setAttribute('aria-checked',String(v));};
 set(on);if(t)t.addEventListener('click',()=>{set(!on);try{localStorage.setItem(CALM_KEY,on?'1':'0');}catch(e){}});}
// (Options: the score numbers, damage numbers and health bars switches, each its own. The health bars are the ones over
// goblins, vehicles, rides, zoo animals and the other players, DT.hpBars)
function popsMigrate(){
  if(!POPS_OLD_OFF)return;POPS_OLD_OFF=false;DT.hpBars=false;saveDT();
  try{localStorage.setItem(DMGPOP_KEY,DMGPOP_ON?'1':'0');localStorage.setItem('goblin-stompin-gus-hpBars','0');localStorage.removeItem(POPS_KEY);}catch(e){}
}
popsMigrate();
const POP_TOGS=[['scorePopTog',()=>SCOREPOP_ON,v=>{SCOREPOP_ON=v;try{localStorage.setItem(SCOREPOP_KEY,v?'1':'0');}catch(e){}}],
  ['dmgPopTog',()=>DMGPOP_ON,v=>{DMGPOP_ON=v;try{localStorage.setItem(DMGPOP_KEY,v?'1':'0');}catch(e){}}],
  ['hpBarTog',()=>DT.hpBars,v=>{DT.hpBars=v;try{localStorage.setItem('goblin-stompin-gus-hpBars',v?'1':'0');}catch(e){}saveDT();}]];
function popTogsShow(){for(const [id,get] of POP_TOGS){const t=document.getElementById(id);if(t)t.setAttribute('aria-checked',String(!!get()));}}
for(const [id,get,set] of POP_TOGS){const t=document.getElementById(id);if(t)t.addEventListener('click',()=>{set(!get());popTogsShow();});}
popTogsShow();
