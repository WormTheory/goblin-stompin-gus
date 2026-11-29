// What counts towards a building being destroyed: an arena with its floor left, an aquarium with its floor left, a stadium
// (which has no building of its own: stadRec) and the big university's buildings (none overlapping, so no corner of one is
// never built). Each is found near the start, knocked down above its floor, and must count as destroyed; knocked down by
// half, still standing. Always seed 4, which has all four near the start (SEED is ignored). Usage: node destcount.js
const {T,E}=require('./harness.js')({seed:4});
const CELL=T.CELL,G=T.G,get=E('get'),setRaw=E('setRaw'),addEdit=E('addEdit'),WET=T.WET;
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'BAD  ')+m);if(!c)bad++;};
function entries(key){
  const F=E('stFind')(key,0,0);if(!F)return null;const S=E('superOf')(F.ax,F.az),P=E('plotInfo')(F.ax,F.az);
  const L=P.b.map((b,i)=>({b,px:F.ax,pz:F.az,key:F.ax+','+F.az+','+i}));if(S&&S.kind==='stadium')L.push(E('stadEntry')(S));
  return {F,L};
}
// (knock out everything from y0 up over the first `frac` of it along x, the way any smash does: setRaw notes it)
function knock(e,y0,frac){const b=e.b;
  for(let rx=b.x0;rx<b.x1&&(rx-b.x0)<(b.x1-b.x0)*frac;rx++)for(let rz=b.z0;rz<b.z1;rz++){const x=e.px*CELL+rx,z=e.pz*CELL+rz;
    for(let y=G+y0;y<=b.top+(b.roof||0)+2;y++){const v=get(x,y,z);if(!v||WET[v])continue;setRaw(x,y,z,0);addEdit(x,y,z,0);}}
  E('flushNotes')(1e9);}
const standing=e=>E('bldgStanding')(e.b,e.px,e.pz,e.key),left=e=>E('bldgLeft')(e.b,e.px,e.pz,e.key).toFixed(2);
for(const [key,kind,y0] of [['arena','arena',2],['aquarium','aquarium',2],['stadium','stadium',1]]){
  const R=entries(key);if(!R){ok(false,key+': none near the start');continue;}
  const e=R.L.find(q=>q.b.kind===kind);
  knock(e,y0,0.45);ok(standing(e),key+' half down still standing, left '+left(e));
  knock(e,y0,1);ok(!standing(e),key+' down to its floor counts as destroyed, left '+left(e)+' (of '+E('bldgSolid')(e.b,e.px,e.pz,e.key)+')');
  if(key==='stadium')ok(E('blockRuined')(R.F.ax,R.F.az),'stadium shows ruined on the map');
}
{const R=entries('campus');if(!R)ok(false,'campus: none near the start');else{
  let over=0;const L=R.L;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i].b,b=L[j].b;if(a.x0<b.x1&&b.x0<a.x1&&a.z0<b.z1&&b.z0<a.z1)over++;}
  ok(over===0,'campus '+R.F.w+'x'+R.F.h+': buildings overlapping '+over);}}
console.log(bad?'destcount FAILED '+bad:'destcount passed');
console.log('errors',bad);
process.exit(bad?1:0);
