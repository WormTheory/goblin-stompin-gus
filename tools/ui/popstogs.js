// Options, On screen: the Damage numbers and Health bars switches. Each defaults as it should (off), switches only
// itself and saves under its own key, survives a reload, and the old single switch (off) turns both off once.
// Controller up/down reaches each and A switches it; Enter and Space do on the keyboard. Screenshot of the section.
// Usage: python3 tools/build_ui.py game/index.html tools/ui/ui.html, then from tools/ui: node popstogs.js [shot.png]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
let bad=0;const check=(name,ok,s)=>{if(!ok)bad++;console.log((ok?'ok   ':'BAD  ')+name+'  '+JSON.stringify(s));};
const errs=[];
const open=async(ctx,pre,arg)=>{const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{const mk=()=>({index:0,id:'Xbox pad',connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0})),vibrationActuator:null});window.__pad=mk();
    Object.defineProperty(navigator,'getGamepads',{value:()=>[window.__pad]});});
  if(pre)await p.addInitScript(pre,arg);
  await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
  await p.goto('file://'+process.cwd()+'/ui.html');await p.waitForTimeout(1500);
  await p.evaluate(()=>document.getElementById('tabBtnDisplay').click());await p.waitForTimeout(300);return p;};
const st=p=>p.evaluate(()=>{const a=id=>document.getElementById(id).getAttribute('aria-checked');const L=k=>localStorage.getItem('goblin-stompin-gus-'+k);
  return{dmg:a('dmgPopTog'),hp:a('hpBarTog'),kDmg:L('pop-dmg'),kHp:L('hpBars'),old:L('pops'),gone:!document.getElementById('shoutTog')};});
const ctx=await b.newContext({viewport:{width:1200,height:950}});
let p=await open(ctx),s=await st(p);
check('defaults: both off, no Shouts switch',s.dmg==='false'&&s.hp==='false'&&s.gone,s);
await p.click('#dmgPopTog');s=await st(p);
check('Damage numbers click: only it on, saved alone',s.dmg==='true'&&s.hp==='false'&&s.kDmg==='1'&&s.kHp===null,s);
await p.click('#hpBarTog');s=await st(p);
check('Health bars click: health bars on too',s.dmg==='true'&&s.hp==='true'&&s.kHp==='1',s);
await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>document.getElementById('tabBtnDisplay').click());await p.waitForTimeout(300);s=await st(p);
check('kept over a reload',s.dmg==='true'&&s.hp==='true',s);
// controller: from Damage numbers, down to the next row and back up; A switches the one it's on
const press=async i=>{await p.evaluate(i=>{window.__pad.buttons[i].pressed=true;window.__pad.buttons[i].value=1;},i);await p.waitForTimeout(120);await p.evaluate(i=>{window.__pad.buttons[i].pressed=false;window.__pad.buttons[i].value=0;},i);await p.waitForTimeout(120);};
const cur=()=>p.evaluate(()=>document.activeElement&&document.activeElement.id);
await p.evaluate(()=>document.getElementById('dmgPopTog').focus());
const path=[await cur()];for(const [l,k] of [['down',13],['up',12]]){await press(k);path.push(l+'→'+await cur());}
check('pad round the switches',!path[1].endsWith('dmgPopTog')&&path[2].endsWith('dmgPopTog'),path);
await p.evaluate(()=>document.getElementById('hpBarTog').focus());await press(0);s=await st(p);
check('pad A switches Health bars off',s.hp==='false'&&s.dmg==='true',s);
await p.evaluate(()=>document.getElementById('dmgPopTog').focus());await p.keyboard.press('Enter');await p.waitForTimeout(150);s=await st(p);
check('Enter switches Damage numbers off',s.dmg==='false'&&s.kDmg==='0',s);
await p.keyboard.press('Enter');await p.waitForTimeout(150);s=await st(p);
check('Enter again switches it back on',s.dmg==='true'&&s.kDmg==='1',s);
await p.click('#hpBarTog');await p.waitForTimeout(100);
// the shot: the On screen section
if(process.argv[2]){const sec=await p.evaluateHandle(()=>document.getElementById('dmgPopTog').closest('.custom'));await sec.scrollIntoViewIfNeeded();await p.waitForTimeout(300);
  await sec.screenshot({path:process.argv[2]});console.log('shot '+process.argv[2]);}
await ctx.close();
// the old single switch, off: both off, the old key gone; on (or never set): the defaults
for(const [old,want] of [['0','false'],['1',null]]){
  const c2=await b.newContext({viewport:{width:1200,height:950}});
  p=await open(c2,o=>{if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('goblin-stompin-gus-pops',o);localStorage.setItem('goblin-stompin-gus-hpBars','1');}},old);
  s=await st(p);
  if(want)check('old switch off: both off',s.dmg==='false'&&s.hp==='false'&&s.old===null&&s.kDmg==='0'&&s.kHp==='0',s);
  else check('old switch on: numbers at their default, health bars as they were',s.dmg==='false'&&s.hp==='true',s);
  await p.reload();await p.waitForTimeout(1500);await p.evaluate(()=>document.getElementById('tabBtnDisplay').click());await p.waitForTimeout(300);
  const s2=await st(p);check('  ... and the same after a reload',s2.dmg===s.dmg&&s2.hp===s.hp,s2);
  await c2.close();}
console.log(errs.join('\n')||'no errors');console.log(bad?bad+' BAD':'all ok');await b.close();})();
