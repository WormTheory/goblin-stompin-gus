// ---- far city: past the smashable voxel range every building is one box, with window rows that light up at night ----
const MESHED_TEX=new THREE.DataTexture(MESHED,256,256,THREE.RGBAFormat);MESHED_TEX.magFilter=MESHED_TEX.minFilter=THREE.NearestFilter;MESHED_TEX.needsUpdate=true;
// (shaded the way the voxel world is: each face by its direction, as FACES' shade times DIM, so a box comes out as dark as the
// blocks it stands for. A building's top is its roof's colour; its sides are its walls, with the share of glowing windows it
// really has drawn as rows of windows at full brightness, as the real ones are, day and night. The rows cover WP of each side,
// and the walls between are made up so the side's average comes out right whatever the share.)
// (FAR_COV: a ring draws only as far round where it was built as that build reaches, uCov the middle (one per player) and
// uCovR from how near to how far, so a ring left behind by a fast player stops cleanly; FAR_BACK, the backdrop, draws just
// where the ring whose band a spot is in, uB0 to uB2, doesn't reach it, so the two never overlap)
const FAR_COVERED=(c,r)=>'((length(vWP.xz-'+c+'.xy)>='+r+'.x&&length(vWP.xz-'+c+'.xy)<='+r+'.y)||(length(vWP.xz-'+c+'.zw)>='+r+'.x&&length(vWP.xz-'+c+'.zw)<='+r+'.y))';
// (Nothing switches along a hard line. dth is a number from 0 to 1 that differs from each pixel of the screen to the
// next, the same for everything drawn at that pixel. Where one ring hands over to the next, each spot's distance is
// taken as up to FAR_BAND/2 blocks nearer or further by it, so over a band that wide the two rings are mixed pixel by
// pixel, more of the one and less of the other, and each pixel is still drawn by exactly one of them (the rings and the
// backdrop all use the same shifted distance; a build reaches further past its band than that, FAR_M). And where the
// blocks themselves have just been drawn, the box standing in for them goes over a third of a second, a chunk's share
// of pixels growing with the green of its spot on the map of meshed chunks: markMeshed and meshFadeTick, meshing.js.)
const FAR_BAND=32,FAR_GY=(G+1).toFixed(1);   // (FAR_GY: where the top of the ground's blocks is, anywhere that's level)
const FAR_FRAG=[
  ' float dth=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));',
  ' float dR=min(length(vWP.xz-uCamP.xy),length(vWP.xz-uCamP.zw)),dRj=max(0.0,dR+(dth-0.5)*'+FAR_BAND+'.0);if(dRj<uRing.x||dRj>=uRing.y)discard;',
  '#ifdef FAR_BACK',
  ...[0,1,2].map(i=>' if(dRj>=uB'+i+'.x&&dRj<uB'+i+'.y&&'+FAR_COVERED('uC'+i,'uR'+i)+')discard;'),
  '#else',
  ' if(!'+FAR_COVERED('uCov','uCovR')+')discard;',
  '#endif',
  // (which chunk's blocks would hide this spot: the one under it, but for a flat top standing in for the ground, the
  // chunk where this line of sight meets the ground the blocks really have, FAR_GY. The far view's ground lies a little
  // over or under that so the two never fight for a pixel, and judged by the spot under itself it stopped short of the
  // blocks' edge as the camera sees it: a strip of sky showed along the edge of the detail, widest from low down. The
  // slant's worked out as the crops' is, below; no further than 48 blocks, and not at all from under the ground's level)
  ' float up=step(0.5,vN.y),dn=step(0.5,-vN.y),side=1.0-up-dn;',
  ' vec2 gxz=vWP.xz;',
  ' {float gdy=vWP.y-'+FAR_GY+';if(up>0.5&&abs(gdy)<0.75){vec3 gV=uHoriz.xyz-vWP;float gvy=gV.y-uWorldCurve*dot(gV.xz,gV.xz);',
  '   if(gvy>0.02){vec2 gs=gV.xz*(gdy/gvy);gxz-=gs*min(1.0,48.0/max(length(gs),0.001));}}}',
  ' vec2 chk=floor(gxz/16.0);',
  ' {vec4 ms=texture2D(uMeshed,(mod(chk,256.0)+0.5)/256.0);if(ms.r>0.5&&ms.g>=dth)discard;}',
  ' float sh=(up+dn*0.55+side*mix(0.68,0.8,step(0.5,abs(vN.x))))*0.8;',
  ' vec3 c0=mix(vCol,vTop,up);',
  // (grass turns with the seasons as it does up close: the same sums as FOLIAGE_FRAG's for grass, on the box's colour)
  ' float plS=0.0;if(up>0.5){vec3 V=uHoriz.xyz-vWP;plS=min(8.0,(abs(V.x)+abs(V.z))/max(V.y-uWorldCurve*dot(V.xz,V.xz),0.05));}',
  // (open country's flowers, bushes and boulders, a block each over a share of the grass, -1 less that share, their
  // colour in vWin.rgb: farPlants. Seen from a slant their sides hide more of the grass behind them, plS)
  ' if(vWin.a<-0.5&&vWin.a>-1.5){c0=farGrassC(c0,uSeasonW);if(vWin.a<-1.0005&&up>0.5)c0=farPlantsC(c0,farGrassC(vWin.rgb,uSeasonW),-1.0-vWin.a,plS);}',
  // (a town plot's top, -10: pavement, and inside it the plot's own ground, vWin.rgb, as world/generate.js lays it: a
  // lawn, tarmac or concrete from PL0 to PL1 of its 32 blocks each way, or right to the edge on a side where the street's
  // joined to it (plotBounds). Which sides, and whether it's grass that turns with the seasons, are the five bits in the
  // code's fraction: farTownGround. Each pixel takes the share of itself that falls inside, so the edge doesn't crawl.)
  ' if(vWin.a<-9.5&&vWin.a>-11.5&&up>0.5){float m=floor((-vWin.a-10.0)*32.0+0.5);vec2 q=mod(vWP.xz,32.0);vec3 lot=vWin.rgb;',
  '  if(m>=16.0){lot=farPlantsC(farGrassC(lot,uSeasonW),farGrassC(FAR_FLW,uSeasonW),0.06,plS);m-=16.0;}',   // (a lawn's flowers and hedges: yardCol)
  '  float bz1=step(8.0,m);m-=8.0*bz1;float bz0=step(4.0,m);m-=4.0*bz0;float bx1=step(2.0,m);m-=2.0*bx1;float bx0=step(1.0,m);',
  '  vec2 lo=mix(vec2('+PL0+'.0),vec2('+ROADW+'.0),vec2(bx0,bz0)),hi=mix(vec2('+PL1+'.0),vec2(32.0),vec2(bx1,bz1));',
  '#if __VERSION__ >= 300',
  '  vec2 fq=max(fwidth(vWP.xz),vec2(0.001)),ins=clamp((min(q+0.5*fq,hi)-max(q-0.5*fq,lo))/fq,0.0,1.0);',
  '#else',
  '  vec2 ins=step(lo,q)*step(q,hi);',
  '#endif',
  '  c0=mix(c0,lot,ins.x*ins.y);}',
  // (a treetop, -4: its leaves turn and fall with the seasons as the blocks' do (the same colours as FOLIAGE_FRAG's), the
  // whole tree at once, by its own share: vWin.r says when its leaves come down, vWin.g which autumn colour it turns)
  // (an orchard's tree, its vWin.g under 0, turns the very colour its blocks do: farPatchH)
  ' if(vWin.a<-3.5&&vWin.a>-4.5){if(vWin.r<uLeafFall)discard;c0=farLeafC(c0,farPal(vWin.g<0.0?farPatchH(vWP.xz):vWin.g),uSeasonW);}',
  // (a field of crops, -7 leafy rows and -8 flowers, seen from above: soil, and on every other block across it (the odd
  // ones, as buildings/roofs.js lays them) a row of the crop, vWin.rgb its colour. The rows stand a block high, so from
  // low down they hide the furrows between them: s is how much of a furrow the row in front of it covers, and that much
  // shows the row's side, darker, instead of soil. Each pixel takes the share of itself on a row's top (tp) and on rows
  // and sides together (al), so far off the stripes melt into the colour they average to. Leafy rows turn in autumn, a
  // patch at a time, and come down block by block as the leaves do (keep); flowers fade and die back as their tile does.
  // uHoriz is where the camera is, core/setup.js: three only fills in its own cameraPosition for materials that are lit.
  // And the world bent down, the ground far off is seen at more of a slant than it would be flat: by uWorldCurve times
  // its distance squared less height, which is nothing at all where it meets the horizon.)
  ' if(vWin.a<-6.5&&vWin.a>-8.5&&up>0.5){vec4 W=uSeasonW;vec3 rc=vWin.rgb,V=uHoriz.xyz-vWP;float lum=dot(rc,vec3(0.3,0.59,0.11));',
  '  float s=min(1.0,abs(V.z)/max(V.y-uWorldCurve*dot(V.xz,V.xz),0.01)),u=vWP.z*0.5,u2=(vWP.z-(V.z<0.0?s:0.0))*0.5,keep=1.0;vec2 sk=vec2(1.0,0.68);',
  '#if __VERSION__ >= 300',
  '  float fu=max(fwidth(u),0.0001),fp=max(fwidth(vWP.x),fwidth(vWP.z)),d2=0.5+0.5*s;',
  '  float tp=clamp((FAR_ROW(u+0.5*fu,0.5)-FAR_ROW(u-0.5*fu,0.5))/fu,0.0,1.0),al=clamp((FAR_ROW(u2+0.5*fu,d2)-FAR_ROW(u2-0.5*fu,d2))/fu,0.0,1.0);',
  '#else',
  '  float fp=0.0,tp=step(0.5,fract(u)),al=step(0.5-0.5*s,fract(u2));',
  '#endif',
  '  if(vWin.a>-7.5){rc=farLeafC(rc,mix(farPal(farPatchH(vWP.xz)),FAR_PAL_AVG,smoothstep(2.0,6.0,fp)),W);',
  '   keep=mix(step(uLeafFall,farHash(vec2(floor(vWP.x),floor(u2)))),1.0-uLeafFall,smoothstep(0.4,1.2,fp));}',
  // (three quarters of the flowers' tile is leaf, which the seasons turn as they do grass, the rest petals, which die back;
  // and flowers are solid blocks, so the furrow between two rows and the foot of each row are in their shade, meshing.js's AO)
  '  else{vec3 seas=(rc*vec3(1.03,1.08,0.84)+vec3(0.02,0.025,0.0))*W.x+rc*vec3(0.86,0.97,0.82)*W.y+mix(rc,vec3(0.66,0.6,0.3)*(0.5+lum*1.2),0.55)*W.z+mix(rc,vec3(0.5,0.47,0.33)*(0.55+lum),0.75)*W.w;',
  '   rc=mix(mix(rc,seas,0.75),vec3(0.45,0.38,0.25)*(0.6+lum*0.8),(W.w+W.z*0.5)*0.225);sk=vec2(0.68,0.57);}',
  '  al=max(al,tp);c0=c0*sk.x*(1.0-al*keep)+rc*(tp+sk.y*(al-tp))*keep;}',
  // (an orchard further off, -9: one box as high as its trees' crowns and as wide as its block, of which only the
  // crowns are drawn. On top, a crown is 3 x 3 blocks of every 5 x 5 (buildings/roofs.js), and a pixel between two shows
  // the side of the crown behind it if its line of sight meets one before the ground, D, or else is left out and shows
  // the grass below. Far off, where a pixel holds several trees, a share of the pixels are drawn instead, the share of
  // the view the crowns fill, cov. Each tree turns its own colour and drops its leaves at once, as the nearer ring's do.)
  ' if(vWin.a<-8.5&&vWin.a>-9.5){vec2 cell=vWP.xz-vN.xz*1.5;float hit=1.0,shd=1.0,cov=1.0,fp=0.0;',
  '  if(up>0.5){vec3 V=uHoriz.xyz-vWP;vec2 D=V.xz/max(V.y-uWorldCurve*dot(V.xz,V.xz),0.05)*1.6;hit=farInCrown(cell);cov=min(1.0,(9.0+3.0*(abs(D.x)+abs(D.y)))/25.0);',
  '   for(int i=1;i<=3;i++){vec2 q=vWP.xz-D*(float(i)/3.0);if(hit<0.5&&farInCrown(q)>0.5){hit=1.0;shd=0.74;cell=q;}}',
  '   if(cov>=1.0)hit=1.0;}',
  '#if __VERSION__ >= 300',
  '  fp=max(fwidth(vWP.x),fwidth(vWP.z));',
  '#endif',
  '  hit*=step(uLeafFall,farHash(floor(cell/5.0)+vec2(3.0,7.0)));',
  '  if(mix(hit,cov*(1.0-uLeafFall),smoothstep(1.0,3.0,fp)*up)<=fract(dth*7.31+0.37))discard;',
  '  c0=farLeafC(c0,mix(farPal(farPatchH(cell)),FAR_PAL_AVG,smoothstep(2.0,6.0,fp)),uSeasonW)*shd;}',
  ' vec3 wall=c0*sh*uLight;',
  // (a town's street, -6, seen from above: the double yellow line down its middle, where the blocks have it
  // (world/generate.js: a stripe 3 pixels of 16 wide either side of the middle of a street 8 wide, streets running along
  // the low edges of every 32-block cell, not through the crossings). Each pixel takes the share of its own width that
  // falls on the paint, so far off the lines thin out to nothing rather than flicker.)
  '#if __VERSION__ >= 300',
  ' if(vWin.a<-5.5&&vWin.a>-6.5&&up>0.5){vec2 q=mod(vWP.xz,32.0),fq=max(fwidth(vWP.xz),vec2(0.001));',
  '  float along=q.x<8.0&&q.y>=8.0?1.0:0.0,across=q.y<8.0&&q.x>=8.0?1.0:0.0,u=along>0.5?q.x:q.y,fw=along>0.5?fq.x:fq.y;',
  '  float ln=(clamp((min(u+0.5*fw,3.9375)-max(u-0.5*fw,3.75))/fw,0.0,1.0)+clamp((min(u+0.5*fw,4.25)-max(u-0.5*fw,4.0625))/fw,0.0,1.0))*max(along,across);',
  '  wall=mix(wall,vec3(0.84,0.71,0.19)*sh*uLight,ln);}',
  '#endif',
  // (and weather on the tops, but not the sea's: rain darkens them, snow settles on them, on average as it does on the
  // blocks' tops, where each spot is covered once its own share of the snow comes)
  ' if(up>0.5&&abs(vWin.a+2.0)>0.5){float wkF;float snF=snowHere(vWP,wkF);wall*=1.0-0.3*uWet*wkF*(1.0-snF);float snowL=min(snF,uSnowClk),rdF=step(vWin.a,-4.5)*step(-6.5,vWin.a);wall=mix(wall,mix(vec3(0.897,0.909,0.927),vec3(0.74,0.73,0.72),rdF*0.5)*uLight,clamp(snowL*1.12*(1.0-rdF*mix(0.55,0.4,smoothstep(0.7,1.0,snF))),0.0,1.0)*step(0.002,snowL));}',   // (a road, -5: about what the traffic leaves of it up close, SNOW_FRAG)
  ' const float WP=0.3575;',
  ' float uw=uWin*step(-2.5,vWin.a);',   // (no windows on a box that isn't a building, -3)
  // (the rows of windows: a window's on for the last 0.55 of every 2 blocks along the wall and the top 0.65 of every 5
  // up it. Each pixel takes the share of itself that falls on glass, worked out exactly (WPI is how much glass there is
  // up to a point along the wall), so a far tower's rows melt evenly into the colour they average to instead of
  // flickering as the pixels land on glass or wall by turns; wfar is how far gone they are, for the night's lit windows)
  '#if __VERSION__ >= 300',
  '#define WPI(x,d) (floor(x)*(d)+max(0.0,fract(x)-(1.0-(d))))',
  ' float wu=(vWP.x+vWP.z)*0.5,wv=(vWP.y-5.0)/5.0,fu=max(fwidth(wu),0.0001),fv=max(fwidth(wv),0.0001);',
  ' float win=side*uw*clamp((WPI(wu+0.5*fu,0.55)-WPI(wu-0.5*fu,0.55))/fu,0.0,1.0)*clamp((WPI(wv+0.5*fv,0.65)-WPI(wv-0.5*fv,0.65))/fv,0.0,1.0),wfar=smoothstep(0.4,1.2,max(fu,fv));',
  '#else',
  ' float win=side*step(0.45,fract((vWP.x+vWP.z)*0.5))*step(0.35,fract((vWP.y-5.0)/5.0))*uw,wfar=0.0;',
  '#endif',
  ' float f=max(vWin.a,0.0)*side*uw,g=min(1.0,f/WP),gw=max(0.0,(f-WP)/(1.0-WP)),k=mix(1.0,(1.0-0.75*WP-0.25*min(f,WP))/(1.0-WP),side*uw);',
  ' vec3 base=mix(mix(wall*k,vWin.rgb,gw),mix(wall*0.75,vWin.rgb,g),win*step(0.001,uw));',
  ' float hh=fract(sin(dot(floor(vec3((vWP.x+vWP.z)*0.5,(vWP.y-5.0)/5.0,0.0)),vec3(12.9898,78.233,37.719)))*43758.5453);',
  ' base+=win*(1.0-g)*mix(step(0.42,hh),0.58,wfar)*uNightK*vec3(1.0,0.78,0.42)*0.85;   // (and at night, lights on in the windows that don\'t glow: 0.58 of them, which is what a pixel holding several comes to)',
  ' diffuseColor.rgb=base;'].join('\n');
const FAR_CAMP={value:new THREE.Vector4(0,0,0,0)},LEAFFALL_U={value:0};
// (what the leaves and the farmland above go by. farPatchH: the number FOLIAGE_FRAG gives every 5 x 5 patch of columns
// for its autumn colour, render/meshing.js, the same sum so a far tree or row turns the colour its blocks do; farPal the
// colour, FAR_PAL_AVG all four as they average out; farLeafC a leaf's colour through the seasons; FAR_ROW how much of
// 0..x lies on stripes that fill the last d of every 1, as WPI for the windows; farInCrown whether a spot is under an
// orchard tree's crown; farGrassC grass through the seasons, the same sums as FOLIAGE_FRAG's for grass)
const FAR_FN=[
  '#define FAR_ROW(x,d) (floor(x)*(d)+max(0.0,fract(x)-(1.0-(d))))',
  'const vec3 FAR_PAL_AVG=vec3(0.84,0.47,0.15);',
  'float farHash(vec2 p){return fract(sin(dot(mod(p,613.0),vec2(12.9898,78.233)))*43758.5453);}',
  'float farPatchH(vec2 p){return fract(sin(dot(mod(floor(p/5.0),613.0),vec2(39.346,11.135)))*43758.5453);}',
  'vec3 farPal(float hT){return hT<0.3?vec3(0.95,0.72,0.2):hT<0.6?vec3(0.95,0.48,0.12):hT<0.82?vec3(0.78,0.2,0.1):vec3(0.55,0.36,0.16);}',
  'vec3 farLeafC(vec3 c,vec3 pal,vec4 W){float lum=dot(c,vec3(0.3,0.59,0.11));',
  ' return (c*vec3(1.03,1.08,0.84)+vec3(0.02,0.025,0.0))*W.x+c*vec3(0.86,0.97,0.82)*W.y+pal*(0.55+lum*1.4)*W.z+vec3(0.42,0.3,0.18)*(0.6+lum)*W.w;}',
  'vec3 farGrassC(vec3 c,vec4 W){float lum=dot(c,vec3(0.3,0.59,0.11)),green=clamp((c.g-max(c.r,c.b))*5.0,0.0,1.0);',
  ' vec3 seas=(c*vec3(1.03,1.08,0.84)+vec3(0.02,0.025,0.0))*W.x+c*vec3(0.86,0.97,0.82)*W.y+mix(c,vec3(0.66,0.6,0.3)*(0.5+lum*1.2),0.55*green)*W.z+mix(c,vec3(0.5,0.47,0.33)*(0.55+lum),0.75*green)*W.w;',
  ' return mix(c,seas,green);}',
  // (a share d of the ground with a block on it, of colour p, seen from slant sp: the tops, and then the sides, a little
  // darker, hiding as much more of it behind them as the slant shows. They hide each other too, so it never comes to all)
  'vec3 farPlantsC(vec3 c,vec3 p,float d,float sp){float t=1.0-exp(-d),a=1.0-exp(-d*(1.0+sp));return c*(1.0-a)+p*(t+0.74*(a-t));}',
  'float farInCrown(vec2 p){vec2 q=mod(p,5.0);return step(1.0,q.x)*step(q.x,4.0)*step(1.0,q.y)*step(q.y,4.0);}',''].join('\n');
// (the horizon test, per box: a box wholly over the horizon is pushed out of view, so none of it is drawn)
const FAR_HORIZ=[
  ' if(uWorldCurve>0.0){float hc=uHoriz.y-uHoriz.w;vec3 ic=(modelMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0)).xyz;',
  '  float hx=0.71*max(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)),d=length(ic.xz-uHoriz.xz),dn=d-hx;',
  '  if(hc>0.0&&dn>sqrt(hc/uWorldCurve)){float Y=ic.y+0.5*length(instanceMatrix[1].xyz)-uHoriz.y,df=d+hx;',
  '   float f=max(Y/dn-uWorldCurve*dn,Y/df-uWorldCurve*df);',
  '   if(Y<0.0){float sm=sqrt(-Y/uWorldCurve);if(sm>dn&&sm<df)f=max(f,-2.0*sqrt(-Y*uWorldCurve));}',
  '   if(f<-2.0*sqrt(hc*uWorldCurve)-1e-4)gl_Position=vec4(2.0,2.0,2.0,1.0);}}'].join('\n');
// (a flower's side, the colour of the flowers dotted over a lawn, for the shader: farPlantsC)
function farFlw(){const c=new THREE.Color(farSideCol(FLOWER));return 'const vec3 FAR_FLW=vec3('+c.r.toFixed(4)+','+c.g.toFixed(4)+','+c.b.toFixed(4)+');\n';}
function farPatch(mat,win,ring,cov,back){
  const U={uLight:WORLD_LIGHT,uNightK:skyU.uNight,uMeshed:{value:MESHED_TEX},uWin:{value:win},uRing:ring,uCamP:FAR_CAMP,uHoriz:HORIZ_U,uSeasonW:SEASON_W,uSnow:SNOW_U,uWet:WET_U,uSnowClk:SNOWCLK_U,uSnowB:SNOWB_U,uColdT:COLDT_U,uLeafFall:LEAFFALL_U};
  if(back){mat.defines={FAR_BACK:1};back.forEach((L,i)=>{U['uB'+i]=L.ring;U['uC'+i]=L.cov.c;U['uR'+i]=L.cov.r;});}else{U.uCov=cov.c;U.uCovR=cov.r;}
  mat.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,U);
    sh.vertexShader='attribute vec3 aCol;attribute vec3 aTop;attribute vec4 aWin;varying vec3 vCol;varying vec3 vTop;varying vec4 vWin;varying vec3 vWP;varying vec3 vN;uniform vec4 uHoriz;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vCol=aCol;vTop=aTop;vWin=aWin;vN=normal;\n#ifdef USE_INSTANCING\n vWP=(modelMatrix*instanceMatrix*vec4(transformed,1.0)).xyz;\n'+FAR_HORIZ+'\n#else\n vWP=(modelMatrix*vec4(transformed,1.0)).xyz;\n#endif');
    sh.fragmentShader=SNOW_GLSL+farFlw()+'uniform vec3 uLight;uniform vec4 uSeasonW,uHoriz;uniform float uNightK,uWin,uSnow,uWet,uSnowClk,uLeafFall;uniform sampler2D uMeshed;uniform vec2 uRing;uniform vec4 uCamP;uniform vec4 uCov,uC0,uC1,uC2;uniform vec2 uCovR,uR0,uR1,uR2,uB0,uB1,uB2;varying vec3 vCol;varying vec3 vTop;varying vec4 vWin;varying vec3 vWP;varying vec3 vN;\n'+FAR_FN+sh.fragmentShader.replace('#include <color_fragment>',FAR_FRAG);
  };
  return mat;
}
function farInst(cap,win,ring,cov,back){
  const g=new THREE.BoxGeometry(1,1,1),col=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3),top=new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3),wn=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4);
  g.setAttribute('aCol',col);g.setAttribute('aTop',top);g.setAttribute('aWin',wn);
  const m=new THREE.InstancedMesh(g,farPatch(new THREE.MeshBasicMaterial({color:0xffffff}),win,ring,cov,back),cap);m.count=0;m.frustumCulled=false;scene.add(m);
  return{m,col,top,wn,cap,n:0,win,ring,cov,back};
}
// ---- far city, in three rings (levels of detail). Each ring is a pair of instanced box meshes (buildings with
// windows, and flat ground), built around the players by a job that runs a few milliseconds a frame and swaps in when
// it's done; each ring's shader only draws its own band of distance from the nearest player, so neighbouring rings
// meet cleanly however far apart their builds were made.
//  near ring (to ~480 past the full-detail city): every building, stepped towers, highways, cloverleaves, bridges;
//    rebuilt every 24 blocks you move (and when something falls down)
//  middle ring (the next ~1600): one plain box per building, highways; rebuilt every 192 blocks
//  far ring (out to the horizon): one box per town block, its height guessed from what the block is (no buildings
//    worked out at all); rebuilt every 384 blocks
// (a rebuild only works out the plots new to it, farCached, so the further rings needn't be built far past their bands to
// save rebuilding them) ----
const _fc=new THREE.Color();
// (a block's top and its side as they look from far off: the tile's colour added up as light, tileLit in smashing.js)
const topColor=b=>{const t=BLOCK[b].tiles[0];return tileLit[t]!==undefined?tileLit[t]:0x888888;};
const farSideCol=b=>{const t=BLOCK[b]&&BLOCK[b].tiles;return t&&tileLit[t[2]]!==undefined?tileLit[t[2]]:0x888888;};
// (water is see-through up close: from above a lake is its tile over the bed under it, a third of the bed's sand showing
// through (tileA, smashing.js). Painted as the tile alone it was a far darker, bluer lake than the one you came to.)
const farWaterC=bed=>{const a=tileA[BLOCK[WATER].tiles[0]];return new THREE.Color(topColor(bed)).multiplyScalar(0.95).lerp(new THREE.Color(topColor(WATER)),a===undefined?1:a);};
const FARC={sea:farWaterC(SAND),deep:farWaterC(SAND).multiplyScalar(0.62),sand:new THREE.Color(topColor(SAND)),con:new THREE.Color(topColor(CONCRETE)),side:new THREE.Color(topColor(SIDEWALK)),park:new THREE.Color(topColor(GRASS)),plaza:new THREE.Color(topColor(CONCRETE)),road:new THREE.Color(topColor(ASPHALT)),street:new THREE.Color(topColor(ASPHALT))};   // (street: a town's own streets, which get their yellow lines, FAR_FRAG; road: any other tarmac)
// (a shore's colours by its flavour, coastFlav: shingle, sea ice, the mangroves' mud, red sand)
const FARC_CF=[null,new THREE.Color(topColor(GRAVEL)),new THREE.Color(topColor(PACKICE)),new THREE.Color(topColor(MUD)),new THREE.Color(topColor(RED_SAND))];
// what a building looks like from outside, for its far box: the colour of its walls (glowing windows apart), of its glowing
// windows and how much of the walls they make up, and of its roof. Taken from the very blocks the full-detail city builds it
// from, a hundred and sixty picked at random over its sides and its top (the same ones every time), so a building looks the same
// colour from afar as up close: a dark roof stays dark, a wall of lit windows stays lit. Kept on the building, since it's a
// couple of hundred calls of blockAt (a third of a millisecond: the far rings' jobs stop for breath after each new one). The middle ring,
// where a building is a few pixels across, makes do with a third of the samples.
const _flA=[0,0,0],_flB=[0,0,0],_flC=[0,0,0],_flD=[0,0,0];
function farTile(t,o,k){const h=tileLit[t]!==undefined?tileLit[t]:0x888888;o[0]+=((h>>16)&255)*k;o[1]+=((h>>8)&255)*k;o[2]+=(h&255)*k;}
// (the blocks that are windows: a building none of whose sides' samples is one gets no rows of windows drawn on its far box)
const FAR_WINB=new Set([GLASS,WIN_BLUE,WIN_GREEN,WIN_WARM,STAINED]);
const farAvg=(o,n,dflt)=>n?new THREE.Color(o[0]/n/255,o[1]/n/255,o[2]/n/255):new THREE.Color(dflt);
function farLook(b,px,pz,fine=true){
  if(b._far&&(b._far.fine||!fine))return b._far;
  const NS=fine?128:40,NT=fine?32:12;
  const sv=STRUCT,W=b.x1-b.x0,D=b.z1-b.z0,tierOn=b.tier>0&&W>=8,rf=roofOf(b),hi=b.top+(b.roof||0);
  let sd=Math.floor(hash2(px*73+b.x0*7+b.z1,pz*91+b.z0*5+b.top)*4294967296)>>>0;
  const rnd=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296;};
  const wall=_flA,glow=_flB,roof=_flC,roofG=_flD;wall.fill(0);glow.fill(0);roof.fill(0);roofG.fill(0);let nw=0,ng=0,nr=0,nrg=0,nwin=0;
  // the sides: a spot on the outline (a tiered tower's upper part has its own, two in), then in from there to the first
  // block, as it's seen from straight out (the middle ring's fewer samples go on to the full number if they've found no window
  // yet, so a building with only a few isn't taken for one with none)
  for(let n=0;n<(fine||nwin||ng?NS:128);n++){
    const y=G+1+Math.floor(rnd()*(b.top-G)),ins=tierOn&&y>b.tier?2:0,w=W-2*ins,d=D-2*ins;if(w<=0||d<=0)continue;
    let t=rnd()*2*(w+d),rx,rz,dx=0,dz=0;
    if(t<w){rx=b.x0+ins+Math.floor(t);rz=b.z0+ins;dz=1;}
    else if((t-=w)<w){rx=b.x0+ins+Math.floor(t);rz=b.z1-1-ins;dz=-1;}
    else if((t-=w)<d){rz=b.z0+ins+Math.floor(t);rx=b.x0+ins;dx=1;}
    else{rz=b.z0+ins+Math.floor(t-d);rx=b.x1-1-ins;dx=-1;}
    for(let s=0;s<=Math.min(w,d)/2;s++){const v=blockAt(b,rx+dx*s,rz+dz*s,y,px,pz),B=v!==AIR&&BLOCK[v];if(!B||B.hide||B.thin||B.liquid)continue;
      if(FAR_WINB.has(v))nwin++;
      if(B.glow){farTile(B.tiles[2],glow,1);ng++;}else{farTile(B.tiles[2],wall,1);nw++;}break;}
  }
  // the top: the highest block in each of a few columns (whatever's on the roof, or the roof itself)
  for(let n=0;n<NT;n++){
    const rx=b.x0+Math.floor(rnd()*W),rz=b.z0+Math.floor(rnd()*D);let ty=-1,tv=AIR;
    if(rf)roofColumn((y,v)=>{if(v!==AIR&&y>=ty){ty=y;tv=v;}},b,rf,rx,rz);
    for(let y=hi;y>Math.max(G,ty);y--){const v=blockAt(b,rx,rz,y,px,pz);if(v!==AIR&&!BLOCK[v].hide){ty=y;tv=v;break;}}
    if(tv===AIR)continue;const B=BLOCK[tv];if(B.liquid)continue;
    if(B.glow){farTile(B.tiles[0],roofG,1.25);nrg++;}else{farTile(B.tiles[0],roof,1);nr++;}   // (a glowing block isn't shaded: brighter than the top-face shade the box gets)
  }
  // (a neon rim or rows of lamps are thin lines up close, and read as no more than that from afar: the roof's colour is what
  // the rest of it is made of, unless the most of it glows)
  if(nrg>nr){for(let i=0;i<3;i++)roof[i]+=roofG[i];nr+=nrg;}
  STRUCT=sv;
  const c=farAvg(wall,nw,farSideCol(b.wall));
  return b._far={fine,wall:c,glow:farAvg(glow,ng,0),f:nwin||ng?ng/Math.max(1,nw+ng):-3,top:farAvg(roof,nr,topColor(ROOF))};
}
// staging buffers: a job writes boxes here; they're copied into the ring's meshes when it finishes
// (each box: its matrix, its colour (the sides), its top's colour, and its glowing windows' colour and share of the sides;
// on a box of ground with no windows, that share says what it is instead: -1 grass, which turns with the seasons, -2 the sea,
// and -3 anything else with no look of its own: a highway, bridge, stadium or wind turbine, which gets no windows. A building
// built from a plain colour that should still have them is given a look, farWinL)
const farStage=()=>({mat:new Float32Array(16*2048),col:new Float32Array(3*2048),top:new Float32Array(3*2048),wn:new Float32Array(4*2048),n:0});
const farGrowArr=(a,n)=>{const q=new Float32Array(n);q.set(a);return q;};
function farBox(F,x0,y0,z0,x1,y1,z1,c,L){
  if((F.n+1)*16>F.mat.length){const N=F.mat.length*2;F.mat=farGrowArr(F.mat,N);F.col=farGrowArr(F.col,N*3/16);F.top=farGrowArr(F.top,N*3/16);F.wn=farGrowArr(F.wn,N/4);}
  const o=F.n*16,m=F.mat;m.fill(0,o,o+16);m[o]=x1-x0;m[o+5]=y1-y0;m[o+10]=z1-z0;m[o+12]=(x0+x1)/2;m[o+13]=(y0+y1)/2;m[o+14]=(z0+z1)/2;m[o+15]=1;
  const i=F.n*3,t=L?L.top:c;F.col[i]=c.r;F.col[i+1]=c.g;F.col[i+2]=c.b;F.top[i]=t.r;F.top[i+1]=t.g;F.top[i+2]=t.b;
  const j=F.n*4;if(L){F.wn[j]=L.glow.r;F.wn[j+1]=L.glow.g;F.wn[j+2]=L.glow.b;F.wn[j+3]=L.f;}else{F.wn.fill(0,j,j+3);F.wn[j+3]=c===FARC.park||c.grass?-1:c===FARC.sea||c===FARC.deep||c===_fw?-2:c===FARC.road?-5:c===FARC.street?-6:-3;}
  F.n++;
}
// the far view of a block of the sea and its shore: n x n patches of water, beach, grass, or a port's concrete
function farSea(SG,px,pz,n){
  const t=plotType(px,pz),st=CELL/n,X0=px*CELL,Z0=pz*CELL;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=X0+i*st,z=Z0+j*st;
    if(t==='yard'||t==='navy'){farBox(SG,x,G+0.4,z,x+st,G+1,z+st,FARC.con);continue;}
    const q=t==='basin'||t==='nbasin'||n===1&&seaPlot(px,pz)===2?1:seaBlk(x+st/2,z+st/2);
    if(q>=SEA_T){const cd=n>1?coastD(x+st/2,z+st/2):99;
      if(cd<CF_IW*0.6&&coastFlav(x+st/2,z+st/2)===2)farBox(SG,x,G+0.4,z,x+st,G+1,z+st,FARC_CF[2]);
      else farBox(SG,x,G+0.4,z,x+st,G+0.95,z+st,n<=2&&seaPlot(px,pz)===2?FARC.deep:FARC.sea);}
    else if(n>1&&coastD(x+st/2,z+st/2)>-8)farBox(SG,x,G+0.4,z,x+st,G+1,z+st,FARC_CF[coastFlav(x+st/2,z+st/2)]||FARC.sand);
    else farBox(SG,x,G+0.4,z,x+st,G+1.6,z+st,farBio(px,pz).g);}
}
// the far view of one plains block: the rivers and highways crossing it, as boxes along their lines (each piece drawn
// by the block its middle falls in, every third piece standing for three)
const _fw=new THREE.Color();
const FAR_DARK=new THREE.Color(0,0,0),farWinL=c=>({glow:FAR_DARK,f:0,top:c});   // (a plain-coloured building's look: windows, none glowing)
// (the near ring's trimmings, which the blocks have and a bare box doesn't: the neon rim round a flat roof (the top course
// of the walls, buildings/stairs.js: not under a pitched roof, on a house or on battlements), a box whose sides are all
// glow (a share of 1) and whose top is the roof's; and a tower's mast and the light on it)
const FAR_RIMC=new Map(),FAR_MAST=new THREE.Color(farSideCol(METAL)),FAR_TIP={glow:new THREE.Color(farSideCol(NEON_M)),f:1,top:new THREE.Color(farSideCol(NEON_M))};
function farRim(b,L){
  roofOf(b);   // (a pitched roof of its own takes the neon away: buildings/roofs.js)
  if(!b.neon||b.roof>0||b.style==='house'||b.crenel)return null;
  if(L.rim&&L.rimK===b.neon)return L.rim;
  let c=FAR_RIMC.get(b.neon);
  if(!c){c=b.neon==='police'?new THREE.Color(farSideCol(NEON_B)).lerp(new THREE.Color(farSideCol(NEON_R)),0.5):new THREE.Color(farSideCol(b.neon));FAR_RIMC.set(b.neon,c);}
  L.rimK=b.neon;return L.rim={glow:c,f:1,top:L.top};
}
function farLinesPlot(SB,SG,px,pz){
  const X0=px*CELL,Z0=pz*CELL,X1=X0+CELL,Z1=Z0+CELL,inP=(x,z)=>x>=X0&&x<X1&&z>=Z0&&z<Z1;
  const seg=(F,R,i,w,y0,y1,c)=>{const j=Math.min(i+3,R.pts.length-1),[ax,az]=R.pts[i],[bx,bz]=R.pts[j];if(!inP((ax+bx)/2,(az+bz)/2))return;
    farBox(F,Math.min(ax,bx)-w,y0,Math.min(az,bz)-w,Math.max(ax,bx)+w,y1,Math.max(az,bz)+w,c);};
  {const L=riversNearBox(X0,Z0,X1-1,Z1-1);_fw.copy(FARC.sea);for(let q=0;q<L.length;q+=2)if(L[q+1]%3===0)seg(SG,L[q],L[q+1],RIV_W*0.8,G+0.45,G+1.64,_fw);}
  {const L=routesNearBox(X0,Z0,X1-1,Z1-1);for(let q=0;q<L.length;q+=2){if(L[q+1]%3)continue;const R=L[q];
    // (a motorway's ramps up into town, as far off as anywhere)
    const rp=R.kind==='moto'&&rtRamp(R,R.cum[L[q+1]]+1.5),yt=rp?rtSurfY(R,R.cum[L[q+1]]+1.5):G+1.66;
    seg(rp?SB:SG,R,L[q+1],6,rp?yt-1.2:G+0.45,yt,FARC.road);}}
}
function farGrow(F,cap){if(cap<=F.cap)return;scene.remove(F.m);F.m.geometry.dispose();F.m.material.dispose();const N=farInst(cap,F.win,F.ring,F.cov,F.back);scene.remove(N.m);F.m=N.m;F.col=N.col;F.top=N.top;F.wn=N.wn;F.cap=cap;scene.add(F.m);}
// (a ring: its two meshes, the staging buffers its build writes, and how the build is going. cov: where the build now shown
// was made and how far it reaches, for the shaders; cache: what each plot came to last time, farCached; back: the rings the
// backdrop fills in for)
function mkLod(step,mk,sig,back){const ring={value:new THREE.Vector2(0,0)},cov={c:{value:new THREE.Vector4(0,0,0,0)},r:{value:new THREE.Vector2(0,-1)}};
  return{B:farInst(2048,1,ring,cov,back),G:farInst(1024,0,ring,cov,back),ring,cov,sb:farStage(),sg:farStage(),tb:farStage(),tg:farStage(),step,mk,sig,job:null,cx:1e9,cz:1e9,key:-1,coll:-1,cr:-1,dv:-1,collT:0,
    cache:new Map(),ep:0,bn:0,cell:1,plan:!back,seed:null,tenv:null,jc:null,bx:0,bz:0,bm:-1,t0:0,dur:0.5,hcB:0,hcP:-1};}
// ---- what a build made of each plot is kept, so the next build only works out the plots that are new to it (moving, that's
// a strip along the leading edge) and copies the rest. A plot's boxes are worked out again when the ring's epoch moves on
// (L.ep: settings, a building down, a big blast, a new world) or, in the two nearer rings, when any block in it has been
// smashed since (farEd, the same count farTreesOf goes by; over the whole of a superblock or country site, whose buildings
// are drawn by one plot but stand on several). Entries a build didn't use, nor the one before, are dropped. ----
function farEd(px,pz){const cx=px*CELL/CS,cz=pz*CELL/CS;let ed=0;
  for(let a=0;a<CELL/CS;a++)for(let b=0;b<CELL/CS;b++){const ce=chunkEdits.get(ckey(cx+a,cz+b));if(ce)ed+=ce.v+ce.size;}return ed;}
function farEdS(S,px,pz){if(!S)return farEd(px,pz);let ed=0;for(let i=0;i<S.w;i++)for(let j=0;j<S.h;j++)ed+=farEd(S.ax+i,S.az+j);return ed;}
// (a stage's boxes as one array, 26 numbers a box: the matrices, then the colours, the tops, the windows)
const farPack=S=>{if(!S.n)return null;const n=S.n,a=new Float32Array(n*26);a.set(S.mat.subarray(0,n*16));a.set(S.col.subarray(0,n*3),n*16);a.set(S.top.subarray(0,n*3),n*19);a.set(S.wn.subarray(0,n*4),n*22);return a;};
function farUnpack(S,a){if(!a)return;const n=a.length/26;
  while((S.n+n)*16>S.mat.length){const N=S.mat.length*2;S.mat=farGrowArr(S.mat,N);S.col=farGrowArr(S.col,N*3/16);S.top=farGrowArr(S.top,N*3/16);S.wn=farGrowArr(S.wn,N/4);}
  S.mat.set(a.subarray(0,n*16),S.n*16);S.col.set(a.subarray(n*16,n*19),S.n*3);S.top.set(a.subarray(n*19,n*22),S.n*3);S.wn.set(a.subarray(n*22),S.n*4);S.n+=n;}
// (the first question about a place's streets has them all worked out at a stroke, setConns: a tenth of a second and more,
// and the builds reach places long before planAhead, which looks only round the players, has been over them. So before a
// plot's drawn the places it could belong to are gone over as planAhead does, a millisecond at a time, and then their
// streets a slice at a time, setConnsStep)
// (px,pz: the first of the n x n plots about to be drawn. Which places: drawing a plot asks about the streets of the plots
// next to it too (linkNear, for the woods and the turbines), and a street's answer looks at the nine places round its own
// spot on their grid, connOpen. So every place within one of any plot up to FAR_PLAN_PAD from these, not just the nine
// round the middle one: a plot near the edge of its square of the grid reached a tenth place, which was worked out cold)
const farPlanOK=new Set(),FAR_PLAN_PAD=2;let farPlanSeed=null;
function* farPlan(px,pz,n){
  const r0=Math.round((px-FAR_PLAN_PAD)/SET_SP)-1,r1=Math.round((px+n-1+FAR_PLAN_PAD)/SET_SP)+1,q0=Math.round((pz-FAR_PLAN_PAD)/SET_SP)-1,q1=Math.round((pz+n-1+FAR_PLAN_PAD)/SET_SP)+1;
  const k=((r0*100003+q0)*2+(r1-r0-2))*2+(q1-q0-2);   // (three places across, or four where the plots straddle two squares)
  if(farPlanSeed!==seed||farPlanOK.size>50000){farPlanOK.clear();farPlanSeed=seed;}
  if(farPlanOK.has(k)||TENV)return;
  // (the airports these plots, and then each place's, will ask about go first: a city's search for the room for one is
  // the longest single question of the lot, and can be given a slice at a time, apAhead in world/airfields.js)
  yield* apAhead(px-FAR_PLAN_PAD,pz-FAR_PLAN_PAD,px+n-1+FAR_PLAN_PAD,pz+n-1+FAR_PLAN_PAD);
  for(let a=r0;a<=r1;a++)for(let b=q0;b<=q1;b++){const S=settlementLat(a,b);if(S.conns)continue;
    if(!S.planned){const r=Math.ceil(S.R*1.5)+3;let t=performance.now();
      yield* apAhead(S.cx-r,S.cz-r,S.cx+r+1,S.cz+r+1);
      for(let i=S.cx-r;i<=S.cx+r+1;i++){for(let j=S.cz-r;j<=S.cz+r+1;j++)planAsk(S,i,j);
        if(performance.now()-t>1){yield;t=performance.now();}}
      S.planned=true;yield;}
    while(!setConnsStep(S))yield;
    yield;}
  farPlanOK.add(k);
}
// (fn(SB,SG,a,b,x) is the generator that draws plot a,b; with no ring given, as the tests call the jobs, nothing's kept)
// ---- what the curve of the world hides isn't worked out. Bent down (the World curve, core/setup.js), the ground is in
// sight out to sqrt(h/k) from a camera h above its lowest (HORIZ_Y0), and something whose top stands t above that
// shows over the horizon for sqrt(t/k) more: at the usual Down 2, 160 blocks of ground from the street and 700 from 120
// up, with a view of thousands. The shader hides each box the horizon covers (FAR_HORIZ), so the picture was always
// right, but three quarters of the boxes built and drawn were hidden ones, and nearly all of a build's time is working
// out plots that are new to it. So a build is told how far the ground can be seen from anywhere the players may get to
// while it's shown (J.hg, for a camera with room to climb: updateFar), and a plot that can't be seen from there gets a
// stand-in instead: one box of the land's own colour and height (the backdrop's, farCellBack), in case the camera
// climbs faster than the next build comes.
// Which plots: any at all past where the tallest thing there could be (H) would show, without a look at the plan; and
// nearer than that, open country and open sea, which stand no higher than farLowTop says. A stand-in is kept like any
// other plot, with the height it was judged by (E.lo), and worked out properly once that would show. ----
// (is a square S across with its middle at x,z, nothing in it higher than top, out of sight for the whole of build J?)
function farHid(J,x,z,S,top){
  if(!J||!(J.hk>0))return false;
  const d=Math.min(Math.hypot(x-J.x0,z-J.z0),Math.hypot(x-J.x1,z-J.z1))-S*0.71-J.m;
  return d>J.hg+Math.sqrt(Math.max(0,top-HORIZ_Y0)/J.hk);
}
// (the highest anything the far view draws can stand on the n x n plots from px,pz, if they're all open country or all
// open sea: the land's own height there, sampled, and room over it for trees, a road's signs and the slope between
// samples, or for a wind turbine. Anything else, a farm, a site, a town, could be any height: H. Suite fartop checks
// what the rings really draw against it.)
const FAR_LOW_OVER=24,FAR_TURB_OVER=66,FAR_AIR_H=H+92-HORIZ_Y0;   // (FAR_AIR_H: as high over the lowest ground as the camera of a plane or a mech gets: they're held to H+80)
function farLowTop(px,pz,n){
  let sea=0,turb=false;
  for(let a=0;a<n;a++)for(let b=0;b<n;b++){const t=plotType(px+a,pz+b);if(t==='sea')sea++;else if(t!=='plains')return H;else if(turbineAt(px+a,pz+b))turb=true;}
  if(sea===n*n)return G+3;
  let m=0;const x0=px*CELL,z0=pz*CELL,q=n>1?n:2,st=n*CELL/q;   // (a plot: its corners, edges and middle; more plots: every plot's corners)
  for(let a=0;a<=q;a++)for(let b=0;b<=q;b++){const h=reliefNat(x0+a*st,z0+b*st);if(h>m)m=h;}
  return G+m+(turb?FAR_TURB_OVER:FAR_LOW_OVER);
}
// (fn(SB,SG,a,b,x) is the generator that draws plot a,b; with no ring given, as the tests call the jobs, nothing's kept)
function* farCached(L,k,SB,SG,a,b,fn,x){
  if(!L){yield* fn(SB,SG,a,b,x);return;}
  let E=L.cache.get(k);const sg=L.sig?farEdS(E?E.S:null,a,b):0;
  const J=L.jc,q=L.cell,hz=L.plan&&J&&J.hk>0,S=q*CELL,mx=(a+0.5)*S,mz=(b+0.5)*S;
  if(!E||E.ep!==L.ep||E.sg!==sg||E.lo!==undefined&&!(hz&&farHid(J,mx,mz,S,E.lo))){
    // (hidden whatever's there, or, once the places round it have been gone over, hidden for being open country)
    let lo;
    // (and nothing's asked about a plot that open sea, the lowest there is, would show on: it's worked out in full)
    if(hz&&farHid(J,mx,mz,S,H))lo=H;
    else if(L.plan){yield* farPlan(a*q,b*q,q);
      if(hz&&farHid(J,mx,mz,S,G+3)){const t=farLowTop(a*q,b*q,q);if(t<H&&farHid(J,mx,mz,S,t))lo=t;}}
    L.tb.n=0;L.tg.n=0;
    if(lo!==undefined){yield* farCellBack(L.tb,L.tg,a,b,S);E={ep:L.ep,S:null,sg:L.sig?farEd(a*q,b*q):0,use:0,b:farPack(L.tb),g:farPack(L.tg),lo};}
    else{yield* fn(L.tb,L.tg,a,b,x);
      const S2=L.sig?superOf(a,b)||bigPlainsAt(a,b)||null:null;
      E={ep:L.ep,S:S2,sg:S2?farEdS(S2,a,b):sg,use:0,b:farPack(L.tb),g:farPack(L.tg)};}
    L.cache.set(k,E);
    yield;}   // (a breath after each plot worked out: moving, the new ones come a whole row at a time)
  E.use=L.bn;farUnpack(SB,E.b);farUnpack(SG,E.g);
}
// ---- trees and still water in the far rings. The near ring has every tree, as the chunks grow it (its trunk and two boxes
// of leaves, which is near enough what a blocky tree is), so that where the full-detail city takes over a tree only gains
// its detail; further off, woods are clumps of treetops. Ponds and lakes are water a hair above the ground, as rivers are. ----
const FAR_LEAF=new THREE.Color(farSideCol(LEAVES)),FAR_TRUNK=new THREE.Color(farSideCol(LOG));
// (each biome's ground and leaves seen from afar, world/climate.js: its top block's colour, a grassy one's grass tinted, and
// so turning with the seasons; grassland's are the plain ones, so a grassland world looks as it always did)
const FAR_PINE=new THREE.Color(farSideCol(PINE)),FAR_CACT=new THREE.Color(farSideCol(CACTUS));
// (colours mixed by weight: [[colour,weight],...])
function farMixW(L){let r=0,g=0,b=0,w=0;for(const [c,k] of L){r+=c.r*k;g+=c.g*k;b+=c.b*k;w+=k;}return new THREE.Color(r/w,g/w,b/w);}
// (p: the flowers, bushes and boulders dotted over its open ground, plainsColumn's, a block each: what share of the
// columns have one, d, and what they come to together, c, a flower's side, a bush's leaves, a boulder's moss)
const FAR_BIO=BIOMES.map(B=>{const top=B.top||GRASS;let g,l;
  if(B.i===BIO_GRASS){g=FARC.park;l=FAR_LEAF;}
  else{g=new THREE.Color(topColor(top));if(top===GRASS){g.r*=B.grass[0];g.g*=B.grass[1];g.b*=B.grass[2];g.grass=true;}
    l=FAR_LEAF.clone();l.r*=B.leaf[0];l.g*=B.leaf[1];l.b*=B.leaf[2];}
  const d=B.flower+B.bush+B.rock,c=d>0?farMixW([[new THREE.Color(farSideCol(FLOWER)),B.flower],[l,B.bush],[new THREE.Color(farSideCol(MOSSSTONE)),B.rock]]):new THREE.Color(0,0,0);
  return {g,l,p:{d,c}};});
// (sets the plants on the box just made, if it's grass: its colour in the windows' place, its share in the kind's)
function farPlants(F,p){const j=(F.n-1)*4;if(!p||!(p.d>0)||F.wn[j+3]!==-1)return;F.wn[j]=p.c.r;F.wn[j+1]=p.c.g;F.wn[j+2]=p.c.b;F.wn[j+3]=-1-Math.min(0.45,p.d);}
// (a plot's: the biome its middle column has, nudged as the columns are, so where two meet the far view is patches of
// each rather than a stepped line of plots; and a grassy one's grass and every one's leaves tinted as the columns there
// are, bioTint, so the colour fades across as it does close to)
function farBio(px,pz){const x=px*CELL+16,z=pz*CELL+16,i0=biomeOfPlot(px,pz),i=i0===BIO_I.alpine?i0:biomeAt(x,z),F=FAR_BIO[i];
  if(i===BIO_I.alpine)return F;
  const B=BIOMES[i],L=bioTint(x,z,1),l=FAR_LEAF.clone();l.r*=L[0];l.g*=L[1];l.b*=L[2];
  if((B.top||GRASS)!==GRASS)return {g:F.g,l,p:F.p};
  const T=bioTint(x,z,0),g=FARC.park.clone();g.r*=T[0];g.g*=T[1];g.b*=T[2];g.grass=true;return {g,l,p:F.p};}
function farLeaf(F,x0,y0,z0,x1,y1,z1,hFall,hCol,c){farBox(F,x0,y0,z0,x1,y1,z1,c||FAR_LEAF);const j=(F.n-1)*4;F.wn[j]=hFall;F.wn[j+1]=hCol;F.wn[j+3]=-4;}
// the trees in one block, as genChunk grows them: x, z, the ground's top, the trunk's height and the species of each. Worked out once (a
// third of a millisecond for a block of plains) and kept, unless something in the block has been smashed since: then a
// tree whose trunk was knocked out is left out, as its leaves are gone too (purgeLeaves)
const farTreeC=new Map();let farTreeNew=false;
function farTreesOf(px,pz){
  const k=px*100003+pz,cx=px*CELL/CS,cz=pz*CELL/CS,E4=[];let ed=0;
  for(let a=0;a<CELL/CS;a++)for(let b=0;b<CELL/CS;b++){const ce=chunkEdits.get(ckey(cx+a,cz+b));if(ce){E4.push(ce);ed+=ce.v+ce.size;}}   // (ed: a number that moves whenever anything smashed here does)
  const cn=craters.length+BB.jobs.length*1000,E=farTreeC.get(k);   // (asked again once a blast's job is over, as it only counts behind its ring till then)
  if(E&&E.ed===ed&&E.seed===seed&&E.cn===cn)return E.t;
  farTreeNew=true;
  // (a big blast's carving isn't kept as edits: a tree it reaches is asked of the crater instead)
  const bl=farBlastNear(px,pz);
  const gone=ed>0;
  const t=[],X0=px*CELL,Z0=pz*CELL,pl=PLAINS_OPEN(px,pz)||!!bigPlainsAt(px,pz),S=superOf(px,pz);
  const pk=S?S.kind==='capitol'||S.kind==='bigpark':plotInfo(px,pz).type==='park';
  if(!pl&&!pk){farTreeC.set(k,{ed,seed,cn,t});return t;}
  const cap=pk&&S&&S.kind==='capitol';   // (the capitol's avenue trees go by the column, the rest only where x+z is even)
  for(let z=Z0;z<Z0+CELL;z++)for(let x=X0+(cap?0:(X0+z)&1);x<X0+CELL;x+=cap?1:2){
    // (no tree is likelier than this anywhere, the thickest woods included: most columns are done with here)
    if(!cap&&hash2(x*3+1,z*7+5)>0.32)continue;
    let T=pl?plainsTree(x,z):null;
    if(pk&&parkTree(x,z))T=[G,4+Math.floor(hash2(x,z+99)*3),0];   // (as the chunks do, the park's pass comes last)
    if(!T)continue;
    if(gone){let ok=true;for(let y=T[0]+1;y<=T[0]+T[1]&&ok;y++){const v=editAt(x,y,z);if(v!==undefined&&v!==LOG)ok=false;}if(!ok)continue;}
    if(bl&&farCraterTop(x,z,x+1,z+1,T[0]+T[1])<T[0]+T[1])continue;
    t.push(x,z,T[0],T[1],T[2]);
  }
  if(farTreeC.size>40000)farTreeC.clear();
  farTreeC.set(k,{ed,seed,cn,t});return t;
}
function farTreeBoxes(SG,t,lc){
  for(let i=0;i<t.length;i+=5){const x=t[i],z=t[i+1],gy=t[i+2],top=gy+t[i+3],sp=t[i+4],hF=hash2(x*5+11,z*3+7),hC=hash2(x*7+3,z*13+1);
    // (each species as treeGrow shapes it, near enough: TREE_K)
    if(sp===6){farBox(SG,x,gy+1,z,x+1,top+1,z+1,FAR_CACT);continue;}
    if(sp===7){farBox(SG,x,gy+1,z,x+1,top+1,z+1,FAR_TRUNK);continue;}
    if(sp===2){farBox(SG,x,gy+1,z,x+1,gy+3,z+1,FAR_TRUNK);farBox(SG,x-2,gy+3,z-2,x+3,top-1,z+3,FAR_PINE);farBox(SG,x-1,top-1,z-1,x+2,top+3,z+2,FAR_PINE);continue;}
    farBox(SG,x,gy+1,z,x+1,top-2,z+1,FAR_TRUNK);
    if(sp===3||sp===8){farLeaf(SG,x-3,top,z-3,x+4,top+1,z+4,hF,hC,lc);farLeaf(SG,x-2,top+1,z-2,x+3,top+2,z+3,hF,hC,lc);continue;}
    if(sp===4||sp===5||sp===1){farLeaf(SG,x-3,top-2,z-3,x+4,top+1,z+4,hF,hC,lc);farLeaf(SG,x-1,top+1,z-1,x+2,top+2,z+2,hF,hC,lc);continue;}
    farLeaf(SG,x-2,top-2,z-2,x+3,top,z+3,hF,hC,lc);
    farLeaf(SG,x-1,top,z-1,x+2,top+2,z+2,hF,hC,lc);}
}
// woods seen from further off: where the plains' copses are thick (or round a lumber camp or a campsite), one to three
// clumps of treetops to each square of the given size, rather than every tree. (roads: keep them off the roads, which the
// far ring, where a road is a hair across and the test would cost more than the rest put together, does without)
function farWoods(SG,px,pz,cell,roads){
  const site=bigPlainsAt(px,pz),X0=px*CELL,Z0=pz*CELL,bi=biomeOfPlot(px,pz),lc=bi===BIO_I.taiga?FAR_PINE:FAR_BIO[bi].l;let open=null,lum=null;
  for(let j=0;j<CELL;j+=cell)for(let i=0;i<CELL;i+=cell){const x=X0+i+(cell>>1),z=Z0+j+(cell>>1);
    let c=site?siteTrees(x,z):0;
    if(!c){if(lum===null)lum=lumberNear(px,pz);c=lum?1.1:plainsCopse(x,z);if(c<0.3)continue;
      if(open===null)open=PLAINS_OPEN(px,pz);if(!open)continue;}
    const hN=reliefNat(x,z);
    if(hN<-0.9||hN>rlfRock(CLIM.t)-6||roads&&roadNear(x,z,14)<6||farScorched(x,z))continue;   // (not in a pond, nor up on the bare rock, nor on a road, nor where a big blast flattened everything)
    const n=c>0.7?3:c>0.45?2:1,gy=site?0:Math.max(0,Math.round(hN));   // (on the land as it stands, near enough: a site's is level)
    for(let q=0;q<n;q++){const h=hash2(x*11+q*37,z*17+q*5),h2=hash2(x*3+q*7,z*29+q*13),w=cell*(0.4+0.25*h),
      ox=x+(h2-0.5)*(cell-w)*0.9,oz=z+(hash2(x+q*3,z*7+1)-0.5)*(cell-w)*0.9,top=G+gy+6+3*h2;
      farLeaf(SG,ox-w/2,G+gy+1.6,oz-w/2,ox+w/2,top,oz+w/2,hash2(x*5+q,z*3+q*11),h,lc);}
  }
}
// the land standing up off the plains (world/relief.js), seen from afar: a column of ground for each st x st square of an
// open block whose land rises, as high as the land in its middle, in its biome's colour, or bare rock or snow by height.
// exact: as the chunks build it (plainsH, the near ring); else the land's own height (further off)
const FAR_ROCK=new THREE.Color(topColor(STONE)),FAR_SNOW=new THREE.Color(topColor(SNOW));
function farTerrain(SG,px,pz,st,exact){
  climAt(px*CELL+16,pz*CELL+16);if(clBlend('r')<0.28&&WORLD_CFG.hill<=1.5||!PLAINS_OPEN(px,pz))return;   // (no more than the rolling hills)
  const B=farBio(px,pz),g=B.g,p=B.p,X0=px*CELL,Z0=pz*CELL,o=st>>1;
  for(let j=0;j<CELL;j+=st)for(let i=0;i<CELL;i+=st){const x=X0+i+o,z=Z0+j+o,h=exact?plainsH(x,z):Math.round(Math.max(skiFlank(x,z),reliefNat(x,z)));if(h<2)continue;
    const t=CLIM.t;farBox(SG,X0+i,G+1.6,Z0+j,X0+i+st,G+h+1,Z0+j+st,h>rlfSnow(t)?FAR_SNOW:h>rlfRock(t)?FAR_ROCK:g);farPlants(SG,p);}
}
// a block of open plains' ponds, found every st blocks and joined into runs along each row
function farPonds(SG,px,pz,st,exact){
  const X0=px*CELL,Z0=pz*CELL,o=st>>1;let open=null;
  for(let z=Z0;z<Z0+CELL;z+=st){let run=-1;
    for(let x=X0;x<=X0+CELL;x+=st){
      let w=x<X0+CELL&&reliefNat(x+o,z+o)<-0.9;
      if(w){if(open===null)open=PLAINS_OPEN(px,pz);w=open&&(!exact||plainsH(x+o,z+o)<0);}
      if(w&&run<0)run=x;else if(!w&&run>=0){farBox(SG,run,G+0.45,z,x,G+1.62,z+st,FARC.sea);run=-1;}}}
  // (a tarn up in the mountains, at its own level: only for the nearer rings, as working one out asks the land round it)
  if(st<=8&&PLAINS_OPEN(px,pz)){const T=rlfInCell(X0+PC,Z0+PC,TARN_SP,rlfTarnAt);if(T&&Math.floor(T.x/CELL)===px&&Math.floor(T.z/CELL)===pz)farOval(SG,T.x+0.5,T.z+0.5,T.R-0.5,T.R-0.5,Math.min(st,4),G+T.L+1);}
}
// water in an ellipse (a lake, a pond), as runs of rows st deep, its top at y
function farOval(SG,cx,cz,rx,rz,st,y){
  for(let z=cz-rz;z<cz+rz;z+=st){const m=z+st/2-cz;if(Math.abs(m)>=rz)continue;const hw=rx*Math.sqrt(1-(m/rz)**2);if(hw<1)continue;
    farBox(SG,cx-hw,y-0.5,z,cx+hw,y,Math.min(z+st,cz+rz),FARC.sea);}
}
// the water in town: a park's pond, a big park's lake and reservoir, a theme park's boating lake
function farTownWater(SG,px,pz,P,st){
  const X0=px*CELL,Z0=pz*CELL,S=superOf(px,pz);
  if(!S){if(P.type==='park'&&P.pond)farBox(SG,X0+PC-4,G+0.4,Z0+PC-4,X0+PC+4,G+0.99,Z0+PC+4,FARC.sea);return;}
}   // (a big site's lake is part of its ground, farTownGround)
// ---- what's been destroyed, as the far rings show it. Worked out from what's saved and sent online (collapses, destroyed,
// craters), so it's the same after loading and on a guest. ----
const FAR_RUB=new THREE.Color(topColor(COBBLE)),FAR_SCORCH=new THREE.Color(topColor(DIRT));
const _fbo={zone:0,cut:H,floor:-1,fb:0,l0:0,l1:0,lb:0,t:0},FAR_CS=[[0.5,0.5],[0.2,0.2],[0.8,0.2],[0.2,0.8],[0.8,0.8]];
// (the average height a box over x0..x1, z0..z1 still stands to after the big blasts: what bbCol cuts away, at five spots)
function farCraterTop(x0,z0,x1,z1,top){
  if(!craters.length)return top;let s=0;
  for(const [fx,fz] of FAR_CS){const x=Math.floor(x0+(x1-x0)*fx),z=Math.floor(z0+(z1-z0)*fz);let c=top;
    for(const C of craters){const d=Math.hypot(x-C.x,z-C.z);if(d>C.R*1.2||d>farRing(C))continue;bbCol(C,bbK(C),x,z,_fbo);if(_fbo.zone&&_fbo.cut-1<c)c=_fbo.cut-1;}
    s+=c;}
  return Math.floor(s/FAR_CS.length);
}
// (how far out a blast's shockwave has got: the far rings take it in only behind it, as the chunks are carved)
function farRing(C){const J=BB.jobs.find(j=>j.C===C);return J?J.ring:1e9;}
// (inside a big blast's flattened zone: the ground's scorched and nothing stands)
const farScorched=(x,z)=>craters.length>0&&craters.some(C=>{const d=Math.hypot(x-C.x,z-C.z);return d<bbK(C).rf&&d<=farRing(C);});
// (a big blast reaching this plot at all)
const farBlastNear=(px,pz)=>craters.length>0&&craters.some(C=>Math.hypot(px*CELL+CELL/2-C.x,pz*CELL+CELL/2-C.z)<C.R*1.07+CELL);
// how high a building still stands: its collapse, the craters, and the blocks knocked out of it (a building smashed about
// loses height by the share of it gone; its total's worked out first by the job, farSolid)
function farTop(b,X0,Z0,key){
  const cap=collapses[key];let top=b.top;if(cap!==undefined)top=Math.min(top,cap-1);
  const d=destroyed[key];if(d){const N=bSolidC.get(key);top=Math.min(top,G+Math.round((top-G)*(N?Math.max(0,1-d/N):0)));}
  return Math.min(top,farCraterTop(X0+b.x0,Z0+b.z0,X0+b.x1,Z0+b.z1,top));
}
function* farSolid(b,px,pz,key){if(destroyed[key])while(bldgSolidPart(b,px,pz,key,performance.now()+1)===undefined)yield;}
// (brought down to a heap: a low box of rubble rather than a stub of the building)
const farRubble=(F,b,X0,Z0,top)=>farBox(F,X0+b.x0,G+1,Z0+b.z0,X0+b.x1,top+1,Z0+b.z1,FAR_RUB);
// the plots with a building that's come down or been knocked about (a superblock's every plot), for the far ring, which
// otherwise only guesses: they're drawn building by building instead
function farDamaged(){
  const S=new Set(),add=k=>{const a=k.split(','),px=+a[0],pz=+a[1];if(S.has(px+','+pz))return;const B=superOf(px,pz);
    if(B&&B.ax===px&&B.az===pz){for(let i=0;i<B.w;i++)for(let j=0;j<B.h;j++)S.add((px+i)+','+(pz+j));}else S.add(px+','+pz);};
  for(const k in collapses)add(k);for(const k in destroyed)add(k);
  return S;
}
// the near ring: everything (as the single far city used to be)
function* farJobNear(SB,SG,act,ra,rb,L){
  if(TENV){const p0=act[0];farBox(SG,p0.pos.x-rb-64,G+0.3,p0.pos.z-rb-64,p0.pos.x+rb+64,G+0.4,p0.pos.z+rb+64,FARC.park);return;}   // (the Testing Environment: grass to the horizon)
  {const p0=act[0];farBox(SG,p0.pos.x-rb-64,G+0.3,p0.pos.z-rb-64,p0.pos.x+rb+64,G+0.4,p0.pos.z+rb+64,FARC.road);}  // road-coloured floor
    const seen=new Set();
    for(const p of act)for(let px=Math.floor((p.pos.x-rb)/CELL);px<=Math.floor((p.pos.x+rb)/CELL);px++){yield;for(let pz=Math.floor((p.pos.z-rb)/CELL);pz<=Math.floor((p.pos.z+rb)/CELL);pz++){
      const k=px*100003+pz;if(seen.has(k))continue;
      const d=Math.hypot(px*CELL+CELL/2-p.pos.x,pz*CELL+CELL/2-p.pos.z);
      if(d>rb+CELL||d<ra-CELL*1.5)continue;   // outside this ring
      seen.add(k);yield* farCached(L,k,SB,SG,px,pz,farPlotNear);
    }}
}
function* farPlotNear(SB,SG,px,pz){
      const P=plotInfo(px,pz),X0=px*CELL,Z0=pz*CELL,sc=farScorched(X0+CELL/2,Z0+CELL/2);
      if(seaPlot(px,pz))farSea(SG,px,pz,4);
      else if(realmOf(px,pz)==='plains'){if(sc||!farSited(px,pz)){const B=farBio(px,pz);farBox(SG,X0,G+0.4,Z0,X0+CELL,G+1.6,Z0+CELL,sc?FAR_SCORCH:B.g);if(!sc&&PLAINS_OPEN(px,pz))farPlants(SG,B.p);}if(!sc)farTerrain(SG,px,pz,8,true);farLinesPlot(SB,SG,px,pz);if(turbineAt(px,pz)&&!sc)farTurbine(SB,px,pz,1);if(!sc){yield* farCountry(SB,SG,px,pz,0);farTruckStop(SB,SG,px,pz,0);}}   // the plains: all grass (hills are only drawn up close), and what crosses them
      // (a town plot: its streets, a box of its own under the pavement. The one floor under the whole ring can't do it: with
      // the world bent down a box that big, bent only at its far corners, lies hundreds of blocks under the town, and the
      // streets showed the haze through the gaps instead of tarmac)
      else farTownGround(SB,SG,px,pz,P,sc,0);
      if(!seaPlot(px,pz)){if(realmOf(px,pz)==='plains')farPonds(SG,px,pz,4,true);else farTownWater(SG,px,pz,P,2);}
      farTreeNew=false;farTreeBoxes(SG,farTreesOf(px,pz),farBio(px,pz).l);if(farTreeNew)yield;
      if(hwRow(pz,px)){_fc.setHex(farSideCol(CONCRETE));const y=hwSurf('x',pz,X0+CELL/2)-1;farBox(SB,X0,y-1,Z0-3,X0+CELL,y+2,Z0+11,_fc);}
      if(hwCol(px,pz)){_fc.setHex(farSideCol(CONCRETE));const y=hwSurf('z',px,Z0+CELL/2)-1;farBox(SB,X0-3,y-1,Z0,X0+11,y+2,Z0+CELL,_fc);}
      {const cv=cloverOf(px,pz);if(cv){_fc.setHex(farSideCol(CONCRETE));const cx=cv.j*CELL+4,cz=cv.k*CELL+4;
        for(let n=0;n<4;n++){const ev=n%2===0,hA=ev?HY_X:HY_Z,hB=ev?HY_Z:HY_X;for(const o of CLV){if(o.t!=='deck'&&o.t!=='slope')continue;
          const [a0,b0]=cvRot(n,o.p0,o.q0),[a1,b1]=cvRot(n,o.p1,o.q1),x0=Math.max(X0,cx+Math.min(a0,a1)),x1=Math.min(X0+CELL,cx+Math.max(a0,a1)),z0=Math.max(Z0,cz+Math.min(b0,b1)),z1=Math.min(Z0+CELL,cz+Math.max(b0,b1));
          if(x1<=x0||z1<=z0)continue;const h=o.t==='deck'?(o.h==='A'?hA:hB):(hA+hB)/2;farBox(SB,x0,h-1,z0,x1,h+1,z1,_fc);}}}}
      for(let bi=0;bi<P.b.length;bi++){const b=P.b[bi];
        if(b.farSkip)continue;
        const key=px+','+pz+','+bi;yield* farSolid(b,px,pz,key);
        const top=farTop(b,X0,Z0,key);if(top<=G)continue;if(top<G+3&&top<b.top){farRubble(SB,b,X0,Z0,top);continue;}
        if(!b._far||!b._far.fine){farLook(b,px,pz);yield;}const L=b._far;
        // (rim: the neon round the top of its walls, where it has one and still stands whole, as its own thin box, lit
        // all round as the blocks are: farRim. The box under it stops a block short)
        const rim=top===b.top?farRim(b,L):null,cut=rim?1:0;
        if(b.tier>0&&(b.x1-b.x0)>=8){
          const up=top>b.tier;
          farBox(SB,X0+b.x0,G+1,Z0+b.z0,X0+b.x1,Math.min(top,b.tier)+1-(up?0:cut),Z0+b.z1,L.wall,L);
          if(up)farBox(SB,X0+b.x0+2,b.tier+1,Z0+b.z0+2,X0+b.x1-2,top+1-cut,Z0+b.z1-2,L.wall,L);
          if(rim)farBox(SB,X0+b.x0+(up?2:0),top,Z0+b.z0+(up?2:0),X0+b.x1-(up?2:0),top+1,Z0+b.z1-(up?2:0),L.wall,rim);
        } else{
          farBox(SB,X0+b.x0,G+1,Z0+b.z0,X0+b.x1,top+1-cut+(top<b.top?0:(b.roof||0)*0.6),Z0+b.z1,L.wall,L);   // (no roof on what's left)
          if(rim)farBox(SB,X0+b.x0,top,Z0+b.z0,X0+b.x1,top+1,Z0+b.z1,L.wall,rim);}
        // (and its mast, with the light on top: buildingColumn's, buildings/roofs.js)
        if(b.ant&&top===b.top){const mx=X0+((b.x0+b.x1)>>1),mz=Z0+((b.z0+b.z1)>>1),t2=Math.min(H-2,b.top+b.ant);
          farBox(SB,mx,top+1,mz,mx+1,t2+1,mz+1,FAR_MAST);farBox(SB,mx,t2+1,mz,mx+1,t2+2,mz+1,FAR_TIP.glow,FAR_TIP);}
      }
      if(P.super&&P.super.kind==='capitol'&&px===P.super.ax&&pz===P.super.az&&collapses[px+','+pz+',0']===undefined){
        const g=capGeo(),sx=X0+PL0,sz=Z0+PL0;_fc.setHex(farSideCol(HOSPW));const cL=farWinL(_fc);
        farBox(SB,sx+g.px0,G+1,sz+g.bf,sx+g.px1,G+24,sz+g.back,_fc,cL);
        farBox(SB,sx+g.px0,G+1,sz+g.pz0,sx+g.px1,G+4,sz+g.bf,_fc,cL);
        farBox(SB,sx+g.c-16,G+24,sz+g.bf,sx+g.c+16,G+29,sz+g.bf+32,_fc,cL);
        farBox(SB,sx+g.c-12,G+29,sz+g.dc-12,sx+g.c+12,G+42,sz+g.dc+12,_fc,cL);
        farBox(SB,sx+g.c-7,G+42,sz+g.dc-7,sx+g.c+7,G+48,sz+g.dc+7,_fc,cL);
        farBox(SB,sx+g.c-1,G+48,sz+g.dc-1,sx+g.c+1,G+60,sz+g.dc+1,_fc,cL);
      }
      if(P.super&&P.super.kind==='stadium'&&px===P.super.ax&&pz===P.super.az){
        const SS=P.super,sx=X0+PL0,sz=Z0+PL0,W=(SS.w-1)*CELL+PW,L=(SS.h-1)*CELL+PW,F=stadiumField(W,L),o=STAND+2;
        const x0=sx+F.fx0-o,x1=sx+F.fx0+F.fw+o,z0=sz+F.fz0-o,z1=sz+F.fz0+F.fh+o,y1=G+STAND+5;_fc.setHex(farSideCol(CONCRETE));
        // (each stand as much of it as the big blasts left)
        const st=(a,b,c,d)=>{const t=farCraterTop(a,b,c,d,y1-1);if(t>G)farBox(SB,a,G+1,b,c,t+1,d,t<G+3?FAR_RUB:_fc);};
        st(x0,z0,x1,z0+o);st(x0,z1-o,x1,z1);st(x0,z0+o,x0+o,z1-o);st(x1-o,z0+o,x1,z1-o);
      }
      for(const ax of[0,1]){const br=bridgeOf(px,pz,ax);if(!br)continue;_fc.setHex(farSideCol(br.wall));
        if(ax)farBox(SB,br.c0,br.y0,br.s0,br.c1,br.y1+1,br.s1,_fc);else farBox(SB,br.s0,br.y0,br.c0,br.s1,br.y1+1,br.c1,_fc);}
}
// the middle ring: a plain box per building
function* farJobMid(SB,SG,act,ra,rb,L){
  if(TENV){const p0=act[0];farBox(SG,p0.pos.x-rb-64,G+0.3,p0.pos.z-rb-64,p0.pos.x+rb+64,G+0.4,p0.pos.z+rb+64,FARC.park);return;}
  {const p0=act[0];farBox(SG,p0.pos.x-rb-64,G+0.3,p0.pos.z-rb-64,p0.pos.x+rb+64,G+0.4,p0.pos.z+rb+64,FARC.road);}
  const seen=new Set();
  for(const p of act)for(let px=Math.floor((p.pos.x-rb)/CELL);px<=Math.floor((p.pos.x+rb)/CELL);px++){yield;for(let pz=Math.floor((p.pos.z-rb)/CELL);pz<=Math.floor((p.pos.z+rb)/CELL);pz++){
    const k=px*100003+pz;if(seen.has(k))continue;
    const d=Math.hypot(px*CELL+CELL/2-p.pos.x,pz*CELL+CELL/2-p.pos.z);if(d>rb+CELL||d<ra-CELL)continue;seen.add(k);
    yield* farCached(L,k,SB,SG,px,pz,farPlotMid);
  }}
}
function* farPlotMid(SB,SG,px,pz){
    const X0=px*CELL,Z0=pz*CELL,sc=farScorched(X0+CELL/2,Z0+CELL/2);
    if(seaPlot(px,pz)){farSea(SG,px,pz,2);return;}
    if(realmOf(px,pz)==='plains'){if(sc||!farSited(px,pz)){const B=farBio(px,pz);farBox(SG,X0,G+0.4,Z0,X0+CELL,G+1.6,Z0+CELL,sc?FAR_SCORCH:B.g);if(!sc&&PLAINS_OPEN(px,pz))farPlants(SG,B.p);}if(!sc)farTerrain(SG,px,pz,16,false);farLinesPlot(SB,SG,px,pz);if(turbineAt(px,pz)&&!sc)farTurbine(SB,px,pz,1.6);if(!sc){yield* farCountry(SB,SG,px,pz,1);farTruckStop(SB,SG,px,pz,1);}
      farPonds(SG,px,pz,8,false);farWoods(SG,px,pz,16,true);
      if(hwRow(pz,px)){_fc.setHex(farSideCol(CONCRETE));const y=hwSurf('x',pz,X0+CELL/2)-1;farBox(SB,X0,y-1,Z0-3,X0+CELL,y+2,Z0+11,_fc);}
      if(hwCol(px,pz)){_fc.setHex(farSideCol(CONCRETE));const y=hwSurf('z',px,Z0+CELL/2)-1;farBox(SB,X0-3,y-1,Z0,X0+11,y+2,Z0+CELL,_fc);}
      return;}
    const P=plotInfo(px,pz);
    farTownGround(SB,SG,px,pz,P,sc,1);
    farTownWater(SG,px,pz,P,6);
    if(hwRow(pz,px)){_fc.setHex(farSideCol(CONCRETE));const y=hwSurf('x',pz,X0+CELL/2)-1;farBox(SB,X0,y-1,Z0-3,X0+CELL,y+2,Z0+11,_fc);}
    if(hwCol(px,pz)){_fc.setHex(farSideCol(CONCRETE));const y=hwSurf('z',px,Z0+CELL/2)-1;farBox(SB,X0-3,y-1,Z0,X0+11,y+2,Z0+CELL,_fc);}
    yield* farPlotBuildings(SB,P,px,pz);
}
// the middle ring's buildings on one plot, one plain box each (and the far ring's, on a plot where something's been destroyed)
function* farPlotBuildings(SB,P,px,pz){
    const X0=px*CELL,Z0=pz*CELL;
    for(let bi=0;bi<P.b.length;bi++){const b=P.b[bi];if(b.farSkip||b.x1-b.x0<3||b.z1-b.z0<3)continue;
      const key=px+','+pz+','+bi;yield* farSolid(b,px,pz,key);
      const top=farTop(b,X0,Z0,key);if(top<=G)continue;if(top<G+3&&top<b.top){farRubble(SB,b,X0,Z0,top);continue;}
      if(!b._far){farLook(b,px,pz,false);yield;}const L=b._far;
      farBox(SB,X0+b.x0,G+1,Z0+b.z0,X0+b.x1,(b.tier>0&&top>b.tier?(b.tier+top)/2:top)+1,Z0+b.z1,L.wall,L);}
    if(P.super&&P.super.kind==='capitol'&&px===P.super.ax&&pz===P.super.az&&collapses[px+','+pz+',0']===undefined){
      const g=capGeo(),sx=X0+PL0,sz=Z0+PL0;_fc.setHex(farSideCol(HOSPW));const cL=farWinL(_fc);
      farBox(SB,sx+g.px0,G+1,sz+g.bf,sx+g.px1,G+24,sz+g.back,_fc,cL);farBox(SB,sx+g.c-12,G+24,sz+g.dc-12,sx+g.c+12,G+44,sz+g.dc+12,_fc,cL);}
    if(P.super&&P.super.kind==='stadium'&&px===P.super.ax&&pz===P.super.az){
      const SS=P.super,sx=X0+PL0,sz=Z0+PL0,W=(SS.w-1)*CELL+PW,L=(SS.h-1)*CELL+PW;_fc.setHex(farSideCol(CONCRETE));
      const t=farCraterTop(sx,sz,sx+W,sz+L,G+STAND+4);if(t>G)farBox(SB,sx,G+1,sz,sx+W,t+1,sz+L,t<G+3?FAR_RUB:_fc);}
}
// ---- the plains' farms and country sites in the far rings: fields and orchards as they're laid out up close
// (buildings/roofs.js: farmlandColumn, farmColumn), and the buildings of a farm or site. A landmark
// (a hangar, a tower, a reactor's dome, a launch tower) is drawn as columns of the height it really is, sampled every few
// blocks, since one box round all of it would stand far too big ----
const FAR_SITES=new Set(['farm','truckstop','nuclear','base','airport','airfield','nasa','mine','quarry','lumber','campsite','cult','tower5g','prepper','militia','ruins','thieves','derricks','peat','research','safari','stilts','ski']);
// (a field used to be one patch of soil and crop mixed, the same green in every biome and season, and an orchard another
// with no trees: nothing like the rows, the fence and the little trees that came into view on reaching them)
const FAR_SOIL=new THREE.Color(topColor(DIRT)),FAR_FLOWER=new THREE.Color(topColor(FLOWER)),FAR_FENCE=new THREE.Color(farSideCol(PLANKS)).lerp(new THREE.Color(farSideCol(LOG)),0.3),FAR_TRACK=new THREE.Color(topColor(GRAVEL));
// the grass at a spot, tinted as its biome tints it: what a farm or an orchard stands on whatever its biome's own ground is
function farGrassAt(x,z){const T=bioTint(x,z,0),g=FARC.park.clone();g.r*=T[0];g.g*=T[1];g.b*=T[2];g.grass=true;return g;}
// a field of crop rows: one box of soil, its rows drawn on its top by the shader (FAR_FRAG's -7, leafy rows in the
// leaves' colour here, lc, and -8, flowers), so it costs the same in every ring and far off melts into one colour
function farCrops(SG,x0,z0,x1,z1,flowers,lc){
  farBox(SG,x0,G+0.4,z0,x1,G+1.62,z1,FAR_SOIL);const j=(SG.n-1)*4,c=flowers?FAR_FLOWER:lc;SG.wn[j]=c.r;SG.wn[j+1]=c.g;SG.wn[j+2]=c.b;SG.wn[j+3]=flowers?-8:-7;}
// a rail fence along one side of a field (the sides that run north to south are solid, the others every other block)
const farFence=(SG,x0,z0,x1,z1)=>farBox(SG,x0,G+1,z0,x1,x1-x0>1?G+1.85:G+2,z1,FAR_FENCE);
// an orchard's trees, one every 5 blocks each way, cut off 3 blocks in from the block's edge as the columns are. The
// near ring has each one, a trunk and its crown (not one whose trunk's been knocked out); further off they're one box
// for the whole block, which the shader draws only the crowns of (-9)
function farOrchard(SG,px,pz,lvl,lc){
  const X0=px*CELL,Z0=pz*CELL,x0=X0+3,z0=Z0+3,x1=X0+CELL-3,z1=Z0+CELL-3;
  if(lvl>0){farBox(SG,x0,G+3,z0,x1,G+4.6,z1,lc);SG.wn[(SG.n-1)*4+3]=-9;return;}
  const gone=farEd(px,pz)>0;
  for(let cz=Z0+2+mod(-Z0,5);cz<=z1;cz+=5)for(let cx=X0+2+mod(-X0,5);cx<=x1;cx+=5){
    if(gone){const a=editAt(cx,G+1,cz),b=editAt(cx,G+2,cz);if(a!==undefined&&a!==LOG||b!==undefined&&b!==LOG)continue;}
    const a0=Math.max(cx-1,x0),a1=Math.min(cx+2,x1),b0=Math.max(cz-1,z0),b1=Math.min(cz+2,z1);if(a1<=a0||b1<=b0)continue;
    if(cx>=x0&&cx<x1&&cz>=z0&&cz<z1)farBox(SG,cx,G+1,cz,cx+1,G+3,cz+1,FAR_TRUNK);
    farLeaf(SG,a0,G+3,b0,a1,G+4.6,b1,hash2(cx*5+11,cz*3+7),-1,lc);}   // (-1: the autumn colour its blocks turn, FAR_FRAG)
}
// a landmark's outline every st blocks: [x0,z0,x1,z1,top] runs (block coordinates in its plot), kept on it
function farProfile(b,px,pz,st){
  const P=b._farP||(b._farP={});if(P[st])return P[st];const out=[],hi=b.top+(b.roof||0)+2;
  for(let z=b.z0;z<b.z1;z+=st){let run=null;const z1=Math.min(b.z1,z+st);
    for(let x=b.x0;x<b.x1;x+=st){const x1=Math.min(b.x1,x+st),cx=Math.floor((x+x1)/2),cz=Math.floor((z+z1)/2);let t=G;
      for(let y=hi;y>G;y--){const v=blockAt(b,cx,cz,y,px,pz);if(v!==AIR&&!BLOCK[v].hide&&!BLOCK[v].liquid){t=y;break;}}
      if(run&&run[4]===t)run[2]=x1;else{if(run&&run[4]>G)out.push(run);run=[x,z,x1,z1,t];}}
    if(run&&run[4]>G)out.push(run);}
  return P[st]=out;
}
// one plains block's farmland, or its farm's or site's field and buildings. lvl 0 the near ring, 1 the middle, 2 the far
function* farCountry(SB,SG,px,pz,lvl){
  const X0=px*CELL,Z0=pz*CELL,t=plotType(px,pz);
  if(t==='plains'){const F=farmlandOf(px,pz);if(!F)return;const B=farBio(px,pz);
    if(F.kind==='orchard'){if(!B.g.grass)farBox(SG,X0,G+0.4,Z0,X0+CELL,G+1.62,Z0+CELL,farGrassAt(X0+16,Z0+16));farOrchard(SG,px,pz,lvl,B.l);}
    else farCrops(SG,X0,Z0,X0+CELL,Z0+CELL,F.crop,B.l);
    // (the fence round the outside of the whole spread, as farmlandColumn has it: the near ring's, as it's a block wide)
    if(lvl===0){const same=(a,b)=>{const o=farmlandOf(a,b);return o&&o.fx===F.fx&&o.fz===F.fz||a===F.fx&&b===F.fz;};
      if(!same(px-1,pz))farFence(SG,X0,Z0,X0+1,Z0+CELL);if(!same(px+1,pz))farFence(SG,X0+CELL-1,Z0,X0+CELL,Z0+CELL);
      if(!same(px,pz-1))farFence(SG,X0,Z0,X0+CELL,Z0+1);if(!same(px,pz+1))farFence(SG,X0,Z0+CELL-1,X0+CELL,Z0+CELL);}
    return;}
  if(t==='dump'){farSiteGround(SB,SG,px,pz,lvl);return;}
  if(!FAR_SITES.has(t))return;
  farSiteGround(SB,SG,px,pz,lvl);
  const P=plotInfo(px,pz);
  // (a farm's own block: grass whatever the biome, its fenced field of leafy rows, and in the near ring its gravel track)
  if(t==='farm'&&P.field){const F=P.field,B=farBio(px,pz);
    if(!B.g.grass)farBox(SG,X0,G+0.4,Z0,X0+CELL,G+1.61,Z0+CELL,farGrassAt(X0+16,Z0+16));
    farCrops(SG,X0+F.x0+1,Z0+F.z0+1,X0+F.x1-1,Z0+F.z1-1,0,B.l);
    if(lvl===0){const tz=Z0+(P.north?PL1-12:PL0+11);
      farBox(SG,X0,G+0.45,tz,X0+CELL,G+1.63,tz+1,FAR_TRACK);
      if(P.north)farBox(SG,X0+PC-1,G+0.45,Z0+F.z1,X0+PC+1,G+1.63,Z0+CELL,FAR_TRACK);else farBox(SG,X0+PC-1,G+0.45,Z0,X0+PC+1,G+1.63,Z0+F.z0,FAR_TRACK);
      farFence(SG,X0+F.x0,Z0+F.z0,X0+F.x0+1,Z0+F.z1);farFence(SG,X0+F.x1-1,Z0+F.z0,X0+F.x1,Z0+F.z1);
      farFence(SG,X0+F.x0,Z0+F.z0,X0+F.x1,Z0+F.z0+1);farFence(SG,X0+F.x0,Z0+F.z1-1,X0+F.x1,Z0+F.z1);}}
  for(let bi=0;bi<P.b.length;bi++){const b=P.b[bi];if(b.farSkip||b.x1-b.x0<2||b.z1-b.z0<2)continue;
    const key=px+','+pz+','+bi;yield* farSolid(b,px,pz,key);
    const top=farTop(b,X0,Z0,key);if(top<=G)continue;if(top<G+3&&top<b.top){farRubble(SB,b,X0,Z0,top);continue;}
    if(!b._far||lvl===0&&!b._far.fine){farLook(b,px,pz,lvl===0);yield;}const L=b._far;
    if(b.kind==='landmark'&&lvl<2){const st=lvl?8:4,fresh=!(b._farP&&b._farP[st]),R=farProfile(b,px,pz,st);if(fresh)yield;
      for(const r of R)farBox(SB,X0+r[0],G+1,Z0+r[1],X0+r[2],Math.min(r[4],top)+1,Z0+r[3],L.wall,L);}
    else farBox(SB,X0+b.x0,G+1,Z0+b.z0,X0+b.x1,top+1+(lvl===0&&top>=b.top?(b.roof||0)*0.6:0),Z0+b.z1,L.wall,L);}
}
// ---- ground as the blocks' own generator lays it. A country site, a dump, a truck stop or one of a town's big sites
// isn't one colour of ground with boxes on it: it's runways and car parks, parade grounds, lawns, pits and heaps, and the
// far view left all that out (bare grass or pavement up to the edge of the detail, then the lot at once). Rather than
// describe each place a second time here, a plot's own columns are asked for (the very functions the chunks are made
// by) every st blocks: for each cell the ground, which block is on top and how far below the level it lies, and what
// stands on it out of the columns themselves, as runs of solid blocks [y0,y1,the top one] (a building is a box of its
// own, from the plan). Cells alike are joined into rectangles; a lone odd cell goes with the ones round it (a speck of
// gravel in the concrete); and a plot that still comes to more than FAR_SCAP boxes of either is done again twice as
// coarse (a quarry's floor of mixed stone, the dump's heaps). Kept per plot, place and step: the plan never changes. ----
const FAR_SK=new Map(),FAR_SCAP=64,_fsCol=new Uint8Array(H),_fsA=new Uint8Array(CS*CS*H);let farSkW=null;
const FAR_BSC=new Map(),FAR_BSL=new Map(),FAR_NOGLOW=new THREE.Color(0,0,0);
const farBsCol=b=>{let c=FAR_BSC.get(b);if(!c){c=new THREE.Color(topColor(b));FAR_BSC.set(b,c);}return c;};
// (a run's look: its top block's colours, no windows; a block that glows, a canopy's neon rim, lit all over as it is)
const farBsSide=b=>{let c=FAR_BSL.get(b);if(!c){const w=new THREE.Color(farSideCol(b));c=BLOCK[b].glow?{top:w,glow:w,f:1,w}:{top:farBsCol(b),glow:FAR_NOGLOW,f:-3,w};FAR_BSL.set(b,c);}return c;};
// (what shows from afar: not a wire fence or a post, a door, flowers, reeds or leaves. And paint on tarmac is tarmac:
// a car park's bays, every other cell white, would be boxes without number)
const farSeen=b=>{const B=BLOCK[b];return !!B&&!B.thin&&!B.hide&&b!==FLOWER&&b!==REEDS&&b!==LEAVES&&b!==PINE;};
const FAR_GAL=new Uint8Array(256).map((v,i)=>i);for(const b of [LINE,LINEX,LINE_R,LINEX_R,LANE,LANEX,CROSS,CROSSX])FAR_GAL[b]=ASPHALT;
// fn(col,x,z,rx,rz) lays one column through col(y,block); it answers false where the spot isn't this place's (left to
// what's drawn under it), or a block for ground it needn't lay (under a building). Each cell is four columns, a
// quarter of the way in from each corner: its ground is what most of them have, so a quarry's floor of mixed gravel
// and stone comes out as the one it mostly is rather than a speck of whichever a single column hit; and what stands on
// it must stand on two of them at least, so a flagpole or a lamp a column happened to land on isn't drawn as wide as
// the cell. heaps: only the height of what stands is kept, not its blocks (the dump's mounds of every colour of
// rubbish, drawn in what they come to together).
function farSample(key,px,pz,st,fn,heaps){
  // (what world the samples are of: the seed and any setting that isn't the default)
  const w=seed+JSON.stringify(worldCfgSent()||0)+(TENV?'t':'');if(w!==farSkW){FAR_SK.clear();farSkW=w;}
  let R=FAR_SK.get(key+st);if(R)return R;if(FAR_SK.size>8000)FAR_SK.clear();
  const n=CELL/st,N=n*n,gk=new Int32Array(N).fill(-1),rk=new Array(N).fill(null),rr=new Array(N),X0=px*CELL,Z0=pz*CELL,o0=st>>2,o1=st-1-(st>>2);
  const col=(y,b)=>{if(y>=0&&y<H)_fsCol[y]=b;},gs=[0,0,0,0],ks=[null,null,null,null],ru=[null,null,null,null];let lo=G+1;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){let m=0;
    for(let s4=0;s4<4;s4++){const rx=i*st+(s4&1?o1:o0),rz=j*st+(s4&2?o1:o0);_fsCol.fill(255);ks[s4]=null;ru[s4]=null;
      const v=fn(col,X0+rx,Z0+rz,rx,rz);if(v===false){gs[s4]=-1;continue;}m++;
      if(v!==undefined){gs[s4]=FAR_GAL[v];continue;}
      // (the ground: the highest block at or below the level that shows, or the earth where the column left it alone)
      let gy=G,g;for(;;gy--){g=_fsCol[gy];if(g===255){g=DIRT;break;}if(g!==AIR&&(farSeen(g)||BLOCK[g]&&BLOCK[g].liquid))break;if(gy<=G-40){g=STONE;break;}}
      gs[s4]=FAR_GAL[g]+(G-gy)*256;
      let runs=null,r=null;
      for(let y=gy+1,y1=Math.min(H-1,G+70);y<=y1;y++){const b=_fsCol[y];if(b===255||b===AIR||!farSeen(b))continue;
        if(r&&r[1]===y-1){r[1]=y;r[2]=heaps?0:b;}else{r=[y,y,heaps?0:b];(runs||(runs=[])).push(r);}}
      if(runs){ru[s4]=runs;ks[s4]=runs.map(q=>q.join(',')).join('|');}}
    // (half the cell or more this place's, or it's left to what's under it)
    if(m<2)continue;
    const q=i+j*n;let best=-1,bn=0;for(let a=0;a<4;a++){if(gs[a]<0)continue;let c=0;for(let b=0;b<4;b++)if(gs[b]===gs[a])c++;if(c>bn){bn=c;best=gs[a];}}
    gk[q]=best;if(G+1-(best>>8)<lo)lo=G+1-(best>>8);
    let nr=0,bk=-1,bc=0;for(let a=0;a<4;a++)if(ks[a]){nr++;let c=0;for(let b=0;b<4;b++)if(ks[b]===ks[a])c++;if(c>bc){bc=c;bk=a;}}
    if(nr>=2){rk[q]=ks[bk];rr[q]=ru[bk];}}
  // (a lone cell unlike any beside it, three of which are alike, goes with them)
  {const c=gk.slice();for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=i+j*n,k=c[q];if(k<0)continue;
    const nb=[];if(i>0)nb.push(c[q-1]);if(i<n-1)nb.push(c[q+1]);if(j>0)nb.push(c[q-n]);if(j<n-1)nb.push(c[q+n]);
    if(nb.length<3||nb.includes(k))continue;
    for(const m of nb)if(m>=0&&nb.filter(u=>u===m).length>=3){gk[q]=m;break;}}}
  const out={g:[],r:[],lo},done=new Uint8Array(N);
  const join=(K,none,emit)=>{done.fill(0);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=i+j*n,k=K[q];if(done[q]||k===none)continue;
    let w=1,h=1;while(i+w<n&&!done[q+w]&&K[q+w]===k)w++;
    grow:for(;j+h<n;h++)for(let a=0;a<w;a++){const r=q+a+h*n;if(done[r]||K[r]!==k)break grow;}
    for(let b=0;b<h;b++)for(let a=0;a<w;a++)done[q+a+b*n]=1;
    emit(i*st,j*st,(i+w)*st,(j+h)*st,k,q);}};
  join(gk,-1,(x0,z0,x1,z1,k)=>out.g.push([x0,z0,x1,z1,k&255,k>>8]));
  join(rk,null,(x0,z0,x1,z1,k,q)=>out.r.push([x0,z0,x1,z1,rr[q]]));
  R=(out.g.length>FAR_SCAP||out.r.length>FAR_SCAP)&&st<16?farSample(key,px,pz,st*2,fn,heaps):out;
  FAR_SK.set(key+st,R);return R;
}
// a sampled plot's boxes. yb: how high the far view draws level ground there; gc: the grass there. Ground that's dug
// out lies as deep as it is, and every box of ground goes down as far as the deepest, to wall the pit in
// (FAR_HEAP: what the dump's mounds come to, all their kinds of rubbish together, and the dark between their blocks; FAR_PIT: the sides of ground that's dug
// out, the earth's layers it's cut through, earthCol)
const FAR_TARMAC=new THREE.Color(topColor(ASPHALT));   // (tarmac that isn't a road: it snows over like any ground)
const farMixC=(bs,side)=>farMixW(bs.map(b=>[new THREE.Color(side?farSideCol(b):topColor(b)),1]));
const FAR_HEAP={top:farMixC(DUMP_JUNK,false).multiplyScalar(0.8),glow:FAR_NOGLOW,f:-3,w:farMixC(DUMP_JUNK,true).multiplyScalar(0.8)},FAR_PIT=farMixC([DIRT,CLAY,CLAY,STONE,STONE],true);
function farSampleBoxes(SB,SG,px,pz,R,yb,gc,heap){
  const X0=px*CELL,Z0=pz*CELL,y0=Math.min(G+0.4,R.lo-1);
  for(const c of R.g){const b=c[4],tc=b===GRASS?gc:b===ASPHALT?FAR_TARMAC:BLOCK[b].liquid?FARC.sea:farBsCol(b);
    if(c[5]&&!BLOCK[b].liquid){farBox(SG,X0+c[0],y0,Z0+c[1],X0+c[2],G+1-c[5],Z0+c[3],FAR_PIT,{top:tc,glow:FAR_NOGLOW,f:-3});continue;}
    farBox(SG,X0+c[0],y0,Z0+c[1],X0+c[2],c[5]?G+1-c[5]:yb,Z0+c[3],tc);}
  for(const c of R.r)for(const q of c[4]){const L=heap||farBsSide(q[2]);farBox(SB,X0+c[0],q[0],Z0+c[1],X0+c[2],q[1]+1,Z0+c[3],L.w,L);}
}
// a country site's or a dump's plot: all of its ground, so the plot's patch of the biome's isn't drawn under it
// (farSited), and what its columns build. The biome sites' finer things, a derrick, a radar mast, want every other block
const farSited=(px,pz)=>plotType(px,pz)==='dump'||!!bigPlainsAt(px,pz);
function farSiteGround(SB,SG,px,pz,lvl){
  let R;
  const dump=plotType(px,pz)==='dump';
  if(dump)R=farSample('d'+px+','+pz+',',px,pz,lvl===0?4:lvl===1?8:16,(col,x,z,rx,rz)=>{dumpColumn(_fsA,col,px,pz,rx,rz,0,0,x,z);},true);
  else{const B=bigPlainsAt(px,pz);if(!B)return;const ox=B.ax*CELL,oz=B.az*CELL;
    R=farSample('b'+px+','+pz+',',px,pz,lvl===0?4:lvl===1?8:16,(col,x,z)=>{bigColumn(col,B,x-ox,z-oz,x,z);});}
  farSampleBoxes(SB,SG,px,pz,R,G+1.65,farGrassAt(px*CELL+16,pz*CELL+16),dump?FAR_HEAP:null);
}
// a truck stop's yard wherever it lies across this plot (it's laid along its road, not by the plots): the tarmac, the
// kerb of grass round it and the canopy over its pumps, over the plot's own ground
function farTruckStop(SB,SG,px,pz,lvl){
  const X=px*CELL+16,Z=pz*CELL+16;let near=false;
  for(let q=0,RL=routesNearBox(X-90,Z-90,X+90,Z+90);q<RL.length&&!near;q+=2){const R=RL[q];if(R.kind!=='country')continue;
    for(const T of truckStopOf(R))if(Math.hypot(T.cx+T.nx*29-X,T.cz+T.nz*29-Z)<82){near=true;break;}}
  if(!near)return;
  const P=plotInfo(px,pz),own=P.type==='truckstop'?P.b:null;
  const R=farSample('t'+px+','+pz+',',px,pz,lvl===0?4:8,(col,x,z,rx,rz)=>{const t=tsAt(x,z);if(!t)return false;
    if(own)for(const b of own)if(rx>=b.x0&&rx<b.x1&&rz>=b.z0&&rz<b.z1)return false;   // (the store: a box from the plan)
    truckStopColumn(_fsA,col,t,px,pz,rx,rz,0,0,x,z);});
  farSampleBoxes(SB,SG,px,pz,R,G+1.65,farGrassAt(X,Z));
}
// ---- a town plot's ground. Its streets (a box of their own under the pavement: with the world bent down the one floor
// under the whole ring lies hundreds of blocks under the town, and the streets showed the haze through the gaps), then
// one box of pavement whose top the shader fills in with the plot's own ground (FAR_FRAG's -10): a lawn round houses,
// a water tower, a station; tarmac at a garage, a filling station, a drive-through; a plaza's or a market's paving;
// bare earth on a building site; concrete anywhere else (world/generate.js). It was pavement everywhere, parks apart.
// And the streets that aren't: one joined to the plots either side is their back gardens or an alley (joinColumn),
// and one the place never built is open ground (stripOpen).
// One of a town's big sites is sampled instead, each plot its own part of it: its car parks, lawns, yards and lakes. ----
const FAR_LAWN=new Set(['park','homes','wtower','bell','mansion','nursery','trailers','rail','station','ramp','cemetery','court']),FAR_TARM=new Set(['garage','gas','fastfood','dealer']),FAR_PAVED=new Set(['plaza','metro','farmers']);
const FAR_PLAZA=new THREE.Color(topColor(SIDEWALK)).lerp(new THREE.Color(topColor(CONCRETE)),0.5),FAR_BARE=new THREE.Color(topColor(DIRT)).lerp(new THREE.Color(topColor(GRAVEL)),0.45);
function farTownGround(SB,SG,px,pz,P,sc,lvl){
  const X0=px*CELL,Z0=pz*CELL,S=superOf(px,pz);
  farBox(SG,X0,G+0.3,Z0,X0+CELL,G+0.4,Z0+CELL,FARC.street);
  if(sc){farBox(SG,X0+ROADW,G+0.4,Z0+ROADW,X0+CELL,G+0.97,Z0+CELL,FAR_SCORCH);return;}
  if(S){const PA=plotInfo(S.ax,S.az),ox=S.ax*CELL,oz=S.az*CELL,bare=S.kind==='stadium'||S.kind==='capitol';   // (their stands and dome are boxes already)
    const R=farSample('s'+px+','+pz+',',px,pz,lvl===0?4:16,(col,x,z)=>{const ux=x-ox,uz=z-oz;if(ux<ROADW||uz<ROADW)return false;
      for(const b of PA.b)if(ux>=b.x0&&ux<b.x1&&uz>=b.z0&&uz<b.z1)return CONCRETE;
      superColumn(_fsA,col,S,x,z,0,0);});
    farSampleBoxes(SB,SG,px,pz,bare?{g:R.g,r:[],lo:R.lo}:R,G+0.97,farGrassAt(X0+16,Z0+16));return;}
  const t=P.type,B=plotBounds(px,pz),c=FAR_LAWN.has(t)?farGrassAt(X0+16,Z0+16):FAR_TARM.has(t)?FAR_TARMAC:FAR_PAVED.has(t)?FAR_PLAZA:t==='camp'||t==='build'?FAR_BARE:FARC.con;
  farBox(SG,X0+ROADW,G+0.4,Z0+ROADW,X0+CELL,G+0.97,Z0+CELL,FARC.side);
  {const j=(SG.n-1)*4;SG.wn[j]=c.r;SG.wn[j+1]=c.g;SG.wn[j+2]=c.b;SG.wn[j+3]=-10-((B.x0<PL0?1:0)+(B.x1>PL1?2:0)+(B.z0<PL0?4:0)+(B.z1>PL1?8:0)+(c.grass?16:0))/32;}
  // (the street along its low-x edge, then along its low-z edge, then the corner where they meet)
  const jz0=jz(px,pz),jx0=jx(px,pz);
  if(jz0)farBox(SG,X0,G+0.4,Z0+ROADW,X0+ROADW,jz0==='yard'?G+0.97:G+0.5,Z0+CELL,jz0==='yard'?farGrassAt(X0+4,Z0+16):FAR_TARMAC);
  else if(!segOpen(px,pz,0))farBox(SG,X0,G+0.4,Z0+ROADW,X0+ROADW,G+0.97,Z0+CELL,farBio(px,pz).g);
  if(jx0)farBox(SG,X0+ROADW,G+0.4,Z0,X0+CELL,jx0==='yard'?G+0.97:G+0.5,Z0+ROADW,jx0==='yard'?farGrassAt(X0+16,Z0+4):FAR_TARMAC);
  else if(!segOpen(px,pz,1))farBox(SG,X0+ROADW,G+0.4,Z0,X0+CELL,G+0.97,Z0+ROADW,farBio(px,pz).g);
  if(!jSquare(px,pz))farBox(SG,X0,G+0.4,Z0,X0+ROADW,G+0.97,Z0+ROADW,farBio(px,pz).g);
  // (the near ring: its car park, a slab of tarmac on its ground)
  if(lvl===0&&P.lots)for(const L of P.lots)farBox(SG,X0+L.x0,G+0.5,Z0+L.z0,X0+L.x1,G+1.05,Z0+L.z1,FAR_TARMAC);
}
// the far ring: one box per town block, from the cheap per-block guesses (no plots worked out)
// (no buildings are worked out out here, so each block gets a typical look: one of the common wall materials, with the share
// of glowing windows and the roof colour the buildings nearer in have on average)
const FAR3_LOOKS=[BRICK,CONCRETE,SIDING,STUCCO,GLASS,PAINT_WHITE].map(b=>({wall:new THREE.Color(farSideCol(b)),glow:new THREE.Color(farSideCol(WIN_WARM)),f:0.25,top:new THREE.Color(0.44,0.33,0.28)}));
// (out here a town block is a few pixels across: one colour, what its streets, pavement and ground come to together, by
// the shares of the plot each takes (farTownGround's). A lawn's turns with the seasons as far as it's green)
const FAR_TAVG=new Map();
function farTownAvg(t,px,pz){
  const lawn=FAR_LAWN.has(t),g=lawn?farGrassAt(px*CELL+16,pz*CELL+16):null,k=t+':'+(g?g.getHex():0);let c=FAR_TAVG.get(k);if(c)return c;if(FAR_TAVG.size>2000)FAR_TAVG.clear();
  const lot=lawn?g:FAR_TARM.has(t)?FAR_TARMAC:FAR_PAVED.has(t)?FAR_PLAZA:t==='build'||t==='camp'?FAR_BARE:FARC.con,a=1-(CELL-ROADW)**2/CELL**2,l=PW*PW/CELL**2;
  c=farMixW([[FARC.side,1-a-l],[FARC.street,a],[lot,l]]);
  if(lawn)c.grass=true;FAR_TAVG.set(k,c);return c;}
function* farJobFar(SB,SG,act,ra,rb,L){
  if(TENV){const p0=act[0];farBox(SG,p0.pos.x-rb-128,G+0.3,p0.pos.z-rb-128,p0.pos.x+rb+128,G+0.4,p0.pos.z+rb+128,FARC.park);return;}
  {const p0=act[0];farBox(SG,p0.pos.x-rb-128,G+0.3,p0.pos.z-rb-128,p0.pos.x+rb+128,G+0.4,p0.pos.z+rb+128,FARC.park);farPlants(SG,FAR_BIO[BIO_GRASS].p);}   // (out here it's mostly fields)
  const seen=new Set(),C4=4*CELL,dmg=farDamaged();
  for(const p of act)for(let qx=Math.floor((p.pos.x-rb)/C4);qx<=Math.floor((p.pos.x+rb)/C4);qx++){yield;for(let qz=Math.floor((p.pos.z-rb)/C4);qz<=Math.floor((p.pos.z+rb)/C4);qz++){
    const k=qx*100003+qz;if(seen.has(k))continue;
    const d=Math.hypot(qx*C4+C4/2-p.pos.x,qz*C4+C4/2-p.pos.z);if(d>rb+C4||d<ra-C4)continue;seen.add(k);
    yield* farCached(L,k,SB,SG,qx,qz,farQuadFar,dmg);
  }}
}
function* farQuadFar(SB,SG,qx,qz,dmg){
    const C4=4*CELL;
    {const bi=biomeOfPlot(qx*4+2,qz*4+2);if(bi!==BIO_GRASS){const B=farBio(qx*4+2,qz*4+2);farBox(SG,qx*C4,G+0.31,qz*C4,qx*C4+C4,G+0.42,qz*C4+C4,B.g);farPlants(SG,B.p);}}   // (a biome's ground under the fields)
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const px=qx*4+i,pz=qz*4+j,X0=px*CELL,Z0=pz*CELL,sc=farScorched(X0+CELL/2,Z0+CELL/2);
      if(seaPlot(px,pz)){farSea(SG,px,pz,1);continue;}
      const ty=setType(px,pz);if(!ty){if(sc)farBox(SG,X0,G+0.45,Z0,X0+CELL,G+0.6,Z0+CELL,FAR_SCORCH);else if(turbineAt(px,pz))farTurbine(SB,px,pz,2.6);if(realmOf(px,pz)==='plains'){if(!sc)farTerrain(SG,px,pz,32,false);farPonds(SG,px,pz,16,false);farWoods(SG,px,pz,32,false);if(!sc)yield* farCountry(SB,SG,px,pz,2);}continue;}
      const t=baseType(px,pz);
      farBox(SG,X0,G+0.45,Z0,X0+CELL,G+0.97,Z0+CELL,sc?FAR_SCORCH:farTownAvg(t,px,pz));
      // (a plot where something's come down or been knocked about, or that a big blast reached: its real buildings, as
      // they've been left, rather than the guess)
      if(dmg.has(px+','+pz)||farBlastNear(px,pz)){if(!sc)yield* farPlotBuildings(SB,plotInfo(px,pz),px,pz);yield;continue;}
      if(hwRow(pz,px)){_fc.setHex(farSideCol(CONCRETE));farBox(SB,X0,HY_X-1,Z0-3,X0+CELL,HY_X+2,Z0+11,_fc);}
      if(hwCol(px,pz)){_fc.setHex(farSideCol(CONCRETE));farBox(SB,X0-3,HY_Z-1,Z0,X0+11,HY_Z+2,Z0+CELL,_fc);}
      const h=hash2(px*41+7,pz*37+3);let top=0,inset=0;
      if(t==='tower')top=30+h*60;else if(t==='mid')top=12+h*16;else if(t==='homes'){top=6+h*3;inset=3;}
      else if(t==='park'||t==='plaza')continue;else top=6+h*6;
      {const L=FAR3_LOOKS[Math.floor(hash2(px*13+1,pz*19+5)*FAR3_LOOKS.length)];farBox(SB,X0+PL0+inset,G+1,Z0+PL0+inset,X0+PL1-inset,G+1+top,Z0+PL1-inset,L.wall,L);}}
}
// a wind turbine in the distance: its tower, the nacelle, and the three blades held still (each a short run of boxes
// along the blade, since a box can't lean); k thickens it all the further off it is, so it still reads as a line
function farTurbine(SB,px,pz,k=1){
  const X=px*CELL,Z=pz*CELL,w=Math.max(1,0.9*k);_fc.setHex(0xf2f4f4);
  farBox(SB,X+16-w,G+1,Z+16-w,X+16+w,G+41,Z+16+w,_fc);                         // the tower
  farBox(SB,X+16-w,G+41,Z+13,X+16+w,G+43,Z+20,_fc);                             // the nacelle
  const cx=X+16,cy=G+42,cz=Z+12.6,N=6,L=18,t=0.35*k;
  for(let b=0;b<3;b++){const a=Math.PI/2+b*Math.PI*2/3,dx=Math.cos(a),dy=Math.sin(a);
    for(let s=0;s<N;s++){const t0=1+s*L/N,t1=t0+L/N,mx=cx+dx*(t0+t1)/2,my=cy+dy*(t0+t1)/2,hw=Math.abs(dx)*(t1-t0)/2+t,hh=Math.abs(dy)*(t1-t0)/2+t;
      farBox(SB,mx-hw,my-hh,cz-0.3*k,mx+hw,my+hh,cz+0.3*k,_fc);}}
}
// ---- the backdrop: the whole view, out to the horizon and well past it, as one box of ground per square of 64 blocks (128
// with a very long view): sea, a town's pavement with one box for its buildings, or the land in its biome's colour at the
// height it stands, greener where the woods are thick. It asks only the cheapest questions of the plan, so a build of
// it is quick, and it's built with a wide margin and well ahead of a fast player; its shader draws it only where the ring
// that should be there hasn't been built that far yet (FAR_BACK). So however fast you go, and when you've just arrived
// somewhere, there's land to the horizon at once, and the rings fill in over it as they catch up. ----
let farBackS=64;
function* farJobBack(SB,SG,act,ra,rb,L){
  if(TENV){const p0=act[0];farBox(SG,p0.pos.x-rb-128,G+0.3,p0.pos.z-rb-128,p0.pos.x+rb+128,G+0.4,p0.pos.z+rb+128,FARC.park);return;}
  const seen=new Set(),S=farBackS;
  for(const p of act)for(let qx=Math.floor((p.pos.x-rb)/S);qx<=Math.floor((p.pos.x+rb)/S);qx++){yield;for(let qz=Math.floor((p.pos.z-rb)/S);qz<=Math.floor((p.pos.z+rb)/S);qz++){
    const k=qx*100003+qz;if(seen.has(k))continue;
    if(Math.hypot(qx*S+S/2-p.pos.x,qz*S+S/2-p.pos.z)>rb+S)continue;seen.add(k);
    yield* farCached(L,k,SB,SG,qx,qz,farCellBack,S);
  }}
}
// (the ground and leaves there by the climate alone, as farBio's but without asking the plan whether the plot's open
// country: bare rock and snow go by the height instead)
function farBioClim(x,z){const i=biomeAt(x,z),F=FAR_BIO[i],B=BIOMES[i];if(i===BIO_I.alpine)return F;
  const L=bioTint(x,z,1),l=FAR_LEAF.clone();l.r*=L[0];l.g*=L[1];l.b*=L[2];
  if((B.top||GRASS)!==GRASS)return {g:F.g,l,p:F.p};
  const T=bioTint(x,z,0),g=FARC.park.clone();g.r*=T[0];g.g*=T[1];g.b*=T[2];g.grass=true;return {g,l,p:F.p};}
const farBackWood=new Map();   // (a ground colour with woods over it: one colour each, as farBox tells grass by the colour it's given)
function* farCellBack(SB,SG,qx,qz,S){
  const x0=qx*S,z0=qz*S,x=x0+S/2,z=z0+S/2,px=Math.floor(x/CELL),pz=Math.floor(z/CELL);
  if(farScorched(x,z)){farBox(SG,x0,G+0.4,z0,x0+S,G+1.6,z0+S,FAR_SCORCH);return;}
  const sp=seaPlot(px,pz);
  if(sp){farBox(SG,x0,G+0.4,z0,x0+S,G+0.95,z0+S,sp===2?FARC.deep:FARC.sea);return;}
  const ty=setType(px,pz);
  if(ty){
    // (by the kind of place alone: what each block is takes the place's streets, which the rings work out as they come)
    farBox(SG,x0,G+0.4,z0,x0+S,G+0.97,z0+S,FARC.side);
    const h=hash2(px*41+7,pz*37+3),top=ty==='city'?12+h*h*46:ty==='large'?9+h*14:ty==='small'?6+h*6:4+h*4;
    {const K=FAR3_LOOKS[Math.floor(hash2(px*13+1,pz*19+5)*FAR3_LOOKS.length)];farBox(SB,x0+8,G+1,z0+8,x0+S-8,G+1+top,z0+S-8,K.wall,K);}
    return;}
  const F=farBioClim(x,z),hN=reliefNat(x,z);
  if(hN<-0.9){farBox(SG,x0,G+0.4,z0,x0+S,G+1.6,z0+S,FARC.sea);return;}
  const wood=plainsCopse(x,z)>=0.45;climAt(x,z);
  const h=clBlend('r')<0.28&&WORLD_CFG.hill<=1.5?0:Math.round(hN),t=CLIM.t;let c=h>rlfSnow(t)?FAR_SNOW:h>rlfRock(t)?FAR_ROCK:F.g;
  if(wood&&c===F.g){const k=Math.round(c.r*63)*262144+Math.round(c.g*63)*4096+Math.round(c.b*63)*64+Math.round(F.l.g*63);let w=farBackWood.get(k);
    if(!w){if(farBackWood.size>4000)farBackWood.clear();w=c.clone().lerp(F.l,0.6);w.grass=c===FARC.park||!!c.grass;farBackWood.set(k,w);}c=w;}
  farBox(SG,x0,G+0.4,z0,x0+S,h<2?G+1.6:G+h+1,z0+S,c);if(c===F.g)farPlants(SG,F.p);
}
const LODS=[mkLod(24,farJobNear,true),mkLod(192,farJobMid,true),mkLod(384,farJobFar,false)];
LODS.push(mkLod(512,farJobBack,false,LODS.slice()));LODS[2].cell=4;
// (how far past its ring each is built at a walk, and how much further at most for a fast player)
const FAR_M=[64,64,128,1536],FAR_MX=[320,768,1536,2560],FAR_DUR=[1.5,3,6,6];   // (FAR_DUR: the longest build that's planned for; a ring slower than that can't keep up anyway, and reaching further only slows it more)
// the job's boxes go into the ring's meshes (grown if they need to be; only the boxes there are go to the graphics card),
// and the shaders are told where it was built and how far it reaches
function farCommit(L){
  for(const [F,S] of [[L.B,L.sb],[L.G,L.sg]]){
    if(S.n>F.cap)farGrow(F,Math.ceil(S.n*1.25/1024)*1024);
    F.m.instanceMatrix.array.set(S.mat.subarray(0,S.n*16));F.col.array.set(S.col.subarray(0,S.n*3));F.top.array.set(S.top.subarray(0,S.n*3));F.wn.array.set(S.wn.subarray(0,S.n*4));
    F.m.count=S.n;F.m.instanceMatrix.needsUpdate=true;F.col.needsUpdate=F.top.needsUpdate=F.wn.needsUpdate=true;
    for(const [a,w] of [[F.m.instanceMatrix,16],[F.col,3],[F.top,3],[F.wn,4]])if(a.updateRange){a.updateRange.offset=0;a.updateRange.count=S.n*w;}}
  const J=L.jc;
  if(J){L.cov.c.value.set(J.x0,J.z0,J.x1,J.z1);L.cov.r.value.set(J.ra,J.rb);L.bx=J.x0;L.bz=J.z0;L.bm=J.m;}else{L.cov.r.value.set(0,-1);L.bm=-1;}
  for(const [k,E] of L.cache)if(E.use<L.bn-1)L.cache.delete(k);
}
// (how far player one is from where a ring's shown build was made, as a share of what that build allows: over 1, the ring
// no longer covers its band and the backdrop shows through)
const farLag=(L,p)=>L.ring.value.y<=0?0:L.bm<0?9:Math.hypot(p.x-L.bx,p.z-L.bz)/Math.max(1,L.bm);   // (a ring with no band, the far one when the horizon's nearer than it starts, isn't behind)
const farBackOK=()=>{const B=LODS[3],a=players.find(q=>q.active);return !a||B.ring.value.y<=0||farLag(B,a.pos)<=1;};
let farDirty=true,farT=0,farClk=0;
const FAR_BUDGET=4,FAR_BUDGET_FAST=6,FAR_FAST=120;   // milliseconds a frame for building the far rings (out of the frame's one allowance, fbTake in core/setup.js: at least a millisecond and a half); and for a player going faster than FAR_FAST blocks a second (a jet flat out), who is over new country faster than 4 ms a frame can draw it
const FAR_BACK_MS=12; // (and for the backdrop while it doesn't reach the horizon, all of it whatever the frame's other jobs have taken: bare sky there is worse than a slow frame or two)
// (each player's speed over the ground, smoothed, from where they were last frame: a jump of a frame, being put somewhere, isn't speed)
const farVel=[];
function updateFar(dt){
  meshFadeTick(dt);
  if(meshedDirty){MESHED_TEX.needsUpdate=true;meshedDirty=false;}
  LEAFFALL_U.value=leafFall;
  const act=players.filter(q=>q.active);if(!act.length)return;
  {const a=act[0].pos,b=(act[1]||act[0]).pos;FAR_CAMP.value.set(a.x,a.z,b.x,b.z);}
  farClk+=dt;let spd=0,up=0,hc=1,air=false;
  act.forEach((q,n)=>{const V=farVel[n]||(farVel[n]={x:0,z:0,y:0,px:null,pz:0,py:0});if(   // (online there can be more than two)
      V.px!==null&&dt>0){const vx=(q.pos.x-V.px)/dt,vz=(q.pos.z-V.pz)/dt,vy=(q.pos.y-V.py)/dt;
      if(Math.hypot(vx,vz)>1500||Math.abs(vy)>1500){V.x=V.z=V.y=0;}else{const k=Math.min(1,dt*4);V.x+=(vx-V.x)*k;V.z+=(vz-V.z)*k;V.y+=(Math.max(-400,Math.min(400,vy))-V.y)*k;}}
    V.px=q.pos.x;V.pz=q.pos.z;V.py=q.pos.y;spd=Math.max(spd,Math.hypot(V.x,V.z));up=Math.max(up,V.y);
    hc=Math.max(hc,Math.max(q.pos.y+2,q.camera.position.y)-HORIZ_Y0);if(q.drv&&(q.drv.k==='plane'||q.drv.k==='mech'))air=true;});
  // How far anything can be seen, the world bent down (see farHid): the ground out to sqrt(h/k) from a camera h up, and
  // the tallest thing there could be for sqrt((H-HORIZ_Y0)/k) past that. hzP: the height a build is made for, the
  // highest camera's with room to climb (a quarter again and 24 blocks, and as far as it's climbing now carries it
  // over t seconds, twice over); a ring is built again once more than 0.6 of that room is used up (rose, below).
  // Anyone in a plane or a mech could be at its ceiling before a build's done (a jet stood on its tail climbs the whole
  // sky in a second, a mech boosts), so with one in use the builds are made for that height from the start (FAR_AIR_H).
  // (Not with the free camera, which goes where the players aren't.)
  const hk=CURVE_U.value>0&&!DT.freecam?CURVE_U.value:0,hzP=t=>Math.max(hc*1.25+24+up*t*2,air?FAR_AIR_H:0),hzR=h=>Math.sqrt(h/hk)+Math.sqrt((H-HORIZ_Y0)/hk);
  // where each ring starts and ends (it's nothing at all if you can't see past the full-detail city, or over the horizon
  // that far). A ring left with nothing but the last 64 blocks is dropped, and the one inside it carries on out to there:
  // a build reaches a long way past its band, and a whole ring's worth was being built for that sliver.
  const near=viewR*CS,R0=lodFar(),R=hk?Math.min(R0,hzR(hzP(12))):R0,on=R>near+8,b1=Math.min(R,near+480),b2=Math.min(R,b1+1600);
  const edges=on?[[0,b1],[b1,b2],[b2,R+64],[0,R+64]]:[[0,0],[0,0],[0,0],[0,0]];
  if(on&&b2>=R){edges[1][1]=R+64;edges[2]=[0,0];}
  if(on&&b1>=R){edges[0][1]=R+64;edges[1]=[0,0];}
  LODS.forEach((L,i)=>L.ring.value.set(edges[i][0],edges[i][1]));
  // start a ring's build when you've moved far enough from where its last was started, the settings change, or (nearer
  // rings) something has fallen down. A build under way is left to finish (stopped only when the settings change): started
  // again each time a fast player had moved on, none ever finished, and the ring was left behind for good. A fast player's
  // build is made ahead of them instead, round where they'll be halfway through the time it's shown (it's shown from when
  // it's done until the next is, each taking about as long as the last, L.dur), and reaches further out by as far as
  // they'll go meanwhile.
  farT-=dt;
  if(farT<=0||farDirty){farT=spd>40?0.1:0.25;
    const key=(Math.round(R0)*100+viewR)*64+Math.round(hk/0.00012)+(DT.freecam?32:0),nColl=Object.keys(collapses).length,p=act[0].pos,dirty=farDirty;farDirty=false;
    farBackS=R0>3200?128:64;LODS[3].cell=farBackS/CELL;
    LODS.forEach((L,i)=>{
      const [r0,r1]=edges[i];L.collT-=0.25;
      // (a building down or a crater: soon, the further rings less often; blocks knocked out: every few seconds at most.
      // The backdrop only shows a big blast's scorched ground)
      const cc=nColl!==L.coll||craters.length!==L.cr,dc=i<3&&destroyVer!==L.dv,collCh=(i<3?cc||dc:craters.length!==L.cr)&&L.collT<=0;
      const moved=Math.hypot(p.x-L.cx,p.z-L.cz)>L.step,reset=dirty||key!==L.key,rose=hk>0&&(hc>L.hcB+0.6*(L.hcP-L.hcB)||air&&L.hcP<FAR_AIR_H);
      if(!(reset||moved||collCh||rose))return;
      if(!on||r1<=r0){L.job=null;L.jc=null;L.sb.n=0;L.sg.n=0;farCommit(L);L.key=key;L.cx=p.x;L.cz=p.z;L.hcB=hc;L.hcP=hzP(12);return;}
      if(L.job&&!reset)return;
      // (the plots kept are no good after a change that isn't in the blocks smashed: a collapse, a crater, a blast still
      // going out, the settings, another world. The far ring, which keeps no count of the blocks, also after any damage)
      if(reset||cc||dc&&!L.sig||BB.jobs.length||seed!==L.seed||TENV!==L.tenv){L.ep++;L.seed=seed;L.tenv=TENV;}
      // built with a margin round its ring, so it still covers the ring as you move until the next build
      const du=Math.min(L.dur,FAR_DUR[i]),go=spd>30?spd*du:0,m=L.step+FAR_M[i]+Math.min(FAR_MX[i],go*0.75),lead=spd>30?du*1.5:0;
      const ctr=act.map((q,n)=>({pos:new THREE.Vector3(q.pos.x+farVel[n].x*lead,q.pos.y,q.pos.z+farVel[n].z*lead)})),c1=ctr[1]||ctr[0];
      L.hcB=hc;L.hcP=hzP(du);
      L.sb.n=0;L.sg.n=0;L.bn++;L.t0=farClk;L.jc={x0:ctr[0].pos.x,z0:ctr[0].pos.z,x1:c1.pos.x,z1:c1.pos.z,ra:Math.max(0,r0-m),rb:r1+m,m,hk,hg:hk?Math.sqrt(L.hcP/hk):0};
      L.job=L.mk(L.sb,L.sg,ctr,L.jc.ra,L.jc.rb,L);
      L.cx=p.x;L.cz=p.z;L.key=key;L.coll=nColl;L.cr=craters.length;L.dv=destroyVer;if(collCh)L.collT=cc?[0,4,8,2][i]:[3,6,12,0][i];
    });
  }
  // run the builds for a few milliseconds: the backdrop's first (it's quick, and the others are drawn over it), then the
  // rings nearest first, each with a share of the time so that none waits on another (the near ring, building one after
  // another for a fast player, would take it all), and what's left over to whichever still has work
  const t0=performance.now(),p0=act[0].pos,BUD=fbTake(spd>FAR_FAST?FAR_BUDGET_FAST:FAR_BUDGET,1.5,true),run=(L,ms)=>{while(L.job&&performance.now()-t0<ms){const r=L.job.next();if(r.done){L.job=null;L.dur=L.dur*0.5+(farClk-L.t0)*0.5;farCommit(L);}}};
  run(LODS[3],farLag(LODS[3],p0)>0.8?Math.max(BUD,fbTake(FAR_BACK_MS,FAR_BACK_MS,true)):BUD);
  {const tb=Math.min(BUD,performance.now()-t0),sw=farLag(LODS[1],p0)>1&&farLag(LODS[1],p0)>farLag(LODS[0],p0),A=LODS[sw?1:0],B=LODS[sw?0:1],hot=farLag(A,p0)>1;
   // (of the two nearer, the one further behind first; and while it no longer covers its band, the far ring, which the
   // backdrop stands in for best, gets less)
   run(A,tb+(BUD-tb)*(hot?0.55:0.45));run(B,tb+(BUD-tb)*(hot?0.82:0.75));run(LODS[2],BUD);run(A,BUD);run(B,BUD);}
  fbUsed(performance.now()-t0);
  // stretch the cloud deck to cover the whole view
  // (bent down, the decks must reach on round past the horizon, down to where the world's edge drops out of sight)
  {const s=Math.max(1,(lodFar()+120)/300),k=CURVE_U.value,act=players.filter(p=>p.active),cy=act.length?Math.max(...act.map(p=>p.camera.position.y)):G+8;
   const a=k>0?2*Math.sqrt(Math.max(1,cy-(G+1))*k):0;
   for(const L of cloudLayers){let half=300*s*L.D.size;
     if(k>0){const hc=Math.max(1,H+L.D.h-cy);half=Math.max(half,Math.min(20000,(a+Math.sqrt(a*a+4*k*hc))/(2*k)/0.7));}
     L.m.scale.set(half/300,half/300,1);}}
}
