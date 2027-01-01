// Phase 10 — one side-grade per rank. Existing IDs 0–107 never change.
const entries=[
 ['黎明の旗姫 アリア','光',2,3,'rally',3],
 ['緑星の奏巫女 フィオナ','森',2,4,'pactBond',4],
 ['宵影の弓姫 セシル','闇',3,6,'overwatch',3],
 ['焔砂の槍姫 ラーヴァ','炎',3,7,'flank',6],
 ['彩晶の錬星師 ルーチェ','光',2,6,'duality',3],
 ['紫電の逆刃 ミカヅキ','雷',2,7,'underdog',5],
 ['雷冠の軍旗 ヴィクトリア','雷',2,8,'rally',5],
 ['蒼星の歌霊 ネリス','水',2,8,'pactBond',5],
 ['焔獄の狙撃姫 サラマ','炎',3,11,'overwatch',4],
 ['双樹の策姫 エルネ','森',3,11,'flank',8],
 ['虹潮の工匠 ルリカ','水',2,9,'duality',4],
 ['黒星の反騎士 アビス','闇',3,13,'underdog',8]
];
export const NOVA_NAMES={rally:'指揮連動',pactBond:'盟約連動',overwatch:'迎撃',flank:'挟撃',duality:'異彩',underdog:'逆境'};
export const NOVA_HINTS={
 rally:'自軍のリーダー指令を発令すると、指定戦場に関係なく強化。指令予約中も配置予測に反映されます。',
 pactBond:'属性コンボが発動している間のみ強化。コンボ自体の補正とは別枠で、六彩の共鳴でもこの能力の値は2倍になりません。',
 overwatch:'正面ではなく両隣の戦場が対象。コスト4以上の敵を狙い、敵の結界で防がれます。',
 flank:'第2〜4戦場が対象。両隣に味方が必要なので、端の戦場では発動しません。',
 duality:'同じ戦場の異属性の味方と相互に強化。味方は1枚必要で、単騎戦では発動しません。',
 underdog:'盤面全体のカード枚数を比較します。手札や山札は参照せず、枚数が追いつくと効果を失います。'
};
const desc={
 rally:a=>'指揮連動：自軍の戦術指令が発令済みなら、自身＋'+a,
 pactBond:a=>'盟約連動：自身の属性コンボ発動中、自身＋'+a,
 overwatch:a=>'迎撃：隣の戦場にいるコスト4以上の敵全員－'+a,
 flank:a=>'挟撃：両隣の戦場に味方がいれば、自身＋'+a,
 duality:a=>'異彩：同じ戦場に異属性の味方がいれば、その味方と自身を各＋'+a,
 underdog:a=>'逆境：自軍の場のカード総数が敵より少なければ、自身＋'+a
};
export const NOVA_CARDS=entries.map((v,i)=>({id:108+i,name:v[0],element:v[1],rank:i+1,cost:v[2],power:v[3],effect:v[4],amount:v[5],desc:desc[v[4]](v[5]),nova:true}));
