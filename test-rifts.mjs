import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const empty=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const neutral=Array.from({length:5},()=>({type:'none'}));
const all=g.CARDS.map(c=>c.id);
let s=g.initialSave();
assert.equal(g.RIFTS.length,6);
assert.equal(g.riftUnlocked(s,0),true);for(let i=1;i<6;i++)assert.equal(g.riftUnlocked(s,i),false);
assert.equal(g.startRiftBattle(s,1),null);assert.equal(g.startRiftBattle(s,-1),null);
s.cleared=[0,1,2];assert(g.riftUnlocked(s,1));assert(!g.riftUnlocked(s,2));
assert(!g.validRiftDeck(s,1,s.deck));assert(g.validRiftDeck(s,1,g.riftDeck(s,1)));
s.cleared=Array.from({length:36},(_,i)=>i);s.owned=g.normalizeSave({...s,owned:all}).owned;s.mastery=Object.fromEntries(all.map(id=>[id,36]));
assert(g.activateSlot(s,1));assert(g.saveDeck(s,g.recommendDeck(all,s.mastery),'luna'));
const before=JSON.stringify(s);
for(const t of g.RIFTS){
 assert(g.riftUnlocked(s,t.id));const deck=g.riftDeck(s,t.id),enemy=g.riftEnemyDeck(t.id);
 assert(g.validRiftDeck(s,t.id,deck));assert.equal(enemy.length,12);assert.equal(new Set(enemy).size,12);
 assert(enemy.every(id=>g.CARDS[id].rank<=t.cap&&g.CARDS[id].cost<=(t.rule.costCap??Infinity)));
 assert.equal(g.validRiftDeck(s,t.id,[...deck.slice(0,11),deck[0]]),false);
 assert.deepEqual(g.riftDeck(s,t.id),deck);
 const b=g.startRiftBattle(s,t.id,deck,t.leader,rng(3));assert.equal(b.mode,'rift');assert.equal(b.challenge,t.id);
 assert.deepEqual(b.mastery,[{},{}]);assert.equal(b.leaders[0],t.leader);assert.equal(b.leaders[1],t.foeLeader);
 assert.equal(g.laneCapacity(b),t.rule.capacity??2);assert.equal(b.energy,t.rule.mana??3);assert.equal(b.enemyEnergy,b.energy);
 assert.equal(g.placementLimit(b),t.rule.placements??1);assert.equal(g.placementLimit(b,1),g.placementLimit(b));
 assert.deepEqual([...b.enemyHand,...b.enemyDeck].sort((a,z)=>a-z),[...enemy].sort((a,z)=>a-z));
}
assert.equal(JSON.stringify(s),before);
// Legacy migration: independent clear record, only valid unlocked unique IDs.
const raw=JSON.parse(before);delete raw.riftCleared;delete raw.riftWins;
const migrated=g.normalizeSave(raw);assert.deepEqual(migrated.riftCleared,[]);assert.equal(migrated.riftWins,0);assert.deepEqual(migrated.slots,s.slots);assert.deepEqual(migrated.owned,s.owned);
assert.deepEqual(g.normalizeSave({...raw,riftCleared:[0,0,3,5,99,-1],riftWins:8}).riftCleared,[0,3,5]);
assert.deepEqual(g.normalizeSave({...raw,cleared:[],riftCleared:[0,1,5]}).riftCleared,[0]);
// Verify objectives against every possible control pattern, including ties.
let count=0;
for(let n=0;n<243;n++){
 let m=n,control=[];for(let l=0;l<5;l++){control.push(m%3-1);m=Math.floor(m/3);}
 let b=empty();for(let l=0;l<5;l++)if(control[l]!==-1)b[control[l]][l]=[9];
 for(let rule of [null,g.RIFTS[3].rule,g.RIFTS[4].rule]){
  const r=g.calculate(b,neutral,6,[{},{}],[],rule);
  assert.deepEqual(r.control,control);
  for(let side=0;side<2;side++){
   let expected=rule?.objective==='crown'?control.reduce((v,x,i)=>v+(x===side?(i===2?3:1):0),0):rule?.objective==='chain'?Math.max(...control.map((_,i)=>{let n=0;while(control[i+n]===side)n++;return n;})):control.filter(x=>x===side).length;
   assert.equal(r.metric[side],expected);assert.equal(r.qualified[side],expected>=(rule?.objective==='crown'?4:3));
  }
  assert(!(r.qualified[0]&&r.qualified[1]));assert.equal(g.battleOutcome(r),r.qualified[0]?'win':r.qualified[1]?'loss':'draw');count++;
 }
}
let a=empty();a[0][0]=[9];a[0][2]=[11];a[0][4]=[4];
assert.equal(g.battleOutcome(g.calculate(a,neutral,6,[{},{}],[],g.RIFTS[4].rule)),'draw');
assert.equal(g.battleOutcome(g.calculate(a,neutral,6,[{},{}],[],g.RIFTS[3].rule)),'win');
a=empty();a[0][0]=[5];a[0][2]=[11];a[0][4]=[27];let base=g.calculate(a,neutral,6),boost=g.calculate(a,neutral,6,[{},{}],[],g.RIFTS[5].rule);
assert.equal(base.combos[0].find(x=>x.element==='雷').total,6);
assert.equal(boost.combos[0].find(x=>x.element==='雷').total,12);
assert.deepEqual(boost.comboBonus[0].map(l=>l[0]??0),[4,0,4,0,4]);
// Single-slot rule: no second card, transfer, or accidental duplication.
let b=g.startRiftBattle(s,0,g.riftDeck(s,0),'leaf',rng(5));b.round=3;b.energy=5;b.enemyEnergy=5;b.board[0][0]=[9];b.hand=[2,24,3];
assert(!g.canQueue(b,2,0));assert.deepEqual(g.transferOptions(b,24,1),[]);assert(!g.queue(b,24,1,9));
assert(g.queue(b,24,1));assert(!g.queue(b,3,1));assert(g.queue(b,3,2));assert(g.withPending(b)[0].every(l=>l.length<=1));
g.undo(b,24);assert(g.queue(b,24,3));assert(g.queueOrder(b,0));assert.equal(g.battleReport(b,true).orderEffects[0],4);
const first=g.commit(b,rng(8));assert.equal(first.round,3);assert(b.board.every(side=>side.every(l=>l.length<=1)));
// First rewards, repeat rewards, achievements, no normal stage advancement.
const fixture=(id,which='win')=>{
 const battle=g.startRiftBattle(s,id,g.riftDeck(s,id),g.RIFTS[id].leader,rng(7));battle.board=empty();battle.terrain=neutral;battle.round=6;battle.finished=true;
 const lanes=id===3?[0,2]:[0,1,2];
 if(which!=='draw')for(let i=0;i<lanes.length;i++)battle.board[which==='win'?0:1][lanes[i]]=[g.START_DECK[i]];
 return battle;
};
const saved=[...s.deck],cleared=[...s.cleared];
let x=fixture(3),gold=s.gold;
assert.equal(g.settleBattle(s,x,'loss'),null);let out=g.settleBattle(s,x,'win');assert(out.first);assert.equal(out.gold,g.RIFTS[3].reward);assert.equal(s.riftWins,1);
assert(s.riftCleared.includes(3));assert.equal(g.settleBattle(s,x,'win'),null);assert(s.gold>=gold+out.gold);
out=g.settleBattle(s,fixture(3),'win');assert(!out.first);assert.equal(out.gold,60);assert.equal(s.riftCleared.length,1);
assert.equal(g.settleBattle(s,fixture(4,'draw'),'draw').gold,15);assert.equal(g.settleBattle(s,fixture(4,'loss'),'loss').gold,10);
for(let i of [0,1,2,4,5])assert(g.settleBattle(s,fixture(i),'win'));
assert.equal(s.riftCleared.length,6);assert(s.achievements.includes('rift6'));assert.deepEqual(s.deck,saved);assert.deepEqual(s.cleared,cleared);assert.deepEqual(g.normalizeSave(s),s);
// Full games across all variants and randomized starter/high-rank pools.
// Verify rules are obeyed by placement and AI probes, outcomes/logs and hidden-info invariance.
let rounds=0,log=[];
for(let t of g.RIFTS){
 let stats={win:0,draw:0,loss:0},boosts=0;
 for(let seed=0;seed<36;seed++){
  const rs=g.initialSave();rs.cleared=[...s.cleared];rs.owned=seed<4?[...rs.owned]:[...all];
  let d=g.riftDeck(rs,t.id);
  assert(g.validRiftDeck(rs,t.id,d));
  let match=g.startRiftBattle(rs,t.id,d,t.leader,rng(2100+seed+t.id*79));
  for(let round=1;round<=6;round++){
   const random=rng(8900+seed*31+round+t.id*191),capacity=g.laneCapacity(match),energy=match.energy;
   const mirror={...match,stage:8,board:[match.board[1],match.board[0]],mastery:[{},{}],orders:[match.orders[1],match.orders[0]],leaders:[match.leaders[1],match.leaders[0]],enemyHand:match.hand,enemyEnergy:match.energy};
   const playerPlan=g.chooseEnemy(mirror,random);assert(playerPlan.length<=g.placementLimit(match,0));
   const cpuBefore=g.chooseEnemy(match,rng(77));
   for(let p of playerPlan)assert(g.queue(match,p.id,p.lane,p.moveId??null));
   if(g.canOrder(match)&&round>=4){
    const planned=g.withPending(match);let best=null,score=-Infinity;
    for(let lane=0;lane<5;lane++){let p=g.calculate(planned,match.terrain,round,match.mastery,[{id:t.leader,lane,round},match.orders[1]],match.rules);let n=p.metric[0]*20-p.metric[1]*8+p.orderEffects[0];if(p.orderEffects[0]&&n>score){score=n;best=lane;}}
    if(best!==null)assert(g.queueOrder(match,best));
   }
   assert.deepEqual(g.chooseEnemy(match,rng(77)),cpuBefore);
   assert(match.pending.reduce((n,p)=>n+g.CARDS[p.id].cost,0)<=energy);
   for(let p of cpuBefore){assert(g.CARDS[p.id].rank<=t.cap);assert(g.CARDS[p.id].cost<=(t.rule.costCap??Infinity));}
   if(round===6)for(let probe of g.finalThreatScenarios(match)){assert(probe.length<=g.placementLimit(match));assert(probe.reduce((n,p)=>n+g.CARDS[p.id].cost,0)<=match.energy);if(capacity===1)assert(probe.every(p=>p.moveId==null));}
   const q=g.commit(match,random),lg=match.log.at(-1);rounds++;
   assert.deepEqual(lg.metric,q.report.metric);assert.deepEqual(lg.count,q.report.count);
   assert(lg.enemy.length<=g.placementLimit({...match,round},1));assert(lg.enemy.reduce((n,p)=>n+g.CARDS[p.id].cost,0)<=g.manaFor(match,round,1));
   for(let i=0;i<2;i++){
    assert(match.board[i].every(l=>l.length<=capacity));
    const cards=[...(i?match.enemyHand:match.hand),...(i?match.enemyDeck:match.deck),...match.board[i].flat()];
    assert.equal(cards.length,12);assert.equal(new Set(cards).size,12);
   }
   if(t.id===5&&q.report.combos.some(rows=>rows.some(x=>x.active)))boosts++;
   if(round<6){assert.equal(match.energy,g.manaFor(match,round+1));assert.equal(match.energy,match.enemyEnergy);}
   else{assert.equal(q.result,g.battleOutcome(q.report));assert(g.settleBattle(rs,match,q.result,rng(99)));stats[q.result]++;}
  }
 }
 log.push({id:t.id,name:t.name,...stats,boosts});
}
console.table(log);
console.log('PASS: 6 special rules, '+count+' exhaustive objective cases, capacity/transfer, symmetric mana/cost limits, doubled pacts, legacy saves and reward isolation, '+rounds+' complete simulated rounds.');
