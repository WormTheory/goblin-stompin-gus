// Are the big sites whole where the land rises round them, and by the sea? Every big site within a radius (the big
// plan's: stadiums, malls, campuses...; the 2x2 grid's: hospitals, car parks...; out in the country: bases, plants,
// mines, the biome sites...): (1) its plots that aren't built as it (the sea, a river or open country has them), and
// (2) the columns of its footprint that come out different with the land's relief turned off (mountains, hills and
// lakes at 0): the hills taking a bite out of it (trees reaching over its edge from the land beside aside). Ski slopes
// are left out of (2), being on a mountain on purpose (skiaudit.js looks at those).
// Usage: SEED=1 node bigsiteaudit.js [radius in plots, default 160]   (ALL=1 lists every site with anything wrong)
const {T,E}=require('./harness.js')();
const R=+(process.argv[2]||160),CS=16,H=200,CELL=32;
const sites=new Map();
for(let x=-R;x<=R;x++)for(let z=-R;z<=R;z++){
  const S=T.superOf(x,z);if(S&&S.kind!=='hood')sites.set('S:'+S.kind+':'+S.ax+','+S.az,{S,t:'S'});
  const B=T.bigPlainsAt(x,z);if(B)sites.set('B:'+B.kind+':'+B.ax+','+B.az,{S:B,t:'B'});}
// (1) its plots: a town site's must be the town's and not river; a country site's open country, not the sea
const built=(t,S,px,pz)=>t==='S'?T.superOf(px,pz)===S&&T.realmOf(px,pz)==='city'&&!T.isRiver(px,pz):T.realmOf(px,pz)==='plains'&&!!T.bigPlainsAt(px,pz)&&T.bigPlainsAt(px,pz).kind===S.kind;
let plotBad=0;const rows=[];
for(const [k,{S,t}] of sites){let miss=0;const why={};
  for(let a=0;a<S.w;a++)for(let b=0;b<S.h;b++)if(!built(t,S,S.ax+a,S.az+b)){miss++;const r=T.realmOf(S.ax+a,S.az+b),w=r==='sea'?'sea':T.isRiver(S.ax+a,S.az+b)?'river':r;why[w]=(why[w]||0)+1;}
  if(miss){plotBad++;rows.push(k+' '+S.w+'x'+S.h+' plots not built '+miss+'/'+(S.w*S.h)+' '+JSON.stringify(why));}}
// (2) with the relief and without: only the sites the land rises beside (plainsH over 2 in the plot round them)
const near=[];for(const [k,{S,t}] of sites){if(S.kind==='ski')continue;let mx=0;
  for(let a=-1;a<=S.w&&mx<=2;a++)for(let b=-1;b<=S.h&&mx<=2;b++){if(a>=0&&a<S.w&&b>=0&&b<S.h)continue;for(const [u,v] of [[1,1],[16,16],[30,30],[1,30],[30,1],[16,1],[1,16],[30,16],[16,30]]){const h=T.plainsH((S.ax+a)*CELL+u,(S.az+b)*CELL+v);if(h>mx)mx=h;}}
  if(mx>2)near.push(k);}
// (each column of the footprint as a hash of its blocks, a tree's leaves and trunk counted as air: they reach over its
// edge from the land beside, there or not)
const tree=new Set([0,T.LEAVES,T.PINE,T.LOG]);
const foot=S=>{const W=S.w*CELL,L=S.h*CELL,out=new Int32Array(W*L),X0=S.ax*CELL,Z0=S.az*CELL;
  for(let cx=Math.floor(X0/CS);cx<(X0+W)/CS;cx++)for(let cz=Math.floor(Z0/CS);cz<(Z0+L)/CS;cz++){const a=T.genChunk(cx,cz);
    for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const u=cx*CS+lx-X0,v=cz*CS+lz-Z0;if(u<0||v<0||u>=W||v>=L)continue;let h=0x811c9dc5;
      for(let y=0;y<H;y++){const b=a[T.li(lx,y,lz)];h=Math.imul(h^(tree.has(b)?0:b),16777619);}out[v*W+u]=h;}}
  return out;};
const A=new Map();for(const k of near)A.set(k,foot(sites.get(k).S));
T.worldCfgSet({mth:0,hill:0,lakes:0});T.clearWorld();
let reliefBad=0,cols=0;
for(const k of near){const S=sites.get(k).S,t=sites.get(k).t,S2=t==='S'?T.superOf(S.ax,S.az):T.bigPlainsAt(S.ax,S.az);
  if(!S2||S2.kind!==S.kind||S2.ax!==S.ax||S2.az!==S.az)continue;   // (a site that's only there with the relief, or only without)
  const a=A.get(k),b=foot(S2),W=S.w*CELL;let n=0,ex=null;
  for(let c=0;c<a.length;c++)if(a[c]!==b[c]){n++;if(!ex)ex=[S.ax*CELL+c%W,S.az*CELL+Math.floor(c/W)];}
  if(n){reliefBad++;cols+=n;rows.push(k+' '+S.w+'x'+S.h+' columns cut by the land '+n+' (first at '+ex.join(',')+')');}}
T.worldCfgSet(null);
console.log('seed',process.env.SEED||1,'radius',R,'sites',sites.size,'with plots not built',plotBad,'| beside rising land',near.length,'cut by it',reliefBad,'columns',cols);
for(const r of rows.slice(0,process.env.ALL?1e9:25))console.log(' ',r);
console.log('bigsiteaudit',plotBad+reliefBad?'FAIL':'ok','errors 0');
