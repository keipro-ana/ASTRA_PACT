import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
let s=g.initialSave();s.cleared=Array.from({length:36},(_,i)=>i);
const starter=[...s.owned],full=g.CARDS.map(c=>c.id);
for(const owned of [starter,full,...Array.from({length:12},(_,i)=>full.filter(id=>g.CARDS[id].rank<=i+1))]){
 for(let stage=0;stage<36;stage++){
  const d=g.recommendCounterDeck(owned,{},stage),a=g.deckAnalysis(d,stage);
  assert.equal(d.length,12);assert.equal(new Set(d).size,12);assert(d.every(id=>owned.includes(id)));
  assert.equal(a.cost.reduce((a,b)=>a+b),12);assert(a.low>=5);
  assert(a.cost.slice(0,3).reduce((a,b)=>a+b)>=9);
  assert(a.counters.every(id=>a.profile.effects.includes(g.CARDS[id].effect)));
  assert.deepEqual(d,g.recommendCounterDeck(owned,{},stage));
 }
}
assert(new Set(g.TACTICS.slice(0,9).map((_,i)=>g.recommendCounterDeck(full,{},i).slice().sort((a,b)=>a-b).join(','))).size>=5);
assert.equal(g.startCounterBattle(g.initialSave(),1),null);
assert.equal(g.startCounterBattle(s,-1),null);
for(let stage=0;stage<36;stage++){
 let copy=JSON.stringify(s),b=g.startCounterBattle(s,stage,rng(10));
 assert.equal(JSON.stringify(s),copy);assert(b.counterDeck);
 assert.deepEqual([...b.hand,...b.deck].sort((a,b)=>a-b),g.recommendCounterDeck(s.owned,s.mastery,stage).sort((a,b)=>a-b));
 assert.equal(b.mode,'normal');assert.deepEqual(g.normalizeSave(s),s);
}
const neutral=Array.from({length:5},()=>({type:'none'}));
const b=g.newBattle(g.START_DECK,8,rng(5));b.round=6;b.energy=8;b.enemyEnergy=8;b.terrain=neutral;
b.board=[[ [9],[0],[11],[3,6],[] ],[[18],[19],[21],[],[23]]];b.enemyHand=[22,32,33,35];
const before=JSON.stringify(b),probes=g.finalThreatScenarios(b),plan=g.chooseEnemy(b,rng(100));
assert.equal(JSON.stringify(b),before);
assert(probes.length>1);
for(const reply of probes){
 assert(reply.length<=2);
 assert(reply.reduce((n,p)=>n+g.CARDS[p.id].cost,0)<=8);
 assert(reply.every(p=>!b.board[0].flat().includes(p.id)));
 assert.equal(new Set(reply.map(p=>p.id)).size,reply.length);
}
b.hand=[24,25,26];b.deck=[10];b.pending=[{id:25,lane:4}];b.mastery[0]={24:3,25:3,26:3};
assert.deepEqual(g.finalThreatScenarios(b),probes);assert.deepEqual(g.chooseEnemy(b,rng(100)),plan);
assert.deepEqual(g.finalThreatScenarios({...b,board:[[[0,1],[2,3],[4,5],[6,7],[8,9]],b.board[1]]}),[[]]);
// In a complete match, the log stores actual committed control and not the next round's forecast.
let rounds=0;
for(let stage=0;stage<36;stage++){
 let gme=g.startCounterBattle(s,stage,rng(500+stage));
 for(let r=1;r<=6;r++){
  const mirror={...gme,stage:8,board:[gme.board[1],gme.board[0]],mastery:[gme.mastery[1],gme.mastery[0]],enemyHand:gme.hand,enemyEnergy:gme.energy};
  for(const p of g.chooseEnemy(mirror,rng(r)))assert(g.queue(gme,p.id,p.lane,p.moveId??null));
  let out=g.commit(gme,rng(100+r)),last=gme.log.at(-1);
  assert.equal(last.round,r);assert.deepEqual(last.totals,out.report.totals);assert.deepEqual(last.control,out.report.control);
  assert.deepEqual(last.count,out.report.count);assert.equal(last.control.length,5);
  rounds++;
 }
}
console.log('PASS: 504 owned/rank/style deck combinations, 36 temporary battles, hidden-card invariance, legal threat probes, '+rounds+' logged battle rounds.');
