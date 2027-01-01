// Phase 4: stable IDs 36–107; eight individually tuned cards per new rank.
// Power and effects grow separately to preserve tactical counters across tiers.
const ranks=[
 {area:'琥珀の砂海',pack:'琥珀の誓約',icon:'☀',color:'#f0b86d',bg:'#44311d',styles:['tempo','disrupt','center'],cards:[
 ['砂金の騎士 アンバー','光',2,6,'pair',3],['泉の祈祷師 サフィ','水',2,5,'adjBuff',2],['砂嵐の影刃 ザハラ','闇',3,7,'snipe',4],['業火の召喚士 イグナ','炎',3,7,'awaken',5],['砂花の精霊 カクト','森',1,4,'solo',3],['陽炎の幻術師 ミラージュ','雷',2,5,'seal',0],['蜃気楼の舞姫 レイナ','水',3,8,'transfer',0],['太陽環の女帝 ソレイユ','光',4,9,'allBuff',2]]},
 {area:'蒼海の神殿',pack:'蒼海の祝福',icon:'≈',color:'#67d3e4',bg:'#173747',styles:['link','counter','guard'],cards:[
 ['珊瑚の癒し手 コラル','森',2,6,'allyBuff',5],['波紋の歌姫 ウミネ','水',2,6,'elementBuff',2],['白波の剣姫 シェリ','光',3,10,'solo',2],['深淵の潮魔 ネレア','闇',3,8,'weaken',3],['紅帆の船長 マリナ','炎',2,6,'strongEnemy',5],['真珠の奏者 パール','雷',1,4,'adjBuff',1],['海藻の弓姫 アクア','森',3,9,'adjWeaken',2],['大海の女王 タリア','水',4,10,'wardWide',0]]},
 {area:'機巧の時計塔',pack:'歯車の律動',icon:'⚙',color:'#d2a585',bg:'#3b2c2a',styles:['tempo','late','adaptive'],cards:[
 ['時計工房の職人 ティア','雷',1,5,'pair',3],['銅翼の技師 コッパ','炎',2,7,'adjAlly',3],['機鋼の剣姫 フェルメ','光',3,11,'plain',0],['刻の観測者 テンポ','水',3,8,'late',7],['金環の護衛 ギアナ','光',2,7,'ward',0],['電光の操縦士 ボルト','雷',2,6,'resonance',3],['黒鉄の錬成師 オニクス','闇',3,9,'seal',0],['時環の機神 アルカ','森',4,10,'allBuff',3]]},
 {area:'月影の庭園',pack:'月冠の幻影',icon:'☾',color:'#b3a2f2',bg:'#30284d',styles:['solo','disrupt','late'],cards:[
 ['月白の騎士 ルーシェ','光',2,8,'emptyEnemy',4],['月鏡の預言者 セレネ','水',3,10,'terrainBond',5],['蝕月の影姫 シャドウ','闇',3,10,'snipe',6],['月兎の祈り手 ラビィ','森',1,5,'allyBuff',5],['月泉の巫女 ミズハ','水',2,7,'transfer',0],['流星の舞姫 ステラ','炎',2,8,'awaken',5],['月光の聖奏師 リオラ','雷',2,7,'link',4],['朔月の女帝 ノクタ','闇',4,12,'resonance',3]]},
 {area:'永久凍土の城',pack:'氷冠の結晶',icon:'❄',color:'#89d3ff',bg:'#1c354b',styles:['counter','guard','center'],cards:[
 ['霜矢の狩人 フロウ','水',2,8,'weaken',4],['雪華の王女 スノウ','光',3,10,'wardWide',0],['氷盾の聖騎士 ブリザ','光',2,9,'pair',4],['吹雪の魔導士 シヴァ','闇',3,10,'adjWeaken',2],['極彩の旅姫 アウラ','炎',2,8,'snipe',5],['雪芽の精霊 ニエル','森',1,6,'adjBuff',2],['氷雷の槍姫 ヴォルテ','雷',3,12,'strongEnemy',6],['凍天の女帝 クリスタ','水',4,12,'allBuff',3]]},
 {area:'原初の精霊樹',pack:'生命樹の盟約',icon:'❋',color:'#9bd885',bg:'#223b2b',styles:['link','tempo','guard'],cards:[
 ['古樹の弓姫 フォリア','森',2,9,'adjAlly',4],['黒茨の魔女 ブライア','闇',3,10,'adjWeaken',3],['金枝の聖女 オーリア','光',2,8,'elementBuff',3],['紅樹の剣姫 アカネ','炎',3,12,'enemyPair',6],['花雨の癒し手 サクラ','水',1,6,'allyBuff',6],['聖獣の使い手 ラスタ','森',2,9,'resonance',3],['精霊の舞姫 シルヴィ','雷',2,8,'link',5],['万樹の女神 ドリア','森',4,13,'adjBuff',4]]},
 {area:'虚無の境界',pack:'次元の断章',icon:'◈',color:'#c69be9',bg:'#39243f',styles:['disrupt','counter','adaptive'],cards:[
 ['裂界の魔女 リフト','闇',3,11,'seal',0],['紅蓮の虚空騎士 ヴァルカ','炎',3,13,'strongEnemy',7],['境界の旅姫 ポルタ','水',2,9,'transfer',0],['霊書の司祭 リブレ','光',2,10,'terrainBond',5],['暗界の刃 セーブル','闇',2,10,'snipe',6],['星音の歌姫 コスミア','雷',2,8,'elementBuff',3],['真空の守護者 アイリス','森',3,12,'wardWide',0],['虚無の女帝 ヴォイド','闇',5,16,'weaken',5]]},
 {area:'天穹の聖殿',pack:'天光の福音',icon:'✦',color:'#f4d594',bg:'#474024',styles:['guard','center','late'],cards:[
 ['天光の翼姫 アンジェ','光',2,11,'ward',0],['曙光の戦姫 ヘリオ','炎',3,13,'awaken',7],['天空の舞姫 エリュ','水',2,10,'adjBuff',3],['天使の伝令 カリス','雷',1,8,'pair',4],['虹晶の癒し手 プリズマ','森',2,9,'allyBuff',7],['聖星の軍師 オルフェ','闇',3,12,'link',5],['天雷の剣聖 フルミナ','雷',3,14,'solo',5],['黎天の女神 アウローラ','光',5,16,'allBuff',4]]},
 {area:'星界の玉座',pack:'終極の星約',icon:'✧',color:'#f6c6ef',bg:'#402a4b',styles:['late','counter','adaptive'],cards:[
 ['銀河の剣聖 ガラシア','光',3,15,'solo',6],['星竜の司祭 ドラシア','森',3,13,'adjBuff',4],['星雲の魔女 ネビュラ','闇',3,13,'seal',0],['時空の航海士 オルビス','水',2,11,'transfer',0],['超新星の舞姫 ノヴァ','炎',3,14,'awaken',8],['星座の守護姫 コスモ','雷',2,11,'wardWide',0],['蝕星の女王 エレボス','闇',4,15,'snipe',9],['星界の盟主 アストリア','光',5,17,'allBuff',4]]}
];
const desc={
 pair:a=>'同じ戦場に味方がいれば、自身＋'+a,solo:a=>'同じ戦場に味方がいなければ、自身＋'+a,
 enemyPair:a=>'同じ戦場に敵が2枚いれば、自身＋'+a,emptyEnemy:a=>'同じ戦場に敵がいなければ、自身＋'+a,strongEnemy:a=>'基礎戦力6以上の敵が正面にいれば、自身＋'+a,
 weaken:a=>'同じ戦場の敵全員－'+a,adjWeaken:a=>'侵食：隣の戦場の敵全員－'+a,
 allyBuff:a=>'同じ戦場の他の味方＋'+a,adjBuff:a=>'隣の戦場の味方全員＋'+a,allBuff:a=>'他の戦場にいる味方全員＋'+a,adjAlly:a=>'隣の戦場に味方がいれば、自身＋'+a,
 late:a=>'最終ラウンドには自身＋'+a,awaken:a=>'覚醒：第5・6ラウンドに自身＋'+a,
 plain:()=> '能力なし。高い基礎戦力を持つ',
 seal:()=> '封印：同じ戦場の敵の常時能力を無効化',ward:()=> '結界：同じ戦場の味方への敵の戦力低下を防ぐ',wardWide:()=> '広域結界：同じ戦場と隣の戦場の味方への敵の戦力低下を防ぐ',
 transfer:()=> '転移：空の戦場へ配置時、別の戦場の味方1枚を任意で呼ぶ',
 resonance:a=>'共鳴：他の同属性の味方1枚につき自身＋'+a+'（最大＋'+(a*3)+'）',
 link:a=>'連携：隣の戦場の転移・封印・結界を持つ味方＋'+a,
 snipe:a=>'狙撃：正面の基礎戦力が最も高い敵1枚－'+a+'（同値なら全員）',
 elementBuff:a=>'祝福：自身以外の同属性の味方全員＋'+a,
 terrainBond:a=>'地脈：地形条件を満たしていれば、自身＋'+a
};
export const EXPANSION_CARDS=ranks.flatMap((r,i)=>r.cards.map((c,j)=>({id:36+i*8+j,name:c[0],element:c[1],rank:i+4,cost:c[2],power:c[3],effect:c[4],amount:c[5],desc:desc[c[4]](c[5])})));
export const EXPANSION_FLOORS=ranks.map((r,i)=>({rank:i+4,area:r.area,pack:r.pack,icon:r.icon,color:r.color,bg:r.bg}));
const styleInfo={
 solo:['単独制圧型','戦力の高い単独カードを各戦場に散らし、少ない枚数で制圧します。','孤立している敵に封印や狙撃を重ね、3戦場に戦力を集中しましょう。',['solo','emptyEnemy','adjAlly','plain','strongEnemy']],
 link:['連鎖共鳴型','隣接強化や同属性の祝福を組み合わせ、複数戦場を同時に底上げします。','支援元を封印し、連携の届かない戦場を攻略しましょう。',['pair','adjBuff','allyBuff','link','allBuff','elementBuff','resonance']],
 center:['中枢制圧型','中央3戦場への連携展開から戦場支配を広げます。','外側2戦場を確保し、中央の弱い1戦場を奪いましょう。',['adjBuff','transfer','adjAlly','link','allBuff','pair','elementBuff']],
 disrupt:['封印狙撃型','正面の能力を封印し、狙撃や侵食で重要カードを弱体化します。','基礎戦力の高いカードと結界を活用しましょう。結界への封印には注意。',['seal','snipe','weaken','adjWeaken','strongEnemy']],
 tempo:['迅速展開型','軽いカードを早期に広く展開し、増援で優勢な戦場を固めます。','早期の見かけの制圧数だけで判断せず、終盤の増援枠を残しましょう。',['adjAlly','solo','pair','emptyEnemy','allyBuff','resonance']],
 guard:['結界祝福型','結界で守りつつ同属性や隣接支援を重ねて強化します。','封印を使って結界や支援元を止め、離れた戦場を攻めましょう。',['ward','wardWide','allBuff','adjBuff','elementBuff','allyBuff','link']],
 late:['終局覚醒型','最終戦力を計算し、覚醒や共鳴を使って後半に逆転を狙います。','強化後の数値を想定し、終盤の封印と追加配置を温存しましょう。',['late','awaken','resonance','enemyPair','allBuff','terrainBond']],
 counter:['侵食反攻型','敵の配置を見て狙撃・弱体化・侵食で高戦力を削ります。','隣接への侵食に注意し、広域結界や封印で弱体化を防ぎましょう。',['weaken','snipe','adjWeaken','seal','strongEnemy','enemyPair']],
 adaptive:['全域決戦型','多彩な能力と2枚の組み合わせで、最終的に3戦場を確保できる布陣を探します。','相手の未使用の転移・封印を意識して、最後まで柔軟な配置を残しましょう。',['allBuff','wardWide','seal','transfer','snipe','adjBuff','elementBuff','awaken']]
};
// Opponent decks contain the floor's card rank and a blend of older support
// cards. Each named encounter has a signature card and its own fixed list.
export function expansionOpponents(cards){
 let stages=[],tactics=[];
 for(let f=0;f<ranks.length;f++){
  let r=ranks[f],rank=f+4,base=36+f*8;
  for(let j=0;j<3;j++){
   let style=r.styles[j],info=styleInfo[style],own=[...cards.filter(c=>c.rank===rank)],enemies=cards.filter(c=>c.rank<rank&&c.rank>=Math.max(1,rank-3));
   let weight=c=>(info[3].includes(c.effect)?5:0)+(style==='tempo'?(4-c.cost)*2:0)+(style==='late'&&['late','awaken'].includes(c.effect)?2:0)+c.rank*.4+c.power*.08;
   let avatar=base+(j===0?0:j===1?2:7),boss=j===2,selected=[cards[avatar]];
   // Prefer a distinctive thematic combination, with 4–6 current-rank cards,
   // older tactical utility and a cap on expensive cards.
   const sorted=(list)=>[...list].sort((a,b)=>weight(b)-weight(a)||((a.id+j*3)%8)-((b.id+j*3)%8));
   function add(list,n){for(let c of sorted(list)){if(selected.length>=n)break;if(selected.some(x=>x.id===c.id))continue;if(c.cost>=4&&selected.filter(x=>x.cost>=4).length>=3)continue;selected.push(c);}}
   add(own,boss?5:j===1?4:3);
   // Mix one- and two-tier-old cards, rather than always taking the strongest
   // combo pieces from immediately preceding tiers.
   add(enemies.filter(c=>c.rank<=rank-2),boss?7:8);add(enemies,12);
   if(selected.length<12)add(cards.filter(c=>c.rank<=rank),12);
   // Ensure lower-cost opening options, even on late floors.
   while(selected.filter(c=>c.cost<=3).length<9){let lo=sorted(cards.filter(c=>c.rank<=rank&&c.cost<=3&&!selected.includes(c)))[0],idx=selected.findIndex(c=>c.cost>=4&&c.id!==avatar);if(!lo||idx<0)break;selected[idx]=lo;}
   // Two boss decks are deliberately bounded to avoid stacking too many
   // multiplicative board-wide support effects in the same match.
   if(boss&&rank===4)selected=selected.map(c=>c.id===16?cards[29]:c);
   if(boss&&rank===9)selected=selected.map(c=>c.id===75?cards[68]:c);
   const keys=[avatar,...sorted(selected.filter(c=>c.id!==avatar)).slice(0,3).map(c=>c.id)];
   const names=[r.cards[0][0].split(' ')[0],r.cards[2][0].split(' ')[0],r.cards[7][0].split(' ')[0]];
   stages.push({name:names[j],area:r.area,rank,avatar,description:info[0]+'・'+['広く展開','対応と連携','3戦場を狙う'][j],difficulty:rank+j/2,boss});
   tactics.push({name:info[0],style,summary:info[1],counter:info[2],deck:selected.map(c=>c.id),keys,beam:Math.min(8,4+Math.floor(rank/4)+j),noise:Math.max(.24,1.25-.055*rank-.18*j)});
  }
 }
 return {stages,tactics};
}
export const EXTRA_TERRAIN=[
 {name:'黄昏の祭壇',note:'第4〜6R 全員＋3',type:'dusk',icon:'☀'},
 {name:'深海の神殿',note:'水・森 ＋3',type:'element',elements:['水','森'],bonus:3,icon:'≈'},
 {name:'機巧の通路',note:'コスト2以下 ＋3',type:'cheap',icon:'⚙'},
 {name:'満月の回廊',note:'闇・光 ＋3',type:'element',elements:['闇','光'],bonus:3,icon:'☾'},
 {name:'氷晶の峰',note:'コスト3以上 ＋3',type:'heavy',icon:'❄'},
 {name:'生命樹の根',note:'味方2枚なら各＋3',type:'crowd',icon:'❋'},
 {name:'虚無の裂け目',note:'単独カード ＋4',type:'lone',icon:'◈'},
 {name:'天光の聖壇',note:'炎・雷 ＋3',type:'element',elements:['炎','雷'],bonus:3,icon:'✦'},
 {name:'星界の玉座',note:'第6R 全員＋5',type:'final',icon:'✧'}
];
