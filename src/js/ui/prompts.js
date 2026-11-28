// ---- Input prompts: something you could do right now (get into the car beside you), shown as its button and a word,
// on a little sticker over the thing in the world. One per player, in their own view (split screen, or player two's
// window), and only while whoever offers it keeps calling promptShow: a prompt nobody's refreshed lately goes by itself
// (paused, a menu up, the code that offered it no longer running), so nothing has to remember to take it down.
// promptShow(p,act,verb,pos): act is the action whose button is shown (an id in BINDS, as bound right now: the player's
// controller, else the keyboard), verb the one word after it, pos where in the world it hangs ({x,y,z}, or null: over
// the player). promptHide(p) takes it down at once ----
const PROMPT_LEASE=0.35;   // (seconds a prompt stays up without being shown again)
// the button for an action, as the player has it bound (the keyboard's first key that isn't the mouse)
function promptGlyph(p,act){const B=BINDS[act];if(!B)return '';
  return btnMark(p.pad?bindGlyph('pad',B.pad[0]):bindGlyph('kb',B.kb.find(c=>!c.startsWith('Mouse'))||B.kb[0]));}
function promptShow(p,act,verb,pos,lease){if(!p||!p.ui||!p.ui.view)return;
  const P=p.prm||(p.prm={el:null,act:'',verb:'',x:0,y:0,z:0,here:false,until:0,html:'',hw:0});
  P.act=act;P.verb=verb;P.here=!pos;if(pos){P.x=pos.x;P.y=pos.y;P.z=pos.z;}
  P.until=performance.now()+(lease||PROMPT_LEASE)*1000;}
function promptHide(p){const P=p&&p.prm;if(!P)return;P.until=0;if(P.el&&!P.el.hidden)P.el.hidden=true;}
let PRM_V=null;
// each frame, once the views are placed: each player's prompt where its spot is on their screen, kept inside the view
function promptsTick(){
  const now=performance.now();
  for(const p of players){const P=p.prm;if(!P)continue;
    const up=P.until>now&&p.active&&!p.paused&&!menuOpen&&p.state!=='dead'&&!(p.net&&netHost());
    let el=P.el;
    if(!up){if(el&&!el.hidden)el.hidden=true;continue;}
    if(!el||el.parentNode!==p.ui.view){el=P.el=document.createElement('div');el.className='iprompt';el.setAttribute('aria-hidden','true');p.ui.view.append(el);P.html='';}
    const html='<span class="pg">'+hudHTML(promptGlyph(p,P.act))+'</span><span class="pv">'+glEsc(P.verb)+'</span>';
    if(html!==P.html){P.html=html;el.innerHTML=html;P.hw=0;}
    if(el.hidden){el.hidden=false;P.hw=0;}
    if(!P.hw)P.hw=(el.offsetWidth||90)/2;
    const V=p.ui.view,vw=parseFloat(V.style.width)||V.clientWidth||innerWidth,vh=parseFloat(V.style.height)||V.clientHeight||innerHeight;
    if(!PRM_V)try{PRM_V=new THREE.Vector3();}catch(e){return;}
    const v=P.here?PRM_V.set(p.pos.x,p.pos.y+(p.gob?2.2:3.4),p.pos.z):PRM_V.set(P.x,P.y,P.z);
    try{p.camera.updateMatrixWorld();v.project(p.camera);}catch(e){continue;}
    // (behind the camera: turned round, and down at the bottom edge, on the side it's on)
    let sx,sy;if(v.z>1){sx=(-v.x+1)/2*vw;sy=vh;}else{sx=(v.x+1)/2*vw;sy=(1-v.y)/2*vh;}
    const m=10;sx=Math.max(P.hw+m,Math.min(vw-P.hw-m,sx));sy=Math.max(44+m,Math.min(vh-m,sy));
    el.style.transform='translate('+sx.toFixed(1)+'px,'+sy.toFixed(1)+'px) translate(-50%,-100%)';}
}
