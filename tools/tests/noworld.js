// The game opens on the title screen with no world built: nothing's generated till Play, which builds it behind the
// loading screen (worldLoad, core/new-city.js) and then starts. Quit to title and Play again carries straight on.
// (GSG_NOWORLD: the tests' stand-in three.js can't draw the title's own backdrop, which would otherwise build the city
// at once, as it does for a page with no WebGL.)
global.GSG_NOWORLD=true;
const {T,E,run,step,els,errs}=require('./harness.js')();
const fails=[];const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m);};
// (the frames the loading screen waits for, run by hand)
let rq=[];global.requestAnimationFrame=f=>{if(f!==T.frame)rq.push(f);};const flush=()=>{for(let i=0;i<4&&rq.length;i++){const q=rq;rq=[];for(const f of q)f(performance.now());}};
step(30);
ok(!T.worldOn,'launch: no world built');
ok(T.chunks.size===0,'launch: no chunks made ('+T.chunks.size+')');
ok(!T.P1.active,'launch: nobody placed yet');
ok(T.atTitle&&T.menuOpen,'launch: on the title screen');
for(const f of els.play.L.click)f();
ok(!T.worldOn&&T.atTitle,'Play: waits for the loading screen to be drawn');
flush();
ok(T.worldOn,'Play: world built');
ok(T.chunks.size>0,'Play: chunks made ('+T.chunks.size+')');
ok(!T.atTitle&&!T.menuOpen&&T.playing,'Play: playing');
ok(T.P1.active&&Number.isFinite(T.P1.pos.y)&&T.P1.pos.y>0,'Play: Gus placed at y '+T.P1.pos.y.toFixed(1));
run(2);
const n=T.chunks.size;
E('toTitle')();step(10);
ok(T.atTitle,'Quit to title');
for(const f of els.play.L.click)f();
ok(!T.atTitle&&T.playing&&T.worldBusy===null,'Play again: straight back in, nothing rebuilt');
run(1);
ok(T.chunks.size>=n,'the city kept ('+T.chunks.size+' chunks)');
console.log('errors '+errs.length);for(const e of errs.slice(0,5))console.log('  '+e.slice(0,300));
const pass=!fails.length&&!errs.length;
console.log(pass?'noworld: passed':'noworld: FAILED');
process.exit(pass?0:1);
