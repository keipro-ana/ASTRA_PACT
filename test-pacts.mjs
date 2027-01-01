import assert from 'node:assert/strict';
import * as g from './dist/engine.mjs';
const empty=()=>Array.from({length:2},()=>Array.from({length:5},()=>[]));
const neutral=Array.from({length:5},()=>({type:'none'}));
const get=(b,el,side=0)=>g.calculate(b,neutral,5).combos[side].find(c=>c.element===el);
function bonuses(b){return g.calculate(b,neutral,5).comboBonus[0]}
let b=empty();
// Light: spread plus ward. Sealing the ward actually disables the combo.
b[0][0]=[26];b[0][1]=[0];b[0][2]=[9];
assert(get(b,'光').active);assert.deepEqual(bonuses(b),[[2],[1],[1],[],[]]);
b[1][0]=[25];assert(!get(b,'光').active);assert.equal(get(b,'光').total,0);
b[1][0]=[];b[0][0]=[26,0];b[0][1]=[];assert(!get(b,'光').active);
// Fire: 2 contested lanes; extra bonus only on a pair of defenders.
b=empty();b[0][0]=[1];b[0][1]=[10];b[0][2]=[28];b[1][0]=[3];b[1][1]=[6,2];
assert(get(b,'炎').active);assert.deepEqual(bonuses(b),[[1],[2],[0],[],[]]);b[1][1]=[];assert(!get(b,'炎').active);
// Water: three consecutive lanes; crossing a gap switches it off.
b=empty();b[0][0]=[2];b[0][1]=[8];b[0][2]=[24];
assert(get(b,'水').active);assert.deepEqual(bonuses(b),[[2],[2],[2],[],[]]);
b[0][2]=[];b[0][4]=[24];assert(!get(b,'水').active);
// Forest: one forest duo; only the duo gets the additional bonus.
b=empty();b[0][0]=[3,6];b[0][3]=[13];
assert(get(b,'森').active);assert.deepEqual(bonuses(b),[[2,2],[],[],[1],[]]);
b[0][0]=[3];b[0][1]=[6];assert(!get(b,'森').active);
// Dark: actual disabled opponent passive, not simply a card facing a seal.
b=empty();b[0][0]=[25];b[0][1]=[4];b[0][2]=[7];b[1][0]=[1];b[1][1]=[0];
assert(get(b,'闇').active);assert.deepEqual(bonuses(b),[[2],[1],[0],[],[]]);
b[1][0]=[9];assert(!get(b,'闇').active);
// Lightning: specific lanes; board effects stack with terrain/individual effects.
b=empty();b[0][0]=[5];b[0][2]=[11];b[0][4]=[27];b[1][0]=[25];
assert(get(b,'雷').active);assert.deepEqual(bonuses(b),[[2],[],[2],[],[2]]);assert(g.calculate(b,neutral,5).sealed[0][0][0]);
b[0][4]=[];b[0][3]=[27];assert(!get(b,'雷').active);
// Multiple pacts coexist and apply symmetrically to either side.
b=empty();b[0][0]=[5,2];b[0][1]=[8];b[0][2]=[11,24];b[0][4]=[27];
b[1][0]=[5,2];b[1][1]=[8];b[1][2]=[11,24];b[1][4]=[27];
let r=g.calculate(b,neutral,5);assert.deepEqual(r.combos[0],r.combos[1]);assert.equal(r.combos[0].filter(x=>x.active).length,2);
assert.equal(r.comboBonus[0].flat().reduce((a,b)=>a+b,0),12);
assert.deepEqual(r.totals[0],r.totals[1]);
// Formation activates when a pending card is placed and is reversible before commit.
let battle=g.newBattle(g.START_DECK,0,()=>.5);battle.round=3;battle.energy=5;battle.board[0]=[[5],[],[11],[],[]];battle.hand=[27];
assert(g.queue(battle,27,4));assert(get(g.withPending(battle),'雷').active);g.undo(battle,27);assert(!get(g.withPending(battle),'雷').active);
let combos=0,simRounds=0;const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const full=g.CARDS.map(c=>c.id),s=g.initialSave();
for(const owned of [s.owned,...Array.from({length:12},(_,i)=>full.filter(id=>g.CARDS[id].rank<=i+1))]){
 for(const p of g.ELEMENT_PACTS){
  const d=g.recommendElementDeck(owned,{},p.element),available=owned.filter(id=>g.CARDS[id].element===p.element).length;
  if(available<3){assert.deepEqual(d,[]);continue}
  assert.equal(d.length,12);assert.equal(new Set(d).size,12);assert(d.every(id=>owned.includes(id)));assert(d.filter(id=>g.CARDS[id].element===p.element).length>=3);
  assert(d.filter(id=>g.CARDS[id].cost<=2).length>=5);assert(d.filter(id=>g.CARDS[id].cost<=3).length>=9);
  if(p.element==='光')assert(d.some(id=>['ward','wardWide'].includes(g.CARDS[id].effect)));
  if(p.element==='闇')assert(d.some(id=>g.CARDS[id].element==='闇'&&g.CARDS[id].effect==='seal'));
  combos++;
 }
}
assert.deepEqual(g.recommendElementDeck(full,{},'無'),[]);
// Every stage receives a seeded themed player; check the real round report and log.
let activations=0;
for(let stage=0;stage<36;stage++){
 const owned=full.filter(id=>g.CARDS[id].rank<=g.STAGES[stage].rank),rand=rng(921+stage);
 for(const p of g.ELEMENT_PACTS){
  let deck=g.recommendElementDeck(owned,{},p.element);if(!deck.length)continue;
  let game=g.newBattle(deck,stage,rand);
  for(let round=1;round<=6;round++){
   const mirror={...game,stage:8,board:[game.board[1],game.board[0]],enemyHand:game.hand,enemyEnergy:game.energy};
   for(const action of g.chooseEnemy(mirror,rand))assert(g.queue(game,action.id,action.lane,action.moveId??null));
   const out=g.commit(game,rand),log=game.log.at(-1);
   for(const side of [0,1]){
    assert.deepEqual(log.combos[side],out.report.combos[side].filter(x=>x.active).map(({element,total})=>({element,total})));
    for(let l=0;l<5;l++)for(let j=0;j<game.board[side][l].length;j++){
     const amount=out.report.comboBonus[side][l][j],id=game.board[side][l][j];
     assert(amount>=0&&amount<=2);
     if(amount)assert(out.report.combos[side].some(x=>x.element===g.CARDS[id].element&&x.active));
    }
    activations+=log.combos[side].length;
   }
   const flipped=g.calculate([game.board[1],game.board[0]],game.terrain,round);
   assert.deepEqual(out.report.comboBonus,[flipped.comboBonus[1],flipped.comboBonus[0]]);
   assert.deepEqual(out.report.totals,[flipped.totals[1],flipped.totals[0]]);
   simRounds++;
  }
 }
}
assert(activations>100);
console.log('PASS: six formation conditions, seal/ward interactions, symmetry, pending undo, '+combos+' valid theme decks, '+simRounds+' simulated rounds and '+activations+' recorded combo activations.');
