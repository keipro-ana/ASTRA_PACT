import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const rngFor=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const empty=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const neutral=Array.from({length:5},()=>({type:'none'}));
for(let stage=0;stage<g.STAGES.length;stage++){
 const t=g.TACTICS[stage];
 assert.equal(t.deck.length,12);assert.equal(new Set(t.deck).size,12);
 assert(t.deck.every(id=>g.CARDS[id].rank<=g.STAGES[stage].rank));
 assert(t.keys.every(id=>t.deck.includes(id)));
 assert(t.deck.includes(g.STAGES[stage].avatar));
 const b=g.newBattle(g.START_DECK,stage,rngFor(stage+1));
 assert.deepEqual([...b.enemyHand,...b.enemyDeck].sort((a,b)=>a-b),[...t.deck].sort((a,b)=>a-b));
 const copy=JSON.stringify(b),a=g.chooseEnemy(b,rngFor(42));
 assert.equal(JSON.stringify(b),copy);
 b.hand=[35,33,34];b.deck=[24,25,26];b.pending=[{id:35,lane:4},{id:33,lane:0,moveId:0}];
 // The CPU must not see the hidden player hand, draw pile or staged cards.
 assert.deepEqual(g.chooseEnemy(b,rngFor(42)),a);
}
assert.equal(new Set(g.TACTICS.map(t=>t.deck.slice().sort((a,b)=>a-b).join(','))).size,36);
assert.equal(new Set(g.TACTICS.map(t=>t.style)).size,9);
// Style scoring has real, measurable consequences.
let b={stage:2,round:2,terrain:neutral},a=empty(),edge=empty();
a[1][2]=[13];edge[1][0]=[13];assert(g.evaluateEnemyBoard(b,a)>g.evaluateEnemyBoard(b,edge));
b.stage=1;a=empty();edge=empty();a[1][1]=[9];a[1][2]=[8];edge[1][0]=[9];edge[1][4]=[8];assert(g.evaluateEnemyBoard(b,a)>g.evaluateEnemyBoard(b,edge));
b.stage=4;a=empty();edge=empty();a[1][1]=[9];a[1][2]=[8];edge[1][1]=[9,8];assert(g.evaluateEnemyBoard(b,a)>g.evaluateEnemyBoard(b,edge));
// A two-card final turn must win the third lane rather than overstack victories.
let game=g.newBattle(g.START_DECK,8,rngFor(1));game.round=6;game.enemyEnergy=8;game.terrain=neutral;game.board=empty();
game.board[1][0]=[9];game.board[1][1]=[8];game.board[0][2]=[12];game.enemyHand=[0,6];game.enemyDeck=[];
const plan=g.chooseEnemy(game,rngFor(17));assert(plan.length>=1);
const next=game.board.map(s=>s.map(l=>l.slice()));for(const p of plan)next[1][p.lane].push(p.id);
assert(g.calculate(next,neutral,6).count[1]>=3);
// At least 50 complete games per stage using a fair automated player with
// cards plausibly unlocked at that point; this also surfaces difficulty problems.
const starter=[0,1,2,3,6,8,10,11,24,25,26,27];
const tier2=[0,2,6,8,11,12,13,14,15,16,25,26];
const tier3=[2,6,11,13,16,18,19,21,23,25,32,35];
let games=0,rounds=0,totals=[];
for(let stage=0;stage<9;stage++){
 let outcomes={win:0,draw:0,loss:0};
 for(let trial=0;trial<50;trial++){
  let rand=rngFor(1000+stage*1777+trial*31),deck=stage<2?starter:stage===2?starter.map(x=>x===3?13:x):stage<6?tier2:tier3;
  let b=g.newBattle(deck,stage,rand);
  for(let r=1;r<=6;r++){
   let mirror={...b,stage:8,board:[b.board[1],b.board[0]],enemyHand:b.hand,enemyEnergy:b.energy};
   let pp=g.chooseEnemy(mirror,rand);
   for(const p of pp)assert(g.queue(b,p.id,p.lane,p.moveId??null));
   let out=g.commit(b,rand);
   if(r===6)outcomes[out.result]++;
   assert(b.board.every(side=>side.every(l=>l.length<=2)));rounds++;
  }
  games++;
 }
 totals.push(outcomes);
}
console.table(totals.map((o,i)=>({stage:i+1,type:g.TACTICS[i].name,...o})));
console.log('PASS: unique thematic decks, hidden-info isolation, style preferences, final-turn planning, '+games+' full games / '+rounds+' rounds.');
