import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const board=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const terrain=Array.from({length:5},()=>({type:'none'}));
const order={id:'leaf',lane:4,round:3};
const calc=(b,round=3,orders=[],rules=null)=>g.calculate(b,terrain,round,[{},{}],orders,rules);
const check=(b,id,l,expected,active,round=3,orders=[],rules=null)=>{
 const r=calc(b,round,orders,rules),j=b[0][l].indexOf(id);
 assert.equal(r.power[0][l][j],expected,'strength '+id);
 assert.equal(r.novaActive[0][l][j],active,'activity '+id);
 const flip=calc([b[1],b[0]],round,[orders[1],orders[0]],rules);
 assert.deepEqual(r.power,[flip.power[1],flip.power[0]]);
 assert.deepEqual(r.novaActive,[flip.novaActive[1],flip.novaActive[0]]);
 return r;
};
assert.equal(g.CARDS.length,120);
assert.deepEqual(g.NOVA_CARDS.map(c=>c.id),Array.from({length:12},(_,i)=>108+i));
assert.deepEqual(g.NOVA_CARDS.map(c=>c.rank),Array.from({length:12},(_,i)=>i+1));
assert.equal(new Set(g.NOVA_CARDS.map(c=>c.effect)).size,6);
assert.equal(new Set(g.NOVA_CARDS.map(c=>c.name)).size,12);
for(let id=108;id<120;id++){
 const c=g.CARDS[id],base=c.power,a=c.amount;let b=board();
 if(c.effect==='rally'){
  b[0][1]=[id];check(b,id,1,base,false);
  check(b,id,1,base,false,2,[order]);
  check(b,id,1,base+a,true,3,[order]);
  check(b,id,1,base,false,3,[null,order]);
  b[1][1]=[25];check(b,id,1,base,false,3,[order]);
 }
 if(c.effect==='pactBond'){
  if(c.element==='森'){b[0][0]=[id,3];check(b,id,0,base,false);b[0][2]=[6];}
  else {b[0][0]=[id];b[0][1]=[24];check(b,id,0,base,false);b[0][2]=[8];}
  check(b,id,0,base+2+a,true);
  check(b,id,0,base+4+a,true,3,[],{pactMultiplier:2});
  b[1][0]=[25];check(b,id,0,base+2,false);
 }
 if(c.effect==='overwatch'){
  b[0][2]=[id];b[1][1]=[9,1];b[1][3]=[11];
  b[1][2]=[23]; // not targeted by adjacent-only effect; allBuff adds 2 elsewhere.
  let r=calc(b);
  assert(r.novaActive[0][2][0]);assert.equal(r.power[1][1][0],9+2-a+1);assert.equal(r.power[1][3][0],7+2-a);
  // compare against sealed source; global supports are otherwise unchanged.
  b[1][2]=[23,25];const off=calc(b);assert(!off.novaActive[0][2][0]);
  assert.equal(off.power[1][1][0]-r.power[1][1][0],a);
  b[1][2]=[35];r=calc(b);assert(!r.novaActive[0][2][0]);assert.equal(r.power[1][1][0],9+1);
 }
 if(c.effect==='flank'){
  b[0][2]=[id];b[0][1]=[9];check(b,id,2,base,false);
  b[0][3]=[3];check(b,id,2,base+a,true);
  b[1][2]=[25];check(b,id,2,base,false);
  b=board();b[0][0]=[id];b[0][1]=[9];check(b,id,0,base,false);
 }
 if(c.effect==='duality'){
  b[0][2]=[id];check(b,id,2,base,false);
  const same=c.element==='光'?9:8;b[0][2].push(same);check(b,id,2,base,false);
  b[0][2]=[id,9===same?8:9];let r=check(b,id,2,base+a,true);assert.equal(r.power[0][2][1],g.CARDS[b[0][2][1]].power+a);
  b[1][2]=[25];check(b,id,2,base,false);
 }
 if(c.effect==='underdog'){
  b[0][2]=[id];check(b,id,2,base,false);b[1][0]=[9];check(b,id,2,base,false);
  b[1][1]=[8];check(b,id,2,base+a,true);b[0][0]=[9];check(b,id,2,base,false);
  b[0][0]=[];b[1][2]=[25];check(b,id,2,base,false);
 }
}
// Player's pending order can predict, cancel, reapply; enemy cannot observe it.
let s=g.initialSave(),before=JSON.stringify(s);assert.equal(g.buyPack(s,2),null);
assert.deepEqual(g.buyPack(s,1),[108]);assert.equal(s.gold,100);assert.equal(g.buyPack(s,1),null);
let d=[...s.deck.slice(1),108];assert(g.saveDeck(s,d,'leaf'));
let b=g.startNormalBattle(s,0,rng(5));b.round=3;b.energy=5;b.hand=[108,1,2];b.board=board();assert(g.queue(b,108,1));
const hiddenPlan=g.chooseEnemy(b,rng(7));assert(!g.battleReport(b,true).novaActive[0][1][0]);
assert(g.queueOrder(b,4));assert(g.battleReport(b,true).novaActive[0][1][0]);assert.deepEqual(g.chooseEnemy(b,rng(7)),hiddenPlan);
assert(g.cancelOrder(b));assert(!g.battleReport(b,true).novaActive[0][1][0]);
assert(g.queueOrder(b,4));const out=g.commit(b,rng(8));assert(out.report.novaActive[0][1][0]);assert(b.log[0].novas[0].includes(108));
assert.equal(g.normalizeSave(s).deck.at(-1),108);
// Original complete collections re-open the same 12 packs, keeping IDs, gold, achievements.
s=g.normalizeSave({...JSON.parse(before),owned:Array.from({length:108},(_,i)=>i),cleared:Array.from({length:36},(_,i)=>i),gold:10000,achievements:['collection108']});
const previousDeck=[...s.deck],oldGold=s.gold;let spent=0;
for(let rank=1;rank<=12;rank++){
 assert.deepEqual(g.buyPack(s,rank,rng(rank)),[107+rank]);spent+=g.packCost(rank);assert.equal(g.buyPack(s,rank),null);
}
assert.equal(s.gold,oldGold-spent);assert.equal(s.owned.length,120);assert.deepEqual(s.deck,previousDeck);
assert(s.achievements.includes('collection108'));const awards=g.awardAchievements(s).map(a=>a.id);assert(awards.includes('collection120')&&awards.includes('nova6')&&awards.includes('nova12'));assert.equal(g.awardAchievements(s).length,0);
assert.deepEqual(g.normalizeSave(s),s);
// Each variant takes part in complete randomized encounters. Deck and AI legality,
// battle state, forecast symmetry, mastery, and settlement must remain valid.
let rounds=0,activations=0,used=0,stats=[];
for(const c of g.NOVA_CARDS){
 let games=0,wins=0,acts=0,play=0;
 const pool=g.CARDS.filter(x=>x.rank<=c.rank).map(x=>x.id);
 let deck=g.recommendDeck(pool);if(!deck.includes(c.id))deck[deck.length-1]=c.id;
 for(let seed=0;seed<12;seed++){
  const random=rng(22000+c.id*102+seed),stage=(c.rank-1)*3+(seed%3);
  const b=g.newBattle(deck,stage,random,{leaders:['leaf',g.enemyLeaderFor(stage)],enemyDeck:g.TACTICS[stage].deck});
  for(let round=1;round<=6;round++){
   const mirror={...b,stage:Math.max(8,stage),board:[b.board[1],b.board[0]],mastery:[b.mastery[1],b.mastery[0]],orders:[b.orders[1],b.orders[0]],leaders:[b.leaders[1],b.leaders[0]],enemyHand:b.hand,enemyEnergy:b.energy};
   const plan=g.chooseEnemy(mirror,random);for(const p of plan)assert(g.queue(b,p.id,p.lane,p.moveId??null));
   if(g.canOrder(b)&&round>=3){let lane=0,best=-Infinity;for(let l=0;l<5;l++){
    const r=g.calculate(g.withPending(b),b.terrain,round,b.mastery,[{id:'leaf',lane:l,round},b.orders[1]]);
    const score=r.metric[0]*20-r.metric[1]*5+r.orderEffects[0];if(score>best){best=score;lane=l;}
   }assert(g.queueOrder(b,lane));}
   assert(g.energyLeft(b)>=0);const out=g.commit(b,random);rounds++;
   for(let side=0;side<2;side++){const xs=[...(side?b.enemyHand:b.hand),...(side?b.enemyDeck:b.deck),...b.board[side].flat()];assert.equal(xs.length,12);assert.equal(new Set(xs).size,12);}
   if(out.report.novaActive[0].some(l=>l.some(Boolean))){acts++;activations++;}
   if(round===6){assert.equal(out.result,g.battleOutcome(out.report));if(out.result==='win')wins++;if(b.board[0].flat().includes(c.id)){play++;used++;}games++;}
  }
 }
 stats.push({id:c.id,rank:c.rank,ability:c.effect,games,wins,played:play,acts});
}
assert(activations>0&&used>0);console.table(stats);
console.log('PASS: 12 new cards, six abilities (both versions), sealing, wards, order prediction, pact doubling isolation, side symmetry, free R1 and guaranteed nonduplicate packs, legacy saves, '+rounds+' simulated rounds, '+activations+' active rounds.');
