import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const all=g.CARDS.map(c=>c.id);
const neutral=Array.from({length:5},()=>({type:'none'}));
const empty=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const completeSave=()=>g.normalizeSave({...g.initialSave(),owned:all,cleared:Array.from({length:36},(_,i)=>i),gold:700});
assert.equal(g.MISSIONS.length,24);assert.equal(new Set(g.MISSIONS.map(m=>m.id)).size,24);
for(const c of g.MISSION_CATEGORIES)assert.equal(g.MISSIONS.filter(m=>m.category===c.id).length,6);
assert(g.MISSIONS.every(m=>g.CARDS[m.avatar]&&m.target>=1&&m.reward>0));
// Migration is additive and does not retroactively award unknowable battle conditions.
let prev=completeSave();delete prev.missionProgress;delete prev.missionTracked;
prev.wins=83;prev.riftCleared=[0,1];prev.mastery={0:36};prev.gold=15203;
let s=g.normalizeSave(prev);assert.deepEqual(s.missionProgress,{});assert.equal(s.missionTracked,null);
for(const k of Object.keys(prev))assert.deepEqual(s[k],prev[k]);
let malformed=g.normalizeSave({...prev,missionProgress:{'t-order':100,'t-perfect':-1,'p-0':.9,'r-1':1,'bogus':11},missionTracked:'t-order'});
assert.deepEqual(malformed.missionProgress,{'t-order':3,'r-1':1});assert.equal(malformed.missionTracked,null);
assert(!g.trackMission(g.initialSave(),'r-1'));assert(!g.trackMission(s,'bad'));assert(g.trackMission(s,'t-order'));assert.equal(g.normalizeSave(s).missionTracked,'t-order');
assert(g.trackMission(s,null));assert.equal(s.missionTracked,null);
// Build positive, deterministic final board fixtures. Reports (including
// seal, ward, combo and nova indicators) come from the real combat engine.
function fixture(s,m){
 const b=m.kind==='rift'?g.startRiftBattle(s,m.key,g.riftDeck(s,m.key),g.RIFTS[m.key].leader,rng(7)):g.startNormalBattle(s,0,rng(7));
 assert(b);b.terrain=neutral;b.board=empty();b.mastery=[{},{}];b.orders=[null,null];b.finished=true;b.round=6;
 let own=[[9],[0],[1],[],[]],foe=empty()[1];
 switch(m.id){
  case't-order':b.orders=[{id:'leaf',lane:0,round:3},null];break;
  case't-shift':own=[[9,24],[0,33],[1],[],[]];break;
  case't-seal':own=[[9],[0],[1],[25],[]];foe[3]=[3,5];break;
  case't-ward':own=[[9],[35],[1],[],[]];break;
  case't-perfect':own=[[9],[0],[1],[8],[11]];break;
  case'p-0':own=[[26],[0],[9],[],[]];break;
  case'p-1':own=[[1],[10],[28],[],[]];foe=[[3],[6],[],[],[]];break;
  case'p-2':own=[[2],[8],[24],[],[]];break;
  case'p-3':own=[[3,6],[13],[9],[],[]];break;
  case'p-4':own=[[25],[4],[7],[],[]];foe[0]=[3];break;
  case'p-5':own=[[5],[],[27],[],[11]];break;
  case'n-0':own=[[108],[9],[1],[],[]];b.orders=[{id:'leaf',lane:1,round:3},null];break;
  case'n-1':own=[[109,3],[6],[9],[],[]];break;
  case'n-2':own=[[9],[],[110],[],[11]];foe[1]=[9];break;
  case'n-3':own=[[9],[111],[2],[],[]];break;
  case'n-4':own=[[112,8],[9],[1],[],[]];break;
  case'n-5':own=[[113],[9],[11],[],[]];foe=[[6],[10],[2],[3],[]];break;
  case'r-0':own=[[9],[0],[1],[8],[11]];break;
  case'r-1':own=[[3],[6],[10],[],[]];break;
  case'r-2':own=[[9],[11],[16],[18],[]];break;
  case'r-3':own=[[9],[],[11],[],[]];break;
  case'r-4':own=[[9],[0],[1],[8],[]];break;
  case'r-5':own=[[5],[],[27],[],[11]];break;
 }
 b.board=[own,foe];assert.equal(g.battleOutcome(g.calculate(b.board,b.terrain,6,b.mastery,b.orders,b.rules)),'win',m.id);
 b.log=Array.from({length:6},(_,i)=>{
  const round=i+1,board=m.id==='t-comeback'&&round<=4?[[[9],[],[],[],[]],empty()[1]]:b.board;
  const r=g.calculate(board,b.terrain,round,b.mastery,b.orders,b.rules);
  return {round,own:m.id==='t-shift'&&[3,4].includes(round)?[{id:round===3?24:33,lane:round-3,moveId:round===3?9:0}]:[],count:r.count,control:r.control,metric:r.metric,objective:r.objective,
   orderEffects:r.orderEffects,missionSealed:r.sealed[1].flat().filter(Boolean).length,missionProtected:board[0].reduce((n,l,i)=>n+(r.ward[0][i]?l.length:0),0),
   combos:r.combos.map(side=>side.filter(c=>c.active)),novas:board.map((side,s)=>side.flatMap((l,i)=>l.filter((id,j)=>r.novaActive[s][i][j])))};
 });
 return b;
}
// Every mission positively verified; also verify loss/invalid result/old log,
// progress cap, one reward only, automatic track removal, and save migration.
let tested=0;
for(const m of g.MISSIONS){
 const s=completeSave();
 assert(g.trackMission(s,m.id));
 // A mismatch is rejected before any change.
 const wrong=fixture(s,m),before=JSON.stringify(s);assert.equal(g.settleBattle(s,wrong,'loss',rng(2)),null);assert.equal(JSON.stringify(s),before);
 const incomplete=fixture(s,m);incomplete.log.pop();assert(g.missionCondition(m,g.missionEvidence(fixture(s,m),g.CARDS)));
 const noReward=g.settleBattle(s,incomplete,'win',rng(2));assert.equal(noReward.missions.gold,0);assert.equal(g.missionValue(s,m),0);
 // A full committed win moves this objective exactly one step.
 for(let n=1;n<=m.target;n++){
  const b=fixture(s,m),e=g.missionEvidence(b,g.CARDS);assert(e.full);assert(g.missionCondition(m,e),m.id);
  const gold=s.gold,r=g.settleBattle(s,b,'win',rng(3));assert(r);assert(r.missions.changes.some(z=>z.mission.id===m.id&&z.value===n&&z.done===(n===m.target)),m.id);
  assert.equal(s.gold-gold,r.gold+r.achievementGold+r.missions.gold);assert.equal(g.missionValue(s,m),n);
  const saved=JSON.stringify(s);assert.equal(g.settleBattle(s,b,'win'),null);assert.equal(JSON.stringify(s),saved);
  assert.deepEqual(g.normalizeSave(s),s);assert.equal(s.missionTracked,n===m.target?null:m.id);
 }
 const r=g.settleBattle(s,fixture(s,m),'win',rng(9));assert(!r.missions.changes.some(z=>z.mission.id===m.id));assert.equal(g.missionValue(s,m),m.target);
 assert(!g.trackMission(s,m.id));
 tested++;
}
// In-progress card placement and order predictions must never be counted.
// Enemy-only triggers never contribute to own missions.
s=completeSave();g.saveDeck(s,[...g.START_DECK.slice(1),108],'leaf');
let b=g.startNormalBattle(s,0,rng(5));b.round=3;b.hand=[108,24,3];b.energy=5;b.board=empty();assert(g.queue(b,108,1));assert(g.queueOrder(b,4));
assert(g.battleReport(b,true).novaActive[0][1][0]);assert(!g.missionCondition(g.missionInfo('n-0'),g.missionEvidence(b,g.CARDS)));assert(!g.missionCondition(g.missionInfo('t-order'),g.missionEvidence(b,g.CARDS)));
g.undo(b,108);assert(g.cancelOrder(b));assert.equal(g.settleBattle(s,b,'win'),null);
let fake={mode:'normal',challenge:null,board:empty(),log:[{round:1,own:[],orderEffects:[0,4],combos:[[],[{element:'雷'}]],novas:[[],[108]],missionProtected:0,missionSealed:0}]};
for(const id of ['t-order','p-5','n-0'])assert(!g.missionCondition(g.missionInfo(id),g.missionEvidence(fake,g.CARDS)));
for(let i=0;i<6;i++){let m=g.missionInfo('r-'+i),q=fixture(s,m);q.mode='normal';assert(!g.missionCondition(m,g.missionEvidence(q,g.CARDS)));}
for(const result of ['draw','loss']){
 const fresh=completeSave(),b=g.startNormalBattle(fresh,0,rng(3));b.board=empty();b.finished=true;b.round=6;b.terrain=neutral;
 if(result==='loss')b.board[1]=[[9],[8],[11],[],[]];
 b.log=Array.from({length:6},(_,i)=>({round:i+1,orderEffects:[4,0],own:[],combos:[[{element:'光'}],[]],novas:[[108],[]],missionSealed:2,missionProtected:3,count:[0,3],control:[1,1,1,-1,-1]}));
 const r=g.settleBattle(fresh,b,result);assert(r);assert.deepEqual(r.missions,{changes:[],completed:[],gold:0});assert.deepEqual(fresh.missionProgress,{});
}
// Real matches: independently recompute the actual protection, seal, nova
// and order indicators from each revealed board, and check audited settlement.
let rounds=0,games=0,rewards=0,win=0,loss=0,draw=0,changed=0,stats=[];
for(let mode of ['normal','rift']){
 let state=completeSave();
 for(let i=0;i<6;i++){
  const counts={win:0,draw:0,loss:0};
  for(let seed=0;seed<12;seed++){
   const random=rng(11000+i*300+seed+(mode==='rift'?10000:0)),rank=mode==='normal'?i*2+1:i+1;
   const p=g.CARDS.filter(c=>c.rank<=rank).map(c=>c.id);
   let d=mode==='normal'?g.recommendElementDeck(p,{},g.ELEMENT_PACTS[i].element):g.riftDeck(state,i);
   if(d.length!==12)d=g.recommendDeck(p);
   if(mode==='normal')assert(g.saveDeck(state,d,'leaf'));
   const b=mode==='normal'?g.startNormalBattle(state,i*6,random):g.startRiftBattle(state,i,d,g.RIFTS[i].leader,random);assert(b);
   for(let round=1;round<=6;round++){
    const mirror={...b,stage:Math.max(8,b.stage),board:[b.board[1],b.board[0]],mastery:[b.mastery[1],b.mastery[0]],orders:[b.orders[1],b.orders[0]],leaders:[b.leaders[1],b.leaders[0]],enemyHand:b.hand,enemyEnergy:b.energy};
    for(const p of g.chooseEnemy(mirror,random))assert(g.queue(b,p.id,p.lane,p.moveId??null));
    if(g.canOrder(b)&&round>=3){let best=-Infinity,lane=0;for(let l=0;l<5;l++){let r=g.calculate(g.withPending(b),b.terrain,round,b.mastery,[{id:b.leaders[0],lane:l,round},b.orders[1]],b.rules);let n=r.metric[0]*20-r.metric[1]*10+r.orderEffects[0];if(n>best){best=n;lane=l;}}assert(g.queueOrder(b,lane));}
    const before=g.missionEvidence(b,g.CARDS),out=g.commit(b,random),z=b.log.at(-1),r=out.report;rounds++;
    assert.equal(z.missionSealed,r.sealed[1].flat().filter(Boolean).length);
    assert.equal(z.missionProtected,b.board[0].reduce((n,l,i)=>n+(r.ward[0][i]?l.length:0),0));
    assert.equal(z.own.filter(p=>p.moveId!=null).length+before.transfers,g.missionEvidence(b,g.CARDS).transfers);
    if(round===6){
     const gold=state.gold,saved={...state.missionProgress},e=g.missionEvidence(b,g.CARDS),expected=g.MISSIONS.filter(m=>out.result==='win'&&!g.missionDone(state,m)&&g.missionUnlocked(state,m)&&g.missionCondition(m,e));
     const result=g.settleBattle(state,b,out.result,random);assert(result);counts[out.result]++;games++;
     assert.deepEqual(result.missions.changes.map(z=>z.mission.id),expected.map(m=>m.id));
     for(const m of expected)assert.equal(state.missionProgress[m.id],(saved[m.id]||0)+1);
     assert.equal(state.gold-gold,result.gold+result.achievementGold+result.missions.gold);
     rewards+=result.missions.gold;changed+=result.missions.changes.length;
     if(out.result==='win')win++;else if(out.result==='loss')loss++;else draw++;
     assert.deepEqual(g.normalizeSave(state),state);
    }
   }
  }
  stats.push({mode,id:i,...counts});
 }
}
assert(games===144&&rounds===864&&changed>0&&rewards>0);
console.table(stats);
console.log('PASS: '+tested+' mission fixtures, migration, round-only evidence, 3-win progress, duplicate/invalid/loss/draw isolation, '+games+' complete games / '+rounds+' rounds, '+changed+' advances, '+rewards+' mission gold. '+win+' wins / '+draw+' draws / '+loss+' losses.');
