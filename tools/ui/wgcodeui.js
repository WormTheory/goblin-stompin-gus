// World codes in a real browser (serving game/ itself): the World Generator's Spawn picked on its map and Copy settings,
// then the game's New world with that code pasted (by its Paste settings button, from the clipboard), and the world it
// makes: the seed, the settings and Gus where the spawn was. Screenshots to shotDir if given.
// node wgcodeui.js [shotDir]   (from tools/ui)
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
const out=process.argv[2],port=18000+Math.floor(Math.random()*900),origin='http://127.0.0.1:'+port;
const srv=spawn('python',['-m','http.server',String(port),'--bind','127.0.0.1','--directory',path.join(__dirname,'..','..','game')],{stdio:'ignore'});
let bad=0;const ok=(c,t)=>{if(!c)bad++;console.log((c?'  ok   ':'  BAD  ')+t);};
(async()=>{await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch();const errs=[];
  const ctx=await b.newContext({viewport:{width:1400,height:900}});await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  const settle=async()=>{await p.waitForFunction(()=>document.getElementById('msg').hidden,null,{timeout:300000,polling:50});
    for(;;){await p.waitForTimeout(150);if(await p.evaluate(()=>document.getElementById('busy').hidden)){await p.waitForTimeout(500);if(await p.evaluate(()=>document.getElementById('busy').hidden))return;}}};
  // ---- the World Generator: a seed, a setting or two, a spawn picked on the map ----
  await p.goto(origin+'/WorldGen/?seed=4242&land=0.5&towns=0.6');await settle();
  ok(await p.evaluate(()=>!document.getElementById('copyCfg').disabled),'Copy settings ready');
  await p.evaluate(()=>{document.getElementById('spawnbox').open=true;});
  await p.click('#spPick');
  const cvb=await p.locator('#map').boundingBox(),X=cvb.width*0.62,Y=cvb.height*0.38;
  await p.mouse.click(X,Y);await p.waitForTimeout(200);
  const sp=await p.evaluate(()=>[document.getElementById('spX').value,document.getElementById('spZ').value].map(Number));
  ok(sp.every(Number.isFinite)&&(sp[0]||sp[1]),'spawn picked on the map: '+sp);
  ok(await p.evaluate(()=>document.getElementById('spPick').getAttribute('aria-pressed')==='false'),'Pick turns itself off');
  ok(/spawn=/.test(await p.evaluate(()=>location.search)),'spawn in the address');
  await p.click('#copyCfg');await p.waitForTimeout(300);
  const code=await p.evaluate(()=>navigator.clipboard.readText());
  ok(/^GSG-WG1:[A-Za-z0-9_-]+$/.test(code),'copied: '+code.slice(0,40)+'… ('+code.length+')');
  if(out){await p.screenshot({path:out+'/wg_copy_spawn.png'});await p.locator('#spawnbox').scrollIntoViewIfNeeded();await p.locator('#panel').screenshot({path:out+'/wg_spawn_box.png'});}
  // (the clipboard refused: the code is shown selected instead)
  await p.evaluate(()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('no'));});await p.click('#copyCfg');await p.waitForTimeout(200);
  ok(await p.evaluate(c=>{const o=document.getElementById('cfgOut');return !o.hidden&&o.value===c&&document.activeElement===o;},code),'clipboard refused: the code shown, selected');
  if(out)await p.locator('#panel').screenshot({path:out+'/wg_copy_fallback.png'});
  // ---- the game's New world ----
  await p.addInitScript(()=>{window.GSG_TEST=true;});
  await p.goto(origin+'/');await p.waitForTimeout(2500);
  await p.click('#play');await p.waitForTimeout(200);await p.click('#newWorld');await p.waitForTimeout(200);
  await p.evaluate(c=>navigator.clipboard.writeText(c),code);
  await p.click('#nwPaste');await p.waitForTimeout(300);
  const st=await p.evaluate(()=>({seed:document.getElementById('nwSeed').value,msg:document.getElementById('nwCodeMsg').textContent,box:document.getElementById('nwCode').value.length}));
  ok(st.seed==='4242'&&/Spawn/.test(st.msg),'Paste settings: seed '+st.seed+', "'+st.msg+'"');
  if(out)await p.locator('#confirm').screenshot({path:out+'/nw_paste.png'});
  await p.fill('#nwCode','GSG-WG1:nonsense');await p.waitForTimeout(100);
  const em=await p.evaluate(()=>document.getElementById('nwCodeMsg').textContent);ok(/Garbled/.test(em),'a bad code says "'+em+'"');
  if(out)await p.locator('#confirm').screenshot({path:out+'/nw_paste_bad.png'});
  await p.fill('#nwCode',code);await p.waitForTimeout(100);
  await Promise.all([p.waitForEvent('load',{timeout:60000}).catch(()=>null),p.click('#confirmYes')]);
  await p.waitForFunction(()=>window.__gsg&&window.__gsg('chunks.size')>20,null,{timeout:120000,polling:200}).catch(()=>{});
  await p.waitForTimeout(3000);
  ok(await p.evaluate(()=>!window.__gsg('menuOpen')),"New world's Play: straight into the game");
  const w=await p.evaluate(()=>{const E=window.__gsg;return {seed:E('seed'),land:E('WORLD_CFG.land'),towns:E('WORLD_CFG.towns'),sp:E('spawnAt'),x:E('players[0].pos.x'),z:E('players[0].pos.z'),y:E('players[0].pos.y')};});
  console.log('  the new world',JSON.stringify(w));
  ok(w.seed===4242&&w.land===0.5&&w.towns===0.6,'seed and settings as copied');
  ok(w.sp&&w.sp[0]===sp[0]&&w.sp[1]===sp[1]&&Math.hypot(w.x-sp[0]-.5,w.z-sp[1]-.5)<8,'Gus at the spawn');
  if(out)await p.screenshot({path:out+'/game_at_spawn.png'});
  console.log('page errors:',errs.length?errs.slice(0,5).join(' || '):'none');ok(!errs.filter(e=>!/RTCPeerConnection|WebGL|GPU/i.test(e)).length,'no errors');
  await b.close();srv.kill();console.log(bad?bad+' BAD':'all ok');process.exit(bad?1:0);
})().catch(e=>{console.error(e);srv.kill();process.exit(1);});
