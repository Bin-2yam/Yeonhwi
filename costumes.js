(() => {
'use strict';
const labels={
 ko:{title:'왕실 복식관',subtitle:'비단에 새겨진 왕실의 위엄',intro:'왕실의 네 복식을 살펴보고, 금실과 은실에 담긴 권위와 가문의 상징을 읽어보세요.',choose:'감상할 복식 선택',points:'문양과 장신구',hint:'의복 위의 표시나 아래 문양 목록을 선택하면 상세 설명을 볼 수 있습니다.',person:'인물 기록 열람',note:'전시 복식의 하단 문양과 상징 해석은 연휘국의 창작 세계관을 바탕으로 재구성한 설정입니다.',choice:'이연성과 이연정은 플레이어의 선택에 따른 동일한 제9대 국왕의 두 복식입니다.',detail:'세부 문양',newsTitle:'왕실 복식관 개관',newsText:'이연성·이연정·한옥련·이연겸의 복식과 장신구를 전시합니다. 의복 위의 표시를 선택해 각 문양의 상징을 한국어·영어·일본어로 열람할 수 있습니다.'},
 en:{title:'Royal Costume Gallery',subtitle:'The dignity of the court, woven in silk',intro:'Explore four royal ensembles and discover the authority and family symbolism woven into gold and silver threads.',choose:'Choose an ensemble',points:'Emblems & ornaments',hint:'Select a marker on the garment or an item in the list to explore its meaning.',person:'View character record',note:'Lower-garment motifs and the interpretation of symbols are reconstructed for the fictional world of Yeonhwi.',choice:'Lee Yeonseong and Lee Yeonjeong are alternate versions of the same ninth sovereign, chosen by the player.',detail:'Motif detail',newsTitle:'Royal Costume Gallery opens',newsText:'Discover the costumes and ornaments of Lee Yeonseong, Lee Yeonjeong, Han Okryeon and Lee Yeongyeom. Interactive markers explain their symbolism in Korean, English and Japanese.'},
 ja:{title:'王室服飾館',subtitle:'絹に刻まれた王室の威厳',intro:'四つの王室衣装を鑑賞し、金糸と銀糸に込められた権威や家門の象徴を読み解きます。',choose:'衣装を選択',points:'文様と装身具',hint:'衣装上の印、または文様一覧を選ぶと、詳しい解説が表示されます。',person:'人物記録を見る',note:'衣装下部の文様や象徴の解釈は、燕輝国の創作世界観に基づく再構成です。',choice:'イ・ヨンソンとイ・ヨンジョンは、プレイヤーが選択する同じ第9代国王の二つの姿です。',detail:'文様の詳細',newsTitle:'王室服飾館 開館',newsText:'イ・ヨンソン、イ・ヨンジョン、ハン・オクリョン、イ・ヨンギョムの衣装と装身具を展示。各文様の意味を韓国語・英語・日本語で閲覧できます。'}
};
const I=(ko,en,ja)=>({ko,en,ja});
const P=(x,y,r,title,desc)=>({x,y,r,title,desc});
const costumes=[
 {id:'lee-yeonseong',crop:[8,98,378,817],name:I('이연성','Lee Yeonseong','イ・ヨンソン'),hanja:'李延成',rank:I('제9대 국왕','Ninth sovereign','第9代国王'),robe:I('홍색 금룡포','Crimson gold-dragon robe','紅色金龍袍'),summary:I('홍색 비단 위에 금룡을 수놓아 왕권의 위엄과 나라의 번영을 상징합니다.','Gold dragons embroidered on crimson silk embody sovereign dignity and national prosperity.','紅色の絹に金龍を刺繍し、王権の威厳と国の繁栄を象徴します。'),points:[
 P(313,196,108,I('금룡 관모','Gold-dragon cap','金龍の冠帽'),I('검은 관모에 새긴 작은 금룡과 금선은 국왕의 지위와 절제된 위엄을 나타냅니다.','A small gold dragon and gold trim on the black cap signify sovereign rank and restrained dignity.','黒い冠帽の小さな金龍と金の縁取りは、国王の地位と抑制された威厳を示します。')),
 P(200,350,132,I('금룡보','Gold dragon roundel','金龍の円形紋'),I('정면을 향한 금룡은 천율 이씨 왕가의 상징을 왕권의 표장으로 격상한 문양입니다. 통치의 정당성과 백성을 지키는 책무를 뜻합니다.','The forward-facing gold dragon elevates the Cheonyul Lee royal house emblem into a sovereign insignia, expressing legitimacy and duty to protect the people.','正面を向く金龍はチョニュル李氏の王家紋を王権の標章へ高めたもの。統治の正統性と民を守る責務を表します。')),
 P(291,297,96,I('어깨의 용보','Shoulder dragon roundels','肩の龍紋'),I('양 어깨에 놓인 용은 나라의 무게를 두 어깨로 짊어진 국왕을 나타냅니다. 가슴의 금룡보와 짝을 이룹니다.','The paired shoulder dragons evoke the burden of the realm carried by the sovereign and complement the chest roundel.','両肩の龍は国を背負う国王を表し、胸の金龍紋と対をなします。')),
 P(197,427,145,I('금장 옥대','Gold-and-jade belt','金装の玉帯'),I('금장 띠돈과 옥빛 중앙 장식은 왕실의 권위와 맑은 판단을 상징합니다.','Gilt plaques and a pale jade-colored centerpiece express royal authority and clarity of judgment.','金装の帯飾りと翡翠色の中央飾りは、王室の権威と澄んだ判断を象徴します。')),
 P(311,554,115,I('소매 금운문','Gold cloud embroidery','袖の金雲文'),I('구름이 이어지는 소매 문양은 하늘의 길상과 끊이지 않는 태평성대를 기원합니다.','Continuous cloud embroidery on the cuffs invokes auspicious skies and enduring peace.','袖に連なる雲文は、天の吉祥と絶え間ない太平の世を祈ります。')),
 P(193,825,160,I('하단 운문','Hem cloud borders','裾の雲文'),I('옷자락에 펼쳐지는 운문은 왕조의 번영이 국토 끝까지 이어지기를 바라는 뜻입니다.','Cloud borders spreading along the hem signify prosperity reaching every corner of the realm.','裾に広がる雲文は、繁栄が国土の隅々まで届くことを願う意匠です。'))
 ]},
 {id:'lee-yeonjeong',crop:[393,98,371,817],name:I('이연정','Lee Yeonjeong','イ・ヨンジョン'),hanja:'李延貞',rank:I('제9대 국왕','Ninth sovereign','第9代国王'),robe:I('흑색 금룡포','Black gold-dragon robe','黒色金龍袍'),summary:I('먹빛과 진홍색을 바탕으로 수놓은 금룡은 이연성과 동일한 왕권을 표현합니다.','Gold dragons against ink-black and crimson express the same sovereign authority as Lee Yeonseong.','墨色と深紅を基調とする金龍は、イ・ヨンソンと同等の王権を表します。'),points:[
 P(685,186,122,I('금장 적옥 비녀','Gold and red-gem hair ornaments','金装と赤い宝石の簪'),I('금장 비녀에 붉은 보석과 진주 장식이 어우러져 왕실의 화려함과 존엄을 드러냅니다.','Gold ornaments, red gems and pearl strands express royal splendor and dignity.','金装の簪に赤い宝石と真珠が調和し、王室の華やかさと尊厳を示します。')),
 P(578,348,132,I('금룡보','Gold dragon roundel','金龍の円形紋'),I('왕실 금룡은 성별과 관계없이 제9대 국왕에게 주어지는 동일한 왕권의 상징입니다.','The royal gold dragon represents the identical authority vested in the ninth sovereign, regardless of gender.','王室の金龍は性別にかかわらず、第9代国王に与えられる同じ王権の象徴です。')),
 P(681,301,100,I('어깨 금룡·운문','Gold dragon and cloud shoulder motifs','肩の金龍・雲文'),I('어깨의 용과 구름은 왕실 혈통과 국가를 수호하는 책임을 나타냅니다.','Dragons and clouds on the shoulders evoke royal lineage and responsibility for the realm.','肩の龍と雲は王室の血統と国家を守る責任を表します。')),
 P(584,419,132,I('은금 장식대','Silver-and-gold belt','銀金装の帯'),I('어두운 의복을 가로지르는 은금 장식은 권위 속의 절제와 공정함을 뜻합니다.','Silver and gold plaque work across the dark robe conveys restraint and fairness within authority.','黒い衣装を横切る銀金装飾は、権威の中の節度と公平さを表します。')),
 P(692,533,120,I('소매 용문','Dragon cuffs','袖の龍文'),I('소매의 금빛 용과 길상문은 왕의 행위 하나하나에 따르는 책무를 상징합니다.','Golden dragons and auspicious motifs on the cuffs signify responsibility in every sovereign act.','袖の金龍と吉祥文は、国王の一つ一つの行いに伴う責務を象徴します。')),
 P(625,754,175,I('하단 금룡 자수','Gold dragon hem embroidery','裾の金龍刺繍'),I('옷자락을 타고 이어지는 금룡은 끊이지 않는 왕통과 왕조의 지속을 염원하는 전시 문양입니다.','Gold dragons continuing down the skirt evoke an unbroken royal succession and the dynasty’s endurance.','裾へ連なる金龍は、途切れない王統と王朝の永続を願う展示文様です。'))
 ]},
 {id:'han-okryeon',crop:[773,98,365,817],name:I('한옥련','Han Okryeon','ハン・オクリョン'),hanja:'韓玉蓮',rank:I('혜정중전','Queen Consort Hyejeong','恵貞王妃'),robe:I('진홍 봉황 당의','Crimson phoenix ceremonial jacket','深紅の鳳凰唐衣'),summary:I('왕실의 국모를 나타내는 봉황과 친정 청원 한씨의 모란을 함께 담은 복식입니다.','The phoenix of the queen consort and the peony of her natal Cheongwon Han clan appear together.','国母を表す鳳凰と、出身家門であるチョンウォン韓氏の牡丹を併せた衣装です。'),points:[
 P(1091,189,120,I('금장 꽃비녀','Gold floral hairpins','金の花簪'),I('꽃을 본뜬 금장과 옥·진주 장식은 중전의 품위와 장식미를 드러냅니다.','Gold floral forms with jade and pearl ornaments express the queen’s grace and refinement.','花をかたどった金装と玉・真珠の飾りが、王妃の品位と装飾美を表します。')),
 P(959,343,127,I('봉황보','Phoenix roundel','鳳凰の円形紋'),I('가슴의 봉황은 왕실 정비인 중전의 지위를 나타냅니다. 어질게 왕실을 돌보고 화합을 이루는 국모의 덕을 의미합니다. 청원 한씨의 가문 문장은 아닙니다.','The chest phoenix marks the status of the royal consort, embodying benevolence and harmony. It is not the Cheongwon Han clan emblem.','胸の鳳凰は正妃である王妃の地位を示し、王室を慈しみ調和をもたらす国母の徳を表します。韓氏の家門紋ではありません。')),
 P(1040,291,103,I('어깨 금사 화문','Gold floral shoulder embroidery','肩の金糸花文'),I('둥글게 수놓은 꽃문양은 중전의 품격과 왕실의 길상을 표현합니다.','Circular floral goldwork expresses the queen’s dignity and auspiciousness for the royal house.','円形に刺繍された花文は王妃の品格と王室の吉祥を表します。')),
 P(958,478,129,I('옥빛 삼작노리개','Jade-colored triple pendant','玉色の三連ノリゲ'),I('옥빛 장식과 매듭, 술은 맑은 덕과 오래 이어지는 복을 기원하는 장신구입니다.','Jade-colored ornaments, knots and tassels symbolize purity of virtue and lasting blessings.','玉色の飾り、結び紐、房は清らかな徳と長く続く福を祈る装身具です。')),
 P(1046,522,113,I('금사 소매단','Gold-thread cuffs','金糸の袖口'),I('금실로 장식한 넓은 소매단은 중전의 격식과 왕실의 품위를 강조합니다.','Broad gold-thread cuffs emphasize the rank and formality of the queen consort.','金糸で装飾された広い袖口が、王妃の格式と王室の品位を強調します。')),
 P(964,764,168,I('모란 자수','Peony embroidery','牡丹の刺繍'),I('모란은 청원 한씨의 가문 상징으로 부귀와 번영, 활짝 피어나는 생명력을 뜻합니다. 봉황과 구분되는 한옥련의 친정 가문 표장입니다.','The peony is the Cheongwon Han clan emblem, signifying abundance, prosperity and flourishing vitality. It identifies her natal clan, separately from the royal phoenix.','牡丹はチョンウォン韓氏の家門紋で、富貴・繁栄・生命力を象徴します。王室の鳳凰とは異なり、ハン・オクリョンの出身家門を示します。'))
 ]},
 {id:'lee-yeongyeom',crop:[1144,98,384,817],name:I('이연겸','Lee Yeongyeom','イ・ヨンギョム'),hanja:'李延謙',rank:I('청헌대군','Grand Prince Cheongheon','清憲大君'),robe:I('군청 은룡포','Navy silver-dragon robe','紺色銀龍袍'),summary:I('군청색과 은룡으로 왕실 종친의 혈통을 드러내되, 국왕의 금룡과 구분합니다.','Navy silk and silver dragons express royal kinship while distinguishing the prince from the sovereign’s gold dragon.','紺色と銀龍によって王室宗親の血統を示し、国王の金龍と区別します。'),points:[
 P(1440,178,108,I('상투관과 은비녀','Topknot cap and silver pin','髷冠と銀の簪'),I('작은 검은 관과 은색 비녀는 왕실 종친의 단정함과 격식을 나타냅니다.','A small black cap and silver pin convey the refinement and formality of royal kin.','小さな黒い冠と銀の簪は、王室宗親の端正さと格式を示します。')),
 P(1330,349,140,I('은룡보','Silver dragon roundel','銀龍の円形紋'),I('은룡은 천율 이씨 왕가의 혈통을 나타냅니다. 국왕의 금룡과 달리 대군의 신분과 왕실을 받드는 책무를 상징합니다.','The silver dragon denotes Cheonyul Lee royal lineage. Unlike the sovereign’s gold dragon, it marks a grand prince and his duty to uphold the royal house.','銀龍はチョニュル李氏王家の血統を表します。国王の金龍と異なり、大君の身分と王室を支える責務を象徴します。')),
 P(1420,290,102,I('어깨 은룡보','Silver shoulder dragons','肩の銀龍紋'),I('양 어깨의 은룡은 왕실의 일원으로서 지켜야 할 예와 책임을 표현합니다.','The paired silver shoulder dragons represent the etiquette and responsibilities of a royal prince.','両肩の銀龍は、王室の一員として守るべき礼と責任を表します。')),
 P(1327,421,135,I('은장 띠','Silver-plaque belt','銀装の帯'),I('은장 띠돈과 정교한 중앙 장식은 절제된 귀품과 왕실 종친의 격식을 나타냅니다.','Silver plaques and an intricate central fitting convey restrained nobility and royal formality.','銀装の帯飾りと精緻な中央飾りは、抑制された気品と王室宗親の格式を表します。')),
 P(1395,544,100,I('청옥 장식','Green jade pendant','青玉の飾り'),I('청옥과 매듭술은 한결같은 마음과 품행의 정갈함, 복을 기원하는 뜻을 담습니다.','Green jade and knotted tassels evoke steadfast character, integrity and good fortune.','青玉と結び房は変わらぬ心、清廉な品行、福への願いを込めています。')),
 P(1383,816,170,I('하단 은운문','Silver cloud hem','裾の銀雲文'),I('군청색 옷의 은빛 구름은 평온함과 왕실의 안녕을 기원하는 문양입니다.','Silver clouds against navy silk signify serenity and wished-for well-being of the royal house.','紺色の衣装の銀雲文は、平穏と王室の安寧を願う文様です。'))
 ]}
];
for(const lang of ['en','ja'])Object.assign(window.realmTranslations[lang],{'왕실 복식관':labels[lang].title});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang=()=>window.realmLanguage||'ko';
const t=o=>o[lang()]||o.ko;
const L=()=>labels[lang()]||labels.ko;
const art='assets/royal-costumes.png';
let selected=0,point=1;
function crop([x,y,w,h],alt,cls=''){
 return '<span class="costume-crop '+cls+'" style="aspect-ratio:'+w+'/'+h+'"><img src="'+art+'" alt="'+esc(alt)+'" style="width:'+(1536/w*100)+'%;left:'+(-x/w*100)+'%;top:'+(-y/h*100)+'%" draggable="false"></span>';
}
function pointCrop(p,c){
 const w=p.r*1.5,h=p.r*1.04;
 return crop([Math.max(c.crop[0],Math.min(p.x-w/2,c.crop[0]+c.crop[2]-w)),Math.max(c.crop[1],Math.min(p.y-h/2,c.crop[1]+c.crop[3]-h)),w,h],t(p.title),'costume-macro');
}
function detailText(c,p){return '<div class="costume-explanation"><small>'+esc(L().detail)+'</small><h3>'+esc(t(p.title))+'</h3><p>'+esc(t(p.desc))+'</p></div><div class="costume-detail-image">'+pointCrop(p,c)+'</div>'}
function detail(c){
 const [x,y,w,h]=c.crop;
 return '<div class="costume-focus"><div class="costume-focus-title"><div><div class="kicker">'+esc(t(c.rank))+' · '+esc(c.hanja)+'</div><h3 id="costume-selected-heading" tabindex="-1">'+esc(t(c.name))+' · '+esc(t(c.robe))+'</h3><p>'+esc(t(c.summary))+'</p></div><a class="textlink" href="#person/'+c.id+'">'+esc(L().person)+'</a></div><div class="costume-detail-grid"><div class="costume-display">'+crop(c.crop,t(c.robe))+c.points.map((p,i)=>'<button type="button" class="costume-hotspot" data-costume-point="'+i+'" aria-label="'+esc(t(p.title))+'" aria-pressed="'+(i===point)+'" style="--px:'+((p.x-x)/w*100)+'%;--py:'+((p.y-y)/h*100)+'%">'+(i+1)+'</button>').join('')+'</div><div class="costume-information"><h4>'+esc(L().points)+'</h4><p class="costume-instruction">'+esc(L().hint)+'</p><div class="costume-point-list">'+c.points.map((p,i)=>'<button type="button" data-costume-point="'+i+'" aria-pressed="'+(i===point)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+esc(t(p.title))+'</button>').join('')+'</div><div id="costume-point-info" class="costume-point-info" aria-live="polite">'+detailText(c,c.points[point])+'</div></div></div></div>';
}
function card(c,i){
 return '<button type="button" class="costume-selector" data-costume="'+i+'" aria-pressed="'+(i===selected)+'">'+crop(c.crop,t(c.robe))+'<span class="costume-card-label"><small>'+esc(t(c.rank))+'</small><strong>'+esc(t(c.name))+'</strong><span>'+esc(t(c.robe))+'</span></span></button>';
}
window.royalCostumePage=(record)=>{
 selected=Math.max(0,costumes.findIndex(c=>c.id===record));point=1;
 return '<section class="costume-gallery"><div class="costume-heading"><div class="kicker">王室服飾 · ROYAL COSTUMES</div><h2>'+esc(L().title)+'</h2><h3>'+esc(L().subtitle)+'</h3><p>'+esc(L().intro)+'</p></div><div class="costume-roster" role="group" aria-label="'+esc(L().choose)+'">'+costumes.map(card).join('')+'</div><p class="costume-choice-note">'+esc(L().choice)+'</p><div id="costume-detail">'+detail(costumes[selected])+'</div><p class="costume-museum-note">'+esc(L().note)+'</p></section>';
};
window.royalCostumeNews=()=>{
 const l=L();return '<article class="museum-item update-entry"><div class="update-meta"><time datetime="2026-12-30">'+(lang()==='ko'?'2026.12.30':lang()==='ja'?'2026年12月30日':'Dec 30, 2026')+'</time></div><h3>'+esc(l.newsTitle)+'</h3><p>'+esc(l.newsText)+'</p><div class="update-links"><a class="secondary" href="#archive/costumes">'+esc(l.title)+'</a></div></article>';
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-costume],button[data-costume-point]');if(!b)return;
 const gallery=b.closest('.costume-gallery');if(!gallery)return;
 if(b.hasAttribute('data-costume')){
  const i=Number(b.dataset.costume);if(!costumes[i])return;
  selected=i;point=1;
  gallery.querySelectorAll('[data-costume]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.costume)===selected)));
  gallery.querySelector('#costume-detail').innerHTML=detail(costumes[selected]);
  gallery.querySelector('#costume-selected-heading').focus({preventScroll:true});
  gallery.querySelector('#costume-detail').scrollIntoView({block:'start',behavior:'auto'});
 }else{
  const i=Number(b.dataset.costumePoint),c=costumes[selected];if(!c.points[i])return;
  point=i;gallery.querySelectorAll('[data-costume-point]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.costumePoint)===point)));
  gallery.querySelector('#costume-point-info').innerHTML=detailText(c,c.points[point]);
  if(matchMedia('(max-width: 690px)').matches && b.classList.contains('costume-hotspot'))gallery.querySelector('#costume-point-info').scrollIntoView({block:'nearest',behavior:'auto'});
 }
});
})();
