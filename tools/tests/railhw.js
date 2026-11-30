// Railways across highways: at every place a line crosses a highway (out on the plains, or a town's ground-level one),
// nothing solid may be left where the train runs (the highway's crash barriers have to open for it), and no stub of
// barrier is left standing in the gap either side of the track. Where the line passes under a motorway deck, the deck
// and its barriers stay up there (out of the train's way) and no pillar stands on the track. (Checked up to G+4: a train
// stands 3.5 high from G+1.2, so a river bridge's top beam at G+5 clears it.)
const {T,E,errs}=require('./harness.js')();
const G=T.G,CS=T.CS,AIR=T.AIR,CONCRETE=T.CONCRETE,CELL=T.CELL;
const RANGE=+(process.env.RANGE||9000);
const cache=new Map();
const blk=(x,y,z)=>{const cx=Math.floor(x/CS),cz=Math.floor(z/CS),k=cx+','+cz;let a=cache.get(k);if(!a){if(cache.size>400)cache.clear();a=T.genChunk(cx,cz);cache.set(k,a);}
  return a[T.li(x-cx*CS,y,z-cz*CS)];};
const onHw=(x,z)=>{
  const n=T.routeAt(x+0.5,z+0.5,9.6);if(n)return n.R.kind;
  const pa=Math.floor((z+3)/CELL),pb=Math.floor((x+3)/CELL);
  if(T.gRow(pa,x)&&T.realmOf(Math.floor(x/CELL),pa)==='plains'&&z-pa*CELL+3<=13)return 'town';
  if(T.gCol(pb,z)&&T.realmOf(pb,Math.floor(z/CELL))==='plains'&&x-pb*CELL+3<=13)return 'town';
  return null;};
const links=T.railLinksInBox(-RANGE,-RANGE,RANGE,RANGE);
let nX=0,blocked=0,stubs=0,lanes=0,holes=0,under=0,underBad=0;const bad=[],sample=[];
for(const L of links){
  let run=null;const runs=[];
  for(let i=0;i<L.pts.length;i++){const [x,z]=L.pts[i],k=onHw(Math.floor(x),Math.floor(z));if(k){if(!run)run={i0:i,i1:i,k};else run.i1=i;}else if(run){runs.push(run);run=null;}}
  if(run)runs.push(run);
  for(const r of runs){
    const ic=(r.i0+r.i1)>>1,[cx,cz]=L.pts[ic];
    // up on a motorway deck overhead? (grade separated: the deck stays, nothing in the train's way below it)
    const n=T.routeAt(cx+0.5,cz+0.5,9.6),deck=!!(n&&n.R.kind==='moto');
    let hit=0,stub=0,lane=0,holed=0;
    const seen=new Set();
    for(let i=Math.max(0,r.i0-6);i<=Math.min(L.pts.length-1,r.i1+6);i++){const [px,pz]=L.pts[i];
      for(let ox=-6;ox<=6;ox++)for(let oz=-6;oz<=6;oz++){const x=Math.floor(px)+ox,z=Math.floor(pz)+oz,key=x+','+z;if(seen.has(key))continue;seen.add(key);
        const R=T.railAt(x,z);if(!R||R.L!==L)continue;const ac=Math.abs(R.c);
        if(ac<=1.5){for(let y=G+1;y<=G+4;y++){const b=blk(x,y,z);if(b!==AIR){hit++;if(bad.length<12)bad.push([x,y,z,b,r.k]);break;}}}
        else if(ac<=4.5&&blk(x,G+1,z)===CONCRETE&&blk(x,G+2,z)!==CONCRETE)stub++;
        // (and across the highway's lanes, nothing of the railway's standing in the cars' way: no bridge truss over a river)
        // (and a motorway ramp passing over the line is left whole: its road isn't holed where the track runs under it)
        if(ac<=2.5){const h=T.routeAt(x+0.5,z+0.5,9.6);const rp=h&&h.R.kind==='moto'&&T.rtRamp(h.R,h.s);
          if(rp&&Math.abs(h.sd)<6){const y=h.R.HY-Math.floor(rp.e/2);if(y<=G+12&&blk(x,y,z)===AIR){holed++;if(bad.length<12)bad.push([x,y,z,0,'ramp']);}}}
        if(ac<=2.5){const h=T.routeAt(x+0.5,z+0.5,9.6);if(h&&Math.abs(h.sd)<5.5)for(let y=G+1;y<=G+4;y++){const b=blk(x,y,z);if(b!==AIR){lane++;if(bad.length<12)bad.push([x,y,z,b,'lane']);break;}}}}}
    nX++;if(hit)blocked++;if(stub)stubs++;if(lane)lanes++;if(holed)holes++;if(deck){under++;if(hit)underBad++;}
    if(sample.length<8)sample.push({at:[Math.round(cx),Math.round(cz)],kind:r.k,deck:!!deck,hit,stub,lane,holed});
  }
}
console.log('rail lines',links.length,'highway crossings',nX,'(under a motorway',under+')');
console.log('crossings with something on the track',blocked,'(under a deck',underBad+')','| with a barrier stub beside it',stubs,'| with the railway in the lanes',lanes,'| with a ramp holed over the line',holes);
console.log('some crossings',JSON.stringify(sample));
if(bad.length)console.log('in the way',JSON.stringify(bad));
console.log('errors',errs.length,errs.slice(0,3));
const pass=nX>0&&blocked===0&&stubs===0&&lanes===0&&holes===0&&errs.length===0;console.log(pass?'all ok':'FAILED');process.exit(pass?0:1);
