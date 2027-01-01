// Phase 11: permanent, one-time tactical challenges. No daily timer,
// no hidden objectives; only actual, committed rounds in completed wins count.
export const MISSION_CATEGORIES=Object.freeze([
 {id:'tactics',name:'戦術の心得',icon:'⚑',color:'#e9c88a',desc:'配置・戦術指令・逆転の技を磨く'},
 {id:'pacts',name:'六色の盟約',icon:'✦',color:'#93d5e9',desc:'各属性の陣形を完成させる'},
 {id:'novas',name:'新星の契約',icon:'✧',color:'#d7a6f7',desc:'6つの新能力を発動させる'},
 {id:'rifts',name:'異界の攻略',icon:'◇',color:'#97d8bf',desc:'特殊ルールの真価を引き出す'}
].map(Object.freeze));
const task=(id,category,name,desc,hint,reward,avatar,kind,key=null,target=1)=>({id,category,name,desc,hint,reward,avatar,kind,key,target});
export const MISSIONS=Object.freeze([
 task('t-order','tactics','軍師の号令','戦術指令で実際に戦力を補正した対戦に3回勝利する。','第3R以降に指令を発令。効果のある戦場を選ぼう。',120,0,'order',null,3),
 task('t-shift','tactics','空間を越えて','1回の対戦中、味方の転移を2回成功させて勝利する。','エアリスとナビアなど、転移カードを2枚編成。配置済みの味方が必要。',180,24,'transfer'),
 task('t-seal','tactics','沈黙の布陣','同時に敵の常時能力を2枚以上封印した対戦に勝利する。','敵が2枚並ぶ戦場に封印役を置くか、複数戦場を封印する。',150,25,'seal'),
 task('t-ward','tactics','聖盾の守備隊','結界で味方3枚以上を同時に保護した対戦に勝利する。','広域結界なら隣の戦場も守れる。結界役を封印されないように。',150,35,'ward'),
 task('t-comeback','tactics','終局の逆転','第4R終了時の自軍制圧が1戦場以下で、最終的に3戦場以上を制圧して勝利する。','最終Rに向けて空き枠を温存。覚醒や全体支援で逆転しよう。',220,8,'comeback'),
 task('t-perfect','tactics','星界の完全制圧','最終ラウンドで5戦場すべてを制圧して勝利する。','戦力を各戦場に配分し、最後の1戦場を転移や支援で奪おう。',260,11,'perfect'),
 ...[
  ['光','聖盾の証','光を3戦場に展開し、結界を使う。',26],
  ['炎','紅蓮の証','炎を3枚以上出し、2戦場以上で敵と向かい合う。',1],
  ['水','蒼流の証','水のカードを隣り合う3戦場に並べる。',2],
  ['森','翠樹の証','森を3枚以上出し、うち2枚を同じ戦場に並べる。',3],
  ['闇','月蝕の証','闇を3枚以上出し、闇の封印を成功させる。',25],
  ['雷','雷鳴の証','第1・3・5戦場に雷のカードを出す。',5]
 ].map(([e,n,h,a],i)=>task('p-'+i,'pacts',n,e+'の属性コンボを1回以上発動した対戦に勝利する。',h,160,a,'pact',e)),
 ...[
  ['rally','指揮の新星','アリア・ヴィクトリア。指令を発令してから戦う。',108],
  ['pactBond','盟約の新星','フィオナ・ネリス。同じ属性のコンボを発動する。',109],
  ['overwatch','迎撃の新星','セシル・サラマ。隣のコスト4以上の敵を狙う。',110],
  ['flank','挟撃の新星','ラーヴァ・エルネ。自身の両隣に味方を置く。',111],
  ['duality','異彩の新星','ルーチェ・ルリカ。同じ戦場に異属性の味方を置く。',112],
  ['underdog','逆境の新星','ミカヅキ・アビス。敵より場のカードが少ない状況を作る。',113]
 ].map(([key,n,h,a],i)=>task('n-'+i,'novas',n,'「'+['指揮連動','盟約連動','迎撃','挟撃','異彩','逆境'][i]+'」を実際に発動した対戦に勝利する。',h,180,a,'nova',key)),
 task('r-0','rifts','孤星の五人','孤星の決闘：最終ラウンドで5戦場すべてに味方カードを配置し、勝利する。','1枚置いた戦場へ増援できないため、最初の配置が重要。',150,3,'rift',0),
 task('r-1','rifts','小さな奇跡','枯渇の星界：最終ラウンドでコスト1の味方を3枚以上配置して勝利する。','リーフ・ピピ・コハク・ティカなどを編成しよう。',180,15,'rift',1),
 task('r-2','rifts','魔力の奔流','無尽の魔力：最終ラウンドでコスト4以上の味方を4枚以上配置して勝利する。','毎R1枚ずつ。大型カードを4枚以上編成して引き込もう。',210,18,'rift',2),
 task('r-3','rifts','二戦場の王冠','星冠争奪戦：中央を含むちょうど2戦場を制圧して勝利する。','中央3点と外側1点の計4点で勝利。残りの戦場を追わない。',220,43,'rift',3),
 task('r-4','rifts','四連の戦線','連環の戦陣：隣り合う4戦場以上を連続制圧して勝利する。','隣接支援を連鎖させ、4つ目の戦場まで奪う。',260,49,'rift',4),
 task('r-5','rifts','六彩の至高','六彩の共鳴：最終ラウンドに属性コンボが発動した状態で勝利する。','同じ属性で陣形を作り、最後までコンボを維持する。',230,63,'rift',5)
 ].map(Object.freeze));
const BY_ID=new Map(MISSIONS.map(m=>[m.id,m]));
export const missionInfo=id=>typeof id==='string'?BY_ID.get(id)||null:null;
export const missionValue=(save,m)=>Math.min(m.target,Math.max(0,Number.isFinite(save.missionProgress?.[m.id])?Math.floor(save.missionProgress[m.id]):0));
export const missionDone=(save,m)=>missionValue(save,m)>=m.target;
export function normalizeMissionProgress(raw){
 const progress={};
 for(const m of MISSIONS){const n=missionValue({missionProgress:raw},m);if(n)progress[m.id]=n;}
 return progress;
}
export function missionUnlocked(s,m){
 return m.kind!=='rift'||m.key===0||s.cleared?.includes(m.key*3-1);
}
export function trackMission(s,id){
 if(id===null){s.missionTracked=null;return true;}
 const m=missionInfo(id);
 if(!m||missionDone(s,m)||!missionUnlocked(s,m))return false;
 s.missionTracked=id;return true;
}
// Selected and canceled cards, predicted effects and uncommitted orders are
// intentionally not consulted. The log only receives rows after commit().
export function missionEvidence(b,cards){
 const rows=Array.isArray(b?.log)?b.log:[],last=rows.at(-1);
 const own=b?.board?.[0]||[],finalCards=own.flat();
 const pacts=new Set(rows.flatMap(z=>(z.combos?.[0]||[]).map(p=>p.element)));
 const novas=new Set(rows.flatMap(z=>(z.novas?.[0]||[]).map(id=>cards[id]?.effect).filter(Boolean)));
 return {
  full:rows.length===6&&rows.every((z,i)=>z.round===i+1),
  mode:b?.mode,challenge:b?.challenge,
  orders:rows.some(z=>(z.orderEffects?.[0]||0)>0),
  transfers:rows.reduce((n,z)=>n+(z.own||[]).filter(p=>p.moveId!==null&&p.moveId!==undefined).length,0),
  seals:Math.max(0,...rows.map(z=>z.missionSealed||0)),
  wards:Math.max(0,...rows.map(z=>z.missionProtected||0)),
  round4:rows.find(z=>z.round===4)?.count?.[0],
  finalLanes:last?.count?.[0]??0,finalControl:last?.control||[],finalMetric:last?.metric?.[0]??0,
  finalObjective:last?.objective||'normal',
  pacts,novas,finalPacts:last?.combos?.[0]?.length||0,
  occupied:own.filter(l=>l.length).length,cheap:finalCards.filter(id=>cards[id]?.cost===1).length,
  heavy:finalCards.filter(id=>cards[id]?.cost>=4).length
 };
}
// This function is also used for live status, but the award function below
// requires validated battle settlement and a complete six-round log.
export function missionCondition(m,e){
 switch(m.kind){
  case'order':return e.orders;
  case'transfer':return e.transfers>=2;
  case'seal':return e.seals>=2;
  case'ward':return e.wards>=3;
  case'comeback':return e.round4!==undefined&&e.round4<=1&&e.finalLanes>=3;
  case'perfect':return e.finalLanes===5;
  case'pact':return e.pacts.has(m.key);
  case'nova':return e.novas.has(m.key);
  case'rift':
   if(e.mode!=='rift'||e.challenge!==m.key)return false;
   return [e.occupied===5,e.cheap>=3,e.heavy>=4,e.finalLanes===2&&e.finalControl[2]===0,e.finalMetric>=4,e.finalPacts>0][m.key];
 }
 return false;
}
// Called exactly once inside settleBattle, after the normal outcome is checked
// and run validity has been verified. Progress and gold are saved together.
export function advanceMissions(s,b,result,cards){
 const e=missionEvidence(b,cards),changes=[],completed=[];let gold=0;
 if(!b?.finished||!b.settled||!e.full||result!=='win')return {changes,completed,gold};
 s.missionProgress ||= {};
 for(const m of MISSIONS){
  const before=missionValue(s,m);
  if(before>=m.target||!missionUnlocked(s,m)||!missionCondition(m,e))continue;
  const value=before+1,done=value===m.target;
  s.missionProgress[m.id]=value;changes.push({mission:m,value,done});
  if(done){completed.push(m);gold+=m.reward;if(s.missionTracked===m.id)s.missionTracked=null;}
 }
 s.gold+=gold;return {changes,completed,gold};
}
