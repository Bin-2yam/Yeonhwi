/* Locale-specific typesetting over the original illustrated archive plates.
   Coordinates are in the original plate's pixel space; no artwork pixels are altered. */
(()=>{
const L=window.realmLanguage||'ko';
const T=(ko,en,ja)=>L==='en'?en:L==='ja'?ja:ko;
const pick=(en,ja)=>L==='en'?en:ja;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const metric=document.createElement('canvas').getContext('2d');
const sizes={'national-map.png':[1086,1448],'palace-expanded.png':[1254,1254],'government-central.png':[1024,1536],'government-palace.png':[1024,1536],'government-ranks.png':[1024,1536],'government-special.png':[1024,1536],'relations.png':[1536,1024]};
const names=['Yeonhwawon','Cheongyeondang','Hwayeongjeon','Yeongyeongnu','Jeongmyeongjeon','Unseogung','Boinwon','Eochandang','Yanghwawon','Geumuiwon','Seungmyeongwon','Gyeongmungak','Munhanwon','Sarokgwan','Uijeongcheong','Howibu','Gwangyeonmun','Chongjeonggak','Cheonguiwon','Sunghakgwan','Seongwanbu','Minjaebu','Yegyobu','Gunjeongbu','Hyeongnyulbu','Yeongseonbu','Myeongnyulwon','Cheonmungak','Jeonbowon','Gyoyeogwon','Jinhyulwon','Gungiwon','Jangseogak','Cheonwol Academy'];
const tasks=[
 ['Royal garden','王室後苑'],['Sovereign’s residence','国王の居所'],['Queen’s residence','王妃の居所'],['Royal banquets','王室の宴'],['Throne hall','国王の正殿'],['Prince’s residence','大君の私邸'],['Royal seals','王室印章'],['Royal cuisine','王室料理'],['Royal medicine','王室医療'],['Royal wardrobe','王室衣装'],['Royal decrees','王命伝達'],['Scholarly counsel','学問・諮問'],['Diplomatic writing','外交文書'],['Historical records','歴史記録'],['Ministerial council','大臣会議'],['Royal guard','王室警備'],['Main palace gate','宮殿正門'],['State administration','国家政務'],['Remonstrance','諫言・監察'],['Confucian education','儒学教育'],['Personnel & recruitment','人事・登用'],['State revenue','国家財政'],['Rites & diplomacy','儀礼・外交'],['Military administration','軍事行政'],['Law & justice','法律・司法'],['Construction & works','建築・土木'],['Serious crime trials','重大犯罪の裁判'],['Astronomy & calendar','天文・暦法・気象'],['Official communications','駅站・公文書'],['Trade & merchants','交易・商団管理'],['Relief & disasters','救恤・災害対応'],['Military equipment','軍事装備'],['National library','国家蔵書'],['Elite education','国家最高人材の教育']
];
const chiefs={
 6:['Seal Commissioner · Sr. 3','宝印令・正三品'],7:['Catering Officer · Jr. 3','御饌官・従三品'],8:['Medical Commissioner · Sr. 3','養和令・正三品'],9:['Wardrobe Commissioner · Jr. 3','金衣令・従三品'],10:['Royal Secretary · Sr. 2','承命令・正二品'],11:['Royal Scholar · Jr. 2','経文学士・従二品'],12:['Chief Scribe · Jr. 2','文翰卿・従二品'],13:['Chief Historian · Sr. 3','大史録・正三品'],14:['Council Officer · Sr. 2','議政官・正二品'],15:['Guard Commander · Sr. 2','護衛隊長・正二品'],17:['Chief Commissioner · Sr. 1','総政令・正一品'],18:['Chief Censor · Sr. 2','清議卿・正二品'],19:['Education Commissioner · Sr. 2','崇学卿・正二品'],20:['Personnel Minister · Sr. 2','選官卿・正二品'],21:['Revenue Minister · Sr. 2','民財卿・正二品'],22:['Rites Minister · Sr. 2','礼交卿・正二品'],23:['War Minister · Sr. 2','軍政卿・正二品'],24:['Justice Minister · Sr. 2','刑律卿・正二品'],25:['Works Minister · Sr. 2','営繕卿・正二品'],26:['Tribunal Commissioner · Sr. 2','明律卿・正二品'],27:['Astronomy Commissioner · Sr. 3','天文令・正三品'],28:['Communications Officer · Jr. 3','伝報令・従三品'],29:['Trade Commissioner · Jr. 2','交易卿・従二品'],30:['Relief Commissioner · Sr. 3','賑恤令・正三品'],31:['Arsenal Commissioner · Sr. 3','軍器令・正三品'],32:['Chief Librarian · Jr. 3','蔵書学士・従三品'],33:['Academy Head · equiv. Sr. 2','学宮主・正二品相当']
};
const duties={
6:['Royal seals','王室印章'],7:['Royal cuisine','王室料理'],8:['Royal medical care','王室医療'],9:['Clothing & ornaments','王室衣装・装身具'],10:['Royal commands & assistance','王命伝達・補佐'],11:['Learning & royal counsel','学問・国王諮問'],12:['Edicts & diplomatic letters','教書・外交文書'],13:['History & state records','歴史・国家記録'],14:['Ministerial council','大臣会議'],15:['Palace & royal security','宮殿・王室警備'],17:['Overall state affairs','国家政務総括'],18:['Remonstrance & oversight','諫言・監察'],19:['Education & scholarship','国家教育・学術'],20:['Recruitment · appointments · honors','登用・人事・褒賞'],21:['Registers · taxes · treasury','戸籍・租税・国庫'],22:['Rites · diplomacy · envoys','国家儀礼・外交・使臣接待'],23:['Troops · logistics · administration','兵力・軍需・軍事行政'],24:['Laws · penalties · justice','法律・刑罰・司法行政'],25:['Buildings · roads · waterworks','建築・道路・治水'],26:['Serious crimes · investigation · trial','重大犯罪の捜査・裁判'],27:['Astronomy · calendar · weather','天文観測・暦法・気象'],28:['Couriers & official documents','駅站・公文書伝達'],29:['Trade & merchant groups','交易・商団管理'],30:['Relief & disaster response','救恤・災害対応'],31:['Equipment production & management','軍事装備の製作・管理'],32:['Preserve state books','国家蔵書の保存'],33:['Education of elite talent','国家最高人材の教育']
};
function build(asset,interactive=false){
 const [W,H]=sizes[asset];const parts=[];
 // Each line specifies its typography at original resolution. Shrink within the available plaque width.
 function rect(x,y,w,h,lines,theme='paper',link=null){
  const rows=lines.map(v=>Array.isArray(v)?v:[v,25]);
  const tag=interactive&&link!==null?'a':'span';
  const style='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
  const content=rows.map(([value,px,weight])=>{
   // With the short standardized terms, the original illustrations remain legible in their own plaque positions.
   metric.font=(weight||600)+' 100px '+(L==='ja'?'"Noto Serif CJK JP", "Yu Mincho", Georgia, serif':'Georgia, "Noto Sans CJK JP", "Noto Sans CJK KR", "Yu Gothic", sans-serif');
   const units=Math.max(metric.measureText(String(value)).width/100,Array.from(String(value)).reduce((n,c)=>n+(/[\u3000-\u9fff\uac00-\ud7af]/.test(c)?1: c===' '?0.28:0.61),0));
   const fitted=Math.min(px,(w-10)*0.90/Math.max(units,1),h/(rows.length*1.15));
   return '<span class="art-line" style="font-size:'+(fitted/W*100).toFixed(4)+'cqw;font-weight:'+(weight||600)+'">'+e(value)+'</span>';
  }).join('');
  const active=interactive&&link!==null?' href="#archive/places/'+link+'" title="'+e(window.gazetteer.places[link][0])+'" aria-label="'+e(window.gazetteer.places[link][0]+' · '+window.gazetteer.places[link][1])+'"':'';
  parts.push('<'+tag+' class="art-label '+theme+'" style="'+style+'"'+active+'>'+content+'</'+tag+'>');
 }
 const R=(x,y,w,h,en,ja,px=30,theme='paper')=>rect(x,y,w,h,[[pick(en,ja),px]],theme);
 const name=i=>L==='en'?names[i]:window.gazetteer.records[i].h;
 const task=i=>pick(...tasks[i]);
 function card(i,x,y,w,h,theme='paper',fs=28){
   rect(x,y,w,h,[[name(i),fs,750],[pick(...chiefs[i]),21,650],[pick(...duties[i]),20,550]],theme);
 }
 if(asset==='national-map.png'){
  rect(231,43,626,80,[[T('연휘국 팔주삼경전도','Yeonhwi · Eight Provinces & Three Capitals','燕輝国 八州三京全図'),L==='ko'?57:39,750]],'map-title');
  if(L!=='ko'){
   const provinces=[
    [196,260,216,54,'NW · Seollyeong','北西・ソルリョン州',269,318,89,34,'Bingwon','ピンウォン城'],
    [542,333,207,54,'NE · Unha','北東・ウンハ州',598,383,89,36,'Unseok','ウンソク城'],
    [140,470,213,51,'MW · Damwon','中西・タムウォン州',224,521,88,35,'Damgye','タムゲ城'],
    [716,567,205,50,'ME · Cheongbyeok','中東・チョンビョク州',797,621,91,35,'Byeokrim','ピョンニム城'],
    [436,675,216,49,'Central · Yeonpyeong','中央・ヨンピョン州',508,726,94,37,'Yeonsu','ヨンス城'],
    [115,717,207,51,'SW · Geumsu','南西・クムス州',192,764,94,36,'Geumak','クマク城'],
    [745,840,216,52,'SE · Haeran','南東・ヘラン州',812,894,97,39,'Ranjin','ランジン城'],
    [471,987,210,54,'South · Wolpo','南部・ウォルポ州',536,1040,94,38,'Woljin','ウォルジン城']
   ];
   for(const [x,y,w,h,en,ja,cx,cy,cw,ch,ce,cj] of provinces){rect(x,y,w,h,[[pick(en,ja),27,750]],'province');rect(cx,cy,cw,ch,[[pick(ce,cj),20,700]],'map-plaque');}
   for(const r of [[369,207,130,44,'Baekrin','ペクリン京'],[470,589,132,46,'Cheonwol','チョヌォル京'],[585,1157,137,49,'Haemyeong','ヘミョン京']])R(...r,24,'capital');
  }
 }
 if(asset==='palace-expanded.png'&&L!=='ko'){
  R(354,13,543,55,'Yeonhwi · Palace & Government Map','燕輝国 宮殿・官庁全図',39,'red');
  R(1183,26,29,28,'N','北',23,'paper');
  const boxes=[
   [545,116,124,52],[243,186,115,54],[851,185,115,54],[168,348,108,51],[527,415,139,59],[1098,354,120,53],[158,446,113,50],[865,292,106,52],[876,369,105,54],[877,446,106,51],[158,543,103,50],[309,543,104,50],[465,543,103,50],[633,543,102,50],[773,543,100,50],[910,543,103,50],[541,655,118,52],[181,743,115,52],[550,740,110,55],[925,744,111,51],[178,954,135,59],[557,954,135,59],[940,954,134,59],[176,1117,136,59],[557,1117,135,59],[941,1117,135,59]
  ];
  boxes.forEach(([x,y,w,h],i)=>rect(x,y,w,h,[[name(i),L==='en'?17:26,750],[task(i),L==='en'?12:17,600]],'map-plaque',i));
  R(511,841,241,38,'Central Ministries','中央官庁街',27,'red');
 }
 if(asset==='government-central.png'&&L!=='ko'){
  R(196,17,635,71,'Yeonhwi · Central Court & Six Ministries','燕輝国 中央朝廷と六部',44,'red');
  R(433,165,157,64,'Sovereign','国王',40,'red');
  rect(109,178,160,80,[[name(10),24],[task(10),22]],'navy');
  rect(754,178,161,80,[[name(18),24],[pick('Remonstrance & oversight','諫言・監察'),20]],'navy');
  rect(111,357,155,81,[[name(14),25],[task(14),22]],'paper');
  R(439,292,151,44,name(17),name(17),31,'red');
  R(401,377,231,47,'Chief Commissioner · Sr. 1','総政令・正一品',27,'red');
  rect(192,483,253,48,[[pick('Left Commissioner · Jr. 1','左政令・従一品'),27]],'red');
  R(191,535,256,36,'Domestic affairs · administration','内政・行政',24,'paper');
  rect(585,483,252,48,[[pick('Right Commissioner · Jr. 1','右政令・従一品'),27]],'red');
  R(585,535,252,36,'Military & foreign affairs','軍政・外交',24,'paper');
  R(399,630,233,48,'Deputy Commissioner · Sr. 2','副政令・正二品',27,'red');
  R(331,720,363,63,'Six Central Ministries','中央行政六部',42,'red');
  for(let i=0;i<6;i++){const x=i%2?778:277,y=816+Math.floor(i/2)*211;card(i+20,x,y,222,168,'paper',35);}
  R(211,1461,600,43,'Ministries led by ministers (卿) and deputy ministers (副卿)','六部の長官は卿・副長官は副卿',28,'red');
 }
 if(asset==='government-palace.png'&&L!=='ko'){
  R(221,48,584,79,'Yeonhwi · Palace Bureaus','燕輝国 宮殿官庁図鑑',40);
  R(289,146,446,41,'Outer court · Inner court · Royal household','闕外各司・闕内各司・王室専属官庁',27);
  R(399,233,228,53,'Outer court offices','闕外各司',37,'green');
  for(let i=0;i<3;i++)card(i+17,55+i*324,407,184,123,'paper',30);
  R(403,560,219,53,'Inner palace offices','闕内各司',37,'green');
  for(let i=0;i<6;i++){const x=i%2?730:239,y=633+Math.floor(i/2)*135;card(i+10,x,y,167,109,'paper',28)}
  R(366,1048,293,53,'Royal household bureaus','王室専属官庁',34,'green');
  for(const [i,x,y] of [[6,232,1123],[8,719,1123],[9,232,1264],[7,719,1264]])card(i,x,y,164,111,'paper',28);
  R(285,1434,457,46,'13 bureaus · Halls and residences listed separately','官庁13か所・殿閣と居所は別途',26,'green');
 }
 if(asset==='government-special.png'&&L!=='ko'){
  R(131,68,763,81,'Yeonhwi · Specialist Bureaus & Cheonwol Academy','燕輝国 専門機関と天月学宮',44,'purple');
  R(360,258,305,46,'Independent institutions','独立専門機関',35,'green');
  for(let i=0;i<8;i++){const x=i%2?805:302,y=[335,569,798,1014][Math.floor(i/2)];card(i+26,x,y,i%2?193:195,190,'paper',29);}
  R(310,1231,405,50,'From academy to public office','天月学宮から官職へ',32,'green');
  const stages=[['Admission','学宮入学'],['Study & graduation','修学・卒業'],['Exams or recruitment','科挙・別途登用'],['Office assignment','官庁配属']];
  for(let i=0;i<4;i++)R(56+i*246,1431,164,33,...stages[i],21,'green');
  R(313,1490,397,32,'Graduation alone does not guarantee appointment.','卒業だけでは官職は保証されない。',21,'purple');
 }
 if(asset==='government-ranks.png'&&L!=='ko'){
  R(175,151,671,70,'Civil, Military & Provincial Offices','燕輝国 文武官・地方官職',43,'navy');
  R(143,281,345,45,'Civil & military ranks','文官・武官の品階比較',32,'navy');
  R(672,300,269,40,'Military command','武官指揮体系',31,'navy');
  const cols=[[42,104],[149,235],[387,195]];
  ['Rank','Civil','Military'].forEach((s,i)=>R(cols[i][0],347,cols[i][1],45,s,['品階','文官','武官'][i],27,'navy'));
  const civil=[['Chief / Left / Right Commissioners','総政令・左政令・右政令'],['Deputy Commissioner / Minister / Deputy','副政令・卿・副卿'],['Councillor','参政'],['Administrator','執政'],['Policy Officer','政務官'],['Assistant Officer','参務官'],['Desk Officer','主務官'],['Clerk','書務官'],['Junior Clerk','補務官']];
  const mil=[['Supreme Marshal / Army General','大元帥・鎮軍大将'],['Defense General / Corps Commander','防衛大将・節軍将'],['Cavalry Commander','騎衛将'],['Guard Commander','護衛将'],['Military Officer','軍衛官'],['Military Officer','軍衛官'],['Deputy Officer','副衛官'],['Deputy Officer','副衛官'],['Deputy Officer','副衛官']];
  const ys=[394,441,487,533,576,617,660,703,745],hs=[46,45,45,42,41,42,42,41,42];
  for(let i=0;i<9;i++){const bg='rank-'+i;R(42,ys[i],104,hs[i],String(i+1),String(i+1)+'品',26,bg);R(149,ys[i],235,hs[i],...civil[i],22,bg);R(387,ys[i],195,hs[i],...mil[i],21,bg)}
  const chain=[
   ['Supreme Marshal — Special appointment; all forces','大元帥 — 特任・全軍指揮'],
   ['Army General — Large army corps','鎮軍大将 — 大規模軍団'],
   ['Defense General — Regional & border defense','防衛大将 — 地域・国境防衛'],
   ['Corps Commander — Subordinate corps','節軍将 — 隷下軍団'],
   ['Cavalry Commander — Cavalry command','騎衛将 — 騎兵指揮'],
   ['Guard Commander — Dignitary protection','護衛将 — 要人護衛'],
   ['Military & Deputy Officers — Unit command / support','軍衛官・副衛官 — 部隊指揮・補佐']
  ];
  for(let i=0;i<7;i++)R(658,366+i*45,323,40,...chain[i],22,'paper');
  R(104,828,426,45,'Sr. 1 > Jr. 1 > Sr. 2 > Jr. 2','正一品 ＞ 従一品 ＞ 正二品 ＞ 従二品',25,'navy');
  R(608,829,334,41,'18 grades: senior & junior','正・従を区分する全18段階',25);
  R(213,941,170,43,'Provincial offices','地方官職',32,'navy');
  const lowerCols=[[40,130],[172,145],[319,192]];
  ['Office','Rank','Jurisdiction / role'].forEach((v,i)=>R(lowerCols[i][0],1011,lowerCols[i][1],47,v,['官職','品階','管轄・役割'][i],25,'navy'));
  const provincial=[
   [['Capital Governor','京尹'],['Sr. 2','正二品'],['Three Capitals','三京']],
   [['Provincial Governor','州令'],['Jr. 2','従二品'],['Eight Provinces','八州']],
   [['Inspector','巡察使'],['Sr. 3','正三品'],['Provincial oversight','地方監察']],
   [['Prefect','府令'],['Sr. 3','正三品'],['Prefecture','府']],
   [['County Magistrate','郡令'],['Sr. 4','正四品'],['County','郡']],
   [['District Magistrate','県令'],['Sr. 5','正五品'],['District','県']],
   [['Frontier Commander','辺鎮将'],['Sr. 3–5','正三〜五品'],['Border / frontier','国境・辺境']]
  ];
  for(let i=0;i<7;i++)for(let j=0;j<3;j++)R(lowerCols[j][0],1060+i*49,lowerCols[j][1],47,...provincial[i][j],23,'paper');
 }
 if(asset==='relations.png'){
  rect(1063,712,205,79,[[T('이연겸','Lee Yeongyeom','イ・ヨンギョム'),L==='ko'?50:36,750]],'paper');
  if(L!=='ko'){
   R(465,48,606,80,'Yeonhwi · Character Relationships','燕輝国 人物相関図',53);
   R(650,276,233,62,'Player','プレイヤー',45);
   R(720,356,94,47,'Sovereign','国王',33);
   rect(317,459,211,100,[[pick('Political marriage','政略結婚'),32],[pick('Distant spouses','疎遠な夫婦'),29]],'paper');
   R(1038,484,166,52,'Siblings','実のきょうだい',34);
   R(263,712,220,79,'Han Okryeon','ハン・オクリョン',41);
   R(285,809,185,52,'Queen Hyejeong','恵貞王妃',31);
   R(1080,810,183,52,'Grand Prince Cheongheon','清憲大君',29);
   R(685,777,163,52,'Former lovers','かつての恋人',33);
   R(584,854,374,48,'Now royal in-laws','今は義姉と義弟',31);
  }
 }
 return parts.join('');
}
window.realmArt=(asset,alt='',options={})=>{
 const original='<img class="art-original" src="assets/'+e(asset)+'" alt="'+e(window.realmT(alt))+'" '+(options.eager?'':'loading="lazy"')+'>';
 if(!sizes[asset])return original;
 const layers=build(asset,!!options.interactive);
 if(!layers)return original;
 const cls=options.interactive?' interactive-art':'';
 return '<span class="localized-art'+cls+'" data-art="'+e(asset)+'" style="--art-native:'+sizes[asset][0]+'px">'+original+layers+'</span>';
};
})();

/* 2027-01-02: celestial national atlas and 34-place royal capital.
   Compatible with the 2026-12-31 site and the optional royal-atlas archive update. */
(()=>{
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=s=>window.realmT?window.realmT(s):s;
const tr=(ko,en,ja)=>window.realmLanguage==='en'?en:window.realmLanguage==='ja'?ja:ko;
const mapTitle=(palace)=>palace?tr('천월경 왕도전도','Cheonwol Royal Capital Map','天月京 王都全図'):tr('연휘국 팔주삼경전도','Yeonhwi · Eight Provinces & Three Capitals','燕輝国 八州三京全図');
const coords=[[39.3172,34.1801],[17.4559,17.7829],[33.1498,20.9007],[10.2974,33.8337],[24.5595,34.873],[11.8392,59.2379],[17.5661,27.3672],[14.0419,40.6467],[6.0022,45.0346],[41.8502,44.4573],[18.337,44.5727],[37.0595,28.291],[40.9692,27.0208],[35.3524,45.3811],[30.4515,30.6005],[14.152,46.4203],[24.5044,50],[35.0771,60.8545],[58.1498,54.5035],[65.5286,43.3025],[7.9846,76.7898],[21.2004,77.1363],[35.0771,77.0208],[49.6696,76.7898],[62.3348,76.9053],[74.4493,76.7898],[51.707,30.254],[60.3524,26.4434],[63.2159,36.836],[67.6211,53.6952],[54.0749,48.8453],[49.6696,62.8176],[53.8546,40.5312],[86.5088,32.2171]];
const nat=[
 [39,20.5,'백린경','Baekrin','ペクリン京','삼경','Capital','三京',1],
 [29,26,'설령주','Seollyeong','ソルリョン州','빙원성','Bingwon','ピンウォン城',0],
 [59,29,'운하주','Unha','ウンハ州','운석성','Unseok','ウンソク城',0],
 [25,38,'담원주','Damwon','タムウォン州','담계성','Damgye','タムゲ城',0],
 [50,43,'천월경','Cheonwol','チョヌォル京','왕도 · 삼경','Royal capital','王都・三京',1],
 [78,43,'청벽주','Cheongbyeok','チョンビョク州','벽림성','Byeokrim','ピョンニム城',0],
 [53,54,'연평주','Yeonpyeong','ヨンピョン州','연수성','Yeonsu','ヨンス城',0],
 [23,55,'금수주','Geumsu','クムス州','금악성','Geumak','クマク城',0],
 [82,61,'해란주','Haeran','ヘラン州','란진성','Ranjin','ランジン城',0],
 [53,69.5,'월포주','Wolpo','ウォルポ州','월진성','Woljin','ウォルジン城',0],
 [61,81,'해명경','Haemyeong','ヘミョン京','삼경','Capital','三京',1]
];
const natSlugs=['baekrin','seollyeong','unha','damwon','cheonwol','cheongbyeok','yeonpyeong','geumsu','haeran','wolpo','haemyeong'];
const isMap=a=>a==='national-map.png'||a==='palace-expanded.png';
const name=i=>T(window.gazetteer.places[i][0]);
const category=i=>window.gazetteer.places[i][2];
// SVG labels use the same intrinsic pixel coordinate system as the artwork.
const roman=['Yeonhwawon','Cheongyeondang','Hwayeongjeon','Yeongyeongnu','Jeongmyeongjeon','Unseogung','Boinwon','Eochandang','Yanghwawon','Geumuiwon','Seungmyeongwon','Gyeongmungak','Munhanwon','Sarokgwan','Uijeongcheong','Howibu','Gwangyeonmun','Chongjeonggak','Cheonguiwon','Sunghakgwan','Seongwanbu','Minjaebu','Yegyobu','Gunjeongbu','Hyeongnyulbu','Yeongseonbu','Myeongnyulwon','Cheonmungak','Jeonbowon','Gyoyeogwon','Jinhyulwon','Gungiwon','Jangseogak','Cheonwol Academy'];
const mapVersion='20270102-map-v2';
const fontFamily='"Nanum Myeongjo","Noto Serif KR","Batang",Georgia,serif';
const canvas=document.createElement('canvas').getContext('2d');
const measured=(s,size)=>{canvas.font='700 '+size+'px '+fontFamily;return canvas.measureText(s).width;};
const rf=(n)=>Math.round(n*100)/100;
const royalShort=i=>window.realmLanguage==='en'?roman[i]:name(i);
function mapArt(asset,alt='',o={}){
 const palace=asset==='palace-expanded.png', W=palace?1816:1086,H=palace?866:1448;
 const labels=palace?coords.map(([x,y],i)=>{
   const p=window.gazetteer.places[i],major=[4,16,33].includes(i),selected=o.selected===i;
   const label=royalShort(i),size=window.realmLanguage==='en'?(major?19:([11,14].includes(i)?15:16)):(major?24:20);
   const dy=({11:9,12:-16,15:18})[i]||0;
   const rw=measured(label,size)+18,rh=size+12;
   const tag=o.interactive?'a':'g', href=o.interactive?' href="#archive/places/'+i+'" xlink:href="#archive/places/'+i+'" tabindex="0" aria-label="'+E(name(i)+' · '+T(p[1]))+'"':'';
   return '<'+tag+href+' class="new-map-label royal-map-label'+(major?' major':'')+(selected?' selected':'')+'" data-map-category="'+E(p[2])+'" data-place="'+i+'" transform="translate('+rf(W*x/100)+' '+rf(H*y/100+dy)+')"><title>'+E(name(i)+' · '+T(p[1]))+'</title><rect x="'+rf(-rw/2)+'" y="'+rf(-rh/2)+'" width="'+rf(rw)+'" height="'+rh+'" rx="3"/><text x="0" y="'+rf(size*.34)+'" text-anchor="middle" font-size="'+size+'">'+E(label)+'</text></'+tag+'>';
 }).join(''):nat.map(([x,y,ko,en,ja,k2,e2,j2,capital],i)=>{
   const title=(capital?'✦ ':'')+tr(ko,en,ja),sub=tr(k2,e2,j2);
   const size=window.realmLanguage==='en'?21:(capital?26:24),small=13;
   const rw=Math.max(measured(title,size),measured(sub,small))+18,rh=size+small+15;
   const slug=natSlugs[i],tag=o.interactive?'a':'g',href=o.interactive?' href="#archive/map/'+slug+'" xlink:href="#archive/map/'+slug+'" tabindex="0" aria-label="'+E(tr(ko,en,ja)+' · '+sub)+'"':'';
   return '<'+tag+href+' class="new-map-label national-map-label'+(capital?' capital':'')+(o.selected===slug?' selected':'')+'" data-region="'+slug+'" transform="translate('+rf(W*x/100)+' '+rf(H*y/100)+')"><rect x="'+rf(-rw/2)+'" y="'+rf(-rh/2)+'" width="'+rf(rw)+'" height="'+rh+'" rx="3"/><text text-anchor="middle" font-size="'+size+'" y="-3">'+E(title)+'</text><text class="map-subtitle" text-anchor="middle" font-size="'+small+'" y="'+rf(small+2)+'">'+E(sub)+'</text></'+tag+'>';
 }).join('');
 return '<span class="localized-art new-map-art '+(palace?'royal-capital-art':'celestial-national-art')+'" data-art="'+E(asset)+'" style="--art-native:'+W+'px;--map-ratio:'+W+'/'+H+'"><img class="art-original" width="'+W+'" height="'+H+'" src="assets/'+E(asset)+'?v='+mapVersion+'" alt="'+E(mapTitle(palace))+'" '+(o.eager?'':'loading="lazy"')+'><svg class="map-label-plane" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet" '+(o.interactive?'role="group" aria-label="'+E(mapTitle(palace))+'"':'aria-hidden="true"')+'>'+labels+'</svg></span>';
}
const style=document.createElement('style');style.id='yeonhwi-new-maps-style';style.textContent=`
/* One fixed-ratio coordinate plane, even inside the gallery button or zoom dialog. */
.localized-art.new-map-art{position:relative;display:block;width:100%;max-width:100%;aspect-ratio:var(--map-ratio);overflow:hidden;background:#081321;box-sizing:border-box;padding:0!important;margin:0;text-size-adjust:none;-webkit-text-size-adjust:none;container-type:normal}
.localized-art.new-map-art>.art-original{display:block;position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important;padding:0!important;margin:0!important}
.localized-art.new-map-art>.map-label-plane{display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;pointer-events:none;overflow:hidden;color:#f8e9c1}
.map-label-plane .new-map-label{font-family:"Nanum Myeongjo","Noto Serif KR","Batang",Georgia,serif;font-weight:700;text-decoration:none;pointer-events:none}
.map-label-plane .new-map-label rect{fill:#081321;fill-opacity:.85;stroke:#bd9b5f;stroke-opacity:.7;stroke-width:1.4}
.map-label-plane .new-map-label text{fill:#f8e9c1;stroke:none}
.map-label-plane .map-subtitle{fill:#dbc797!important;font-weight:400}
.map-label-plane .major rect,.map-label-plane .capital rect{fill:#352719;stroke:#e2c37a;stroke-opacity:1}
.map-label-plane a.new-map-label{cursor:pointer;pointer-events:all}
.map-label-plane a.new-map-label:hover rect,.map-label-plane a.new-map-label:focus-visible rect,.map-label-plane a.new-map-label.selected rect{fill:#584729;stroke:#ffe8a0;stroke-width:2.4;stroke-opacity:1}
.new-map-label[hidden],.new-royal-map .gaz-map.hide-names .map-label-plane,.new-royal-map .gaz-map-list>a[hidden]{display:none!important}
.new-royal-map{min-width:0;max-width:100%}
.map-tools{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.map-tools button{border:1px solid #9c8257;background:#14232c;border-radius:3px;color:#f0d8a7;padding:8px 12px;min-height:40px;font:inherit;font-size:.82rem;cursor:pointer}
.map-tools button[aria-pressed=true]{background:#55472b;border-color:#e1c37e}
.new-royal-map .gaz-map{width:100%;max-width:100%;min-width:0;overflow:auto;overscroll-behavior-x:contain;touch-action:pan-x pan-y;background:#061019;scrollbar-color:#a88d60 #14232c}
.new-royal-map .gaz-map>.new-map-art{width:100%;max-width:100%;min-width:0}
.new-royal-map .gaz-map.zoomed>.new-map-art{width:1816px;max-width:none}
.new-royal-map .gaz-map-list>a{padding:8px 10px;min-height:40px;border:1px solid #715d37;border-radius:2px;background:#17242c}
.map-mobile-tip{display:none;color:#ccb98f;font-size:.82rem;margin:7px 0 12px}
#viewimage>.new-map-art{width:min(90vw,1080px);max-width:100%;flex:none}
#viewimage.native-size>.new-map-art{width:var(--art-native);max-width:none;flex:none}
@media(max-width:700px){.map-mobile-tip{display:block}.new-royal-map .gaz-map.zoomed>.new-map-art{width:1816px}.map-tools button{min-height:44px}}
`;document.head.append(style);
const attrs=(i,selected)=>' class="'+(i===selected?'selected':'')+'" data-map-category="'+E(category(i))+'"';
function gazNewMap(focus){
 const f=Number(focus),selected=focus!==undefined&&focus!==''&&Number.isInteger(f)&&f>=0&&f<coords.length?f:-1;
 const categories=[...new Set(window.gazetteer.places.map(p=>p[2]))];
 return '<section class="new-royal-map"><div class="gaz-back"><a href="#archive/places">← '+E(T('궁궐 및 관청 백과사전'))+'</a></div><h2>'+E(mapTitle(true))+'</h2><p class="page-intro">'+E(tr('지도에서 장소를 선택하거나 기관 분류로 찾아보세요.','Select a place on the map, or filter by institution.','地図上の場所を選ぶか、機関別に絞り込めます。'))+'</p><div class="map-tools" role="group" aria-label="'+E(tr('지도 표시','Map display','地図表示'))+'"><button type="button" data-map-names aria-pressed="false">'+E(tr('지명 숨기기','Hide labels','地名を隠す'))+'</button><button type="button" data-map-zoom aria-pressed="false">'+E(tr('확대','Zoom in','拡大'))+'</button></div><div class="map-tools" role="group" aria-label="'+E(tr('기관 분류','Institution categories','機関分類'))+'">'+['전체',...categories].map(c=>'<button type="button" data-map-filter="'+E(c)+'" aria-pressed="'+(c==='전체')+'">'+E(T(c))+'</button>').join('')+'</div><p class="map-mobile-tip">'+E(tr('전체 지도를 먼저 확인하고, 확대 후 좌우로 밀어 관청을 선택할 수 있습니다.','View the whole map, then zoom and swipe sideways to select a place.','全体図を確認後、拡大して左右にスワイプできます。'))+'</p><div class="gaz-map">'+mapArt('palace-expanded.png','',{interactive:true,selected})+'</div>'+(selected>=0?'<p class="gaz-selected">'+E(tr('선택한 장소','Selected place','選択した場所'))+': <a href="#archive/places/'+selected+'">'+E(name(selected))+'</a></p>':'')+'<div class="gaz-map-list">'+coords.map((_,i)=>'<a href="#archive/places/'+i+'"'+attrs(i,selected)+' title="'+E(T(window.gazetteer.places[i][1]))+'">'+E(name(i))+'</a>').join('')+'</div></section>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-map-names],[data-map-zoom],[data-map-filter]');if(!b)return;
 const host=b.closest('.new-royal-map');if(!host)return;const map=host.querySelector('.gaz-map');
 if(b.hasAttribute('data-map-names')){const on=map.classList.toggle('hide-names');b.setAttribute('aria-pressed',String(on));b.textContent=on?tr('지명 보기','Show labels','地名を表示'):tr('지명 숨기기','Hide labels','地名を隠す');}
 else if(b.hasAttribute('data-map-zoom')){const on=map.classList.toggle('zoomed');if(on){map.scrollLeft=Math.max(0,(map.scrollWidth-map.clientWidth)/2);}else{map.scrollLeft=0;map.scrollTop=0;}b.setAttribute('aria-pressed',String(on));b.textContent=on?tr('축소','Zoom out','縮小'):tr('확대','Zoom in','拡大');}
 else{const cat=b.dataset.mapFilter;host.querySelectorAll('[data-map-filter]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));host.querySelectorAll('[data-map-category]').forEach(n=>n.toggleAttribute('hidden',cat!=='전체'&&n.dataset.mapCategory!==cat));}
});
document.addEventListener('click',e=>{const link=e.target.closest('#viewer a.new-map-label');if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){const viewer=document.getElementById('viewer');if(viewer?.open)viewer.close();}});
function wrapArt(previous){return (asset,alt='',o={})=>isMap(asset)?mapArt(asset,alt,o):previous(asset,alt,o);}
let wrapped=wrapArt(window.realmArt);window.realmArt=wrapped;
function updateThumbs(){
 document.querySelectorAll('img[src="assets/royal-atlas/national.webp"],img[src="assets/national-map.png"]').forEach(i=>i.src='assets/national-map.png?v='+mapVersion);
 document.querySelectorAll('button[data-image="palace-expanded.png"]').forEach(b=>{b.dataset.title=mapTitle(true);const c=b.querySelector('.plate-caption');if(c)c.textContent=mapTitle(true)+'　'+tr('↗ 크게 보기','↗ Enlarge','↗ 拡大');});
}
function install(){
 // The optional earlier atlas script registers after this file, so wrap its final renderer once as well.
 if(window.realmArt!==wrapped){wrapped=wrapArt(window.realmArt);window.realmArt=wrapped;}
 if(typeof window.gazMap==='function')window.gazMap=gazNewMap;
 if(/^#archive(?:$|\/map|\/places\/)/.test(location.hash)&&typeof window.render==='function')window.render(false);
 updateThumbs();
 window.addEventListener('hashchange',()=>{updateThumbs();});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
