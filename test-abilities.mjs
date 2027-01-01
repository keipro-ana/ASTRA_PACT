import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const slots=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const neutral=Array.from({length:5},()=>({type:'none'}));
const score=(b,round=3,t=neutral)=>g.calculate(b,t,round);
let b=slots(); b[0][0]=[25,0];b[1][0]=[1,6];let r=score(b);assert.deepEqual(r.power[0][0],[3,6]);assert.deepEqual(r.power[1][0],[6,1]);assert.deepEqual(r.sealed[1][0],[true,true]);
b=slots();b[0][2]=[25,26];b[1][2]=[32,1];r=score(b);assert.deepEqual(r.sealed[0][2],[false,true]);assert.deepEqual(r.sealed[1][2],[false,true]);assert.equal(r.ward[0][2],false);
b=slots();b[0][0]=[26,0];b[1][0]=[22];r=score(b);assert.equal(r.ward[0][0],true);assert.deepEqual(r.power[0][0],[3,6]);
b[1][0]=[22,32];r=score(b);assert.equal(r.ward[0][0],false);assert.deepEqual(r.power[0][0],[0,1]);
b=slots();b[0][1]=[35];b[0][2]=[0];b[1][2]=[22];r=score(b);assert.equal(r.power[0][2][0],4);b[1][1]=[25];r=score(b);assert.equal(r.power[0][2][0],1);
b=slots();b[0][0]=[29];b[1][0]=[2];r=score(b,3,g.TERRAIN);assert.equal(r.terrain[0].type,'star');assert.deepEqual([r.power[0][0][0],r.power[1][0][0]],[5,4]);b[1][0]=[25];r=score(b,3,g.TERRAIN);assert.equal(r.terrain[0].type,'low');
b=slots();b[0][0]=[34];b[0][1]=[1,10];b[0][3]=[18,28];r=score(b);assert.equal(r.power[0][0][0],12);
b=slots();b[0][2]=[28];assert.equal(score(b,4).power[0][2][0],5);assert.equal(score(b,5).power[0][2][0],9);
b=slots();b[0][2]=[30];b[1][1]=[0];b[1][2]=[1];b[1][3]=[26,12];r=score(b);assert.equal(r.power[1][1][0],3);assert.equal(r.power[1][2][0],6);assert.deepEqual(r.power[1][3],[3,8]);
b=slots();b[0][2]=[31];b[0][1]=[25,24];b[0][3]=[26,0];r=score(b);assert.deepEqual(r.power[0][1],[5,5]);assert.deepEqual(r.power[0][3],[5,6]);
let old=g.initialSave();old.owned=Array.from({length:24},(_,i)=>i);old.deck=Array.from({length:12},(_,i)=>i+12);old.gold=1387;old.cleared=[0,1,2,3,4,5,6,7,8];old.wins=9;const migrated=g.normalizeSave(old);assert.equal(migrated.owned.length,28);assert.deepEqual(migrated.deck,old.deck);assert.equal(migrated.gold,1387);assert.deepEqual(migrated.cleared,old.cleared);assert.equal(migrated.wins,9);assert.deepEqual(g.normalizeSave(migrated),migrated);
// Transfer is optional, costs only the deployment cost, can be cancelled safely,
// can open a slot for a later placement, and never duplicates cards.
const deck=[0,1,2,3,4,5,6,7,24,25,26,27];
let battle=g.newBattle(deck,0,()=>.5);battle.round=3;battle.energy=5;battle.board[0][0]=[0,6];battle.hand=[24,1,25];battle.enemyHand=[];
assert.deepEqual(g.transferOptions(battle,24,2),[0,6]);assert(!g.queue(battle,24,0,6));assert(!g.queue(battle,24,2,99));assert(g.queue(battle,24,2,0));assert.deepEqual(g.withPending(battle)[0],[[6],[],[0,24],[],[]]);assert.equal(g.energyLeft(battle),3);assert(g.queue(battle,1,0));g.undo(battle,24);assert.equal(battle.pending.length,0);assert.deepEqual(g.withPending(battle)[0],[[0,6],[],[],[],[]]);assert.equal(g.energyLeft(battle),5);
assert(g.queue(battle,24,2,6));assert(g.queue(battle,1,0));g.commit(battle,()=>.5);assert.deepEqual(battle.board[0],[[0,1],[],[6,24],[],[]]);assert.equal(battle.log[0].own[0].moveId,6);
// Randomized whole-match simulations with new cards and valid transfers.
let rounds=0,transfers=0;
for(let stage=0;stage<9;stage++)for(let n=0;n<100;n++){
 let ids=g.shuffle(g.CARDS.map(c=>c.id)).slice(0,12),b=g.newBattle(ids,stage);
 for(let round=1;round<=6;round++){
  let hand=g.shuffle(b.hand);
  for(let id of hand)for(let l of g.shuffle([0,1,2,3,4])){
   const opts=g.transferOptions(b,id,l);
   if(g.queue(b,id,l,opts.length?opts[0]:null))break;
  }
  assert(g.energyLeft(b)>=0);
  const before=JSON.stringify(b.board);
  let ai=g.chooseEnemy(b);assert.equal(JSON.stringify(b.board),before);
  let out=g.commit(b);
  transfers+=b.last.filter(p=>p.moveId!=null).length;
  for(let side=0;side<2;side++){
   const h=side?b.enemyHand:b.hand,d=side?b.enemyDeck:b.deck,all=[...h,...d,...b.board[side].flat()];
   assert.equal(all.length,12);assert.equal(new Set(all).size,12);
   assert(b.board[side].every(l=>l.length<=2));
  }
  const a=g.calculate(b.board,b.terrain,round),flip=g.calculate([b.board[1],b.board[0]],b.terrain,round);
  assert.deepEqual(a.totals,[flip.totals[1],flip.totals[0]]);
  assert.equal(out.round,round);rounds++;
 }
 assert(b.finished);
}
assert(transfers>0);
console.log('PASS: new ability interactions, legacy save migration, transfer/undo, '+rounds+' simulated rounds and '+transfers+' actual transfers.');
