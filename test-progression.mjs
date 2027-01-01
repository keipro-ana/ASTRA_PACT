import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const empty=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const neutral=Array.from({length:5},()=>({type:'none'}));
let s=g.initialSave();
assert.equal(s.slots.length,5);assert.equal(s.deck.length,12);assert.equal(s.activeSlot,0);
const old={gold:736,owned:[...g.START_DECK,...g.GIFT_CARDS,36],deck:g.START_DECK.map(x=>x===1?36:x),cleared:[0,1,2],wins:4,losses:2,draws:1};
s=g.normalizeSave(old);assert.deepEqual(s.deck,old.deck);assert.deepEqual(s.slots[0].deck,old.deck);assert.equal(s.gold,old.gold);assert.equal(s.wins,4);assert.equal(s.mastery[36],undefined);
assert(g.activateSlot(s,1));assert.deepEqual(s.slots[1].deck,old.deck);assert(g.saveDeck(s,g.START_DECK));assert.deepEqual(s.slots[0].deck,old.deck);assert(g.renameSlot(s,1,'試練用'));assert.equal(s.slots[1].name,'試練用');assert(g.activateSlot(s,0));assert.deepEqual(s.deck,old.deck);assert.equal(g.saveDeck(s,[0,0]),false);
assert.deepEqual(g.normalizeSave(s),s);
let awards=g.awardAchievements(s);assert(awards.some(a=>a.id==='win1'));const gold=s.gold;assert.deepEqual(g.awardAchievements(s),[]);assert.equal(s.gold,gold);
let r=g.grantMastery(s,[0,0,1,35],'win');assert.deepEqual(r.earned,[{id:0,xp:3},{id:1,xp:3}]);assert.equal(g.cardMastery(s,0),0);
r=g.grantMastery(s,[0],'win');assert.equal(g.cardMastery(s,0),1);assert.deepEqual(r.leveled,[{id:0,level:1}]);
for(let i=0;i<20;i++)g.grantMastery(s,[0],'win');assert.equal(s.mastery[0],36);assert.equal(g.cardMastery(s,0),3);assert.equal(g.grantMastery(s,[0],'win').earned.length,0);
let board=empty();board[0][0]=[9];board[1][0]=[1];let report=g.calculate(board,neutral,3,[{9:2},{1:3}]);assert.deepEqual(report.power[0][0],[10]);assert.deepEqual(report.power[1][0],[9]);
board=empty();board[0][0]=[25];board[1][0]=[1];report=g.calculate(board,neutral,3,[{25:1},{1:2}]);assert.equal(report.power[1][0][0],8);assert.equal(report.power[0][0][0],4);
assert.equal(g.trialUnlocked(s,0),true);assert.equal(g.trialUnlocked(s,1),false);assert.equal(g.validTrialDeck(s,0,s.deck),false);
let d=g.trialDeck(s,0);assert.equal(d.length,12);assert(g.validTrialDeck(s,0,d));assert.equal(g.startTrialBattle(s,1,d),null);
let b=g.startTrialBattle(s,0,d,rng(5));assert.equal(b.mode,'trial');assert.equal(b.challenge,0);assert(b.mastery[1][b.enemyHand[0]]===1);assert.deepEqual(b.mastery[0],g.masteryMap(s,d));assert(b.terrain.filter(t=>!g.TERRAIN.includes(t)).length>=2);
assert.equal(g.settleBattle(s,b,'win'),null);
// Fixture for checking result transactions; board contains cards owned and deployed.
function finish(f,result){
 f.board=empty();if(result==='win')for(let i=0;i<3;i++)f.board[0][i]=[f.hand[i]??0];else if(result==='loss')for(let i=0;i<3;i++)f.board[1][i]=[f.enemyHand[i]??0];f.finished=true;f.round=6;return f;
}
finish(b,'win');r=g.settleBattle(s,b,'win',rng(5));assert(r.first);assert(s.trials.includes(0));assert.equal(r.gold,g.trialInfo(0).reward);assert(r.achievements.some(x=>x.id==='trial1'));assert.equal(g.settleBattle(s,b,'win'),null);
b=g.startTrialBattle(s,0,d,rng(6));finish(b,'win');r=g.settleBattle(s,b,'win');assert(!r.first);assert.equal(r.gold,Math.floor(g.trialInfo(0).reward*.25));assert.equal(s.trials.length,1);
assert(!g.gauntletUnlocked(s));assert(!g.startGauntlet(s,1));
s.cleared=Array.from({length:36},(_,i)=>i);s.owned=g.normalizeSave({...s,owned:g.CARDS.map(c=>c.id)}).owned;s.deck=g.recommendDeck(s.owned);g.saveDeck(s,s.deck);
assert(g.gauntletUnlocked(s));assert(!g.startGauntlet(s,2));assert(g.startGauntlet(s,1));assert(!g.startGauntlet(s,1));
let locked=[...s.gauntletRun.deck];g.saveDeck(s,g.START_DECK);assert.deepEqual(s.gauntletRun.deck,locked);
for(let i=0;i<3;i++){b=g.nextGauntletBattle(s,rng(10+i));assert.equal(b.challenge.step,i);assert.equal(b.challenge.depth,1);assert.deepEqual([...b.hand,...b.deck].sort((a,b)=>a-b),[...locked].sort((a,b)=>a-b));assert(b.mastery[1][b.enemyHand[0]]===1);finish(b,'win');r=g.settleBattle(s,b,'win');assert.equal(r.depthClear,i===2);if(i<2)assert.equal(s.gauntletRun.step,i+1);}
assert.equal(s.gauntletDepth,1);assert.equal(s.gauntletRun,null);assert.equal(s.gauntletWins,3);
g.saveDeck(s,locked);assert(g.startGauntlet(s,2));b=g.nextGauntletBattle(s,rng(16));finish(b,'draw');r=g.settleBattle(s,b,'draw');assert.equal(s.gauntletRun.step,0);b=g.nextGauntletBattle(s,rng(17));finish(b,'loss');r=g.settleBattle(s,b,'loss');assert(r.runEnded);assert.equal(s.gauntletRun,null);assert.equal(s.gauntletDepth,1);
assert(g.startGauntlet(s,2));assert.deepEqual(g.normalizeSave(s).gauntletRun,s.gauntletRun);assert(g.abortGauntlet(s));assert.equal(s.gauntletRun,null);assert.equal(g.abortGauntlet(s),false);
for(let depth=2;depth<=5;depth++){assert(g.startGauntlet(s,depth));for(let step=0;step<3;step++){let f=g.nextGauntletBattle(s,rng(depth*3+step));finish(f,'win');assert(g.settleBattle(s,f,'win'));}assert.equal(s.gauntletDepth,depth);}
assert.equal(s.gauntletDepth,g.GAUNTLET_MAX);assert.equal(g.startGauntlet(s,6),false);assert.deepEqual(g.normalizeSave(s),s);
// Seeded complete matches with trained cards on challenge boards. Verify
// simultaneous reveal, no card duplication, exact power and result conservation.
let rounds=0,results=[];
function run(b,seed){
 let rand=rng(seed);
 for(let round=1;round<=6;round++){
  const mirror={...b,stage:35,board:[b.board[1],b.board[0]],mastery:[b.mastery[1],b.mastery[0]],enemyHand:b.hand,enemyEnergy:b.energy};
  for(let p of g.chooseEnemy(mirror,rand))assert(g.queue(b,p.id,p.lane,p.moveId??null));
  const out=g.commit(b,rand);assert.equal(out.round,round);
  for(const side of [0,1]){const ids=[...(side?b.enemyHand:b.hand),...(side?b.enemyDeck:b.deck),...b.board[side].flat()];assert.equal(ids.length,12);assert.equal(new Set(ids).size,12);assert(b.board[side].every(l=>l.length<=2));}
  const rep=g.calculate(b.board,b.terrain,round,b.mastery),flip=g.calculate([b.board[1],b.board[0]],b.terrain,round,[b.mastery[1],b.mastery[0]]);
  assert.deepEqual(rep.totals,[flip.totals[1],flip.totals[0]]);rounds++;
  if(round===6)return out.result;
 }
}
s.mastery=Object.fromEntries(s.owned.map(id=>[id,36]));
for(let i=0;i<12;i++){let deck=g.trialDeck(s,i),score={win:0,loss:0,draw:0};for(let n=0;n<15;n++){const rand=rng(100+i*97+n);score[run(g.startTrialBattle(s,i,deck,rand),8000+i*43+n)]++;}results.push({mode:'trial',stage:i+1,...score});}
g.saveDeck(s,g.recommendDeck(s.owned,s.mastery));
for(let depth=1;depth<=5;depth++)for(let step=0;step<3;step++){let score={win:0,loss:0,draw:0};for(let n=0;n<15;n++){s.gauntletRun={depth,step,deck:[...s.deck]};let f=g.nextGauntletBattle(s,rng(300+depth*97+step*35+n));score[run(f,17000+depth*43+step*31+n)]++;}results.push({mode:'gauntlet',stage:depth+'-'+(step+1),...score});}
console.table(results);console.log('PASS: legacy migration, slots, mastery, achievements, trial caps, all gauntlet depths, single settlement, '+rounds+' full simulated rounds.');
