"use strict";
// Add future works to this collection; each work has its own archive address.
const works=[{slug:"work",title:"내 아우를 사랑했던 중전",genre:"가상 조선풍 · 궁중 로맨스",series:"연휘국",era:"국혼 1년 후",description:"한때 내 아우를 연모했던 여인. 이제는 나의 중전이다."},{slug:"academy",title:"천월학궁 - 무학원편",genre:"동양풍 아카데미",series:"연휘국",era:"미공개",description:"작품 공개 이후 열람할 수 있습니다."}];
const $=(q)=>document.querySelector(q), $$=(q)=>Array.from(document.querySelectorAll(q));
$("#archiveGrid").innerHTML=works.map(w=>`<a class="work-card" href="#${w.slug==="academy"?"academy/martial":w.slug}"><div class="work-card-img ${w.slug==="academy"?"academy-card-img":""}"><div class="work-card-info"><p class="eyebrow">${w.series} · 시대극</p><h3>${w.title}</h3><p>${w.description}</p><div class="tags">${w.slug==="academy"?"<span>천월학궁</span><span>미공개</span>":"<span>정략혼</span><span>궁중 로맨스</span>"}</div></div></div><div class="work-card-meta"><span>${w.genre}</span><strong>${w.slug==="academy"?"미공개":"세계관 열람"}</strong></div></a>`).join("");
const tabs=["overview","characters","map","gazetteer","episodes"];
const worldTabs=["works","lore","houses","government","characters","geography","history","updates"];
const connected=works.filter(w=>w.series==="연휘국");
$("#worldWorkCount").textContent=connected.length;
$("#homeWorkCount").textContent=String(works.length).padStart(2,"0");
$("#homeWorkTotal").textContent="전체 "+works.length+"편";
$("#worldWorks").innerHTML=connected.map(w=>`<a class="work-card" href="#${w.slug==="academy"?"academy/martial":w.slug}"><div class="work-card-img ${w.slug==="academy"?"academy-card-img":""}"><div class="work-card-info"><p class="eyebrow">연휘국 · ${w.genre}</p><h3>${w.title}</h3><p>${w.description}</p></div></div><div class="work-card-meta"><span>${w.era||"시대 미정"} · 시대물</span><strong>${w.slug==="academy"?"미공개":"작품 열람"}</strong></div></a>`).join("");
$$("[data-world-tab]").forEach(b=>b.addEventListener("click",()=>{location.hash="world/"+b.dataset.worldTab;}));
function route(){const [p,t,record]=location.hash.slice(1).split("/");const on=p==="work",world=p==="world",academy=p==="academy",intro=!p||p==="intro";$("#intro").hidden=!intro;document.body.classList.toggle("cinematic-page",intro);document.body.dataset.scene=academy?"academy":intro?"intro":on?(tabs.includes(t)?t:"overview"):world?"world-"+(worldTabs.includes(t)?t:"works"):"home";$("#home").hidden=on||world||intro||academy;$("#academy").hidden=!academy;$("#world").hidden=!world;$("#work").hidden=!on;$("#homeNav").classList.toggle("active",!on&&!world&&!intro&&!academy);$("#workNav").classList.toggle("active",on||world||academy);if(on){const tab=tabs.includes(t)?t:"overview";tabs.forEach(id=>{ $("#"+id).hidden=id!==tab; });$$("[data-tab]").forEach(b=>{let active=b.dataset.tab===tab;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});}if(world){const tab=worldTabs.includes(t)?t:"works";worldTabs.forEach(id=>{$("#world-"+id).hidden=id!==tab;});$$("[data-world-tab]").forEach(b=>{const active=b.dataset.worldTab===tab;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});}if(world&&t==="government"&&typeof window.renderGovernmentRoute==="function")window.renderGovernmentRoute(record);if(academy&&typeof window.renderAcademyRoute==="function")window.renderAcademyRoute(t,record);if(on&&t==="gazetteer"&&typeof window.renderRecordRoute==="function")window.renderRecordRoute(record);document.title=academy?"천월학궁 | Bin_2yam":on?"내 아우를 사랑했던 중전 | Bin_2yam":world?"연휘국 세계관 | Bin_2yam":intro?"연휘국 燕輝國 | Bin_2yam":"Bin_2yam | 작품 아카이브";}
let previousPage="";
window.addEventListener("hashchange",()=>{const page=location.hash.split("/")[0];route();if(page!==previousPage){window.scrollTo({top:0,behavior:"instant"});}else if(page==="#world"){$(".world-nav").scrollIntoView({block:"start"});}else if(page==="#academy"){$("#academy .work-nav").scrollIntoView({block:"start"});}else if(page==="#work"){if(location.hash.startsWith("#work/gazetteer/")&&matchMedia("(max-width: 840px)").matches){$("#recordDetail").scrollIntoView({block:"start"});}else{$("#work .work-nav").scrollIntoView({block:"start"});}}previousPage=page;});
$$("[data-tab]").forEach(b=>b.addEventListener("click",()=>{location.hash="work/"+b.dataset.tab;}));
route();previousPage=location.hash.split("/")[0];
const places=[
["연화원","왕실 후원","왕실 공간",48.5,17.2,"연못과 정자, 산책로가 있는 후원. 한옥련과 이연겸이 과거 자주 거닐던 장소."],
["청연당","국왕의 거처","왕실 공간",24.2,25.2,"국왕의 사적인 생활과 휴식을 위한 전각. 병중의 간호 에피소드가 시작되는 곳."],
["화영전","중전의 거처","왕실 공간",72.5,25.2,"혜정중전 한옥련의 중궁전. 궁중 의례 및 내명부와 관련된 업무를 수행한다."],
["연경루","왕실 연회","왕실 공간",17.8,45.0,"왕실의 연회와 사신 접견 등을 위한 누각. 연못이 곁에 있다."],
["정명전","국왕의 정전","왕실 공간",47.5,53.0,"국왕이 조회를 열고 대신들과 정사를 논하는 궁궐의 중심 전각."],
["운서궁","청헌대군의 사저","왕실 공간",92.0,46.0,"청헌대군 이연겸이 거주하는 궁궐 밖의 독립적인 사저."],
["보인원","왕실 인장 관리","궐내각사",17.8,56.3,"국왕의 어보와 인장, 의례에 필요한 기물을 보관하고 관리한다."],
["어찬당","왕실 음식","궐내각사",73.0,38.5,"국왕과 왕실 구성원을 위한 음식과 연회 준비를 담당한다."],
["양화원","왕실 의료","궐내각사",74.0,46.9,"왕실의 건강을 돌보는 어의와 의료 관원들이 진료하며 약재를 관리한다."],
["금의원","왕실 의복 관리","궐내각사",74.0,56.3,"왕실의 복식과 장신구를 제작하고 관리한다."],
["승명원","왕명 전달","궐내각사",16.7,68.2,"국왕의 명령을 전달하고 왕의 일상 정무를 보좌한다."],
["경문각","학문 및 자문","궐내각사",29.2,68.2,"경전과 학문을 연구하고 국왕의 정무 및 학술 자문을 담당한다."],
["문한원","외교문서 작성","궐내각사",41.2,68.2,"왕의 교서와 외교문서, 국가의 의례문을 작성한다."],
["사록관","역사 기록","궐내각사",54.0,68.2,"왕조의 역사와 주요 국정 사건을 기록하고 편찬한다."],
["의정청","대신 회의","궐내각사",66.0,68.2,"조정 대신들이 국정 안건을 논의하고 회의를 여는 공간."],
["호위부","왕실 경비","궐내각사",76.2,68.2,"왕실의 안전과 궁궐의 경비를 담당한다."],
["광연문","궁궐 정문","왕실 공간",47.5,81.7,"궁궐 남쪽의 정문. 궁궐 내외의 공식 출입이 이루어지는 곳."],
["총정각","국가 정무 총괄","궐외 관청",18.5,92.0,"궁궐 밖에 자리한 국가 정무 총괄 기관."],
["청의원","간언 및 논박","궐외 관청",47.5,92.0,"국왕에게 간언하고 국정의 잘못을 논박하는 외부 관청."],
["숭학관","유학 교육","궐외 관청",77.8,92.0,"유학을 가르치고 국가의 관리를 양성하는 교육기관."]
];
const expandedCoords=[[48.5,11.4],[24,17.2],[72.2,17.1],[17.7,30],[47.6,35.2],[92.4,30.6],[17,37.6],[73,25.2],[74,31.4],[74,37.5],[16.7,45.4],[29,45.4],[41.2,45.4],[54.5,45.4],[65.8,45.4],[76.5,45.4],[47.7,54.3],[19,61.1],[48.1,61.1],[78.3,61.1],[19.6,78.2],[49.8,78.2],[80,78.2],[19.6,91.5],[49.8,91.5],[80,91.5]];
newGovernmentPlaces.forEach(([name,role,category,work,relation],n)=>{
 const i=n+20, [x,y]=expandedCoords[i]||[null,null], o=governmentOffices.find(v=>v[0]===i);
 places.push([name,role,category,x,y,o[4]+". 해당 업무를 담당하는 "+(n<6?"중앙 행정기관. 궁궐 남쪽 중앙 관청가에 위치한다.":"수도 내 독립 전문기관. 정확한 위치는 추후 확정된다.")]);
 records.push({h:o[1],mark:o[1][0],lead:o[4]+" 담당 기관",chief:o[2]+" · "+(o[3]==="미정"?"품계 미정":o[3]),work,access:"세부 출입 규정 미정",relation,story:n===13?"왕실 지원을 받는 특별 교육기관. 졸업 후 관직 취득을 위해 별도의 과거시험이나 국가 등용 절차를 거친다.": "공용 세계관에 등록된 "+category+"에 속하며, "+o[4]+" 등을 맡는다. 세부 정원과 조직 운영 규정은 추후 확정된다."});
});
places.forEach((p,i)=>{if(expandedCoords[i]){[p[3],p[4]]=expandedCoords[i];}});
[6,7,8,9].forEach(i=>places[i][2]="왕실 전속 관청");
governmentOffices.forEach(([i,h,chief,rank])=>{records[i].h=h;records[i].chief=chief+" · "+(rank==="미정"?"품계 미정":rank);});

// One independent concept-art setting for every location.
const scenes=["연꽃이 핀 여름 새벽","눈 내리는 겨울 저녁","꽃이 만개한 봄날","등불이 비치는 여름밤","구름 사이로 햇살이 비치는 날","단풍 물든 가을 오후","달빛이 내려앉은 밤","비 내리는 여름 오후","봄비가 그친 정원","노을이 물든 저녁","가을의 이른 아침","안개 낀 늦가을","비에 젖은 회랑","달빛과 눈 덮인 겨울밤","가을의 늦은 오후","서늘한 겨울 새벽","눈 내리는 궁궐의 저녁","꽃이 피는 봄 아침","바람 부는 가을날","녹음 짙은 여름 노을"];
scenes.push(...newGovernmentPlaces.map((_,n)=>n<6?"확장 전도 속 청사":"외관 설정 예정"));
const placePhoto=(i,cls="")=>i>=20?(i<26?`<div class="place-photo government-map-art ${cls}" role="img" aria-label="${places[i][0]} 지도 속 청사" style="--map-x:${places[i][3]}%;--map-y:${places[i][4]-4}%"></div>`:`<div class="place-photo government-unmapped ${cls}" role="img" aria-label="${places[i][0]}의 외관은 추후 확정"><span>${records[i].h}</span><small>외관 설정 예정</small></div>`):`<div class="place-photo ${cls}" role="img" aria-label="${places[i][0]} — ${scenes[i]}의 궁궐 일러스트" style="--sheet:url('assets/palace-art-${Math.floor(i/4)}.webp');--pos:${i%2?"100%":"0%"} ${i%4>=2?"100%":"0%"}"></div>`;
const photoButton=(i,cls="")=>i>=26?placePhoto(i,cls):`<button class="photo-view ${cls}" data-photo="${i}" aria-label="${places[i][0]} 외관 크게 보기">${placePhoto(i)}<span class="photo-overlay">외관 크게 보기</span></button>`;
const families=[
 {name:"천율 이씨",hanja:"天栗 李氏",type:"왕실 · 황금 용",mark:"dragon",color:"진홍 · 황금",theme:"왕권과 명예",meaning:"하늘을 오르는 황금 용은 왕실의 권위와 왕조의 번영을 상징한다. 휘장 속 여의주는 국왕에게 맡겨진 통치의 책임을, 구름과 물결은 나라의 평안과 질서를 뜻하도록 디자인했다.",style:"왕실의 위엄과 명예를 중시하는 가문. 국왕과 청헌대군 이연겸이 이 가문에 속한다.",use:"왕실의 의장, 인장, 예복 장식에 어울리는 휘장"},
 {name:"청원 한씨",hanja:"淸原 韓氏",type:"사대부 · 모란",mark:"peony",color:"연홍 · 상아",theme:"학문과 예법",meaning:"활짝 핀 모란은 가문의 품격과 번영을, 좌우로 균형 잡힌 잎은 학문과 예법의 조화를 뜻하도록 디자인했다. 절제된 금빛 테두리는 명예와 단정한 가풍을 표현한다.",style:"문신과 학자를 배출한 명문 사대부. 청원부원군 한문겸과 그의 적장녀 혜정중전 한옥련이 속한다.",use:"가문의 서찰, 사저 장식, 개인 소장품에 어울리는 휘장"}
];
const familyCards=families.map(f=>`<article class="house-card"><div class="house-art ${f.mark}"><div class="house-emblem ${f.mark}" role="img" aria-label="${f.name} 창작 가문 문양"></div></div><div class="house-info"><p class="eyebrow">${f.type}</p><h3>${f.name} <small>${f.hanja}</small></h3><div class="house-swatches ${f.mark}"><i></i><i></i><span>${f.color}</span></div><p><strong>가풍</strong> · ${f.theme}</p><p>${f.style}</p><details class="house-details"><summary>문양의 의미와 활용</summary><p>${f.meaning}</p><p><strong>활용 예시</strong> · ${f.use}</p></details></div></article>`).join("");
$("#familyShowcase").innerHTML=familyCards+'<p class="family-note">가문의 기존 상징을 바탕으로 제작한 창작 휘장입니다. 세부 문양은 디자인 제안이며, 공식 의장·복식 제도는 추후 구체화합니다.</p>';
$("#overviewFamilies").innerHTML=familyCards;
const photoDialog=$("#photoDialog");
document.addEventListener("click",e=>{const b=e.target.closest("[data-photo]");if(!b)return;const i=Number(b.dataset.photo);$("#photoTitle").textContent=places[i][0]+" · "+scenes[i];$("#photoLarge").innerHTML=placePhoto(i);photoDialog.showModal();});
$("#photoClose").onclick=()=>photoDialog.close();photoDialog.addEventListener("click",e=>{if(e.target===photoDialog)photoDialog.close();});
let activePlace=4,filter="전체";
function renderPlaces(){const list=places.map((p,i)=>({p,i})).filter(({p})=>filter==="전체"||p[2]===filter);$("#placeGrid").innerHTML=list.map(({p,i})=>`<a class="place ${i===activePlace?"selected":""}" href="#work/gazetteer/${i}" aria-label="${p[0]} 상세 기록 열람">${placePhoto(i,"place-thumb")}<div class="place-copy"><strong>${p[0]}</strong><span>${p[1]}</span><span class="place-scene">${scenes[i]}</span></div></a>`).join("");$("#mapPins").innerHTML=places.map((p,i)=>p[3]===null?"":`<button class="map-pin ${i===activePlace?"selected":""}" style="left:${p[3]}%;top:${p[4]}%" data-place="${i}" title="${p[0]}: ${p[1]}" aria-label="${p[0]}"></button>`).join("");$("#mapFilter").innerHTML=["전체","왕실 공간","왕실 전속 관청","궐내각사","궐외 관청","중앙 육부","독립기관"].map(f=>`<button data-filter="${f}" class="${filter===f?"selected":""}">${f}</button>`).join("");const p=places[activePlace];$("#mapDetail").innerHTML=`<p class="eyebrow">${p[2]}</p><h3>${p[0]}</h3>${photoButton(activePlace,"map-photo")}<p class="map-scene">${scenes[activePlace]}</p><strong>${p[1]}</strong><p>${p[5]}</p><a class="record-link" href="#work/gazetteer/${activePlace}">상세 기록 열람</a>`; }
document.addEventListener("click",e=>{const btn=e.target.closest("[data-place]");if(btn){activePlace=Number(btn.dataset.place);if(filter!=="전체"&&places[activePlace][2]!==filter)filter="전체";renderPlaces();}const f=e.target.closest("[data-filter]");if(f){filter=f.dataset.filter;renderPlaces();}});
renderPlaces();
const recordCategories=["전체","왕실 공간","왕실 전속 관청","궐내각사","궐외 관청","중앙 육부","독립기관"];
let selectedRecord=10, recordFilter="전체";
function getMatchingRecords(){
  const q=$("#recordSearch").value.trim().toLowerCase();
  return places.map((p,i)=>({p,i,r:records[i]})).filter(({p,r})=>(recordFilter==="전체"||p[2]===recordFilter)&&(!q||[...p.slice(0,3),p[5],r.h,r.lead,r.chief,...r.work].join(" ").toLowerCase().includes(q)));
}
function renderRecord(){
 const matches=getMatchingRecords();
 $("#recordFilters").innerHTML=recordCategories.map(x=>`<button data-record-filter="${x}" class="${x===recordFilter?"selected":""}" aria-pressed="${x===recordFilter}">${x}</button>`).join("");
 $("#recordCount").textContent=`총 ${matches.length}개 기록`;
 $("#recordList").innerHTML=matches.length?matches.map(({p,i,r})=>`<a class="record-item ${i===selectedRecord?"selected":""}" href="#work/gazetteer/${i}" ${i===selectedRecord?'aria-current="page"':""}><span class="record-item-mark">${r.mark}</span><span><strong>${p[0]}</strong><small>${p[1]}</small></span><span class="item-plus" aria-hidden="true">›</span></a>`).join(""):'<p class="empty-record">해당하는 기록이 없습니다.</p>';
 const p=places[selectedRecord],r=records[selectedRecord];
 $("#recordDetail").innerHTML=`<header class="record-heading"><div><p class="eyebrow">${p[2]} · ${r.h}</p><h3>${p[0]}</h3><p class="record-lead">${r.lead}</p></div><span class="record-seal" aria-hidden="true">${r.mark}</span></header><figure class="record-photo">${photoButton(selectedRecord)}<figcaption>${p[0]} · ${scenes[selectedRecord]}</figcaption></figure><p class="record-summary">${p[5]}</p><dl class="record-facts"><div><dt>분류</dt><dd>${p[2]}</dd></div><div><dt>최고 관직 / 담당 인원</dt><dd>${r.chief}</dd></div><div><dt>출입 대상</dt><dd>${r.access}</dd></div></dl><section class="record-section"><h4>주요 업무</h4><ul>${r.work.map(w=>`<li>${w}</li>`).join("")}</ul></section><section class="record-section"><h4>세계관 속 역할</h4><p>${r.story}</p></section><section class="record-section"><h4>연관 기관 및 전각</h4><div class="related-records">${r.relation.map(i=>`<a href="#work/gazetteer/${i}">${places[i][0]} <small>${places[i][1]}</small></a>`).join("")}</div></section>${p[3]!==null?`<button class="outline" data-find-record="${selectedRecord}">궁궐 지도에서 위치 보기</button>`:'<p class="caption">수도 내 독립시설 · 전도상 정확한 위치 미정</p>'} <a class="outline" href="#world/government">관제·관직 도감</a> ${selectedRecord===33?'<a class="outline" href="#academy">천월학궁 작품 열람</a>':""}`;
}
window.renderRecordRoute=function(record){
 const n=Number(record);
 if(record!==undefined&&Number.isInteger(n)&&n>=0&&n<places.length){selectedRecord=n;if(!getMatchingRecords().some(x=>x.i===n)){recordFilter="전체";$("#recordSearch").value="";}}
 renderRecord();
};
$("#recordSearch").addEventListener("input",renderRecord);
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-record-filter]");if(b){recordFilter=b.dataset.recordFilter;renderRecord();}
 const l=e.target.closest("[data-find-record]");if(l){activePlace=Number(l.dataset.findRecord);filter="전체";renderPlaces();location.hash="work/map";}
});
window.renderRecordRoute(location.hash.split("/")[2]);
const episodes=[
{title:"부부의 연은 맺었으나",loc:"겨울 · 왕실 연회",parts:[["n","연휘국 도성에 첫눈이 내리던 밤. 궁궐의 처마 끝에는 흰 눈이 소복이 쌓였고 왕실의 연회가 한창인 전각에서는 은은한 풍악 소리가 흘러나왔다. 상석에는 국왕과 중전 한씨가 나란히 자리하고 있었다. 국혼을 치른 지도 어느덧 한 해가 지났건만, 두 사람 사이에는 여태 부부의 정이라 부를 만한 것이 쌓이지 않았다."],["n","연회가 파할 무렵 청헌대군이 상석 앞으로 나아와 공손히 예를 올렸다."],["이연겸","전하, 신은 이만 물러가겠사옵니다. 중전마마께서도 부디 강녕하시옵소서."],["한옥련","눈길이 험하니 대군께서도 귀갓길에 무탈하시기를 바랍니다."],["n","한때 서로의 이름을 다정하게 부르던 두 사람. 청헌대군이 물러가고 궁인들마저 하나둘 자리를 비우자, 전각에는 촛불과 겨울바람 소리만이 남았다."],["한옥련","전하, 밤이 깊었사옵니다. 소첩 또한 이만 중궁전으로 돌아가고자 하옵니다."],["n","부부의 연은 맺었으나 마음의 연까지 맺어진 것은 아니었다. 물러나려던 옥련은 잠시 걸음을 멈추고 담담한 눈으로 국왕을 바라보았다."],["한옥련","혹, 소첩에게 따로 하명하실 일이라도 있으시옵니까?"]]},
{title:"연꽃이 피었던 자리",loc:"여름 · 연화원",parts:[["n","여름의 연화원에는 연꽃이 흐드러지게 피어 있었다. 한때 왕실의 후원은 어린 옥련과 청헌대군이 가장 즐겨 찾던 장소였다. 세월이 흘러 중전이 된 옥련은 산책을 하던 중 입궁한 청헌대군과 우연히 마주한다."],["이연겸","중전마마를 뵙습니다. 어느덧 연꽃이 필 때가 되었나이다."],["한옥련","그러게 말입니다. 세월은 변하여도 꽃이 피는 때는 예전과 다름이 없군요."],["n","두 사람의 시선은 오래된 정자로 향했으나 누구도 그곳에서 함께 보낸 지난날을 입에 올리지 않았다. 때마침 국왕이 후원에 이르렀다는 상궁의 목소리가 들려왔다."],["한옥련","전하께서도 후원에 납시었사옵니까. 마침 연꽃이 곱게 피었으니 잠시 둘러보심이 어떠하시옵니까."]]},
{title:"중전의 탄신일",loc:"화영전 · 탄신일",parts:[["n","혜정중전의 탄신일. 화영전에는 종친과 사대부 가문에서 올린 진상품이 가득하였다. 청헌대군이 보낸 작은 목함 안에는 옥련이 어린 시절부터 즐겨 읽던 시집 한 권이 놓여 있었다."],["상궁","마마, 청헌대군께서 올리신 물건이옵니다. 중전마마께서 예부터 즐겨 읽으셨던 서책이라 하옵니다."],["한옥련","대군께서 수고하셨구나. 예를 갖추어 감사의 뜻을 전하거라."],["n","해가 저물 무렵 국왕이 화영전에 거둥하였다. 혼인하고 맞이하는 첫 탄신일이었다."],["한옥련","정무로 분주하실 터인데 친히 걸음하시었사옵니까. 소첩의 탄신일까지 헤아려 주시니 황공하옵니다."],["n","탁자 한편에는 조금 전 내려놓은 시집이 여전히 놓여 있었다."]]},
{title:"병중의 지아비",loc:"청연당 · 병중의 밤",parts:[["n","며칠째 이어진 정무의 피로로 국왕이 병석에 들었다. 청연당에는 약재를 달이는 쌉싸래한 향이 가득하였다. 옥련은 그날부터 직접 간병하며 탕약의 온도를 살피고 늦은 밤까지 어의의 소견을 들었다. 혼인한 이래 이토록 오랜 시간을 같은 처소에서 보낸 것은 처음이었다."],["상궁","마마, 벌써 사흘째이옵니다. 이러다 마마께서도 몸을 상하실까 염려되옵니다."],["한옥련","전하께서 편찮으신데 중전이 어찌 제 몸의 편안함부터 헤아리겠느냐."],["n","옥련은 궁인들을 물리고 직접 탕약이 담긴 사발을 들어 침상 곁에 앉았다. 국모의 책무에서 비롯된 정성인지, 지아비를 향한 마음에서 비롯된 것인지는 알 수 없었다."],["한옥련","전하, 탕약이 식기 전에 드시옵소서. 오늘 밤만큼은 나라의 일도 잠시 내려놓으시지요."]]}];
$("#episodeList").innerHTML=episodes.map((ep,i)=>`<details class="episode"><summary><span class="epno">${String(i+1).padStart(2,"0")}</span><div><h3>${ep.title}</h3><small>${ep.loc}</small></div><span class="plus">+</span></summary><div class="epbody">${ep.parts.map(([who,line])=>who==="n"?`<p class="narration">${line}</p>`:`<p class="speaker">${who}</p><p class="dialogue">${line}</p>`).join("")}</div></details>`).join("");
const modal=$("#lightbox");
$$("[data-zoom]").forEach(b=>b.addEventListener("click",()=>{$("#modalTitle").textContent=b.dataset.alt;$("#modalImage").src=b.dataset.zoom;$("#modalImage").alt=b.dataset.alt;modal.showModal();}));
$("#closeModal").onclick=()=>modal.close();modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
$("#share").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href);}catch{const el=document.createElement("textarea");el.value=location.href;document.body.appendChild(el);el.select();const ok=document.execCommand("copy");el.remove();if(!ok){prompt("현재 페이지 주소",location.href);return;}}const toast=$("#toast");toast.hidden=false;setTimeout(()=>{toast.hidden=true;},2500);});
