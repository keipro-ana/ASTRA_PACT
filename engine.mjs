import {EXPANSION_CARDS,EXPANSION_FLOORS,expansionOpponents,EXTRA_TERRAIN} from './expansion.mjs?v=11';
import {NOVA_CARDS,NOVA_NAMES,NOVA_HINTS} from './novas.mjs?v=11';
import {MISSIONS,MISSION_CATEGORIES,missionInfo,missionValue,missionDone,missionUnlocked,trackMission,normalizeMissionProgress,missionEvidence,missionCondition,advanceMissions} from './missions.mjs?v=11';
export {MISSIONS,MISSION_CATEGORIES,missionInfo,missionValue,missionDone,missionUnlocked,trackMission,missionEvidence,missionCondition};
export {NOVA_CARDS,NOVA_NAMES,NOVA_HINTS};
export const CARDS=[
 ['太陽の騎士 セレナ','光',1,2,4,'pair',2,'同じ戦場に味方がいれば、自身＋2'],
 ['紅蓮の魔女 フレア','炎',1,3,6,'weaken',1,'同じ戦場の敵全員－1'],
 ['潮騒の巫女 ミオ','水',1,2,3,'adjBuff',1,'隣の戦場の味方全員＋1'],
 ['森の守り手 リーフ','森',1,1,2,'solo',2,'同じ戦場に味方がいなければ、自身＋2'],
 ['月影の賢者 ルナ','闇',1,3,5,'enemyPair',4,'同じ戦場に敵が2枚いれば、自身＋4'],
 ['雷光の剣士 ライカ','雷',1,2,4,'emptyEnemy',2,'同じ戦場に敵がいなければ、自身＋2'],
 ['花冠の妖精 ピピ','森',1,1,1,'allyBuff',3,'同じ戦場の他の味方＋3'],
 ['夜風の影刃 ノワ','闇',1,2,3,'strongEnemy',4,'基礎戦力6以上の敵が正面にいれば、自身＋4'],
 ['時の魔術師 クロノ','水',1,3,6,'late',3,'最終ラウンドには自身＋3'],
 ['晶石の錬金術師 ミラ','光',1,4,9,'plain',0,'能力なし。高い基礎戦力を持つ'],
 ['狐火の召喚士 コハク','炎',1,1,2,'adjAlly',2,'隣の戦場に味方がいれば、自身＋2'],
 ['星詠みの女王 アステラ','雷',1,4,7,'allBuff',1,'他の戦場にいる味方全員＋1'],
 ['薔薇の聖騎士 ロゼ','光',2,2,5,'pair',3,'同じ戦場に味方がいれば、自身＋3'],
 ['翠竜の術師 ヴェル','森',2,3,6,'adjBuff',2,'隣の戦場の味方全員＋2'],
 ['氷晶の射手 ネージュ','水',2,2,4,'weaken',2,'同じ戦場の敵全員－2'],
 ['機巧の発明家 ティカ','雷',2,1,3,'adjAlly',2,'隣の戦場に味方がいれば、自身＋2'],
 ['黎明の天使 ソラ','光',2,4,8,'allBuff',1,'他の戦場にいる味方全員＋1'],
 ['宵闇の眷属 ヴィオラ','闇',2,3,6,'strongEnemy',5,'基礎戦力6以上の敵が正面にいれば、自身＋5'],
 ['不死鳥の戦姫 フェニカ','炎',3,4,10,'enemyPair',4,'同じ戦場に敵が2枚いれば、自身＋4'],
 ['深海の奏者 マーレ','水',3,2,5,'allyBuff',4,'同じ戦場の他の味方＋4'],
 ['星辰の占星師 ノエル','闇',3,3,7,'late',4,'最終ラウンドには自身＋4'],
 ['極雷の双剣士 シエル','雷',3,2,5,'solo',3,'同じ戦場に味方がいなければ、自身＋3'],
 ['日蝕の神託者 エクリス','炎',3,3,6,'weaken',3,'同じ戦場の敵全員－3'],
 ['極光の女神 オーロラ','森',3,5,10,'allBuff',2,'他の戦場にいる味方全員＋2'],
 ['空間の旅人 エアリス','水',1,2,3,'transfer',0,'転移：空の戦場へ配置時、別の戦場の味方1枚を任意で呼ぶ'],
 ['封印の司書 リリス','闇',1,2,3,'seal',0,'封印：同じ戦場の敵の常時能力を無効化'],
 ['光盾の守護者 アルマ','光',1,2,3,'ward',0,'結界：同じ戦場の味方への敵の戦力低下を防ぐ'],
 ['共鳴の吟遊詩人 リュミ','雷',1,2,3,'resonance',1,'共鳴：他の同属性の味方1枚につき自身＋1（最大＋3）'],
 ['焔舞の覚醒者 カエン','炎',2,3,5,'awaken',4,'覚醒：第5・6ラウンドに自身＋4'],
 ['地脈の織り手 テラ','水',2,2,4,'terrain',0,'地形変化：この戦場を星脈の広場（全員＋1）に変える'],
 ['荊棘の錬金術師 イベラ','森',2,3,5,'adjWeaken',1,'侵食：隣の戦場の敵全員－1'],
 ['星導の癒し手 フィリア','光',2,2,4,'link',2,'連携：隣の戦場の転移・封印・結界を持つ味方＋2'],
 ['虚空の魔女 ヴェスパ','闇',3,3,6,'seal',0,'封印：同じ戦場の敵の常時能力を無効化'],
 ['次元の航行者 ナビア','雷',3,3,7,'transfer',0,'転移：空の戦場へ配置時、別の戦場の味方1枚を任意で呼ぶ'],
 ['天響の奏姫 メロディ','炎',3,3,6,'resonance',2,'共鳴：他の同属性の味方1枚につき自身＋2（最大＋6）'],
 ['星環の守護神 ルミエ','光',3,4,7,'wardWide',0,'広域結界：同じ戦場と隣の戦場の味方への敵の戦力低下を防ぐ']
].map((v,id)=>({id,name:v[0],element:v[1],rank:v[2],cost:v[3],power:v[4],effect:v[5],amount:v[6],desc:v[7]}));
CARDS.push(...EXPANSION_CARDS);
export const TERRAIN=[{name:'黎明の聖域',note:'コスト2以下 ＋1',type:'low',icon:'✦'},{name:'水鏡の橋',note:'単独のカード ＋2',type:'solo',icon:'◇'},{name:'星降る祭壇',note:'基礎戦力6以上 ＋1',type:'strong',icon:'✧'},{name:'精霊の森',note:'味方2枚なら各＋1',type:'pair',icon:'❋'},{name:'月影の門',note:'コスト4以上 ＋2',type:'high',icon:'☾'}];
export const STAGES=[
 {name:'森の見習い',area:'翠星の森',rank:1,avatar:3,description:'単独展開型・序盤は1枚ずつ',difficulty:0},
 {name:'花冠の番人',area:'翠星の森',rank:1,avatar:6,description:'隣接連携型・隣同士を強化',difficulty:1},
 {name:'翠竜の術師',area:'翠星の森',rank:2,avatar:13,description:'中央連鎖型・中央3戦場に集中',difficulty:2,boss:true},
 {name:'氷晶の射手',area:'水晶の回廊',rank:2,avatar:14,description:'封印妨害型・敵の能力を止める',difficulty:2},
 {name:'機巧の発明家',area:'水晶の回廊',rank:2,avatar:15,description:'低コスト速攻型・広く素早く展開',difficulty:3},
 {name:'黎明の天使',area:'水晶の回廊',rank:2,avatar:16,description:'結界支援型・弱体化を防ぎ全体強化',difficulty:4,boss:true},
 {name:'不死鳥の戦姫',area:'極光の宮殿',rank:3,avatar:18,description:'終盤覚醒型・第5・6Rで逆転を狙う',difficulty:4},
 {name:'日蝕の神託者',area:'極光の宮殿',rank:3,avatar:22,description:'侵食反撃型・強い戦場を崩す',difficulty:5},
 {name:'極光の女神',area:'極光の宮殿',rank:3,avatar:23,description:'総力戦型・盤面に応じた柔軟な攻め',difficulty:5,boss:true}
];
// Every opponent has a fixed, thematic 12-card deck. Draw order is shuffled.
// Keys are openly disclosed in the UI; no access to player's hidden hand/placements.
export const TACTICS=[
 {name:'単独展開型',style:'solo',summary:'1枚で戦力を発揮するカードを複数の戦場に散らし、まず制圧数を増やします。第4ラウンドまでは1枚ずつしか配置しません。',counter:'単独効果の強い戦場を無理に奪わず、隣接強化や2枚の連携で3戦場を狙いましょう。',deck:[0,1,2,3,4,5,6,7,8,10,24,26],keys:[3,5,10],beam:2,noise:3.3},
 {name:'隣接連携型',style:'link',summary:'隣り合う戦場に展開し、ミオやピピの支援でカード同士を強化します。離れた戦場より隣接する仲間を優先します。',counter:'連携の外側から制圧するか、支援元のカードを封印すると複数の戦場をまとめて崩せます。',deck:[0,1,2,3,5,6,8,10,11,24,26,27],keys:[2,6,11],beam:3,noise:2.3},
 {name:'中央連鎖型',style:'center',summary:'中央の3戦場を中心に布陣し、隣接強化と転移で戦力を集中させます。外側より中央を優先する傾向があります。',counter:'外側2戦場を確保し、中央のどれか1つを狙い撃ち。翠竜の隣接支援を封印すると有効です。',deck:[0,2,3,6,11,12,13,14,15,24,26,31],keys:[13,31,24],beam:4,noise:1.7},
 {name:'封印妨害型',style:'disrupt',summary:'正面にすでに配置されている敵の能力を狙います。封印と弱体化で、相手の高い戦力を崩してから制圧します。',counter:'結界で弱体化を防ぎ、封印されても戦える基礎戦力の高いカードを使いましょう。後出しで空いた戦場を狙うのも有効。',deck:[1,4,7,12,14,16,17,25,26,29,30,31],keys:[25,14,30],beam:4,noise:1.5},
 {name:'低コスト速攻型',style:'tempo',summary:'早いラウンドに軽いカードを広く出し、戦場を埋めるより制圧数を増やすことを重視します。',counter:'序盤に焦って魔力を使い切る必要はありません。終盤の高戦力や隣接強化で、必要な3戦場に集中しましょう。',deck:[0,2,3,5,10,11,12,13,14,15,16,27],keys:[15,10,27],beam:4,noise:1.3},
 {name:'結界支援型',style:'guard',summary:'結界で味方を守りながら、全体強化と隣接強化を重ねます。支援が届く布陣や守られたカードを優先します。',counter:'結界そのものを封印すれば弱体化が通ります。全体支援の発生源を見つけ、正面への封印を狙いましょう。',deck:[0,2,6,11,12,13,14,16,17,26,29,31],keys:[16,26,31],beam:5,noise:1.0},
 {name:'終盤覚醒型',style:'late',summary:'第5・6ラウンドの戦力まで見据えて戦場を選択します。覚醒と最終ラウンド強化で、終盤に制圧数を逆転させます。',counter:'序盤の表示戦力だけで安心しないこと。カエンとノエルの将来の戦力を見越し、封印や終盤の配置枠を残しましょう。',deck:[1,4,8,11,18,19,20,22,23,25,28,34],keys:[28,20,18,34],beam:5,noise:.85},
 {name:'侵食反撃型',style:'counter',summary:'敵の支配する戦場に弱体化・侵食・封印を重ね、強いカードが集まるほど反撃を狙います。相手の前ラウンドまでの配置に反応します。',counter:'一か所への集中を避け、強力なカードを複数の戦場に分散しましょう。結界の範囲を活用すると被害を抑えられます。',deck:[1,4,14,17,19,22,23,25,30,32,33,35],keys:[22,32,30],beam:6,noise:.6},
 {name:'総力戦型',style:'adaptive',summary:'全体強化と転移、結界で盤面に応じて戦術を変更します。複数枚の配置を組み合わせ、3戦場を制圧する可能性を優先します。',counter:'得意な能力を封印し、転移先となる空の戦場にも注意。最終ラウンドまで配置の選択肢を残しておきましょう。',deck:[2,11,13,16,19,21,22,23,32,33,34,35],keys:[23,33,35,32],beam:7,noise:.35}
];
const expansion=expansionOpponents(CARDS);
STAGES.push(...expansion.stages);TACTICS.push(...expansion.tactics);
CARDS.push(...NOVA_CARDS);
export const FLOORS=[
 {rank:1,area:'翠星の森',pack:'創星の契約',icon:'❋',color:'#82cfa3',bg:'#143329'},
 {rank:2,area:'水晶の回廊',pack:'翠晶の盟約',icon:'◇',color:'#7fcfe7',bg:'#18364b'},
 {rank:3,area:'極光の宮殿',pack:'極光の神託',icon:'✧',color:'#d4a1ef',bg:'#392b51'},
 ...EXPANSION_FLOORS
];
export const packCost=rank=>rank===1?0:rank===2?100:rank===3?160:160+35*(rank-3);
export function firstReward(stage){const floor=Math.floor(stage/3)+1;return (STAGES[stage].boss?130:80)+Math.max(0,floor-3)*30;}
export const START_DECK=Array.from({length:12},(_,i)=>i);
export const GIFT_CARDS=[24,25,26,27];
export const STAR_TERRAIN={name:'星脈の広場',note:'全員 ＋1',type:'star',icon:'✺'};
export const ABILITY_NAMES={transfer:'転移',seal:'封印',ward:'結界',wardWide:'広域結界',resonance:'共鳴',awaken:'覚醒',terrain:'地形変化',adjWeaken:'侵食',link:'連携',snipe:'狙撃',elementBuff:'祝福',terrainBond:'地脈',...NOVA_NAMES};
export function shuffle(xs,rng=Math.random){let a=[...xs];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export const MASTERY_THRESHOLDS=[0,6,18,36];
export const SLOT_COUNT=5;
export const GAUNTLET_MAX=5;
// Leader orders are visible tactical formations, never extra deck cards.
// A committed order is fixed to a battlefield until the end of the match.
export const LEADERS=Object.freeze([
 {id:'serena',avatar:0,name:'セレナ',title:'双星の指揮官',skill:'双星陣',desc:'指定戦場に味方が2枚いる間、その2枚の戦力を各＋2。',hint:'同じ戦場に2枚並べる連携デッキ向け。'},
 {id:'flare',avatar:1,name:'フレア',title:'紅蓮の戦姫',skill:'紅蓮陣',desc:'指定戦場に敵が1枚以上いる間、そこにいる味方の戦力を各＋2。',hint:'敵との正面衝突を狙う攻撃デッキ向け。'},
 {id:'mio',avatar:2,name:'ミオ',title:'蒼流の軍師',skill:'潮流陣',desc:'指定戦場の両隣にいる味方の戦力を各＋1。指定戦場自体は強化しない。',hint:'離れた2戦場を同時に支援。中央付近を選ぶと効果的。'},
 {id:'leaf',avatar:3,name:'リーフ',title:'翠森の守将',skill:'孤星陣',desc:'指定戦場に味方が1枚だけいる間、その戦力を＋4。',hint:'単独で強いカードを配置し、別の戦場へ戦力を回そう。'},
 {id:'luna',avatar:4,name:'ルナ',title:'月影の策士',skill:'月蝕陣',desc:'指定戦場の敵全員の戦力を各－2。敵の結界で防がれる。',hint:'敵が2枚いる戦場や、封印で結界を解除した戦場を狙う。'},
 {id:'raika',avatar:5,name:'ライカ',title:'迅雷の先導者',skill:'迅雷陣',desc:'指定戦場にいる魔力コスト2以下の味方の戦力を各＋2。',hint:'低コストの速攻カードを2枚並べると強力。'}
].map(Object.freeze));
const LEADER_BY_ID=Object.fromEntries(LEADERS.map(l=>[l.id,l]));
export const leaderInfo=id=>typeof id==='string'&&Object.hasOwn(LEADER_BY_ID,id)?LEADER_BY_ID[id]:null;
const validLeader=id=>leaderInfo(id)?.id||'serena';
export const activeLeader=s=>validLeader(s.slots?.[s.activeSlot]?.leader);
const TACTIC_LEADER={solo:'leaf',link:'mio',center:'mio',disrupt:'luna',tempo:'raika',guard:'serena',late:'flare',counter:'luna',adaptive:'serena'};
export function enemyLeaderFor(stage,mode='normal'){
 if(!STAGES[stage]||(mode==='normal'&&!(stage>=11&&STAGES[stage].boss)))return null;
 return TACTIC_LEADER[TACTICS[stage].style]||'serena';
}

// The Rift is separate from campaign and trial progression. Its public rules
// apply identically to both armies, including in the computer's simulations.
export const RIFTS=Object.freeze([
 {id:0,name:'孤星の決闘',tag:'単騎戦',icon:'◇',color:'#a3dfc0',stage:0,unlock:-1,cap:1,reward:120,leader:'leaf',foeLeader:null,rule:{capacity:1},desc:'1戦場につき各軍1枚まで。転移で味方を呼ぶことはできません。',hint:'単独・全体支援・高基礎戦力が活躍。1枚置いた戦場に増援はできません。'},
 {id:1,name:'枯渇の星界',tag:'低魔力戦',icon:'❋',color:'#79dedc',stage:4,unlock:2,cap:2,reward:160,leader:'raika',foeLeader:'raika',rule:{mana:3,costCap:3},desc:'全6ラウンドの魔力が毎回3で固定。コスト4以上のカードは編成不可。',hint:'コスト1＋2の配置や、低コストの支援カードが勝負を分けます。'},
 {id:2,name:'無尽の魔力',tag:'大型カード戦',icon:'☀',color:'#f4b874',stage:6,unlock:5,cap:3,reward:200,leader:'leaf',foeLeader:'flare',rule:{mana:8,placements:1},desc:'最初から毎ラウンド魔力8。ただしカード配置は1ラウンドにつき1枚のみ。',hint:'重いカードを惜しまず投入。1枚の戦力と終盤の覚醒で戦う。'},
 {id:3,name:'星冠争奪戦',tag:'制圧点戦',icon:'♛',color:'#e7d18b',stage:11,unlock:8,cap:4,reward:240,leader:'serena',foeLeader:'serena',rule:{objective:'crown'},desc:'第3戦場は3点、他の戦場は各1点。最終ラウンドに制圧点4点以上で勝利。',hint:'中央を守りながら外側を1つ確保。逆に、外側4戦場の制圧でも勝てます。'},
 {id:4,name:'連環の戦陣',tag:'連続制圧戦',icon:'♢',color:'#87d8f5',stage:13,unlock:11,cap:5,reward:280,leader:'mio',foeLeader:'mio',rule:{objective:'chain'},desc:'最終ラウンドに隣り合う3戦場を連続制圧すると勝利。飛び飛びの3戦場では勝てません。',hint:'隣接支援と転移で、連続した3戦場を完成させる戦い。'},
 {id:5,name:'六彩の共鳴',tag:'属性コンボ戦',icon:'✦',color:'#d5a5fa',stage:17,unlock:14,cap:6,reward:320,leader:'raika',foeLeader:'raika',rule:{pactMultiplier:2},desc:'全属性の盟約コンボによる戦力補正が通常の2倍。',hint:'3枚以上の同属性で陣形を作り、通常より大きいコンボを発動しましょう。'}
].map(r=>Object.freeze({...r,rule:Object.freeze({...r.rule,rankCap:r.cap})})));
export function riftInfo(i){return Number.isInteger(i)&&i>=0&&i<RIFTS.length?RIFTS[i]:null;}
export function riftUnlocked(s,i){const t=riftInfo(i);return !!t&&(t.unlock<0||s.cleared.includes(t.unlock));}
export const battleRule=b=>b?.rules||null;
export const laneCapacity=b=>battleRule(b)?.capacity||2;
export const manaFor=(b,round,side=0)=>battleRule(b)?.mana??(round+2-(side===1&&b.mode!=='rift'&&b.stage===0?1:0));
const CROWN_WEIGHTS=[1,1,3,1,1];
export function objectiveLabel(rule){return rule?.objective==='crown'?'制圧点':rule?.objective==='chain'?'連続制圧':'制圧数';}
export function objectiveGoal(rule){return rule?.objective==='crown'?4:3;}
export function objectiveMetric(control,side,objective='normal'){
 if(objective==='crown')return control.reduce((sum,x,i)=>sum+(x===side?CROWN_WEIGHTS[i]:0),0);
 if(objective==='chain'){let best=0,run=0;for(const x of control){run=x===side?run+1:0;best=Math.max(best,run);}return best;}
 return control.filter(x=>x===side).length;
}
export function battleOutcome(report){return report.qualified[0]?'win':report.qualified[1]?'loss':'draw';}
export function masteryLevel(xp=0){return xp>=36?3:xp>=18?2:xp>=6?1:0;}
export function cardMastery(s,id){return masteryLevel(s.mastery?.[id]||0);}
const int=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;
const cleanName=(name,fallback)=>typeof name==='string'?name.replace(/[<>\u0000-\u001f]/g,'').trim().slice(0,16)||fallback:fallback;
function ownedDeck(a,owned){return Array.isArray(a)&&a.length===12&&new Set(a).size===12&&a.every(x=>Number.isInteger(x)&&CARDS[x]&&owned.includes(x));}
export function initialSave(){return {gold:100,owned:[...START_DECK,...GIFT_CARDS],deck:[...START_DECK],cleared:[],wins:0,losses:0,draws:0,
 mastery:{},slots:Array.from({length:SLOT_COUNT},(_,i)=>({name:'デッキ '+(i+1),deck:i===0?[...START_DECK]:null,leader:'serena'})),activeSlot:0,achievements:[],trials:[],gauntletDepth:0,gauntletRun:null,gauntletWins:0,riftCleared:[],riftWins:0,missionProgress:{},missionTracked:null};}
export function normalizeSave(s){
 let d=initialSave();if(!s||typeof s!=='object')return d;
 let valid=a=>Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&CARDS[x]))]:[];
 d.owned=[...new Set([...d.owned,...valid(s.owned)])];const deck=valid(s.deck).filter(x=>d.owned.includes(x));if(deck.length===12)d.deck=deck;
 d.gold=Number.isFinite(s.gold)?int(s.gold):d.gold;
 d.cleared=Array.isArray(s.cleared)?[...new Set(s.cleared.filter(x=>Number.isInteger(x)&&x>=0&&x<STAGES.length))]:[];
 for(let k of ['wins','losses','draws','gauntletWins','riftWins'])d[k]=int(s[k]);
 for(const id of d.owned){let xp=int(s.mastery?.[id],MASTERY_THRESHOLDS.at(-1));if(xp)d.mastery[id]=xp;}
 d.activeSlot=Number.isInteger(s.activeSlot)&&s.activeSlot>=0&&s.activeSlot<SLOT_COUNT?s.activeSlot:0;
 for(let i=0;i<SLOT_COUNT;i++){
  let sl=s.slots?.[i];d.slots[i]={name:cleanName(sl?.name,'デッキ '+(i+1)),deck:ownedDeck(sl?.deck,d.owned)?[...sl.deck]:null,leader:validLeader(sl?.leader)};
 }
 // Legacy deck and the active saved deck always stay in sync.
 d.slots[d.activeSlot].deck=[...d.deck];
 d.achievements=Array.isArray(s.achievements)?[...new Set(s.achievements.filter(id=>ACHIEVEMENTS.some(a=>a.id===id)))]:[];
 d.trials=Array.isArray(s.trials)?[...new Set(s.trials.filter(i=>Number.isInteger(i)&&i>=0&&i<FLOORS.length&&d.cleared.includes(i*3+2)))]:[];
 d.riftCleared=Array.isArray(s.riftCleared)?[...new Set(s.riftCleared.filter(i=>riftUnlocked(d,i)))]:[];
 d.missionProgress=normalizeMissionProgress(s.missionProgress);
 if(typeof s.missionTracked==='string')trackMission(d,s.missionTracked);
 const finale=d.cleared.includes(STAGES.length-1);
 d.gauntletDepth=finale?int(s.gauntletDepth,GAUNTLET_MAX):0;
 let run=s.gauntletRun;
 if(finale&&run&&Number.isInteger(run.depth)&&run.depth>=1&&run.depth<=GAUNTLET_MAX&&run.depth<=d.gauntletDepth+1&&Number.isInteger(run.step)&&run.step>=0&&run.step<3&&ownedDeck(run.deck,d.owned))d.gauntletRun={depth:run.depth,step:run.step,deck:[...run.deck],leader:validLeader(run.leader)};
 return d;
}
export function activateSlot(s,i){
 if(!Number.isInteger(i)||i<0||i>=SLOT_COUNT)return false;
 if(!s.slots[i].deck){s.slots[i].deck=[...s.deck];s.slots[i].leader=activeLeader(s);}
 s.activeSlot=i;s.deck=[...s.slots[i].deck];return true;
}
export function saveDeck(s,deck,leader=activeLeader(s)){
 if(!ownedDeck(deck,s.owned)||!leaderInfo(leader))return false;
 s.deck=[...deck];s.slots[s.activeSlot].deck=[...deck];s.slots[s.activeSlot].leader=leader;return true;
}
export function renameSlot(s,i,n){
 if(!Number.isInteger(i)||i<0||i>=SLOT_COUNT)return false;s.slots[i].name=cleanName(n,'デッキ '+(i+1));return true;
}
export function unlocked(s,i){return i===0||s.cleared.includes(i-1);}
export function rankUnlocked(s){let rank=1;while(rank<FLOORS.length&&s.cleared.includes(rank*3-1))rank++;return rank;}
export function stageTerrain(stage){const f=Math.floor(stage/3),t=TERRAIN.map((_,i)=>TERRAIN[(i+f)%5]);if(f>=3)t[(f-3)%5]=EXTRA_TERRAIN[f-3];return t;}
export function newBattle(deck,stage,rng=Math.random,options={}){
 let b={stage,mode:options.mode||'normal',challenge:options.challenge??null,rules:options.rules||null,mastery:options.mastery||[{},{}],leaders:[leaderInfo(options.leaders?.[0])?.id??null,leaderInfo(options.leaders?.[1])?.id??null],orders:[null,null],pendingOrder:null,round:1,energy:3,enemyEnergy:stage===0?2:3,hand:[],enemyHand:[],deck:shuffle(deck,rng),enemyDeck:shuffle(options.enemyDeck||TACTICS[stage].deck,rng),board:[Array.from({length:5},()=>[]),Array.from({length:5},()=>[])],pending:[],terrain:options.terrain||stageTerrain(stage),last:[],finished:false,log:[]};
 b.energy=manaFor(b,1,0);b.enemyEnergy=manaFor(b,1,1);
 if(options.enemyDeck)b.pactCounts=Object.fromEntries(ELEMENT_PACTS.map(q=>[q.element,options.enemyDeck.filter(id=>CARDS[id].element===q.element).length]));
 draw(b,0,4);draw(b,1,4);return b;
}
function draw(b,side,n){let hand=side?b.enemyHand:b.hand,d=side?b.enemyDeck:b.deck;while(n--&&hand.length<8&&d.length)hand.push(d.pop());}
const cloneBoard=board=>board.map(side=>side.map(l=>[...l]));
const laneOf=(lanes,id)=>lanes.findIndex(l=>l.includes(id));
const adjacent=l=>[l-1,l+1].filter(x=>x>=0&&x<5);
const LINK_EFFECTS=new Set(['transfer','seal','ward','wardWide']);
// Transfers are deployment actions, not passives: they cannot be retroactively sealed.
const PASSIVE=c=>!['plain','transfer','seal'].includes(c.effect);
function applyPlacement(lanes,original,p,moved,capacity=2){
 if(!Number.isInteger(p.lane)||p.lane<0||p.lane>=5||lanes[p.lane].length>=capacity||laneOf(lanes,p.id)!==-1)return false;
 if(p.moveId!=null){
  const from=laneOf(lanes,p.moveId);
  if(capacity<2||CARDS[p.id].effect!=='transfer'||lanes[p.lane].length!==0||from<0||from===p.lane||laneOf(original,p.moveId)<0||moved.has(p.moveId))return false;
  lanes[from].splice(lanes[from].indexOf(p.moveId),1);lanes[p.lane].push(p.moveId);moved.add(p.moveId);
 }
 lanes[p.lane].push(p.id);return true;
}
function applyPlan(original,list,capacity=2){
 const lanes=original.map(l=>[...l]),moved=new Set(),valid=[];
 for(const p of list)if(applyPlacement(lanes,original,p,moved,capacity))valid.push(p);
 return {lanes,moved,valid};
}
export function withPending(b){let board=cloneBoard(b.board);board[0]=applyPlan(b.board[0],b.pending,laneCapacity(b)).lanes;return board;}
// Terrain conditions are evaluated from public board state; no recursive power dependency.
function terrainBonus(t,c,own,round){
 switch(t.type){
  case'low':return c.cost<=2?1:0;case'solo':return own.length===1?2:0;
  case'strong':return c.power>=6?1:0;case'pair':return own.length===2?1:0;
  case'high':return c.cost>=4?2:0;case'star':return 1;
  case'dusk':return round>=4?3:0;case'element':return t.elements.includes(c.element)?t.bonus:0;
  case'cheap':return c.cost<=2?3:0;case'heavy':return c.cost>=3?3:0;
  case'crowd':return own.length===2?3:0;case'lone':return own.length===1?4:0;
  case'final':return round===6?5:0;default:return 0;
 }
}
// Attribute pacts are public, symmetric positional combos. They are board
// effects, so they do not introduce hidden deck bonuses or extra actions.
export const ELEMENT_PACTS=[
 {element:'光',name:'聖盾の盟約',short:'聖盾',condition:'光3枚以上を3つ以上の戦場に展開し、光の味方が結界で守られている',effect:'光全員＋1。結界で守られた光はさらに＋1',advice:'結界・広域結界を先に配置し、光を3戦場に分散。',preferred:['ward','wardWide','allBuff','pair']},
 {element:'炎',name:'紅蓮の盟約',short:'紅蓮',condition:'炎3枚以上を配置し、炎が敵と向かい合う戦場が2つ以上',effect:'敵と向かい合う炎＋1。敵が2枚ならさらに＋1',advice:'相手の配置を見ながら、敵のいる2戦場以上に炎を展開。',preferred:['weaken','strongEnemy','enemyPair','awaken','snipe']},
 {element:'水',name:'蒼流の盟約',short:'蒼流',condition:'水3枚以上が連続する3つの戦場に存在',effect:'3戦場の連鎖に含まれる水の味方＋2',advice:'水を横一列に展開し、転移で途切れた連鎖を修復。',preferred:['transfer','adjBuff','elementBuff','terrain','allBuff']},
 {element:'森',name:'翠樹の盟約',short:'翠樹',condition:'森3枚以上を配置し、同じ戦場に森が2枚いる',effect:'森全員＋1。森2枚の戦場ではさらに＋1',advice:'支援型の森と相棒を同じ戦場に置き、別の戦場に3枚目を出す。',preferred:['allyBuff','pair','adjBuff','allBuff','resonance']},
 {element:'闇',name:'月蝕の盟約',short:'月蝕',condition:'闇3枚以上を配置し、闇の封印が敵の常時能力を1つ以上無効化',effect:'敵と向かい合う闇＋1。封印された敵が正面にいればさらに＋1',advice:'敵の常時能力を持つカードの正面に闇の封印を配置。',preferred:['seal','snipe','weaken','strongEnemy','adjWeaken']},
 {element:'雷',name:'雷鳴の盟約',short:'雷鳴',condition:'左端・中央・右端（第1・3・5戦場）に雷が1枚以上ずつ存在',effect:'第1・3・5戦場の雷の味方＋2',advice:'3つの指定戦場を意識し、隣接支援や全体強化で補助。',preferred:['solo','emptyEnemy','allBuff','resonance','transfer','elementBuff']}
];
const PACT_INDEX=Object.fromEntries(ELEMENT_PACTS.map((p,i)=>[p.element,i]));
const PACT_PROFILE_COUNTS=TACTICS.map(p=>Object.fromEntries(ELEMENT_PACTS.map(q=>[q.element,p.deck.filter(id=>CARDS[id].element===q.element).length])));
// All checks use board positions and existing sealed/ward results, never
// computed combat strength. This keeps calculations order-independent.
function computePacts(board,sealed,ward,multiplier=1){
 const combos=[],bonus=board.map(side=>side.map(l=>l.map(()=>0)));
 for(let s=0;s<2;s++){
  const own=board[s],enemy=board[1-s],counts=Array.from({length:6},()=>[0,0,0,0,0]);
  own.forEach((lane,l)=>lane.forEach(id=>counts[PACT_INDEX[CARDS[id].element]][l]++));
  const rows=[];
  for(let e=0;e<6;e++){
   const spec=ELEMENT_PACTS[e],c=counts[e],n=c.reduce((a,b)=>a+b,0),occupied=c.filter(Boolean).length;
   let condition=false,progress='',readiness=0,qualifying=[];
   switch(e){
    case 0:{
     const protectedLanes=c.filter((v,l)=>v&&ward[s][l]).length;
     condition=occupied>=3&&protectedLanes>0;
     progress=`展開 ${Math.min(occupied,3)}/3戦場 · ${protectedLanes?'結界あり':'結界なし'}`;
     readiness=(Math.min(3,occupied)/3+Number(protectedLanes>0))/2;
     break;
    }
    case 1:{
     qualifying=c.map((v,l)=>v&&enemy[l].length?l:-1).filter(x=>x!==-1);
     condition=qualifying.length>=2;progress=`交戦 ${Math.min(qualifying.length,2)}/2戦場`;readiness=Math.min(2,qualifying.length)/2;break;
    }
    case 2:{
     let longest=0,run=0;for(const x of c){run=x?run+1:0;longest=Math.max(longest,run);}
     for(let l=0;l<=2;l++)if(c[l]&&c[l+1]&&c[l+2])for(let q=l;q<l+3;q++)if(!qualifying.includes(q))qualifying.push(q);
     condition=longest>=3;progress=`連続 ${Math.min(longest,3)}/3戦場`;readiness=Math.min(3,longest)/3;break;
    }
    case 3:{
     condition=c.some(x=>x>=2);progress=condition?'森のペアあり':'森のペアなし';readiness=condition?1:n?0.5:0;break;
    }
    case 4:{
     qualifying=c.map((v,l)=>v&&enemy[l].length?l:-1).filter(x=>x!==-1);
     condition=own.some((lane,l)=>lane.some(id=>CARDS[id].element==='闇'&&CARDS[id].effect==='seal')&&sealed[1-s][l].some(Boolean));
     progress=condition?'闇の封印成功':'闇の封印が必要';readiness=condition?1:own.flat().some(id=>CARDS[id].element==='闇'&&CARDS[id].effect==='seal') ? .5 : 0;break;
    }
    case 5:{
     qualifying=[0,2,4].filter(l=>c[l]>0);condition=qualifying.length===3;progress=`指定 ${qualifying.length}/3戦場`;readiness=qualifying.length/3;break;
    }
   }
   const active=n>=3&&condition;let total=0;
   if(active){
    own.forEach((lane,l)=>lane.forEach((id,i)=>{
     if(CARDS[id].element!==spec.element)return;
     const value=e===0?(ward[s][l]?2:1):e===3?(c[l]>=2?2:1):!qualifying.includes(l)?0:e===1?(enemy[l].length===2?2:1):e===4?(sealed[1-s][l].some(Boolean)?2:1):2;
     bonus[s][l][i]=value*multiplier;total+=value*multiplier;
    }));
   }
   rows.push({element:spec.element,count:n,active,total,progress,readiness});
  }
  combos.push(rows);
 }
 return {combos,bonus};
}
// A player can change/cancel an order until the simultaneous reveal. The
// computer sees only b.orders, never b.pendingOrder or b.pending.
export function canOrder(b,side=0){
 return !!b&&!b.finished&&b.round>=3&&b.round<=6&&!!leaderInfo(b.leaders?.[side])&&!b.orders?.[side];
}
export function queueOrder(b,lane){
 if(!canOrder(b)||!Number.isInteger(lane)||lane<0||lane>=5)return false;
 b.pendingOrder=lane;return true;
}
export function cancelOrder(b){
 if(!canOrder(b)||b.pendingOrder==null)return false;
 b.pendingOrder=null;return true;
}
function orderSpec(b,side,lane){return {id:b.leaders[side],lane,round:b.round};}
export function battleOrders(b,preview=false){
 const orders=b.orders||[null,null];
 return preview&&canOrder(b)&&Number.isInteger(b.pendingOrder)?[orderSpec(b,0,b.pendingOrder),orders[1]]:orders;
}
export function battleReport(b,preview=false){
 return calculate(preview?withPending(b):b.board,b.terrain,b.round,b.mastery,battleOrders(b,preview),b.rules);
}
export function calculate(board,terrain,round,mastery=[{},{}],orders=[],rules=null){
 const sealed=board.map((side,s)=>side.map((l,i)=>l.map(id=>PASSIVE(CARDS[id])&&board[1-s][i].some(n=>CARDS[n].effect==='seal'))));
 const active=(s,l,i)=>!sealed[s][l][i];
 const novaActive=board.map(side=>side.map(l=>l.map(()=>false)));
 const boardCount=board.map(side=>side.reduce((n,l)=>n+l.length,0));
 const issued=orders.map(o=>!!leaderInfo(o?.id)&&Number.isInteger(o.lane)&&o.lane>=0&&o.lane<5&&round>=3&&round>=(o.round??3));
 const ward=board.map((side,s)=>side.map((_,l)=>[l,...adjacent(l)].some(src=>side[src].some((id,i)=>active(s,src,i)&&(CARDS[id].effect==='wardWide'||(src===l&&CARDS[id].effect==='ward'))))));
 const effective=terrain.map((t,l)=>board.some((side,s)=>side[l].some((id,i)=>CARDS[id].effect==='terrain'&&active(s,l,i)))?STAR_TERRAIN:t);
 let power=board.map((side,s)=>side.map(l=>l.map(id=>CARDS[id].power+(mastery?.[s]?.[id]||0))));
 function add(s,l,amount){for(let i=0;i<power[s][l].length;i++)power[s][l][i]+=amount;}
 function weaken(s,l,amount){if(!ward[s][l])add(s,l,-amount);}
 for(let side=0;side<2;side++)for(let l=0;l<5;l++)for(let i=0;i<board[side][l].length;i++){
  let c=CARDS[board[side][l][i]],a=c.amount,own=board[side][l],enemy=board[1-side][l],adj=adjacent(l),t=effective[l].type,p=power[side][l];
  const terrainPower=terrainBonus(effective[l],c,own,round);p[i]+=terrainPower;
  if(!active(side,l,i))continue;
  switch(c.effect){
   case'pair':if(own.length===2)p[i]+=a;break;
   case'solo':if(own.length===1)p[i]+=a;break;
   case'enemyPair':if(enemy.length===2)p[i]+=a;break;
   case'emptyEnemy':if(!enemy.length)p[i]+=a;break;
   case'strongEnemy':if(enemy.some(id=>CARDS[id].power>=6))p[i]+=a;break;
   case'adjAlly':if(adj.some(x=>board[side][x].length))p[i]+=a;break;
   case'late':if(round===6)p[i]+=a;break;
   case'awaken':if(round>=5)p[i]+=a;break;
   case'weaken':weaken(1-side,l,a);break;
   case'adjWeaken':adj.forEach(x=>weaken(1-side,x,a));break;
   case'allyBuff':p.forEach((_,j)=>{if(j!==i)p[j]+=a;});break;
   case'adjBuff':adj.forEach(x=>add(side,x,a));break;
   case'allBuff':for(let x=0;x<5;x++)if(x!==l)add(side,x,a);break;
   case'resonance':p[i]+=Math.min(3,board[side].flat().filter(id=>id!==c.id&&CARDS[id].element===c.element).length)*a;break;
   case'snipe':if(enemy.length&&!ward[1-side][l]){const max=Math.max(...enemy.map(id=>CARDS[id].power));enemy.forEach((id,j)=>{if(CARDS[id].power===max)power[1-side][l][j]-=a;});}break;
   case'elementBuff':board[side].forEach((lane,x)=>lane.forEach((id,j)=>{if(id!==c.id&&CARDS[id].element===c.element)power[side][x][j]+=a;}));break;
   case'terrainBond':if(terrainPower>0)p[i]+=a;break;
   case'link':adj.forEach(x=>board[side][x].forEach((id,j)=>{if(LINK_EFFECTS.has(CARDS[id].effect))power[side][x][j]+=a;}));break;
   case'rally':if(issued[side]){p[i]+=a;novaActive[side][l][i]=true;}break;
   case'overwatch':for(const x of adj)if(!ward[1-side][x])board[1-side][x].forEach((id,j)=>{if(CARDS[id].cost>=4){power[1-side][x][j]-=a;novaActive[side][l][i]=true;}});break;
   case'flank':if(adj.length===2&&adj.every(x=>board[side][x].length)){p[i]+=a;novaActive[side][l][i]=true;}break;
   case'duality':if(own.some(id=>CARDS[id].element!==c.element)){own.forEach((id,j)=>{if(j===i||CARDS[id].element!==c.element)p[j]+=a;});novaActive[side][l][i]=true;}break;
   case'underdog':if(boardCount[side]<boardCount[1-side]){p[i]+=a;novaActive[side][l][i]=true;}break;
  }
 }
 const {combos,bonus:comboBonus}=computePacts(board,sealed,ward,rules?.pactMultiplier||1);
 for(let side=0;side<2;side++)for(let l=0;l<5;l++)for(let i=0;i<board[side][l].length;i++){
  const c=CARDS[board[side][l][i]];
  if(c.effect==='pactBond'&&active(side,l,i)&&combos[side][PACT_INDEX[c.element]].active){power[side][l][i]+=c.amount;novaActive[side][l][i]=true;}
 }
 // Orders are independent of card abilities; seal cannot remove an order.
 // The enemy's ward does protect against Luna's direct strength reduction.
 const leaderBonus=board.map(side=>side.map(l=>l.map(()=>0)));
 const orderEffects=[0,0];
 for(let side=0;side<2;side++){
  const o=orders?.[side],l=o?.lane,id=o?.id;
  if(!leaderInfo(id)||!Number.isInteger(l)||l<0||l>=5||round<(o.round??3)||round<3)continue;
  const own=board[side][l],enemy=board[1-side][l];
  const grant=(s,x,j,v)=>{leaderBonus[s][x][j]+=v;orderEffects[side]+=Math.abs(v);};
  if(id==='serena'&&own.length===2)own.forEach((_,j)=>grant(side,l,j,2));
  if(id==='flare'&&enemy.length)own.forEach((_,j)=>grant(side,l,j,2));
  if(id==='mio')for(const x of adjacent(l))board[side][x].forEach((_,j)=>grant(side,x,j,1));
  if(id==='leaf'&&own.length===1)grant(side,l,0,4);
  if(id==='luna'&&!ward[1-side][l])enemy.forEach((_,j)=>grant(1-side,l,j,-2));
  if(id==='raika')own.forEach((cid,j)=>{if(CARDS[cid].cost<=2)grant(side,l,j,2);});
 }
 power=power.map((side,s)=>side.map((l,i)=>l.map((p,j)=>Math.max(0,p+comboBonus[s][i][j]+leaderBonus[s][i][j]))));
 const totals=power.map(side=>side.map(l=>l.reduce((s,x)=>s+x,0))),control=totals[0].map((p,l)=>p>totals[1][l]?0:p<totals[1][l]?1:-1),count=[control.filter(x=>x===0).length,control.filter(x=>x===1).length];
 const objective=rules?.objective||'normal',goal=objectiveGoal(rules),metric=[0,1].map(side=>objectiveMetric(control,side,objective)),qualified=metric.map(m=>m>=goal);
 return {power,totals,control,count,objective,goal,metric,qualified,sealed,ward,terrain:effective,combos,comboBonus,leaderBonus,orderEffects,novaActive};
}
export function placementLimit(b,side=0){return b.rules?.placements??(b.round<3||(side===1&&b.mode!=='rift'&&b.stage===0&&b.round<5)?1:2);}
export function energyLeft(b){return b.energy-b.pending.reduce((s,p)=>s+CARDS[p.id].cost,0);}
export function canQueue(b,id,lane){return !b.finished&&b.pending.length<placementLimit(b)&&Number.isInteger(lane)&&lane>=0&&lane<5&&b.hand.includes(id)&&!b.pending.some(p=>p.id===id)&&CARDS[id].cost<=energyLeft(b)&&withPending(b)[0][lane].length<laneCapacity(b);}
function moveOptions(lanes,original,id,lane,moved,capacity=2){
 if(capacity<2||CARDS[id].effect!=='transfer'||lanes[lane].length!==0)return [];
 return original.flat().filter(x=>laneOf(lanes,x)!==-1&&laneOf(lanes,x)!==lane&&!moved.has(x));
}
export function transferOptions(b,id,lane){if(!canQueue(b,id,lane))return [];let plan=applyPlan(b.board[0],b.pending,laneCapacity(b));return moveOptions(plan.lanes,b.board[0],id,lane,plan.moved,laneCapacity(b));}
export function queue(b,id,lane,moveId=null){if(!canQueue(b,id,lane)||moveId!==null&&!transferOptions(b,id,lane).includes(moveId))return false;b.pending.push({id,lane,...(moveId!==null?{moveId}:{})});return true;}
export function undo(b,id){if(b.finished)return;b.pending=applyPlan(b.board[0],b.pending.filter(p=>p.id!==id),laneCapacity(b)).valid;}
// The core scoring prioritizes winning three lanes, not raw aggregate strength.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Margin of the weakest lane needed to complete the specific win objective.
function goalMargin(m,objective='normal'){
 if(objective==='crown')return Math.max(Math.min(...[m[0],m[1],m[3],m[4]]),...([0,1,3,4].map(i=>Math.min(m[2],m[i]))));
 if(objective==='chain')return Math.max(Math.min(m[0],m[1],m[2]),Math.min(m[1],m[2],m[3]),Math.min(m[2],m[3],m[4]));
 return [...m].sort((a,b)=>b-a)[2];
}
function controlValue(report,round){
 let margins=report.totals[1].map((p,l)=>p-report.totals[0][l]);
 let v=margins.reduce((sum,m,l)=>sum+(clamp(m,-6,6)*1.05+(m>0?3.5:m===0?0:-1.65))*(report.objective==='crown'&&l===2?2:1)+report.totals[1][l]*.15-report.totals[0][l]*.13,0);
 let win=report.metric[1],third=goalMargin(margins,report.objective),goal=report.goal;
 // On the final turn, achieving 3 lanes outweighs all raw/role points.
 if(round===6)v+=report.qualified[1]?110+win*8:report.qualified[0]?-100:0;
 else v+=Math.max(0,goal-Math.abs(win-goal))*.75+clamp(third,-6,6)*(report.objective==='normal'?.5:2.1);
 if(report.objective!=='normal')v+=win*2.2-report.metric[0]*1.4;
 return v;
}
// Estimated reply risk uses only the publicly visible open slots, never the
// player's exact unplayed cards. This is important on the simultaneous final turn.
function replyRisk(b,report,board){
 const margins=report.totals[1].map((v,l)=>v-report.totals[0][l]),open=board[0].map(l=>laneCapacity(b)-l.length);
 const step=5+STAGES[b.stage].rank,slots=open.map((x,i)=>x?i:-1).filter(i=>i>=0);
 if(!slots.length)return 0;
 let trials=0,wins=0,worst=7,third=0;
 const test=(i,j)=>{
  const m=[...margins];if(i>=0)m[i]-=step;if(j>=0)m[j]-=step;
  const n=objectiveMetric(m.map(x=>x>0?1:x<0?0:-1),1,report.objective);wins+=n>=report.goal?1:0;worst=Math.min(worst,n);third+=clamp(goalMargin(m,report.objective),-10,10);trials++;
 };
 for(const i of slots){test(i,-1);if(placementLimit(b,0)>1)for(const j of slots)if(j>=i&&(j!==i||open[i]>1))test(i,j);}
 return (wins/trials)*34+worst*4+third/trials*.7;
}
export function evaluateEnemyBoard(b,board,report=null){
 const p=TACTICS[b.stage],r=report||calculate(board,b.terrain,b.round,b.mastery,b.orders,b.rules),lanes=board[1],enemy=board[0];
 const counts=lanes.map(l=>l.length),occupied=counts.filter(Boolean).length,solo=counts.filter(n=>n===1).length;
 const adjacentPairs=counts.slice(0,4).reduce((sum,n,i)=>sum+Math.min(n,counts[i+1]),0),central=counts[1]+counts[2]+counts[3];
 const secured=counts.reduce((sum,n,i)=>sum+(r.ward[1][i]?n:0),0);
 const sealed=r.sealed[0].flat().filter(Boolean).length;
 const contested=counts.reduce((sum,n,i)=>sum+(enemy[i].length&&n?1:0),0);
 const inEnemyLanes=counts.reduce((sum,n,i)=>sum+(enemy[i].length?n:0),0);
 const early=b.round<=3;
 let base=controlValue(r,b.round),role=0;
 switch(p.style){
  case'solo':role=solo*1.35+occupied*.65;break;
  case'link':role=adjacentPairs*2.15+occupied*.35;break;
  case'center':role=adjacentPairs*1.7+central*1.25+counts[2]*1.25;break;
  case'disrupt':role=sealed*2.2+inEnemyLanes*.75+contested*.45-r.totals[0].reduce((a,v)=>a+v,0)*.25;break;
  case'tempo':role=occupied*(early?2.8:1.0)+solo*(early?1.25:.3);break;
  case'guard':role=secured*1.65+adjacentPairs*.85;break;
  case'late':{
   if(b.round<6){let projected=calculate(board,b.terrain,6,b.mastery,b.orders,b.rules);let forecast=controlValue(projected,5);
    base=base*.65+forecast*.35;
   }
   role=lanes.flat().filter(id=>['late','awaken','resonance','terrainBond'].includes(CARDS[id].effect)).length*1.2;
   break;
  }
  case'counter':role=sealed*2.7+contested*1.5+inEnemyLanes*.9-r.totals[0].reduce((a,v)=>a+v,0)*.4;break;
  case'adaptive':{
   if(b.round<6){let projected=calculate(board,b.terrain,6,b.mastery,b.orders,b.rules);base=base*.82+controlValue(projected,5)*.18;}
   let margins=r.totals[1].map((v,l)=>v-r.totals[0][l]).sort((a,b)=>b-a);
   role=clamp(margins[2],-8,8)*1.1+secured*.4;
   break;
  }
 }
 // Incomplete pacts can shape the next deployment; actual activated bonuses
 // already appear in calculate(). Only the CPU's own thematic deck is read.
 if(b.round<6){
  const available=b.pactCounts||PACT_PROFILE_COUNTS[b.stage];
  let potential=r.combos[1].filter(x=>available[x.element]>=3&&!x.active&&x.count>0)
    .map(x=>Math.min(2,x.count)*.5+x.readiness*.7).sort((a,z)=>z-a);
  base+=((potential[0]||0)+.35*(potential[1]||0))*(b.rules?.pactMultiplier||1);
 }
 // Late game shifts all styles toward the actual win condition.
 if(b.stage>=2&&b.round>=3&&b.round<6){
  const expect=4.2+STAGES[b.stage].rank*.55;
  const future=r.totals[1].map((x,l)=>x-r.totals[0][l]+(laneCapacity(b)-counts[l])*expect-(laneCapacity(b)-enemy[l].length)*expect);
  base+=clamp(goalMargin(future,r.objective),-8,8)*.65;
 }
 if(b.stage>=2&&b.round===6)base+=replyRisk(b,r,board);
 return base+role*(b.round>=5?.35:b.round===4?.7:1);
}
function placementPreference(b,board,p){
 const c=CARDS[p.id],style=TACTICS[b.stage].style,target=board[0][p.lane],round=b.round;
 let n=.24*c.cost+.55;
 if(laneCapacity(b)===1&&['pair','allyBuff','transfer','enemyPair','resonance','duality'].includes(c.effect))n-=c.effect==='resonance'?0:.65;
 if(style==='solo'&&['solo','emptyEnemy','adjAlly'].includes(c.effect))n+=.9;
 if((style==='link'||style==='center')&&['pair','adjBuff','allyBuff','link','allBuff','elementBuff'].includes(c.effect))n+=1;
 if(style==='tempo')n+=(round<=3?3.1:1.3)/c.cost;
 if(style==='guard'&&['ward','wardWide','allBuff','adjBuff','link','elementBuff'].includes(c.effect))n+=1.4;
 if(style==='disrupt'||style==='counter'){
  if(['seal','weaken','adjWeaken','strongEnemy','enemyPair','snipe'].includes(c.effect)){
   const opportunities=c.effect==='adjWeaken'?adjacent(p.lane).reduce((a,l)=>a+board[0][l].length,0):target.length;
   n+=opportunities>0?.8+opportunities*.55:round<=4?-2.6:0;
  }
 }
 // Awakening units are valued for future power, but the CPU also tries to save counters for later.
 if(style==='late'&&round>=4&&['late','awaken','enemyPair','resonance'].includes(c.effect))n+=1.5;
 if(style==='late'&&round<=2&&['late','awaken'].includes(c.effect))n-=.75;
 return n;
}
// Final-round threat probes: plausible public-information responses, not a peek
// at the actual hand/deck/pending plans. Use the same hypothetical scenarios
// for every shortlisted CPU move so the comparison is fair.
export function finalThreatScenarios(b){
 const lanes=b.board[0],played=lanes.flat(),slots=lanes.reduce((n,l)=>n+laneCapacity(b)-l.length,0);
 const limit=Math.min(placementLimit(b,0),12-played.length,slots);
 if(limit<=0)return [[]];
 const rank=b.rules?.rankCap??Math.max(STAGES[b.stage].rank,...played.map(id=>CARDS[id].rank));
 const pool=CARDS.filter(c=>c.rank<=rank&&c.cost<=(b.rules?.costCap??Infinity)&&!played.includes(c.id));
 const pick=(pred,maxCost=5,except=-1)=>pool.filter(c=>pred(c)&&c.cost<=maxCost&&c.id!==except).sort((a,z)=>(z.power+z.amount*.7-z.cost*.3)-(a.power+a.amount*.7-a.cost*.3)||z.rank-a.rank||a.id-z.id)[0];
 const strong=pick(c=>true),cheap=pick(c=>true,3),seal=pick(c=>c.effect==='seal',4),support=pick(c=>['allBuff','adjBuff','elementBuff','duality'].includes(c.effect),5),weaken=pick(c=>['weaken','adjWeaken','snipe','overwatch'].includes(c.effect),4),move=pick(c=>c.effect==='transfer',4);
 const second=pick(c=>true,3,cheap?.id);
 const hands=[[strong,cheap],[seal,strong],[support,cheap],[weaken,cheap],[move,cheap],[cheap,second]];
 const publicMastery=Object.fromEntries(played.map(id=>[id,b.mastery?.[0]?.[id]||0])),mastery=[publicMastery,b.mastery?.[1]||{}];
 const scenarios=[[]],unique=new Set(['']);
 for(const hand of hands){
  const cards=[...new Map(hand.filter(Boolean).map(c=>[c.id,c])).values()];
  const candidates=[];
  function visit(plan,ls,moved,mana){
   if(plan.length){
    const r=calculate([ls,b.board[1]],b.terrain,6,mastery,b.orders,b.rules);
    // A hypothetical player prefers a third captured lane.
    let score=-controlValue(r,6)+r.metric[0]*3;
    candidates.push({plan,score});
   }
   if(plan.length>=limit)return;
   for(const c of cards)if(c.cost<=mana&&!plan.some(p=>p.id===c.id)){
    for(let lane=0;lane<5;lane++)if(ls[lane].length<laneCapacity(b)){
     for(const moveId of [null,...moveOptions(ls,lanes,c.id,lane,moved,laneCapacity(b))]){
      const next=ls.map(l=>[...l]),nm=new Set(moved),p={id:c.id,lane,...(moveId!==null?{moveId}:{})};
      if(applyPlacement(next,lanes,p,nm,laneCapacity(b)))visit([...plan,p],next,nm,mana-c.cost);
     }
    }
   }
  }
  visit([],lanes,new Set(),manaFor(b,6,0));
  candidates.sort((a,z)=>z.score-a.score);
  // Keep a strong representative of each ability family, including singleton plays.
  const top=candidates[0],single=candidates.find(x=>x.plan.length===1);
  for(const row of [top,single])if(row){
   const key=JSON.stringify(row.plan);
   if(!unique.has(key)){scenarios.push(row.plan);unique.add(key);}
  }
 }
 return scenarios;
}
export function finalSafety(b,board,scenarios){
 if(!scenarios.length)return 0;
 const publicMastery=Object.fromEntries(b.board[0].flat().map(id=>[id,b.mastery?.[0]?.[id]||0]));
 const mastery=[publicMastery,b.mastery?.[1]||{}],baseline=controlValue(calculate(board,b.terrain,6,mastery,b.orders,b.rules),6);
 let sum=0,worst=Infinity;
 for(const actions of scenarios){
  const next=applyPlan(board[0],actions,laneCapacity(b)).lanes;
  const value=controlValue(calculate([next,board[1]],b.terrain,6,mastery,b.orders,b.rules),6);
  sum+=value;worst=Math.min(worst,value);
 }
 // A small worst-case term discourages relying on one fragile winning lane.
 return (sum/scenarios.length-baseline)*.65+(worst-baseline)*.10;
}
// Beam search over the legal action sequences. The second placement is evaluated
// with the first already applied, including adjacent buffs, sealing and transfers.
// Only previously committed board information is read: never b.pending or b.hand.
export function chooseEnemy(b,rng=Math.random){
 const profile=TACTICS[b.stage],initial=cloneBoard(b.board),limit=placementLimit(b,1),base=evaluateEnemyBoard(b,initial);
 const root={board:initial,hand:[...b.enemyHand],mana:b.enemyEnergy,moved:new Set(),plan:[],bonus:0,score:base};
 let beam=[root],best=root,shortlist=[root];
 for(let depth=0;depth<limit;depth++){
  const candidates=[];
  for(const node of beam)for(const id of node.hand){
   const c=CARDS[id];if(c.cost>node.mana)continue;
   for(let lane=0;lane<5;lane++){
    if(node.board[1][lane].length>=laneCapacity(b))continue;
    for(const moveId of [null,...moveOptions(node.board[1],b.board[1],id,lane,node.moved,laneCapacity(b))]){
     const nextBoard=cloneBoard(node.board),nextMoved=new Set(node.moved),p={id,lane,...(moveId!==null?{moveId}:{})};
     if(!applyPlacement(nextBoard[1],b.board[1],p,nextMoved,laneCapacity(b)))continue;
     const bonus=node.bonus+placementPreference(b,node.board,p),score=evaluateEnemyBoard(b,nextBoard)+bonus+(rng()-.5)*profile.noise;
     candidates.push({board:nextBoard,hand:node.hand.filter(x=>x!==id),mana:node.mana-c.cost,moved:nextMoved,plan:[...node.plan,p],bonus,score});
    }
   }
  }
  if(!candidates.length)break;
  candidates.sort((a,b)=>b.score-a.score);
  // Deduplicate equivalent boards to keep different tactical branches in the beam.
  const seen=new Set();beam=[];
  for(const c of candidates){
   const key=c.board[1].map(l=>[...l].sort((a,b)=>a-b).join(',')).join('|')+';'+[...c.moved].sort((a,b)=>a-b).join(',');
   if(seen.has(key))continue;seen.add(key);beam.push(c);if(beam.length>=profile.beam)break;
  }
  shortlist.push(...beam);
  if(beam[0].score>best.score||(b.round<6&&!best.plan.length))best=beam[0];
 }
 if(b.round===6&&b.stage>=2&&shortlist.length>1){
  const scenarios=finalThreatScenarios(b);
  const alreadyWins=calculate(best.board,b.terrain,6,b.mastery,b.orders,b.rules).qualified[1];
  let bestRobust=-Infinity,chosen=best;
  for(const node of shortlist){
   if(alreadyWins&&calculate(node.board,b.terrain,6,b.mastery,b.orders,b.rules).qualified[1]===false)continue;
   const score=node.score+finalSafety(b,node.board,scenarios);
   if(score>bestRobust){bestRobust=score;chosen=node;}
  }
  best=chosen;
 }
 return best.plan;
}
// The enemy evaluates its own committed-board + proposed-card placements
// only. It deliberately waits until at least R4 for its once-per-match order.
export function chooseEnemyOrder(b,plan){
 if(!canOrder(b,1)||b.round<4)return null;
 const board=[b.board[0],applyPlan(b.board[1],plan,laneCapacity(b)).lanes],orders=battleOrders(b);
 const baseline=calculate(board,b.terrain,b.round,b.mastery,orders,b.rules);
 let best=null,score=0;
 for(let l=0;l<5;l++){
  const order=orderSpec(b,1,l);
  const r=calculate(board,b.terrain,b.round,b.mastery,[orders[0],order],b.rules);
  if(r.orderEffects[1]===0&&!board[1].some((l,x)=>l.some((id,j)=>CARDS[id].effect==='rally'&&r.novaActive[1][x][j])))continue;
  let gain=controlValue(r,b.round)-controlValue(baseline,b.round);
  // Prefer orders that flip or secure contested lanes rather than overkill.
  if(b.round<6&&r.orderEffects[1]<3&&r.metric[1]<=baseline.metric[1])continue;
  gain+=(r.metric[1]-baseline.metric[1])*3;
  if(gain>score){score=gain;best=order;}
 }
 return best;
}
export function commit(b,rng=Math.random){
 if(b.finished)return null;
 let own=applyPlan(b.board[0],b.pending,laneCapacity(b)).valid,enemy=chooseEnemy(b,rng);
 const ownOrder=canOrder(b)&&Number.isInteger(b.pendingOrder)?orderSpec(b,0,b.pendingOrder):null,enemyOrder=chooseEnemyOrder(b,enemy);
 if(!b.orders)b.orders=[null,null];
 if(ownOrder)b.orders[0]=ownOrder;if(enemyOrder)b.orders[1]=enemyOrder;b.pendingOrder=null;
 for(let [side,list] of [[0,own],[1,enemy]]){
  b.board[side]=applyPlan(b.board[side],list,laneCapacity(b)).lanes;
  let h=side?b.enemyHand:b.hand;for(let p of list)h.splice(h.indexOf(p.id),1);
 }
 b.pending=[];b.last=enemy.map(p=>({...p,side:1})).concat(own.map(p=>({...p,side:0})));
 let round=b.round,report=calculate(b.board,b.terrain,round,b.mastery,b.orders,b.rules);
 b.log.push({round,own:own.map(p=>({...p})),enemy:enemy.map(p=>({...p})),totals:report.totals.map(a=>[...a]),control:[...report.control],count:[...report.count],metric:[...report.metric],objective:report.objective,orders:[ownOrder,enemyOrder],orderEffects:[...report.orderEffects],missionSealed:report.sealed[1].flat().filter(Boolean).length,missionProtected:b.board[0].reduce((n,l,i)=>n+(report.ward[0][i]?l.length:0),0),novas:b.board.map((side,s)=>side.flatMap((lane,l)=>lane.filter((id,i)=>report.novaActive[s][l][i]))),combos:report.combos.map(side=>side.filter(x=>x.active).map(({element,total})=>({element,total})))});
 if(round===6){b.finished=true;let result=battleOutcome(report);return {report,round,result};}
 b.round++;b.energy=manaFor(b,b.round,0);b.enemyEnergy=manaFor(b,b.round,1);draw(b,0,2);draw(b,1,2);return {report,round,result:null};
}
export function settle(s,stage,result,rng=Math.random){
 let out={gold:0,card:null,first:false};
 if(result==='win'){
  s.wins++;out.first=!s.cleared.includes(stage);out.gold=out.first?firstReward(stage):stage>=9?Math.floor(packCost(Math.floor(stage/3)+1)/3):25;s.gold+=out.gold;
  if(out.first){
   s.cleared.push(stage);
   const floor=Math.floor(stage/3)+1,rank=rankUnlocked(s);
   if(stage<8){
    let cap=stage>=5?3:stage>=1?2:1;
    let pool=CARDS.filter(c=>c.rank<=cap&&!s.owned.includes(c.id));
    if(pool.length){let c=pool[Math.floor(rng()*pool.length)];s.owned.push(c.id);out.card=c.id;}
   }else{
    // Boss victory awards a card from the newly unlocked rank when possible.
    let pool=CARDS.filter(c=>c.rank===(STAGES[stage].boss?rank:floor)&&!s.owned.includes(c.id));
    if(!pool.length)pool=CARDS.filter(c=>c.rank<=rank&&!s.owned.includes(c.id));
    if(pool.length){let c=pool[Math.floor(rng()*pool.length)];s.owned.push(c.id);out.card=c.id;}
   }
  }
 }else if(result==='loss'){s.losses++;out.gold=10;s.gold+=10;}else {s.draws++;out.gold=15;s.gold+=15;}
 return out;
}
export function buyPack(s,rank,rng=Math.random){
 if(!Number.isInteger(rank)||rank<1||rank>FLOORS.length||rank>rankUnlocked(s))return null;
 let cost=packCost(rank),pool=CARDS.filter(c=>c.rank===rank&&!s.owned.includes(c.id));
 if(s.gold<cost||!pool.length)return null;
 s.gold-=cost;
 // The new side-grade is guaranteed on the first opening while unowned.
 const nova=pool.find(c=>c.nova),ids=nova?[nova.id,...shuffle(pool.filter(c=>!c.nova),rng).slice(0,1).map(c=>c.id)]:shuffle(pool,rng).slice(0,2).map(c=>c.id);
 s.owned.push(...ids);return ids;
}

const deckCardScore=(c,mastery)=>(c.power+masteryLevel(mastery[c.id]||0))*.85+c.rank*.6-c.cost*1.3+(
  c.effect==='seal'?4.5:c.effect==='wardWide'?4.1:c.effect==='ward'?2.1:
  c.effect==='allBuff'?c.amount*3.1:c.effect==='adjBuff'?c.amount*2.2:
  c.effect==='adjWeaken'?c.amount*1.8:c.effect==='weaken'?c.amount*1.4:
  c.effect==='snipe'?c.amount*.85:c.effect==='allyBuff'?c.amount*.9:
  c.effect==='duality'?c.amount*1.25:c.effect==='pactBond'?c.amount*.65:c.effect==='overwatch'?c.amount*.9:c.effect==='rally'?c.amount*.85:c.effect==='flank'?c.amount*.7:c.effect==='underdog'?c.amount*.6:c.effect==='elementBuff'?c.amount*1.3:c.effect==='resonance'?c.amount*.9:c.effect==='link'?c.amount*.95:c.effect==='transfer'?2.3:c.amount*.67);
export function recommendDeck(owned,mastery={}){
 const cards=owned.map(id=>CARDS[id]).filter(Boolean);
 const rank=Math.max(...cards.map(c=>c.rank));
 const score=c=>deckCardScore(c,mastery);
 const sorted=[...cards].sort((a,b)=>score(b)-score(a)||a.id-b.id),deck=[];
 const add=(pred,n,cap=12)=>{for(let c of sorted){if(n<=0||deck.length>=cap)break;if(pred(c)&&!deck.includes(c)){deck.push(c);n--;}}};
 // One seal and one broad defense from any tier, plus support for several lanes.
 add(c=>c.effect==='seal'&&c.rank>=Math.max(1,rank-3),1);add(c=>['wardWide','ward'].includes(c.effect)&&c.rank>=Math.max(1,rank-3),1);
 add(c=>['adjBuff','allBuff','adjWeaken'].includes(c.effect)&&c.rank>=Math.max(1,rank-3),2);
 add(c=>c.cost<=2,Math.max(0,5-deck.filter(c=>c.cost<=2).length));
 add(c=>c.cost<=3,Math.max(0,10-deck.filter(c=>c.cost<=3).length));
 add(c=>c.cost>=4,Math.max(0,2-deck.filter(c=>c.cost>=4).length));add(()=>true,12);
 return deck.slice(0,12).map(c=>c.id);
}

// Opponent-specific recommendations use owned cards and public enemy decks.
const COUNTERS={
 solo:{title:'連携で単独戦力を突破',effects:['pair','allyBuff','adjBuff','seal','snipe','allBuff'],hint:'同じ戦場・隣接戦場の強化で、単独の敵を上回る。'},
 link:{title:'連携の発生源を止める',effects:['seal','adjWeaken','weaken','snipe','wardWide'],hint:'支援元を封印すると、離れた戦場も弱くなる。'},
 center:{title:'両端と中央の1戦場を狙う',effects:['solo','transfer','seal','allBuff','emptyEnemy','adjWeaken'],hint:'外側は単独戦力で確保し、中央を封印や転移で奪う。'},
 disrupt:{title:'封印・弱体化に耐える',effects:['ward','wardWide','plain','transfer','seal'],hint:'結界と高い基礎戦力により、妨害されても制圧できる布陣を作る。'},
 tempo:{title:'序盤を守り終盤で逆転',effects:['late','awaken','adjBuff','allBuff','enemyPair','weaken'],hint:'安価なカードも残しつつ、終盤の増援と広範囲支援を備える。'},
 guard:{title:'結界と支援元を封じる',effects:['seal','plain','strongEnemy','enemyPair','allBuff','transfer'],hint:'結界を封印してから弱体化、または基礎戦力で突破する。'},
 late:{title:'覚醒前に封印を準備',effects:['seal','snipe','strongEnemy','weaken','adjWeaken','wardWide'],hint:'終盤強化カードの正面を空け、最後に封印できるようにする。'},
 counter:{title:'広域結界と基礎戦力を重視',effects:['wardWide','ward','seal','plain','transfer','solo'],hint:'戦力低下への対策を備え、強いカードを分散する。'},
 adaptive:{title:'妨害と広範囲支援を両立',effects:['seal','wardWide','allBuff','transfer','adjBuff','elementBuff'],hint:'封印・結界と複数戦場を強化できる支援をバランスよく持つ。'}
};
export function deckAnalysis(deck,stage){
 const cards=[...new Set(deck)].map(id=>CARDS[id]).filter(Boolean),profile=COUNTERS[TACTICS[stage]?.style]||COUNTERS.adaptive;
 const cost=Array.from({length:5},(_,i)=>cards.filter(c=>i===4?c.cost>=5:c.cost===i+1).length);
 const counters=cards.filter(c=>profile.effects.includes(c.effect));
 const support=cards.filter(c=>['adjBuff','allBuff','adjWeaken','elementBuff','link','duality','overwatch'].includes(c.effect)).length;
 const elements=Object.fromEntries(['光','炎','水','森','闇','雷'].map(e=>[e,cards.filter(c=>c.element===e).length]));
 const avg=cards.length?cards.reduce((n,c)=>n+c.cost,0)/cards.length:0;
 return {profile,cost,counters:counters.map(c=>c.id),low:cost[0]+cost[1],support,avg,elements};
}
export function recommendCounterDeck(owned,mastery={},stage){
 const cards=[...new Set(owned)].map(id=>CARDS[id]).filter(Boolean);
 if(cards.length<12)return [];
 const maxRank=Math.max(...cards.map(c=>c.rank)),profile=COUNTERS[TACTICS[stage]?.style]||COUNTERS.adaptive,deck=[];
 const score=c=>deckCardScore(c,mastery)+(profile.effects.includes(c.effect)?4.5:0)+(profile.effects.indexOf(c.effect)===0?1.5:0);
 const sorted=[...cards].sort((a,b)=>score(b)-score(a)||a.id-b.id);
 const available=c=>!deck.includes(c);
 const add=(pred,n)=>{for(const c of sorted){if(n<=0||deck.length>=12)break;if(available(c)&&pred(c)){deck.push(c);n--;}}};
 // A tactical core first; do not sacrifice many ranks just to count more counters.
 const strong=c=>c.rank>=Math.max(1,maxRank-3);
 add(c=>c.effect==='seal'&&strong(c),1);
 if(profile.effects.includes('wardWide')||profile.effects.includes('ward'))add(c=>['ward','wardWide'].includes(c.effect)&&strong(c),1);
 add(c=>profile.effects.includes(c.effect)&&strong(c)&&c.cost<=3,Math.max(0,4-deck.filter(c=>profile.effects.includes(c.effect)).length));
 add(c=>c.cost<=2,Math.max(0,5-deck.filter(c=>c.cost<=2).length));
 add(c=>c.cost<=3,Math.max(0,9-deck.filter(c=>c.cost<=3).length));
 add(c=>c.cost>=4,Math.max(0,2-deck.filter(c=>c.cost>=4).length));
 add(()=>true,12);
 return deck.map(c=>c.id);
}
export function recommendElementDeck(owned,mastery={},element){
 const cards=[...new Set(owned)].map(id=>CARDS[id]).filter(Boolean),spec=ELEMENT_PACTS.find(p=>p.element===element);
 if(!spec||cards.length<12||cards.filter(c=>c.element===element).length<3)return [];
 const maxRank=Math.max(...cards.map(c=>c.rank));
 const color=cards.filter(c=>c.element===element),strong=color.filter(c=>c.rank>=Math.max(1,maxRank-4));
 const goal=Math.min(6,Math.max(3,strong.length));
 const deck=[];
 const score=c=>deckCardScore(c,mastery)+(c.element===element?4:0)+(spec.preferred.includes(c.effect)||c.effect==='pactBond'?2:0);
 const sorted=[...cards].sort((a,b)=>score(b)-score(a)||a.id-b.id);
 const num=pred=>deck.filter(pred).length,match=c=>c.element===element,cheap=c=>c.cost<=2,mid=c=>c.cost<=3;
 const add=(pred,count,limitHigh=true)=>{
  for(const c of sorted){
   if(count<=0||deck.length>=12)break;
   if(deck.includes(c)||!pred(c)||limitHigh&&c.cost>=4&&num(x=>x.cost>=4)>=3)continue;
   deck.push(c);count--;
  }
 };
 // Include a useful anchor, particularly an actual ward or a dark seal.
 if(element==='光')add(c=>match(c)&&['ward','wardWide'].includes(c.effect),1);
 if(element==='光'&&!num(c=>['ward','wardWide'].includes(c.effect)))add(c=>['ward','wardWide'].includes(c.effect),1);
 if(element==='闇')add(c=>match(c)&&c.effect==='seal',1);
 // Keep enough low-cost theme cards to actually deploy the combo.
 add(c=>match(c)&&cheap(c),Math.max(0,Math.min(3,goal)-num(c=>match(c)&&cheap(c))));
 add(c=>match(c)&&mid(c),Math.max(0,goal-num(match)));
 add(c=>match(c),Math.max(0,goal-num(match)));
 // If the needed third themed card is expensive, it remains worth including.
 if(num(match)<3)add(match,3-num(match),false);
 add(cheap,Math.max(0,5-num(cheap)));
 add(mid,Math.max(0,9-num(mid)));
 add(c=>['seal','wardWide','allBuff','adjBuff'].includes(c.effect),1);
 add(()=>true,12);
 if(deck.length<12)add(()=>true,12,false);
 return deck.map(c=>c.id);
}
export function startCounterBattle(s,stage,rng=Math.random){
 if(!Number.isInteger(stage)||stage<0||stage>=STAGES.length||!unlocked(s,stage))return null;
 const deck=recommendCounterDeck(s.owned,s.mastery,stage);
 if(!ownedDeck(deck,s.owned))return null;
 const b=newBattle(deck,stage,rng,{mastery:[masteryMap(s,deck),{}],leaders:[activeLeader(s),enemyLeaderFor(stage)]});
 b.counterDeck=true;return b;
}
// Phase 5: passive mastery, retroactive achievements, rank-capped trials and
// a persistent five-depth three-win gauntlet. All rewards remain local and
// applied exactly once to a completed battle object.
export function masteryMap(s,deck){return Object.fromEntries(deck.map(id=>[id,cardMastery(s,id)]));}
export function grantMastery(s,played,result){
 const xp=result==='win'?3:result==='draw'?2:1,leveled=[],earned=[];
 for(const id of new Set(played)){
  if(!s.owned.includes(id))continue;
  let before=s.mastery[id]||0,after=Math.min(36,before+xp);if(after===before)continue;
  s.mastery[id]=after;earned.push({id,xp:after-before});if(masteryLevel(after)>masteryLevel(before))leveled.push({id,level:masteryLevel(after)});
 }
 return {xp,leveled,earned};
}
const ach=(id,name,desc,reward,target,value)=>({id,name,desc,reward,target,value});
const floorCount=s=>FLOORS.filter((_,i)=>s.cleared.includes(i*3+2)).length;
const learned=(s,l)=>s.owned.filter(id=>cardMastery(s,id)>=l).length;
export const ACHIEVEMENTS=[
 ach('win1','最初の盟約','初勝利',50,1,s=>s.wins),ach('win10','星界の挑戦者','通算10勝',100,10,s=>s.wins),
 ach('win30','戦場の指揮官','通算30勝',180,30,s=>s.wins),ach('win100','百戦の英雄','通算100勝',400,100,s=>s.wins),
 ...[3,6,9,12].map((n,i)=>ach('floor'+n,['翠星の帰還者','機巧の征服者','精霊樹の盟友','星界の覇者'][i],'第'+n+'階層のボス撃破',100+n*15,n,floorCount)),
 ...[24,36,60,84,108,120].map((n,i)=>ach('collection'+n,['カード収集家','星の収集家','盟約の記録者','星界の書庫','108の記録','完全なる図鑑'][i],n+'種類のカードを収集',80+n*3,n,s=>s.owned.length)),
 ach('nova6','新星の盟友','新星カードを6種類収集',260,6,s=>s.owned.filter(id=>CARDS[id].nova).length),
 ach('nova12','新星の蒐集者','新星カードを12種類収集',500,12,s=>s.owned.filter(id=>CARDS[id].nova).length),
 ach('master1','共に戦う者','熟練Lv1のカードを1枚育成',60,1,s=>learned(s,1)),
 ach('master5','精鋭の盟友','熟練Lv2のカードを5枚育成',160,5,s=>learned(s,2)),
 ach('master3','極めし契約','熟練Lv3のカードを1枚育成',200,1,s=>learned(s,3)),
 ach('master12','星界の精鋭','熟練Lv3のカードを12枚育成',450,12,s=>learned(s,3)),
 ...[1,6,12].map((n,i)=>ach('trial'+n,['試練への一歩','試練の英雄','超越者'][i],'高難易度試練を'+n+'個制覇',100+n*25,n,s=>s.trials.length)),
 ...[1,3,6].map((n,i)=>ach('rift'+n,['異界への扉','異界の戦術家','六彩の覇者'][i],'異界戦を'+n+'種類制覇',100+n*50,n,s=>s.riftCleared.length)),
 ...[1,3,5].map((n,i)=>ach('gauntlet'+n,['深淵への扉','深淵の踏破者','終極の覇王'][i],'深度'+n+'を制覇',300+n*120,n,s=>s.gauntletDepth))
];
export function awardAchievements(s){
 const out=[];
 for(const a of ACHIEVEMENTS)if(!s.achievements.includes(a.id)&&a.value(s)>=a.target){s.achievements.push(a.id);s.gold+=a.reward;out.push(a);}
 return out;
}
const trialNames=['孤星の挑戦','水鏡の陣','極光の試練','砂海の逆襲','潮流の制約','時の試練','満月の決闘','凍結の領域','生命樹の守護','境界の反転','天光の戦律','星冠の最終試練'];
export function trialInfo(i){
 if(!Number.isInteger(i)||i<0||i>=FLOORS.length)return null;
 const stage=i*3+2,cap=STAGES[stage].rank,bonus=i<3?1:i<8?2:3;
 let terrain=stageTerrain(stage);terrain[(i+1)%5]=EXTRA_TERRAIN[i%EXTRA_TERRAIN.length];terrain[(i+3)%5]=EXTRA_TERRAIN[(i+4)%EXTRA_TERRAIN.length];
 return {id:i,name:trialNames[i],stage,cap,bonus,terrain,reward:180+35*i};
}
export function trialUnlocked(s,i){return !!trialInfo(i)&&s.cleared.includes(i*3+2);}
export function trialDeck(s,i){let t=trialInfo(i);if(!t)return [];return recommendDeck(s.owned.filter(id=>CARDS[id].rank<=t.cap),s.mastery);}
export function validTrialDeck(s,i,deck){let t=trialInfo(i);return !!t&&ownedDeck(deck,s.owned)&&deck.every(id=>CARDS[id].rank<=t.cap);}
function enemyMastery(stage,bonus){return Object.fromEntries(TACTICS[stage].deck.map(id=>[id,bonus]));}
const riftAllowed=(t,c)=>c&&c.rank<=t.cap&&c.cost<=(t.rule.costCap??Infinity);
export function validRiftDeck(s,i,deck){const t=riftInfo(i);return !!t&&ownedDeck(deck,s.owned)&&deck.every(id=>riftAllowed(t,CARDS[id]));}
export function riftDeck(s,i){
 const t=riftInfo(i);if(!t)return [];
 return buildRiftDeck(s.owned,t);
}
function buildRiftDeck(owned,t){
 const cards=[...new Set(owned)].map(id=>CARDS[id]).filter(c=>riftAllowed(t,c));
 if(cards.length<12)return [];
 if(t.id===5){
  // Choose the deepest playable attribute; use the existing synergy builder.
  const groups=ELEMENT_PACTS.map(p=>({p,cards:cards.filter(c=>c.element===p.element)})).filter(x=>x.cards.length>=3);
  groups.sort((a,b)=>(b.cards.length-a.cards.length)||b.cards.reduce((sum,c)=>sum+deckCardScore(c,{}),0)-a.cards.reduce((sum,c)=>sum+deckCardScore(c,{}),0));
  if(groups.length){const result=recommendElementDeck(cards.map(c=>c.id),{},groups[0].p.element);if(result.length===12)return result;}
 }
 const score=c=>{
  let v=deckCardScore(c,{});
  if(t.id===0){if(['pair','allyBuff','enemyPair','transfer','duality'].includes(c.effect))v-=4;if(['solo','allBuff','emptyEnemy','adjBuff'].includes(c.effect))v+=3;v+=c.power*.5;}
  if(t.id===1)v+=(4-c.cost)*2+(c.cost===1?1.5:0);
  if(t.id===2)v+=c.cost*2+c.power*.6+(['late','awaken','allBuff','adjBuff','overwatch'].includes(c.effect)?3:0);
  if(t.id===3)v+=['pair','seal','ward','wardWide','allyBuff','weaken','snipe'].includes(c.effect)?3:0;
  if(t.id===4)v+=['adjBuff','adjWeaken','link','allBuff','transfer','flank'].includes(c.effect)?4:0;
  return v;
 };
 const sorted=[...cards].sort((a,b)=>score(b)-score(a)||a.id-b.id),deck=[];
 const add=(pred,n)=>{for(const c of sorted){if(n<=0||deck.length===12)break;if(!deck.includes(c)&&pred(c)){deck.push(c);n--;}}};
 if(t.id===1){add(c=>c.cost===1,3);add(c=>c.cost<=2,Math.max(0,8-deck.length));}
 else if(t.id!==2){add(c=>c.cost<=2,5);add(c=>c.cost<=3,Math.max(0,9-deck.length));}
 if(t.id===2)add(c=>c.cost>=3,6);
 add(()=>true,12);
 return deck.map(c=>c.id);
}
export function riftEnemyDeck(i){
 const t=riftInfo(i);if(!t)return [];
 if(i===0)return [...START_DECK];
 // A dedicated, rule-legal roster, not the campaign foe's card ranks.
 return buildRiftDeck(CARDS.filter(c=>riftAllowed(t,c)).map(c=>c.id),t);
}
export function startRiftBattle(s,i,deck=s.deck,leader=activeLeader(s),rng=Math.random){
 const t=riftInfo(i);if(!t||!riftUnlocked(s,i)||!validRiftDeck(s,i,deck)||!leaderInfo(leader))return null;
 const enemyDeck=riftEnemyDeck(i);
 return newBattle(deck,t.stage,rng,{mode:'rift',challenge:i,rules:t.rule,mastery:[{},{}],leaders:[leader,t.foeLeader],enemyDeck});
}
export function startNormalBattle(s,stage,rng=Math.random){
 if(!Number.isInteger(stage)||stage<0||stage>=STAGES.length||!unlocked(s,stage))return null;
 return newBattle(s.deck,stage,rng,{mastery:[masteryMap(s,s.deck),{}],leaders:[activeLeader(s),enemyLeaderFor(stage)]});
}
export function startTrialBattle(s,i,deck=s.deck,rng=Math.random){
 const t=trialInfo(i);if(!t||!trialUnlocked(s,i)||!validTrialDeck(s,i,deck))return null;
 return newBattle(deck,t.stage,rng,{mode:'trial',challenge:i,mastery:[masteryMap(s,deck),enemyMastery(t.stage,t.bonus)],terrain:t.terrain,leaders:[activeLeader(s),enemyLeaderFor(t.stage,'trial')]});
}
export function gauntletUnlocked(s){return s.cleared.includes(STAGES.length-1);}
export function startGauntlet(s,depth,deck=s.deck){
 if(!gauntletUnlocked(s)||s.gauntletRun||!Number.isInteger(depth)||depth<1||depth>GAUNTLET_MAX||depth>s.gauntletDepth+1||!ownedDeck(deck,s.owned))return false;
 s.gauntletRun={depth,step:0,deck:[...deck],leader:activeLeader(s)};return true;
}
export function gauntletInfo(depth,step){
 // Each depth has three hand-picked opponents; each fight has two public
 // special fields, plus a modest enemy mastery bonus.
 const stages=[[29,32,35],[31,26,35],[28,32,35],[30,33,35],[32,34,35]];
 if(!Number.isInteger(depth)||depth<1||depth>GAUNTLET_MAX||!Number.isInteger(step)||step<0||step>=3)return null;
 let stage=stages[depth-1][step],bonus=depth,terrain=stageTerrain(stage);
 terrain[(depth+step)%5]=EXTRA_TERRAIN[(depth+2*step)%9];
 terrain[(depth+step+2)%5]=EXTRA_TERRAIN[(depth+2*step+4)%9];
 return {stage,bonus,terrain};
}
export function nextGauntletBattle(s,rng=Math.random){
 const run=s.gauntletRun;if(!run||!gauntletUnlocked(s))return null;
 let t=gauntletInfo(run.depth,run.step);if(!t)return null;
 return newBattle(run.deck,t.stage,rng,{mode:'gauntlet',challenge:{depth:run.depth,step:run.step},mastery:[masteryMap(s,run.deck),enemyMastery(t.stage,t.bonus)],terrain:t.terrain,leaders:[validLeader(run.leader),enemyLeaderFor(t.stage,'gauntlet')]});
}
export function abortGauntlet(s){if(!s.gauntletRun)return false;s.gauntletRun=null;return true;}
export function settleBattle(s,b,result,rng=Math.random){
 if(!b?.finished||b.settled||!['win','loss','draw'].includes(result))return null;
 const actual=calculate(b.board,b.terrain,6,b.mastery,b.orders,b.rules);
 const expected=battleOutcome(actual);
 if(expected!==result)return null;
 // Validate active run / trial before updating rewards.
 if(b.mode==='trial'&&!trialUnlocked(s,b.challenge))return null;
 if(b.mode==='rift'&&!riftUnlocked(s,b.challenge))return null;
 if(b.mode==='gauntlet'&&(!s.gauntletRun||s.gauntletRun.depth!==b.challenge.depth||s.gauntletRun.step!==b.challenge.step))return null;
 b.settled=true;
 let out={gold:0,card:null,first:false,depthClear:false,runEnded:false};
 if(b.mode==='normal')out={...out,...settle(s,b.stage,result,rng)};
 else{
  if(result==='win'){
   s.wins++;
   if(b.mode==='rift'){const t=riftInfo(b.challenge);s.riftWins++;out.first=!s.riftCleared.includes(b.challenge);if(out.first)s.riftCleared.push(b.challenge);out.gold=out.first?t.reward:Math.floor(t.reward*.25);}
   if(b.mode==='trial'){const t=trialInfo(b.challenge);out.first=!s.trials.includes(b.challenge);if(out.first)s.trials.push(b.challenge);out.gold=out.first?t.reward:Math.floor(t.reward*.25);}
   if(b.mode==='gauntlet'){
    const run=s.gauntletRun;s.gauntletWins++;out.gold=100+run.depth*40;run.step++;
    if(run.step===3){out.depthClear=true;out.first=run.depth>s.gauntletDepth;if(out.first)s.gauntletDepth=run.depth;out.gold+=out.first?400+run.depth*150:150+run.depth*30;s.gauntletRun=null;out.runEnded=true;}
   }
  }else if(result==='loss'){s.losses++;out.gold=10;if(b.mode==='gauntlet'){s.gauntletRun=null;out.runEnded=true;}}
  else{s.draws++;out.gold=15;}
  s.gold+=out.gold;
 }
 out.mastery=grantMastery(s,b.board[0].flat(),result);
 out.missions=advanceMissions(s,b,result,CARDS);
 out.achievements=awardAchievements(s);out.achievementGold=out.achievements.reduce((n,a)=>n+a.reward,0);
 return out;
}
