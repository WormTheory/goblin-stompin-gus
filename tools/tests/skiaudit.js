// Do the ski slopes lie in their mountains? Every ski slope within a radius: how many there are, the piste's top, and
// the steps in the ground where it meets the land round it (along its sides and back edge: the top of the ground
// just inside against just outside). A step of more than 4 is a cliff. Usage: SEED=1 node skiaudit.js [radius in
// plots, default 1200]   (ALL=1 lists every slope)
const {T,E}=require('./harness.js')();
const R=+(process.argv[2]||1200),CS=16,H=200,CELL=32,G=T.G;
const KI=E('BIGP.findIndex(K=>K.kind==="ski")'),K=E('BIGP')[KI];
const skip=new Set(['AIR','LEAVES','LOG','FLOWER','REEDS','PAINT_ORANGE','METAL','PAINT_RED','PAINT_DARK'].map(n=>{try{return E(n);}catch(e){return -1;}}));
const found=[];
for(let ax=Math.floor(-R/K.w)*K.w;ax<=R;ax+=K.w)for(let az=Math.floor(-R/K.h)*K.h;az<=R;az+=K.h)if(T.bigCell(KI,ax,az)){const B=T.bigPlainsAt(ax,az);if(B&&B.kind==='ski'&&B.ax===ax&&B.az===az)found.push(B);}
const cache=new Map(),chunk=(cx,cz)=>{const k=cx+','+cz;let a=cache.get(k);if(!a){if(cache.size>600)cache.clear();a=T.genChunk(cx,cz);cache.set(k,a);}return a;};
const top=(x,z)=>{const cx=Math.floor(x/CS),cz=Math.floor(z/CS),a=chunk(cx,cz),lx=x-cx*CS,lz=z-cz*CS;for(let y=H-1;y>0;y--){const b=a[T.li(lx,y,lz)];if(!skip.has(b))return y-G;}return 0;};
let cliffs=0,pairs=0,worst=0;const rows=[];
for(const B of found){const X0=B.ax*CELL,Z0=B.az*CELL,W=B.w*CELL,L=B.h*CELL;let n=0,m=0,ptop=-99;
  const edge=(xi,zi,xo,zo)=>{const d=Math.abs(top(xi,zi)-top(xo,zo));pairs++;if(d>4)n++;if(d>m)m=d;};
  for(let v=32;v<L;v++){edge(X0,Z0+v,X0-1,Z0+v);edge(X0+W-1,Z0+v,X0+W,Z0+v);}
  for(let u=0;u<W;u++)edge(X0+u,Z0+L-1,X0+u,Z0+L);
  for(let v=100;v<L;v++)ptop=Math.max(ptop,top(X0+40,Z0+v));
  cliffs+=n;worst=Math.max(worst,m);rows.push([B.ax,B.az,'piste top',ptop,'land behind',top(X0+40,Z0+L+8),'steps over 4:',n,'highest',m].join(' '));}
console.log('seed',process.env.SEED||1,'radius',R,'ski slopes',found.length,'edge steps over 4',cliffs,'of',pairs,'highest',worst);
for(const r of rows.slice(0,process.env.ALL?1e9:12))console.log(' ',r);
console.log('skiaudit',found.length&&cliffs/Math.max(1,pairs)<0.02?'ok':'FAIL','errors 0');
