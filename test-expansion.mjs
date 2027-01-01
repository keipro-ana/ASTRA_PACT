import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const random=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const empty=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const neutral=Array.from({length:5},()=>({type:'none'}));
assert.equal(g.CARDS.length,120);assert.equal(g.STAGES.length,36);assert.equal(g.FLOORS.length,12);
assert.deepEqual(g.CARDS.map(c=>c.id),Array.from({length:120},(_,i)=>i));
assert.equal(new Set(g.CARDS.map(c=>c.name)).size,120);
assert.equal(new Set(g.STAGES.map(c=>c.name)).size,36);
for(let rank=4;rank<=12;rank++)assert.equal(g.CARDS.filter(c=>c.rank===rank).length,9);
for(let i=0;i<36;i++){let p=g.TACTICS[i],s=g.STAGES[i];assert.equal(p.deck.length,12);assert.equal(new Set(p.deck).size,12);assert(p.deck.includes(s.avatar));assert(p.keys.every(x=>p.deck.includes(x)));assert(p.deck.every(x=>g.CARDS[x].rank<=s.rank));if(i>=9)assert(p.deck.filter(x=>g.CARDS[x].cost<=3).length>=9);assert.equal(g.stageTerrain(i).filter(t=>!g.TERRAIN.includes(t)).length,i>=9?1:0);}
// Three new effects; sealing and shielding must work on them.
let board=empty();board[0][0]=[38];board[1][0]=[9,10];let r=g.calculate(board,neutral,3);
assert.deepEqual(r.power[1][0],[5,2]);board[1][1]=[35];r=g.calculate(board,neutral,3);assert.deepEqual(r.power[1][0],[9,4]);
board=empty();board[0][0]=[45];board[0][1]=[2];board[0][4]=[3];r=g.calculate(board,neutral,3);assert.equal(r.power[0][1][0],5);assert.equal(r.power[0][4][0],4);
board[1][0]=[25];r=g.calculate(board,neutral,3);assert.equal(r.power[0][1][0],3);
board=empty();board[0][0]=[61];r=g.calculate(board,g.TERRAIN,3);assert.equal(r.power[0][0][0],10);
let t=[g.stageTerrain(18).find(t=>t.type==='element'),...neutral.slice(1)];board[0][0]=[61];assert.equal(g.calculate(board,t,3).power[0][0][0],10);
board[0][0]=[87];t=[g.TERRAIN[0],...neutral.slice(1)];assert.equal(g.calculate(board,t,3).power[0][0][0],16);board[1][0]=[25];assert.equal(g.calculate(board,t,3).power[0][0][0],11);
for(let i=9;i<36;i+=3){const tt=g.stageTerrain(i);let x=tt.findIndex(t=>!g.TERRAIN.includes(t));assert(x>=0);}
board=empty();board[0][2]=[0];let dusk=g.stageTerrain(9);let di=dusk.findIndex(t=>t.type==='dusk');board=empty();board[0][di]=[0];assert.equal(g.calculate(board,dusk,3).power[0][di][0],4);assert.equal(g.calculate(board,dusk,4).power[0][di][0],7);
// Existing clear data unlocks the next rank without resetting it or balance.
const old=g.initialSave();old.gold=502;old.cleared=Array.from({length:9},(_,i)=>i);old.wins=9;const s=g.normalizeSave(old);assert.deepEqual(s,old);assert.equal(g.rankUnlocked(s),4);assert(g.unlocked(s,9));assert.equal(g.buyPack(s,5),null);
const rng=random(77);let state=g.initialSave();let bought=0;
for(let i=0;i<36;i++){
 assert(g.unlocked(state,i));if(i<35)assert(!g.unlocked(state,i+1));
 const rankBefore=g.rankUnlocked(state),before=state.gold;
 const reward=g.settle(state,i,'win',rng);assert(reward.first);assert.equal(state.gold,before+g.firstReward(i));
 const rankAfter=g.rankUnlocked(state);
 assert.equal(rankAfter,Math.min(12,Math.floor((i+1)/3)+1));
 if(i>=8&&g.STAGES[i].boss&&i!==35)assert(reward.card!==null&&g.CARDS[reward.card].rank===rankAfter);
 assert(g.settle(state,i,'win',rng).first===false);
 assert(g.buyPack(state,rankAfter+1,rng)===null);
 if(g.STAGES[i].boss&&rankAfter>1){let ids=g.buyPack(state,rankAfter,rng);if(ids){bought++;assert(ids.length<=2&&ids.every(x=>g.CARDS[x].rank===rankAfter));}}
 assert.equal(new Set(state.owned).size,state.owned.length);
}
assert.equal(state.cleared.length,36);assert.equal(g.rankUnlocked(state),12);assert.deepEqual(g.normalizeSave(state),state);assert(bought>=8);
// Strategy benchmark across new stages. Use a collection achievable through
// first-clear rewards + packs. Check full board/card conservation each round.
const pstate=g.initialSave(),scores=[];let rounds=0;
function recommended(state){let deck=[],sorted=[...state.owned].sort((a,b)=>g.CARDS[b].rank-g.CARDS[a].rank||g.CARDS[b].power-g.CARDS[a].power||g.CARDS[a].cost-g.CARDS[b].cost);for(const [cost,n] of [[2,5],[3,10],[5,12]])for(const id of sorted){if(deck.length>=n)break;if(g.CARDS[id].cost<=cost&&!deck.includes(id))deck.push(id);}for(const id of sorted){if(deck.length>=12)break;if(!deck.includes(id))deck.push(id);}return deck;}
for(let i=0;i<36;i++){
 if(i>=9){
  let rank=g.rankUnlocked(pstate);while(g.buyPack(pstate,rank,rng));const deck=g.recommendDeck(pstate.owned);assert.equal(deck.length,12);let score={win:0,draw:0,loss:0};
  for(let n=0;n<20;n++){
   let rand=random(13000+i*103+n*19),b=g.newBattle(deck,i,rand);
   for(let q=1;q<=6;q++){
    const mirror={...b,stage:i>=27?35:i>=18?29:17,board:[b.board[1],b.board[0]],enemyHand:b.hand,enemyEnergy:b.energy};
    for(const p of g.chooseEnemy(mirror,rand))assert(g.queue(b,p.id,p.lane,p.moveId??null));
    const out=g.commit(b,rand);assert(out.round===q);
    for(const side of [0,1]){const ids=[...(side?b.enemyHand:b.hand),...(side?b.enemyDeck:b.deck),...b.board[side].flat()];assert.equal(ids.length,12);assert.equal(new Set(ids).size,12);assert(b.board[side].every(l=>l.length<=2));}
    const r=g.calculate(b.board,b.terrain,q),flipped=g.calculate([b.board[1],b.board[0]],b.terrain,q);
    assert.deepEqual(r.totals,[flipped.totals[1],flipped.totals[0]]);
    if(q===6)score[out.result]++;
    rounds++;
   }
  }
  scores.push({stage:i+1,name:g.STAGES[i].name,...score});
 }
 g.settle(pstate,i,'win',rng);
}
console.table(scores);
console.log('PASS: 120 unique cards, 36 decks, unlocks, rewards, packs, legacy migration, new ability/terrain interactions, '+rounds+' simulated rounds.');
