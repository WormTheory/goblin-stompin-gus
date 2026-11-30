// The obituary's lines: every death cause read with nobody, a player, an NPC with a job, and the dead one themselves to blame
// (obitText), and real deaths for each character you can play: a goblin nuked by them, one killed in their turn, them
// killed by a goblin's blade, by their own blast, by a fall. Checks the killer is who's being played now (Grizzle's
// kills were put down to "Gertie": a player's own .name is their hippo's skin) and that nothing reads "by X by Y".
const {T,E,run,els,pads,errs}=require('./harness.js')();
const ok=[];const chk=(n,v,x)=>{ok.push(!!v);console.log(n,v?'ok':'BAD',x===undefined?'':x);};
for(const f of els.play.L.click)f();pads.length=0;run(1);
for(const c of T.cars){c.alive=false;c.respawnT=1e9;}
// ---- every cause, as each kind of killer makes it read ----
const W=T.WEAPONS,CAUSES=new Set(['Killed by a hippo','Flattened by a hippo','Stomped flat','Trampled','Bitten','Uppercut','Ground-pounded',
  'Landed on from a great height','Kicked through a wall','Bowled over','Bowled over by a rolling hippo','Blasted aside by a blast-dashing hippo',
  'Blasted aside by a flying hippo','Rammed by a flying hippo','Flattened by a blast long jump','Caught in a blast long jump','Skewered by a ground spike',
  'Fell to death','Fell from a great height','Burned to death','Burned in the wreckage','Crushed by falling debris','Flattened by a toppling building',
  'Buried under rubble','Killed when their car exploded','Caught in a car explosion','Blown up in a gas explosion','Blown up at the gas station',
  'Run over','Run down','Hit by traffic','Hit by a train','Hit by a boat','Hit by a plane','Run over by a tank','Blown up with a boat','Blown up with a plane',
  'Blown up with a train','Flattened by a falling plane','Crushed by a falling balloon','Flattened by a sandbag','Speared by a forklift','Ploughed under',
  'Mown down','Minced by a helicopter rotor','Trampled by a Mobile Gear','Flattened by a Mobile Gear landing','Blown up with a Mobile Gear',
  'Flattened by a turbine blade','Clubbed off a wall','Vaporised in a nuclear blast',"Shelled by a goblin's warship",'Blown up by a goblin in a tank',
  'Blown up by a goblin in a helicopter',"Blown up by a fighter jet's missile","Blasted by a Mobile Gear's cannon","Blown up by a Mobile Gear's rocket",
  "Buried by a Mobile Gear's lobber",'Blown up by a RAM missile','Died']);
for(const k in W){const P=W[k].player;if(P){if(P.cause)CAUSES.add(P.cause);if(P.pvp)CAUSES.add(P.pvp);}}
const KILLERS=[['',null],['Grizzle',null],['Snik Mudwhistle (guard)',null],['','his'],['','her']];
const AGENT=/\bby (a|an|another) ([\w-]+ )*?(goblin|hippo)\b/,bys=s=>(s.match(/\bby\b/g)||[]).length;
let bad=[];
for(const C of CAUSES){const row=[];
  for(const [k,self] of KILLERS){const s=T.obitText({cause:C,killer:k,self:self||undefined});row.push(s);
    const named=k||self;
    if(named&&AGENT.test(s))bad.push('agent left in: '+s);
    if(named&&bys(s.replace(', fired by',''))>Math.max(1,bys(C)))bad.push('by twice: '+s);
    if(k&&!s.includes(k.replace(/ \(.*/,'')))bad.push('killer missing: '+s);
    if(k.includes('(')&&!/\(guard\)$/.test(s))bad.push('job not at the end: '+s);
    if(self&&!/himself|herself|his own|her own/.test(s))bad.push('self not said: '+s);}
  console.log('  '+row.join('  |  '));}
chk('every cause reads as one sentence with any killer ('+CAUSES.size+' causes)',!bad.length,bad.slice(0,6).join(' / '));
chk('the reported line is fixed',T.obitText({cause:'Nuked by a goblin',killer:'Grizzle'})==='Nuked by Grizzle');
chk("a goblin's weapon becomes the killer's",T.obitText({cause:"Blown up by a goblin's grenade",killer:'Gus'})==="Blown up by Gus's grenade");
// ---- real deaths, for each character ----
const top=()=>T.obitList()[0],topH=()=>T.obitList().find(o=>o.hippo);
const fresh=g=>{for(let i=0;i<40&&!T.spawnGoblin(g,true);i++);g.state='chase';g.hp=4;g.homeV=null;g.cultist=false;return g;};
for(const c of ['gus','gertie','gnash','grizzle']){
  T.setChar(c,true);const p=T.players[0],nm=T.charName(p),pr=!p.gob&&p.who?'her':'his';
  const live=()=>{p.state='walk';p.hp=20;p.dodge=null;p.drv=null;T.DT.invuln=false;};live();
  console.log('--',c,'plays as',nm,'(p.name '+p.name+')');
  chk(c+': the character is who was picked',nm.toLowerCase()===c);
  const g=fresh(T.goblins[0]);g.pos.set(p.pos.x+40,p.pos.y,p.pos.z);
  T.foeBoom(g.pos.x,g.pos.y,g.pos.z,3,20,W.nuke.player.cause,T.pvpBy(p));
  chk(c+': a goblin in their nuke is theirs',g.state==='dead'&&top().killer===nm&&T.obitText(top())==='Nuked by '+nm,T.obitText(top()));
  const g2=fresh(T.goblins[1]);g2.pos.set(p.pos.x-40,p.pos.y,p.pos.z);
  T.withHitBy(p,()=>T.damageGoblin(g2,99,g2.pos.clone(),null,'Trampled'));
  chk(c+': a goblin killed in their turn is theirs',top().killer===nm&&T.obitText(top())==='Trampled by '+nm,T.obitText(top()));
  live();const g3=fresh(T.goblins[2]);
  T.damagePlayer(p,99,null,null,'Stabbed by a goblin',g3.id);
  const want='Stabbed by '+g3.id.name+(g3.id.occ?' ('+g3.id.occ.toLowerCase()+')':'');
  chk(c+": killed by a goblin's blade",top().hippo&&top().name===nm&&T.obitText(top())===want,T.obitText(top()));
  live();T.foeBoom(p.pos.x,p.pos.y+1,p.pos.z,3,99,W.grenade.player.cause,T.pvpBy(p));
  chk(c+': their own grenade',topH().name===nm&&T.obitText(topH())==='Blown up by '+pr+' own grenade',T.obitText(topH()));
  live();T.foeBoom(p.pos.x,p.pos.y+1,p.pos.z,3,99,W.nuke.player.cause,T.pvpBy(p));
  chk(c+': their own nuke',T.obitText(topH())==='Nuked by '+(pr==='her'?'herself':'himself'),T.obitText(topH()));
  live();T.damagePlayer(p,99,null,null,'Fell from a great height');
  chk(c+': a fall, nobody to blame',T.obitText(top())==='Fell from a great height');
  live();
}
// (a goblin with nobody at the wheel to blame: a train stands alone, a driverless car is a traffic accident)
{const g=fresh(T.goblins[3]);T.damageGoblin(g,99,g.pos.clone(),null,'Hit by a train',T.ACCIDENT);chk('hit by a train: no traffic accident',T.obitText(top())==='Hit by a train',T.obitText(top()));
 const g2=fresh(T.goblins[4]);T.damageGoblin(g2,99,g2.pos.clone(),null,'Run over',T.ACCIDENT);chk('a driverless car is',T.obitText(top())==='Run over in a traffic accident',T.obitText(top()));}
console.log('errors',errs.length,errs.slice(0,4));
const pass=ok.every(Boolean)&&!errs.length;console.log(pass?'all ok':'FAILED');process.exit(pass?0:1);
