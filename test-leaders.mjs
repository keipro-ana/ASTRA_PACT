import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const neutral=Array.from({length:5},()=>({type:'none'})),board=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const ord=(id,lane,round=3)=>({id,lane,round});
const calc=(a,o1=null,o2=null,round=3)=>g.calculate(a,neutral,round,[{},{}],[o1,o2]);
assert.equal(g.LEADERS.length,6);
assert.equal(new Set(g.LEADERS.map(x=>x.id)).size,6);
assert.equal(g.leaderInfo('__proto__'),null);
let a=board();a[0][2]=[0,1];a[1][2]=[9,11];
for(const [id,buff,ef] of [['serena',[2,2],4],['flare',[2,2],4],['leaf',[0,0],0],['raika',[2,0],2]]){
 const r=calc(a,ord(id,2));assert.deepEqual(r.leaderBonus[0][2],buff);assert.equal(r.orderEffects[0],ef);
 assert.equal(calc(a,ord(id,2),null,2).orderEffects[0],0);
 assert.equal(calc(a,ord(id,2,5),null,4).orderEffects[0],0);
 const rev=calc([a[1],a[0]],null,ord(id,2));assert.deepEqual(r.totals,[rev.totals[1],rev.totals[0]]);
}
a[0][2]=[0];assert.equal(calc(a,ord('leaf',2)).leaderBonus[0][2][0],4);
assert.equal(calc(a,ord('serena',2)).orderEffects[0],0);
a[0][1]=[2,3];a[0][3]=[5,6];assert.deepEqual(calc(a,ord('mio',2)).leaderBonus[0],[[],[1,1],[0],[1,1],[]]);
assert.equal(calc(a,ord('mio',2)).orderEffects[0],4);
assert.deepEqual(calc(a,ord('luna',2)).leaderBonus[1][2],[-2,-2]);
a[1][2]=[9,26];assert.equal(calc(a,ord('luna',2)).orderEffects[0],0);
a[0][2]=[25];assert.equal(calc(a,ord('luna',2)).orderEffects[0],4); // seal removes a ward
assert.equal(calc(a,ord('leaf',2)).leaderBonus[0][2][0],4);
a=board();a[0][0]=[2];a[0][1]=[8];a[0][2]=[24];let r=calc(a,ord('leaf',2));
assert.equal(r.comboBonus[0][2][0],2);assert.equal(r.leaderBonus[0][2][0],4);assert.equal(r.power[0][2][0],g.CARDS[24].power+6);
a=board();a[0][2]=[0,3];a[1][2]=[4,5];r=calc(a,ord('serena',2),ord('luna',2));
assert.deepEqual(r.leaderBonus[0][2],[0,0]);assert.deepEqual(r.orderEffects,[4,4]);
// Legacy save migration, per-slot draft, copy, and fixed leader in a gauntlet.
let s=g.normalizeSave({gold:523,owned:[...g.START_DECK,...g.GIFT_CARDS],deck:g.START_DECK,cleared:[0,1,2],wins:13});
assert.equal(s.gold,523);assert.equal(s.wins,13);assert.equal(g.activeLeader(s),'serena');assert(g.saveDeck(s,s.deck,'mio'));
assert(g.activateSlot(s,1));assert.equal(g.activeLeader(s),'mio');assert(g.saveDeck(s,s.deck,'luna'));assert(g.activateSlot(s,0));assert.equal(g.activeLeader(s),'mio');
assert.equal(g.saveDeck(s,s.deck,'invalid'),false);assert.equal(g.activeLeader(s),'mio');assert.deepEqual(g.normalizeSave(s),s);
const old=JSON.parse(JSON.stringify(s));delete old.slots[0].leader;assert.equal(g.activeLeader(g.normalizeSave(old)),'serena');
s.cleared=Array.from({length:36},(_,i)=>i);assert(g.startGauntlet(s,1));assert.equal(s.gauntletRun.leader,'mio');assert(g.saveDeck(s,s.deck,'raika'));assert.equal(g.nextGauntletBattle(s,rng(1)).leaders[0],'mio');assert.deepEqual(g.normalizeSave(s),s);
assert.equal(g.startNormalBattle(s,0,rng(2)).leaders[1],null);assert.equal(g.startNormalBattle(s,11,rng(2)).leaders[1],g.enemyLeaderFor(11));
assert.equal(g.startTrialBattle(s,0,s.deck,rng(2)).leaders[0],'raika');
assert.equal(g.startCounterBattle(s,0,rng(2)).leaders[0],'raika');
// Pending order predictions don't leak. Invalid lanes, early orders, cancel,
// replacement, simultaneous commit, no energy charge, and single use.
let b=g.newBattle(g.START_DECK,8,rng(10),{terrain:neutral,leaders:['leaf','luna']});
assert.equal(g.queueOrder(b,2),false);b.round=4;b.energy=6;b.enemyEnergy=6;b.board=[[[0],[],[1],[],[]],[[4],[],[5],[],[]]];b.hand=[2,3,6,7];b.enemyHand=[8,9,10,11];
let before=g.energyLeft(b);assert.equal(g.queueOrder(b,-1),false);assert.equal(g.queueOrder(b,5),false);assert(g.queueOrder(b,0));assert.equal(g.energyLeft(b),before);
assert.equal(g.battleReport(b,true).orderEffects[0],4);assert.equal(g.battleReport(b).orderEffects[0],0);
const p=g.chooseEnemy(b,rng(8)),o=g.chooseEnemyOrder(b,p);assert(g.queueOrder(b,2));b.pending=[{id:2,lane:1}];b.hand=[2,3,6,7];assert.deepEqual(g.chooseEnemy(b,rng(8)),p);assert.deepEqual(g.chooseEnemyOrder(b,p),o);
assert(g.cancelOrder(b));assert.equal(b.pendingOrder,null);assert(g.queueOrder(b,2));let out=g.commit(b,rng(8));assert.equal(b.orders[0].lane,2);assert.equal(b.orders[0].round,4);assert.equal(b.log.at(-1).orders[0].id,'leaf');assert.equal(b.pendingOrder,null);assert.equal(g.queueOrder(b,0),false);assert.equal(g.cancelOrder(b),false);
// Seeded complete matches: all leaders on both sides, across 36 stages.
// Simulate player placements using the same public-board planner; command
// selection is based on the projected board, not CPU hand or pending plans.
let rounds=0,issued=[0,0],results={win:0,draw:0,loss:0};
const all=g.CARDS.map(c=>c.id);
for(let stage=0;stage<36;stage++)for(let n=0;n<4;n++){
 const random=rng(1850+stage*11+n),owned=all.filter(id=>g.CARDS[id].rank<=g.STAGES[stage].rank);
 const deck=g.recommendDeck(owned,{}),own=g.LEADERS[(stage+n)%6].id,enemy=g.LEADERS[(stage+n+2)%6].id;
 const match=g.newBattle(deck,stage,random,{leaders:[own,enemy]});
 for(let round=1;round<=6;round++){
  const mirror={...match,stage:8,board:[match.board[1],match.board[0]],mastery:[match.mastery[1],match.mastery[0]],orders:[match.orders[1],match.orders[0]],leaders:[enemy,own],enemyHand:match.hand,enemyEnergy:match.energy};
  for(const act of g.chooseEnemy(mirror,random))assert(g.queue(match,act.id,act.lane,act.moveId??null));
  if(g.canOrder(match)&&round>=4){
   const projected=g.withPending(match);let best=-1,bestScore=-Infinity;
   for(let lane=0;lane<5;lane++){
    const rep=g.calculate(projected,match.terrain,round,match.mastery,[ord(own,lane,round),match.orders[1]]);
    let score=rep.count[0]*20-rep.count[1]*8+rep.orderEffects[0];
    if(rep.orderEffects[0]&&score>bestScore){best=lane;bestScore=score;}
   }
   if(best>=0)assert(g.queueOrder(match,best));
  }
  const q=g.commit(match,random),lg=match.log.at(-1);rounds++;
  assert.equal(q.round,round);assert.deepEqual(lg.count,q.report.count);assert.deepEqual(lg.orderEffects,q.report.orderEffects);
  for(let i=0;i<2;i++){
   if(lg.orders[i])issued[i]++;
   assert(match.log.filter(x=>x.orders[i]).length<=1);
   const cards=[...(i?match.enemyHand:match.hand),...(i?match.enemyDeck:match.deck),...match.board[i].flat()];
   assert.equal(cards.length,12);assert.equal(new Set(cards).size,12);assert(q.report.orderEffects[i]<=4);
  }
  const flipped=g.calculate([match.board[1],match.board[0]],match.terrain,round,[match.mastery[1],match.mastery[0]],[match.orders[1],match.orders[0]]);
  assert.deepEqual(q.report.totals,[flipped.totals[1],flipped.totals[0]]);
  if(q.result){results[q.result]++;assert.equal(round,6);assert.equal(g.queueOrder(match,0),false);}
 }
}
assert(issued[0]>100&&issued[1]>100);console.log('PASS: 6 orders, ward/seal, pact stacking, save migration and slot/gauntlet persistence, pending/undo, hidden-info invariance, '+rounds+' simulated rounds; issued '+issued.join('/'));console.log(results);
