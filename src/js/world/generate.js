// a link road out across open country (a stray bit of town joined up to the rest): plain asphalt with its centre line,
// levelled into the ground. Returns false if there isn't one in this column
function linkRoad(col,px,pz,rx,rz,x,z){
  const roadX=rx<ROADW,roadZ=rz<ROADW;
  if(!stripOpen(px,pz,roadX,roadZ)||(roadX&&!roadZ?gCol(px,z):roadZ&&!roadX?gRow(pz,x):false))return false;
  let top=ASPHALT;
  if(roadX&&!roadZ&&(rx===RC-1||rx===RC))top=rx===RC?LINE_R:LINE;
  else if(roadZ&&!roadX&&(rz===RC-1||rz===RC))top=rz===RC?LINEX_R:LINEX;
  else if(roadX&&roadZ&&jDeg(px,pz)<=2)top=bendLine(px,pz,rx,rz);
  col(G-1,DIRT);col(G,top);for(let y=G+1;y<G+10;y++)col(y,AIR);
  return true;
}
// distance from (x,z) to the nearest street, link road or not (for levelling the land and keeping trees off it: a town's
// edge street runs along the low side of the plains block next door, so it's out on the plains too)
const linkNearC=new Map();
function linkNear(x,z){
  const px=Math.floor(x/CELL),pz=Math.floor(z/CELL),ck=px*100003+pz;let L=linkNearC.get(ck);
  if(L===undefined){L=[];for(let i=px-1;i<=px+1;i++)for(let j=pz-1;j<=pz+1;j++)for(const d of [0,1])if(segOpen(i,j,d))L.push(d===0?[i*CELL,i*CELL+ROADW,j*CELL,(j+1)*CELL+ROADW]:[i*CELL,(i+1)*CELL+ROADW,j*CELL,j*CELL+ROADW]);linkNearC.set(ck,L);}
  let e=1e9;for(const [a,b,c,d] of L){const dx=x<a?a-x:x>b?x-b:0,dz=z<c?c-z:z>d?z-d:0;e=Math.min(e,Math.hypot(dx,dz));}
  return e;
}
// does a plains tree grow from this column? [the ground's top, its trunk's height, its species (TREE_K)], or null. A few
// scattered, more where copses grow and round sites in the wilds, each biome its own trees and its own woods; never on a
// road, a railway, beside a billboard or in a pond. (Shared by the chunks and the far view, so a tree seen from afar is
// the very one that's there up close: cheapest tests first.)
const TREE_K=['oak','big','pine','acacia','jungle','swamp','cactus','dead','palm'],TREE_I={};TREE_K.forEach((k,i)=>TREE_I[k]=i);
// (each species' trunk: the shortest, and how many more blocks it may have)
const TREE_TH=[[4,3],[6,3],[6,4],[4,2],[9,5],[4,2],[1,3],[2,2],[5,3]];
function plainsTree(x,z){
  if((x+z)%2)return null;
  const v=hash2(x*3+1,z*7+5);if(v>0.32)return null;   // (no biome's woods are thicker than this)
  const px=Math.floor(x/CELL),pz=Math.floor(z/CELL),wood=siteTrees(x,z);if(!wood&&!PLAINS_OPEN(px,pz))return null;
  let sp=0;
  if(wood){if(v>0.006+0.11*wood)return null;   // (a site's woods: the biome's own trees, pines where it has none)
    const L=BIOMES[biomeAt(x,z)].trees;if(!L.length)sp=TREE_I.pine;else{let q=hash2(x*5+17,z*3+29);for(const [k,w] of L){sp=TREE_I[k];if((q-=w)<0)break;}}}
  else{const od=rlfOasisD(x,z);   // (palms round an oasis's water)
    if(od>-1&&od<7){if(v>0.09)return null;sp=TREE_I.palm;}
    else{const B=BIOMES[biomeAt(x,z)],copse=lumberNear(px,pz)?1.1:plainsCopse(x,z);if(v>B.sc+B.dn*copse||!B.trees.length)return null;
    let q=hash2(x*5+17,z*3+29);for(const [k,w] of B.trees){sp=TREE_I[k];if((q-=w)<0)break;}}}
  if(rlfSinkD(x,z)<3)return null;
  if(roadNear(x,z,14)<4||railNear(x,z)<6||boardNear(x,z,7))return null;
  const h=plainsH(x,z);if(h<0||RLF.cut||RLF.face||RLF.salt||RLF.wl>-99||h>rlfRock(CLIM.t)-6)return null;   // (nor on a cutting's bare face, nor up past the treeline)
  return [G+h,TREE_TH[sp][0]+Math.floor(hash2(x,z+99)*TREE_TH[sp][1]),sp];
}
// a tree of species sp, its ground's top gy and trunk th high, grown at column (x,z) through put(x,y,z,block,onlyAir)
// (the leaves may reach three blocks out, into the next chunk: the chunks look that far round for trees)
function treeGrow(x,z,gy,th,sp,put){
  const top=gy+th,L=sp===2?PINE:LEAVES;
  if(sp===6){for(let y=1;y<=th;y++)put(x,gy+y,z,CACTUS,false);return;}
  for(let y=1;y<=th;y++)put(x,gy+y,z,LOG,false);
  const disc=(y,r,cut)=>{for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.abs(dx)+Math.abs(dz)>cut)continue;put(x+dx,y,z+dz,L,true);}};
  if(sp===7){if(th>2){const h=hash2(x*7+1,z*5+3);put(x+(h<0.5?1:-1),top,z,LOG,false);}return;}   // (dead: a bare trunk and a stub of a branch)
  if(sp===2){put(x,top+1,z,L,true);put(x,top+2,z,L,true);   // (a pine: tiers narrowing to the top)
    for(let y=top,i=0;y>gy+2;y--,i++)disc(y,i%2?2:1,i%2?3:1);return;}
  if(sp===3){disc(top,3,4);disc(top+1,2,2);return;}   // (an acacia: a flat crown)
  if(sp===8){put(x,top+1,z,L,true);   // (a palm: fronds out from the top, drooping at their ends)
    for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){put(x+a,top+1,z+b,L,true);put(x+2*a,top+1,z+2*b,L,true);put(x+3*a,top,z+3*b,L,true);}
    for(const [a,b] of [[1,1],[-1,1],[1,-1],[-1,-1]]){put(x+a,top,z+b,L,true);put(x+2*a,top-1,z+2*b,L,true);}return;}
  if(sp===4){disc(top-1,3,5);disc(top,2,3);disc(top+1,1,1);disc(top-5,1,1);return;}   // (a jungle giant, a tuft lower down)
  if(sp===5){disc(top,3,4);disc(top+1,1,1);   // (a swamp tree: a wide crown with leaves hanging off its rim)
    for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){if(Math.max(Math.abs(dx),Math.abs(dz))<2||Math.abs(dx)+Math.abs(dz)>4)continue;const q=hash2(x+dx*7,z+dz*5+11);if(q<0.4){put(x+dx,top-1,z+dz,L,true);if(q<0.15)put(x+dx,top-2,z+dz,L,true);}}return;}
  if(sp===1){disc(top-2,3,5);disc(top-1,3,5);disc(top-3,2,3);disc(top,2,3);put(x,top+1,z,L,true);return;}   // (a big oak)
  // an oak, as the plains always grew them
  for(let dy=-2;dy<=1;dy++){const rad=dy<=-1?2:1;for(let dz=-rad;dz<=rad;dz++)for(let dx=-rad;dx<=rad;dx++){if(rad===2&&Math.abs(dx)===2&&Math.abs(dz)===2&&hash2(x+dx*5,z+dz*5+dy)<.6)continue;put(x+dx,top+dy,z+dz,L,true);}}
  put(x,top+1,z,L,true);
}
// how thick the woods are out on the open plains here: 0 (a tree here and there) up to 1 (a copse)
function plainsCopse(x,z){const n=nzFbm(x,z,150,2,4411)*2.4;climAt(x,z);return Math.min(1.3,Math.max(0,n+clBlend('wood')));}
// does a tree grow here in a town park, the capitol's grounds or a big park (on the ground, G)?
function parkTree(x,z){
  const px=Math.floor(x/CELL),pz=Math.floor(z/CELL),rx=mod(x,CELL),rz=mod(z,CELL),BS=superOf(px,pz);
  if(BS&&BS.kind==='capitol'){const u=x-BS.ax*CELL-PL0,v=z-BS.az*CELL-PL0;return !(u<0||v<0||u>=CAP.W||v>=CAP.L)&&!!capitolTree(u,v,x,z);}
  if(BS&&BS.kind==='bigpark'){const u=x-BS.ax*CELL-PL0,v=z-BS.az*CELL-PL0,W=(BS.w-1)*CELL+PW,L=(BS.h-1)*CELL+PW;return !(u<0||v<0||u>=W||v>=L)&&!!bigParkTree(u,v,W,L,x,z);}
  if(rx<PL0+1||rx>PL1-2||rz<PL0+1||rz>PL1-2||(rx>=PC-5&&rx<=PC+4&&rz>=PC-5&&rz<=PC+4)||rx===PC-1||rx===PC||rz===PC-1||rz===PC||(rx+rz)%2)return false;
  if(hash2(x*3+1,z*7+5)>0.22)return false;
  return plotInfo(px,pz).type==='park';
}
function genChunk(cx,cz){
  // (a chunk lies inside one block, so it's all shown or all flat)
  if(cx>=SHIP_CX0)return shipChunk(cx,cz);   // (a ship's own blocks: see vehicles/ships.js)
  if(TENV&&!TR.raw&&TENV.sea&&seaHas(cx,cz))return seaChunk(cx,cz);   // (the Testing Environment's sea, for ships)
  if(TENV&&!TR.raw){const B=TENV_PL.get(tenvK(Math.floor(cx*CS/CELL),Math.floor(cz*CS/CELL)));if(!B)return flatChunk(cx,cz);if(B.sx!==B.ax||B.sz!==B.az)return trChunk(cx,cz,B);}
  const a=new Uint8Array(CS*CS*H),x0=cx*CS,z0=cz*CS;
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
    const x=x0+lx,z=z0+lz,rx=mod(x,CELL),rz=mod(z,CELL);
    const col=(y,b)=>{a[li(lx,y,lz)]=b;};
    earthCol(a,lx+lz*CS,x,z);
    caveCol(col,x,z);
    // a river block: water, banks and bridges (streets across it stay, with the water running underneath)
    // the plains: rolling grass, ponds, the odd boulder; farms; rivers winding through with grassy banks
    {const qx=Math.floor(x/CELL),qz=Math.floor(z/CELL);if(seaPlot(qx,qz)){seaColumn(a,col,qx,qz,rx,rz,lx,lz,x,z);continue;}}
    {const qx=Math.floor(x/CELL),qz=Math.floor(z/CELL);if(realmOf(qx,qz)==='plains'){
      const TS=tsAt(x,z);
      if(TS)truckStopColumn(a,col,TS,qx,qz,rx,rz,lx,lz,x,z);
      else if(plotType(qx,qz)==='truckstop'){plainsColumn(col,x,z);const P=plotInfo(qx,qz);for(let bi=0;bi<P.b.length;bi++){const b=P.b[bi];if(rx>=b.x0&&rx<b.x1&&rz>=b.z0&&rz<b.z1){col(G,b.floor);buildingColumn(a,lx,lz,rx,rz,b,collapses[qx+','+qz+','+bi],qx,qz);break;}}}
      else if(plotType(qx,qz)==='dump')dumpColumn(a,col,qx,qz,rx,rz,lx,lz,x,z);
      else if(plotType(qx,qz)==='castle')castleColumn(a,col,qx,qz,rx,rz,lx,lz,x,z);
      else if(bigPlainsAt(qx,qz)){const B=bigPlainsAt(qx,qz);bigColumn(col,B,x-B.ax*CELL,z-B.az*CELL,x,z);{const Pq=plotInfo(qx,qz);for(const b of Pq.b)if(!b.noIndoor&&rx>=b.x0&&rx<b.x1&&rz>=b.z0&&rz<b.z1)col(G,b.floor);plotBuildings(a,lx,lz,rx,rz,x,z,Pq);}}
      else if(plotType(qx,qz)==='farm')farmColumn(a,col,qx,qz,rx,rz,lx,lz,x,z);
      else if((rx<ROADW||rz<ROADW)&&linkRoad(col,qx,qz,rx,rz,x,z)){}
      else if(farmlandOf(qx,qz))farmlandColumn(col,farmlandOf(qx,qz),qx,qz,rx,rz,x,z);
      else{plainsColumn(col,x,z);sinkColumn(col,x,z);wonderColumn(col,x,z);if(farmLaneCol(x,z)){col(G-1,DIRT);col(G,GRAVEL);col(G+1,AIR);}if(bunkerAt(qx,qz))bunkerColumn(col,rx,rz,x,z);else if(caveMouth(qx,qz))caveMouthColumn(col,rx,rz,x,z);else if(turbineAt(qx,qz))turbineColumn(col,rx,rz);}   // (a farm lane: two blocks wide, flaring out where it meets the road)
      pylonColumn(col,x,z);railColumn(col,x,z);
      // a river winding through: its water and banks cut into whatever's there
      {const W=riverCol(x+0.5,z+0.5);if(W&&!W.lake)plainsRiverColumn(col,W.d,W.w,W.R.trib,x,z,W);}
      continue;}}
    {const qx=Math.floor(x/CELL),qz=Math.floor(z/CELL);if(isRiver(qx,qz)&&riverColumn(col,qx,qz,rx,rz))continue;}
    // inside a superblock (its pavement ring or its site): laid out in the superblock's own coordinates
    {const S=superOf(Math.floor(x/CELL),Math.floor(z/CELL));if(S&&x-S.ax*CELL>=ROADW&&z-S.az*CELL>=ROADW){superColumn(a,col,S,x,z,lx,lz);continue;}}
    const roadX=rx<ROADW,roadZ=rz<ROADW,cpx=Math.floor(x/CELL),cpz=Math.floor(z/CELL);
    // a joined street: an alley or shared back gardens (an intersection joins in only when all four of its arms do)
    let J=null;
    if(roadX&&!roadZ)J=jz(cpx,cpz);else if(roadZ&&!roadX)J=jx(cpx,cpz);
    else if(roadX&&roadZ){const a=jz(cpx,cpz),b=jz(cpx,cpz-1),c=jx(cpx,cpz),d=jx(cpx-1,cpz);if(a&&a===b&&a===c&&a===d)J=a;}
    const PB=(roadX||roadZ)?null:plotBounds(cpx,cpz);
    // (a station stands out over most of the pavement on its town side: the line leaves it no other room to grow)
    if(PB&&plotType(cpx,cpz)==='station'){const sa=railStation(cpx,cpz);if(sa==='x')PB.z0=Math.min(PB.z0,ROADW+1);else if(sa==='z')PB.x0=Math.min(PB.x0,ROADW+1);}
    if(J){joinColumn(col,J,roadX&&!roadZ?rx:roadZ&&!roadX?rz:Math.min(rx,rz),roadX&&!roadZ?z:x,x,z);}
    else if((roadX||roadZ)&&!stripOpen(cpx,cpz,roadX,roadZ))plainsColumn(col,x,z);   // no street on this side: open ground
    else if(roadX||roadZ){
      let top=ASPHALT;
      // zebra crossings only where streets meet (not at a dead end, a corner or a bend)
      const cwZ=roadX&&!roadZ&&(rz===ROADW||rz===ROADW+1?jDeg(cpx,cpz)>=3:(rz===CELL-2||rz===CELL-1)&&jDeg(cpx,cpz+1)>=3);
      const cwX=roadZ&&!roadX&&(rx===ROADW||rx===ROADW+1?jDeg(cpx,cpz)>=3:(rx===CELL-2||rx===CELL-1)&&jDeg(cpx+1,cpz)>=3);
      if(cwZ)top=CROSS;
      else if(cwX)top=CROSSX;
      // (a solid double yellow down the middle, the same as the highways, and a white stop line across the lane coming up
      // to lights or a stop sign. Traffic keeps right, so that's a different half of the road at each end.)
      else if(roadX&&!roadZ&&(rx===RC-1||rx===RC))top=rx===RC?LINE_R:LINE;
      else if(roadZ&&!roadX&&(rz===RC-1||rz===RC))top=rz===RC?LINEX_R:LINEX;
      else if(roadX&&!roadZ&&(rz===CELL-3&&rx<RC&&stopLine(cpx,cpz+1)||rz===ROADW+2&&rx>RC&&stopLine(cpx,cpz)))top=LANEX;
      else if(roadZ&&!roadX&&(rx===CELL-3&&rz>RC&&stopLine(cpx+1,cpz)||rx===ROADW+2&&rz<RC-1&&stopLine(cpx,cpz)))top=LANE;
      else if(roadX&&roadZ&&jDeg(cpx,cpz)<=2)top=bendLine(cpx,cpz,rx,rz);
      if(roadX&&roadZ&&ctlAt(Math.floor(x/CELL),Math.floor(z/CELL)).k==='round'){const is=roundIsland(rx,rz);if(is){top=GRASS;if(is===2){col(G+1,LEAVES);col(G+2,LEAVES);}else if(hash2(x,z)<0.3)col(G+1,FLOWER);}}
      col(G,top);
    } else if(rx<PB.x0||rx>=PB.x1||rz<PB.z0||rz>=PB.z1){
      col(G,SIDEWALK);
      if(((rx===ROADW||rx===CELL-1)&&(rz===PL0+4||rz===PL1-4))||((rz===ROADW||rz===CELL-1)&&(rx===PL0+4||rx===PL1-4))){/* street lamp: a slender mesh post, see street furniture */}
      else if((rx===ROADW||rx===ROADW+1)&&rz>=STZ-1&&rz<=STZ+1){
        // street vendor's stall: counter, posts, striped awning
        const P=plotInfo(Math.floor(x/CELL),Math.floor(z/CELL));
        if(P.stall&&P.type!=='ramp'){
          if(rx===ROADW){col(G+1,rz===STZ?CRATE:PLANKS);if(rz===STZ)col(G+2,FLOWER);else{col(G+2,METAL);col(G+3,METAL);}}
          col(G+4,P.stall===1?AWN_R:AWN_G);
        }
      }
    } else {
      const P=plotInfo(Math.floor(x/CELL),Math.floor(z/CELL));
      if(P.type==='park'){
        col(G-1,DIRT);
        const path=rx===PC-1||rx===PC||rz===PC-1||rz===PC,border=rx===PL0||rx===PL1-1||rz===PL0||rz===PL1-1;
        if(P.pond&&rx>=PC-5&&rx<=PC+4&&rz>=PC-5&&rz<=PC+4){
          if(rx===PC-5||rx===PC+4||rz===PC-5||rz===PC+4)col(G,STONE);
          else{col(G,WATER);col(G-1,WATER);}
        } else if(!P.pond&&!P.statue&&rx>=PC-3&&rx<=PC+2&&rz>=PC-3&&rz<=PC+2){
          col(G,GRAVEL);
          if(rx===PC-3||rx===PC+2||rz===PC-3||rz===PC+2)col(G+1,STONE);else col(G+1,WATER);
          if(rx>=PC-1&&rx<=PC&&rz>=PC-1&&rz<=PC){col(G+1,STONE);col(G+2,STONE);col(G+3,WATER);}
        } else if(path)col(G,GRAVEL);
        else{
          col(G,GRASS);
          if(border)col(G+1,LEAVES);
          else if(hash2(x*5+3,z*11+1)<0.07)col(G+1,FLOWER);
        }
        if(P.statue&&rx>=PC-3&&rx<=PC+2&&rz>=PC-3&&rz<=PC+2)col(G,GRAVEL);   // (gravel round the statue)
        plotBuildings(a,lx,lz,rx,rz,x,z,P);
      }
      else if(P.type==='ramp'){col(G-1,DIRT);col(G,GRASS);}   // plain mown grass: cars drive across it to and from the ramps
      else if(P.type==='court'){col(G-1,DIRT);courtCol(col,P,rx,rz,x,z);}
      else if(P.type==='camp'){col(G-1,DIRT);campCol(col,P,rx,rz,x,z);}
      else if(P.type==='farmers'){farmersCol(col,P,rx,rz,x,z);}
      else if(P.type==='cemetery'){col(G-1,DIRT);cemeteryCol(col,P,rx,rz,x,z);plotBuildings(a,lx,lz,rx,rz,x,z,P);}
      else if(P.type==='plaza'){
        col(G,(rx+rz)%2?SIDEWALK:CONCRETE);
        if(P.feat==='pillar'&&rx>=PC-1&&rx<=PC&&rz>=PC-1&&rz<=PC){for(let y=G+1;y<=G+6;y++)col(y,MOSSSTONE);col(G+7,NEON_G);}
        plotBuildings(a,lx,lz,rx,rz,x,z,P);
      } else {
        // the ground, then whatever the plot lays out around its buildings
        const B0=P.b[0];let gnd=CONCRETE;
        if(P.type==='garage'||P.type==='gas'||P.type==='fastfood')gnd=ASPHALT;
        else if(P.type==='homes'||P.type==='wtower'||P.type==='bell'||P.type==='mansion'||P.type==='nursery'||P.type==='trailers'){gnd=GRASS;col(G-1,DIRT);}
        else if(P.type==='dealer')gnd=ASPHALT;
        else if(P.type==='rail'||P.type==='station'){gnd=GRASS;col(G-1,DIRT);}
        else if(P.type==='metro'){gnd=(rx+rz)%2?SIDEWALK:CONCRETE;const st=metroStation(cpx,cpz),u=st&&st.ax==='x'?rx:rz,c=st&&st.ax==='x'?rz-RAIL_C:rx-RAIL_C;
          if(st&&c>=-4&&c<=6&&u>=PL0+1&&u<PL1-1&&(u%6===2)&&(c===-4||c===6)){col(G+1,GRASS);col(G+2,LEAVES);}else if(st&&c===1&&u%6===5&&u>=PL0+1&&u<PL1-1)col(G+1,SEAT_B);}
        else if((P.type==='grocery'||P.type==='hospital')&&B0&&rz<B0.z0)gnd=ASPHALT;
        col(G,gnd);
        if(P.type==='homes')yardCol(col,P,rx,rz,x,z);
        else if(P.type==='wtower'||P.type==='bell')landmarkYard(col,P,rx,rz,x,z);
        else if(P.type==='derelict')derelictYard(col,P,rx,rz,x,z);
        else if(P.type==='mansion')mansionYard(col,P,rx,rz,x,z);
        else if(P.type==='trailers')trailerYard(col,P,rx,rz,x,z);
        else if(P.type==='nursery')nurseryYard(col,P,rx,rz,x,z);
        else if(P.type==='dealer')dealerLot(col,P,rx,rz,x,z);
        else if(P.type==='datacenter'){col(G,(rx+rz)%9===0?GRAVEL:CONCRETE);if((rx===PL0||rx===PL1-1||rz===PL0||rz===PL1-1)&&!(rz===PL0&&Math.abs(rx-PC)<=1))for(let y=G+1;y<=G+3;y++)col(y,CHAINLINK);}
        else if(P.type==='electric'&&rx>=P.substation.x0){const S2=P.substation;col(G,GRAVEL);
          if(rx===S2.x0||rx===S2.x1-1||rz===S2.z0||rz===S2.z1-1){for(let y=G+1;y<=G+3;y++)col(y,CHAINLINK);}
          else if((rx-S2.x0)%5>=2&&(rx-S2.x0)%5<=3&&(rz-PL0)%6>=2&&(rz-PL0)%6<=3&&rz>PL0+6&&rz<PL1-6){col(G+1,METAL);col(G+2,(rx+rz)%2?RUST:METAL);col(G+3,PAINT_DARK);if((rx+rz)%2===0)col(G+4,METAL);}}
        else if(P.bollards&&B0&&rz===B0.z0-2&&rx%2===0&&Math.abs(rx-((B0.x0+B0.x1)>>1))>1)col(G+1,CONCRETE);   // bollards
        else if(P.type==='gas')forecourtCol(col,rx,rz,P);
        else if(P.type==='grocery'&&rz<B0.z0){if(rz>=PL0+1&&rz<PL0+5&&rx%3===0)col(G,LANE);if(rz===B0.z0-1&&rx>=B0.x0&&rx<B0.x1){const aw=B0.brand?B0.brand.awn:'g';if(aw!=='none')col(G+5,aw==='r'?AWN_R:AWN_G);}}
        else if(P.type==='hospital'&&rz<B0.z0){if(rz===B0.z0-2&&rx%4<2)col(G,CROSS);}
        else if(P.type==='food'&&P.patio&&rz>=P.patio.z0&&rz<P.patio.z1){
          // the patio's paving (its tables and umbrellas are props: see patioProps)
          col(G,(rx+rz)%2?SIDEWALK:CONCRETE);
        }
        else if(P.type==='police'&&rz<B0.z0&&rz>=PL0){col(G,ASPHALT);if(rz>=B0.z0-5&&(rx===PL0+2||rx===PL0+6||rx===PL0+11))col(G,LINE_R);}
        else if(P.type==='fire'&&rz<B0.z0){col(G,ASPHALT);if(B0.bays.some(c=>Math.abs(rx-c)===2))col(G,LINE_R);}
        else if(P.type==='build')buildSiteCol(col,P,rx,rz,x,z);
        else if(P.type==='fastfood'){const b=P.b[0],B=b.brand;
          if(rx===P.pole.x&&rz===P.pole.z)col(G+1,CONCRETE);   // the pole sign's footing
          if(rx===b.x1+2&&rz===b.z1-2){col(G+1,METAL);col(G+2,SCREEN);}   // the drive-thru menu board
          if((rx===b.x1+3||rx===b.x0-2)&&rz>=b.z0&&rz<b.z1&&(rz%2))col(G,LANE);}
        else if(P.type==='sitdown'&&rz<P.b[0].z0){const b=P.b[0];if(Math.abs(rx-((b.x0+b.x1)>>1))<=3&&rz===b.z0-1){col(G+5,(b.brand&&b.brand.wall)===PLANKS?PLANKS:AWN_R);}if(rz<b.z0-1&&rx%5===2&&rz===PL0+1){col(G+1,FLOWER);}}
        {const L=lotAt(P,rx,rz);if(L)col(G,lotMark(L,rx,rz)?lotLine(L):ASPHALT);}
        for(let bi=0;bi<P.b.length;bi++){const b=P.b[bi];if(rx>=b.x0&&rx<b.x1&&rz>=b.z0&&rz<b.z1){if(b.style==='house')col(G,b.floor);else if(roomFloor(b,rz))col(G,roomFloor(b,rz));buildingColumn(a,lx,lz,rx,rz,b,collapses[Math.floor(x/CELL)+','+Math.floor(z/CELL)+','+bi],Math.floor(x/CELL),Math.floor(z/CELL));break;}}
      }
    }
  }
  // sky-bridges between towers, spanning the street
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
    const x=x0+lx,z=z0+lz,br=bridgeAt(x,z);if(!br)continue;
    for(let y=br.y0;y<=br.y1&&y<H;y++){const v=bridgeBlock(br,x,z,y);if(v!==AIR||y>br.y0&&y<br.y1)a[li(lx,y,lz)]=v;}
  }
  // raised highways: deck, crash barriers, the centre line, and pillars down onto the pavements either side
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
    const x=x0+lx,z=z0+lz;
    const pa=Math.floor((z+3)/CELL);{const q=z-pa*CELL+3;if(q>=0&&q<=13){const r=hwRampAt('x',pa,x);if(r)hwRampCol(a,lx,lz,q,HY_X,r,x);else if(hwRow(pa,Math.floor(x/CELL)))hwSeg(a,lx,lz,x,q,HY_X,true,pa);}}
    const pb=Math.floor((x+3)/CELL);{const q=x-pb*CELL+3;if(q>=0&&q<=13){const r=hwRampAt('z',pb,z);if(r)hwRampCol(a,lx,lz,q,HY_Z,r,z);else if(hwCol(pb,Math.floor(z/CELL)))hwSeg(a,lx,lz,z,q,HY_Z,false,pb);}}
  }
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const put=(y,v)=>{a[li(lx,y,lz)]=v;};rampColumn(put,x0+lx,z0+lz);cloverColumn(put,x0+lx,z0+lz);}
  // ground-level highways across the plains (in the places themselves they're just the main street)
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
    const x=x0+lx,z=z0+lz,pa=Math.floor((z+3)/CELL),pb=Math.floor((x+3)/CELL);
    let rowQ=gRow(pa,x)&&realmOf(Math.floor(x/CELL),pa)==='plains'?z-pa*CELL+3:-1,colQ=gCol(pb,z)&&realmOf(pb,Math.floor(z/CELL))==='plains'?x-pb*CELL+3:-1;if(rowQ>13)rowQ=-1;if(colQ>13)colQ=-1;
    if(rowQ<0&&colQ<0)continue;
    for(let y=G+1;y<G+12;y++)a[li(lx,y,lz)]=AIR;   // (clear any hill, tree or pond)
    for(let y=G-2;y<G;y++)a[li(lx,y,lz)]=DIRT;
    if(rowQ>=0&&colQ>=0)a[li(lx,G,lz)]=ASPHALT;   // where two meet: an open junction
    // a town street coming up to the highway from the side (where it runs along the edge of town): an opening in the barrier
    else if(rowQ===0&&colQ<0&&mod(x,CELL)<ROADW&&segOpen(Math.floor(x/CELL),pa-1,0)){a[li(lx,G,lz)]=ASPHALT;}
    else if(rowQ===13&&colQ<0&&mod(x,CELL)<ROADW&&segOpen(Math.floor(x/CELL),pa,0)){a[li(lx,G,lz)]=ASPHALT;}
    else if(colQ===0&&rowQ<0&&mod(z,CELL)<ROADW&&segOpen(pb-1,Math.floor(z/CELL),1)){a[li(lx,G,lz)]=ASPHALT;}
    else if(colQ===13&&rowQ<0&&mod(z,CELL)<ROADW&&segOpen(pb,Math.floor(z/CELL),1)){a[li(lx,G,lz)]=ASPHALT;}
    else if(rowQ>=0)hwDeck(a,lx,lz,x,rowQ,G,true);else hwDeck(a,lx,lz,z,colQ,G,false);
  }
  // the highways out across the plains, on their own curving lines: country highways on the ground, motorways up on
  // their decks. (They start at the edge of town; where one cuts across a stray bit of another place, it goes right
  // through whatever's there.)
  {const L=routesNearBox(x0,z0,x0+CS-1,z0+CS-1);
   if(L.length){const LC=[],LM=[],LZ=[];for(let q=0;q<L.length;q+=2)(L[q].kind!=='moto'?LC:L[q].HY===HY_Z?LZ:LM).push(L[q],L[q+1]);
    for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
      const x=x0+lx,z=z0+lz;
      // (not past either end of a route: there it's the town's own street or deck)
      const past=n=>n.i===0&&n.t<=0||n.i===n.R.pts.length-2&&n.t>=1;
      if(LC.length){const n=nearestOn(LC,x+0.5,z+0.5,9.6);if(n&&!past(n))routeColumn(a,lx,lz,x,z,n,G);}
      if(LM.length){const n=nearestOn(LM,x+0.5,z+0.5,9.6);if(n&&!past(n))routeColumn(a,lx,lz,x,z,n,n.R.HY);}
      if(LZ.length){const n=nearestOn(LZ,x+0.5,z+0.5,9.6);if(n&&!past(n))routeColumn(a,lx,lz,x,z,n,n.R.HY);}   // (the along-z motorways, higher up, pass over the along-x ones)
    }}}
  // plains trees: a few scattered, more where copses grow (leaves may reach across chunk edges, so look wider)
  {const putT=(px,py,pz,b,onlyAir)=>{const lx=px-x0,lz=pz-z0;if(lx<0||lz<0||lx>=CS||lz>=CS||py<0||py>=H)return;const i=li(lx,py,lz);if(onlyAir&&a[i]!==AIR)return;a[i]=b;};
   for(let z=z0-3;z<z0+CS+3;z++)for(let x=x0-3;x<x0+CS+3;x++){const T=plainsTree(x,z);if(T)treeGrow(x,z,T[0],T[1],T[2],putT);}}
  // park trees (leaves may reach across chunk edges, so look a little wider)
  const put=(px,py,pz,b,onlyAir)=>{const lx=px-x0,lz=pz-z0;if(lx<0||lz<0||lx>=CS||lz>=CS||py<0||py>=H)return;const i=li(lx,py,lz);if(onlyAir&&a[i]!==AIR)return;a[i]=b;};
  for(let z=z0-2;z<z0+CS+2;z++)for(let x=x0-2;x<x0+CS+2;x++){
    if(!parkTree(x,z))continue;
    const gy=G;
    const th=4+Math.floor(hash2(x,z+99)*3),top=gy+th;
    for(let y=1;y<=th;y++)put(x,gy+y,z,LOG,false);
    for(let dy=-2;dy<=1;dy++){const rad=dy<=-1?2:1;for(let dz=-rad;dz<=rad;dz++)for(let dx=-rad;dx<=rad;dx++){if(rad===2&&Math.abs(dx)===2&&Math.abs(dz)===2&&hash2(x+dx*5,z+dz*5+dy)<.6)continue;put(x+dx,top+dy,z+dz,LEAVES,true);}}
    put(x,top+1,z,LEAVES,true);
  }
  undergroundPass(a,x0,z0);
  railPass(a,x0,z0);
  siteStamp(a,cx,cz);   // (a structure from the editor's Structures tab built in its place: world/sites.js)
  if(TR.raw)return a;   // (a moved box's source: what's smashed and frozen is the box's own, added by trChunk)
  bbGen(a,cx,cz);   // (big blasts' craters, before what's been smashed since: destruction/big-blast.js)
  const ce=chunkEdits.get(ckey(cx,cz));
  if(ce)for(const [i,b] of ce)a[i]=b;
  if(chunkFreeze(cx,cz))freezeArr(a,true,cx,cz);
  return a;
}
// a chunk of a moved box: the same chunk of its source, as the plan makes it there (what's fallen down at the box
// standing in for what fell at the source), then what's been smashed here
function trChunk(cx,cz,B){
  const dx=B.sx-B.ax,dz=B.sz-B.az,real=collapses,mv=k=>{const m=typeof k==='string'&&/^(-?\d+),(-?\d+)(,.*)$/.exec(k);return m?(+m[1]-dx)+','+(+m[2]-dz)+m[3]:k;};
  collapses=new Proxy(real,{get:(o,k)=>o[mv(k)],has:(o,k)=>mv(k) in o});
  let a;TR.raw++;TR.d++;try{a=genChunk(cx+dx*CELL/CS,cz+dz*CELL/CS);}finally{TR.raw--;TR.d--;collapses=real;}
  bbGen(a,cx,cz);
  const x0=cx*CS,z0=cz*CS,ce=chunkEdits.get(ckey(cx,cz));
  if(ce)for(const [i,b] of ce)a[i]=b;
  if(chunkFreeze(cx,cz))freezeArr(a,true,cx,cz);
  return a;
}
// the Testing Environment's empty ground: grass on top, the usual earth and bedrock under it (smashed blocks still apply)
function flatChunk(cx,cz){
  const a=new Uint8Array(CS*CS*H),x0=cx*CS,z0=cz*CS;
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){for(let y=0;y<G;y++)a[li(lx,y,lz)]=earthAt(x0+lx,y,z0+lz);a[li(lx,G,lz)]=GRASS;}
  bbGen(a,cx,cz);
  const ce=chunkEdits.get(ckey(cx,cz));
  if(ce)for(const [i,b] of ce)a[i]=b;
  if(chunkFreeze(cx,cz))freezeArr(a,true,cx,cz);
  return a;
}
// (Vehicles are driven far past where the chunks are kept: a fire engine on its way in from 300 blocks off, a crew's
// truck parked at its camp, anything ahead of you in flight. Every look one took at the ground under it made the chunk
// there, a few milliseconds each, thrown away again two seconds later and made again. While noMake is set (the vehicles'
// own turn, updateCars) a chunk that isn't loaded is made by nobody: whoever looks is shown level, open ground, nothing
// in the way and no hole, and nothing's written to it. loadedRound: is the world really there all round a spot?)
// (byLoader: up while the chunk loader or a mesh's rebuild is at work, whose chunks are meant. One made at any other time
// was made by something just looking, and the profiler lists it by name, ui/profiler.js)
let noMake=false,openA=null,byLoader=0;
function openChunk(){if(!openA){openA=new Uint8Array(CS*CS*H);openA.fill(STONE,0,CS*CS*G);openA.fill(GRASS,CS*CS*G,CS*CS*(G+1));}return openA;}
function loadedRound(x,z,r){const x0=Math.floor((x-r)/CS),x1=Math.floor((x+r)/CS),z0=Math.floor((z-r)/CS),z1=Math.floor((z+r)/CS);
  for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++)if(!chunks.has(ckey(a,b)))return false;
  return true;}
function chunkArr(cx,cz){const k=ckey(cx,cz);if(k===lastK)return lastA;let a=chunks.get(k);if(!a){if(noMake)return openChunk();a=genChunk(cx,cz);chunks.set(k,a);}lastK=k;lastA=a;return a;}
// leaves fall in autumn and are gone in winter: leafFall is the share of leaf blocks that are down (each block has its own
// threshold), and a fallen leaf block counts as air everywhere -- you walk through it, snow settles under it, nothing draws it
let leafFall=0;const leafQ=[],leafCheckQ=new Set();
// the block actually stored there (fallen leaves included)
function rawGet(x,y,z){x=Math.floor(x);y=Math.floor(y);z=Math.floor(z);if(y<0||y>=H)return AIR;const cx=Math.floor(x/CS),cz=Math.floor(z/CS);return chunkArr(cx,cz)[li(x-cx*CS,y,z-cz*CS)];}
// a tree trunk was knocked out: any of its leaves (fallen for the winter or not) that no longer connect to a trunk are gone
// for good, so they don't grow back in spring hanging in mid-air
function purgeLeaves(){
  if(!leafCheckQ.size)return;const ch=new Set(),done=new Set();
  for(const key of leafCheckQ){const [x0,y0,z0]=key.split(',').map(Number);
    const inBox=(x,y,z)=>Math.abs(x-x0)<=5&&Math.abs(z-z0)<=5&&y>=y0-3&&y<=y0+10;
    for(let x=x0-5;x<=x0+5;x++)for(let z=z0-5;z<=z0+5;z++)for(let y=y0-3;y<=y0+10;y++){
      const k0=x+','+y+','+z;if(done.has(k0)||rawGet(x,y,z)!==LEAVES)continue;
      // one clump of leaves: does it touch a trunk (or run off the edge of the search, where it may)?
      const comp=[[x,y,z]],seen=new Set([k0]);let held=false;
      for(let i=0;i<comp.length;i++){const [a,b,c]=comp[i];
        for(const [dx,dy,dz] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const nx=a+dx,ny=b+dy,nz=c+dz,nb=rawGet(nx,ny,nz);
          if(nb===LOG){held=true;continue;}if(nb!==LEAVES)continue;const nk=nx+','+ny+','+nz;if(seen.has(nk))continue;
          if(!inBox(nx,ny,nz)){held=true;continue;}seen.add(nk);comp.push([nx,ny,nz]);}}
      for(const k of seen)done.add(k);
      if(!held)for(const [a,b,c] of comp){if(!leafDown(a,b,c))continue;   // (leaves you can see are already dealt with: they fall)
        setRaw(a,b,c,AIR);addEdit(a,b,c,AIR);ch.add(ckey(Math.floor(a/CS),Math.floor(c/CS)));}
    }}
  leafCheckQ.clear();if(ch.size){rebuildSet(ch);save();}
}
const leafHash=(x,y,z)=>hash2(x*7+y*131,z*13+y*17);
const leafDown=(x,y,z)=>leafFall>0&&leafHash(x,y,z)<leafFall;
function get(x,y,z){x=Math.floor(x);y=Math.floor(y);z=Math.floor(z);if(y<0||y>=H)return AIR;const cx=Math.floor(x/CS),cz=Math.floor(z/CS);const b=chunkArr(cx,cz)[li(x-cx*CS,y,z-cz*CS)];return b===LEAVES&&leafDown(x,y,z)?AIR:b;}
function setRaw(x,y,z,b){if(y<0||y>=H)return;if(noMake&&!chunks.has(ckey(Math.floor(x/CS),Math.floor(z/CS))))return;if(BB.jobs.length)bbTouch(x,z);if(x>=SHIP_X0&&shipN)b=shipDent(x,y,z,b);if(b===AIR&&y>G&&!wfQuiet)noteRemoved(x,y,z);if(snowMax()>0&&snowAt(x,z,y)>0){const fx=Math.floor(x),fz=Math.floor(z),A0=chunkArr(Math.floor(fx/CS),Math.floor(fz/CS)),top=(A0.tileTops||tileTopsOf(A0))[((fz&15)>>2)*4+((fx&15)>>2)];let open=true;for(let yy=y+1;yy<=top&&yy<H;yy++)if(get(x,yy,z)){open=false;break;}if(open)snowBorn.set(colKey(Math.floor(x),Math.floor(z)),WX.snowClock);}navCols.delete(colKey(Math.floor(x),Math.floor(z)));const cx=Math.floor(x/CS),cz=Math.floor(z/CS);if(b!==LOG&&rawGet(x,y,z)===LOG)leafCheckQ.add(Math.floor(x)+','+Math.floor(y)+','+Math.floor(z));if(b===AIR){const o=get(x,y,z);if(o===ICE||y<=G&&o===PACKICE)b=WATER;else if(ICE_LV[o])b=WATER_L[ICE_LV[o]];}if(b===AIR&&!wfQuiet)wfNoteRemoved(x,y,z);const A=chunkArr(cx,cz),lx=x-cx*CS,lz=z-cz*CS;if(BL_ON)blkEdit(x,y,z,A[li(lx,y,lz)],b,A);if(b&&A.tileTops){const t=(Math.floor(lz)>>2)*4+(Math.floor(lx)>>2);if(y>A.tileTops[t])A.tileTops[t]=y;}A[li(lx,y,lz)]=b;}
function addEdit(x,y,z,b){if(BB.jobs.length)bbTouch(x,z);if(b===AIR&&get(x,y,z)===WATER)b=WATER;editPut(Math.floor(x),Math.floor(y),Math.floor(z),b);}
// The block at a place only if its chunk is already made, else AIR: for anything that looks about each frame (AI, effects,
// sounds) and mustn't set a chunk being made, a couple of milliseconds, just by looking. get() makes the chunk.
function peek(x,y,z){x=Math.floor(x);z=Math.floor(z);if(!chunks.has(ckey(Math.floor(x/CS),Math.floor(z/CS))))return AIR;return get(x,y,z);}
// the highest block in each 4 x 4 of a chunk's columns, kept with the chunk once something has asked. (A block knocked out can
// leave it too high, which only means a closer look than was needed; a block put in raises it, in setRaw.)
function tileTopsOf(A){
  const T=new Int16Array(16).fill(-1);
  for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){const t=(lz>>2)*4+(lx>>2),lo=T[t];for(let y=H-1;y>lo;y--)if(A[lx+lz*CS+y*CS*CS]){T[t]=y;break;}}
  A.tileTops=T;return T;
}
// is everything from height y up, across this box of columns, empty air?
function boxClear(x0,x1,z0,z1,y){
  const tx0=Math.floor(x0/4),tx1=Math.floor(x1/4),tz0=Math.floor(z0/4),tz1=Math.floor(z1/4);
  for(let tz=tz0;tz<=tz1;tz++)for(let tx=tx0;tx<=tx1;tx++){const A=chunkArr(tx>>2,tz>>2),T=A.tileTops||tileTopsOf(A);if(T[(tz&3)*4+(tx&3)]>=y)return false;}
  return true;
}
// May something that isn't the chunk loader look here? If the chunk isn't there, looking makes it, a couple of milliseconds:
// one of those a frame is fine, and anything else that asks can try again next time.
let madeNow=0;
function mayLook(x,z){if(chunks.has(ckey(Math.floor(x/CS),Math.floor(z/CS))))return true;if(madeNow>=1)return false;madeNow++;return true;}
function solidAt(x,y,z){if(y<0)return true;if(y>=H)return false;const b=get(x,y,z);return !!(b&&BLOCK[b].solid);}
// (what stops a round or a bouncing grenade: anything solid, and a thin sheet of ice up to its top, y here not rounded)
function hardAt(x,y,z){const yi=Math.floor(y);if(solidAt(x,yi,z))return true;if(yi<0||yi>=H)return false;const l=ICE_LV[get(Math.floor(x),yi,Math.floor(z))];return !!l&&y-yi<l*0.11;}
// (a thin sheet of ice, ICE_L, isn't solid, but bears weight at its top: it's walked on, not through)
function groundAt(x,z,fromY){const xi=Math.floor(x),zi=Math.floor(z);for(let y=Math.min(H-1,Math.floor(fromY+1.2));y>=0;y--){const b=y<0?STONE:get(xi,y,zi);if(ICE_LV[b])return y+ICE_LV[b]*0.11;if(b&&BLOCK[b].solid)return BLOCK[b].ramp?y+rampH(b,x-xi,z-zi):y+1;}return 0;}
// what something standing at height y rests on: the first solid block at or below its feet, but only if that block has open air above it (otherwise it's a wall, and nothing gets lifted up it)
function supportAt(x,z,y){const xi=Math.floor(x),zi=Math.floor(z);for(let yy=Math.min(H-1,Math.floor(y+0.05));yy>=0;yy--){const b=get(xi,yy,zi);if(ICE_LV[b]&&!solidAt(xi,yy+1,zi))return yy+ICE_LV[b]*0.11;if(b&&BLOCK[b].solid){if(solidAt(xi,yy+1,zi)){
  // a ramp sitting on this block still makes a floor (something that slipped a little below its slope rides back up)
  const a2=get(xi,yy+1,zi);if(BLOCK[a2].ramp&&!solidAt(xi,yy+2,zi))return yy+1+rampH(a2,x-xi,z-zi);return null;}
  return BLOCK[b].ramp?yy+rampH(b,x-xi,z-zi):yy+1;}}return 0;}
// is the ground at (x,z) a ramp's slope? (lets walkers and cars take a rise they'd otherwise call a wall)
function rampUnder(x,z,y){const xi=Math.floor(x),zi=Math.floor(z);for(let yy=Math.min(H-1,Math.floor(y+1.5));yy>=Math.max(0,Math.floor(y-1.5));yy--){const b=get(xi,yy,zi);if(b&&BLOCK[b].solid)return !!BLOCK[b].ramp;}return false;}
function supportMax(cx,cz,h,y,pts){const s=Math.sin(h),c=Math.cos(h);let g=null;for(const [a,b] of pts){const v=supportAt(cx+a*c+b*s,cz-a*s+b*c,y);if(v!==null&&(g===null||v>g))g=v;}return g;}
function canStand(x,z,y){const s=supportAt(x,z,y);return s!==null&&s-y<1.05;}
function nudgeFlat(o,dx,dz){const s=supportAt(o.pos.x+dx,o.pos.z+dz,o.pos.y);if(s!==null&&s-o.pos.y<0.3){o.pos.x+=dx;o.pos.z+=dz;}}
function nudge(o,dx,dz){if(canStand(o.pos.x+dx,o.pos.z+dz,o.pos.y)){o.pos.x+=dx;o.pos.z+=dz;}}
function surfaceAt(x,z){const xi=Math.floor(x),zi=Math.floor(z);let y=H-1;while(y>0&&get(xi,y,zi)===AIR)y--;return{y:y+1,b:get(xi,y,zi)};}
const STREET=new Set([ASPHALT,LINE,LINEX,LINE_R,LINEX_R,CROSS,CROSSX,SIDEWALK,GRASS,CONCRETE]);
function findStreet(cx,cz,rMin,rMax,near){   // (near: only within rMax, null if there's none)
  for(let k=0;k<(near?60:160);k++){
    const a=Math.random()*Math.PI*2,r=rMin+Math.random()*(rMax-rMin)+(k>110?k-110:0);
    const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,s=surfaceAt(x,z);
    if(!(s.y===G+1&&STREET.has(s.b))&&!(s.b===GRASS&&realmOf(Math.floor(x/CELL),Math.floor(z/CELL))==='plains'))continue;
    return new V3(Math.floor(x)+.5,s.y,Math.floor(z)+.5);
  }
  if(near)return null;
  const x=Math.round(cx/CELL)*CELL+RC,z=Math.round(cz/CELL)*CELL+RC;
  return new V3(x,groundAt(x,z,H-2),z);
}

