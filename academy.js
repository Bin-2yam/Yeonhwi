"use strict";
(()=>{
const head=(label,title,desc)=>`<div class="section-head academy-section-head"><p class="eyebrow">${label}</p><h2>${title}</h2><p>${desc}</p></div>`;
const placeholder=(name,id)=>`<div class="portrait-slot" data-portrait-id="${id}" role="img" aria-label="${name} 초상화 등록 예정"><span class="portrait-seal">像</span><small>${name}</small><span>메인 이미지 등록 예정</span></div><details class="portrait-detail"><summary>추가 이미지 갤러리</summary><div class="portrait-extras">${["추가 이미지 1","추가 이미지 2","추가 이미지 3","추가 이미지 4"].map((v,i)=>`<div class="portrait-mini" data-portrait-id="${id}-${i+1}" role="img" aria-label="${name} ${v} 등록 예정"><span>像</span><small>${v}</small></div>`).join("")}</div></details>`;
const footer=`<div class="academy-footer-links"><a href="#world/works">연결 작품</a><a href="#world/history">통합 연대기</a><a href="#work/gazetteer/33">천월학궁 관청 기록</a><a href="#world/government">관제·관직</a><a href="#world/houses">가문 도감</a></div>`;
const root=document.getElementById("academyContent");
const lockIcon='<span class="unpublished-lock-icon" aria-hidden="true"><span></span></span>';
const lockedPanel=(key,label,title,series="천월학궁 - 무학원편")=>`<section class="academy-panel unpublished-panel" data-academy-panel="${key}" hidden>
${head("天月學宮 · 未公開",title,series)}
<div class="unpublished-lock">${lockIcon}<span class="unpublished-state">미공개</span><h3>${label}</h3><p>작품 공개 이후 열람할 수 있습니다.</p><div class="unpublished-links"><a href="#academy">학궁 전체 안내</a><a href="#world/works">연결 작품 목록</a></div></div>
</section>`;
root.innerHTML=lockedPanel("overview","작품 소개","천월학궁 - 무학원편")+lockedPanel("characters","인물록 및 관계","무학원 인물록")+lockedPanel("places","풍경 갤러리","무학원 풍경")+lockedPanel("episodes","에피소드","무학원 에피소드")+`
<section class="academy-panel" data-academy-panel="system" hidden>
${head("學宮 · 制度","천월학궁의 제도","수도 천월경의 왕실 교육기관.")}
<div class="academy-paper"><h3>입궁 전형</h3><p>천월학궁의 기본 학궁 과정은 3년입니다.</p><p>작품과 관련된 입궁 전형의 세부 기록은 미공개입니다.</p><h3>다섯 학원</h3><div class="common-school-grid"></div></div>
<div class="academy-paper"><h3>칠석 · 七席</h3><p>학궁을 대표하는 일곱 자리. 문석 2석, 무석 2석, 의석·물석·예석 각 1석.</p><div class="academy-seven"></div><p>개별 칠석 인물 및 작품 내 기록은 미공개입니다.</p></div>
<div class="academy-paper"><h3>졸업과 등용</h3><p>학궁 졸업으로 관직이 자동 부여되지는 않는다. 과거시험이나 별도의 국가 등용 절차가 필요하다.</p><a class="outline" href="#world/government">관제 및 관직 도감</a></div>${footer}</section>`;
const schoolData=[
 {id:"martial",name:"무학원",hanja:"武學院",seal:"武",seat:"무석",count:2,color:"#405b46",note:"미공개"},
 {id:"literature",name:"문학원",hanja:"文學院",seal:"文",seat:"문석",count:2,color:"#3c516f",note:"미공개"},
 {id:"medicine",name:"의학원",hanja:"醫學院",seal:"醫",seat:"의석",count:1,color:"#3e796a",note:"미공개"},
 {id:"inquiry",name:"격물원",hanja:"格物院",seal:"物",seat:"물석",count:1,color:"#896542",note:"미공개"},
 {id:"arts",name:"예학원",hanja:"藝學院",seal:"藝",seat:"예석",count:1,color:"#8a546f",note:"미공개"}
];
const schoolLink=(href,label,sub="")=>`<a class="school-inline" href="${href}"><strong>${label}</strong>${sub?`<small>${sub}</small>`:""}</a>`;
const schoolGrid=()=>`<div class="school-grid">${schoolData.map(a=>`<a class="school-card" href="#academy/${a.id}" style="--school-color:${a.color}"><div class="school-card-heading"><span class="school-seal">${a.seal}</span><div><h3>${a.name}</h3><small>${a.hanja}</small></div><span class="school-seat">${a.seat} ${a.count}석</span></div><p>세부 설정은 공개 이후 열람할 수 있습니다.</p><span class="school-status">${a.note}</span></a>`).join("")}</div>`;
const hub=`<section class="academy-panel school-hub" data-academy-panel="hub" hidden>
 <header class="school-hub-heading"><div><p class="eyebrow">天月學宮 · 학궁 도감</p><h2>천월학궁 전체 안내</h2><p>수도 천월경의 왕실 교육기관. 3년 과정으로 다섯 학원에서 인재를 양성한다.</p></div><div class="school-stats"><span><strong>5</strong>학원</span><span><strong>7</strong>칠석</span><span><strong>3</strong>년 과정</span></div></header>
 <div class="school-subheading"><h3>학원 선택</h3><span>다섯 학원의 세부 기록은 미공개입니다.</span></div>${schoolGrid()}
 <div class="school-quick"><h3>공통 설정 및 작품</h3><div>${schoolLink("#academy/system","입궁과 칠석","공통 제도")}${schoolLink("#academy/martial","무학원편","미공개")}${schoolLink("#academy/characters","무학원 인물록","미공개")}${schoolLink("#academy/places","무학원 풍경 갤러리","미공개")}${schoolLink("#academy/episodes","무학원 에피소드","미공개")}${schoolLink("#world/government/academy","학궁과 관직","공통 등용 제도")}${schoolLink("#work/gazetteer/33","천월학궁 기관 기록","학궁주와 소속")}</div></div>
 <div class="school-context"><p>천월학궁의 공통 제도만 열람할 수 있습니다. 각 학원의 교육 분야, 인물 및 작품별 세부 기록은 공개 이후 확인할 수 있습니다.</p></div>
 </section>`;
const schoolPages=schoolData.slice(1).map(a=>lockedPanel(a.id,a.name+" 세부 설정",a.name+" · "+a.hanja,"천월학궁")).join("");
root.insertAdjacentHTML("afterbegin",hub+schoolPages);
const systemPanel=root.querySelector('[data-academy-panel="system"]');
systemPanel.querySelector(".common-school-grid").innerHTML=schoolGrid();
systemPanel.querySelector(".academy-seven").innerHTML=schoolData.map(a=>`<a href="#academy/${a.id}" style="--school-color:${a.color}"><strong>${a.seat}</strong><span>${a.count}석</span><small>${a.name}</small></a>`).join("");
const nav=document.querySelectorAll("[data-academy-tab]"),schoolNav=document.querySelectorAll("[data-school-tab]");
schoolNav.forEach(b=>b.onclick=()=>{location.hash=b.dataset.schoolTab==="hub"?"academy":"academy/"+b.dataset.schoolTab;});
window.renderAcademyRoute=(t,record)=>{
 const key=t==="martial"?"overview":(["overview","system","characters","places","episodes","literature","medicine","inquiry","arts","hub"].includes(t)?t:"hub");
 const martial=["overview","characters","places","episodes"].includes(key);
 const school=martial?"martial":key==="system"?"hub":key;
 root.querySelectorAll("[data-academy-panel]").forEach(p=>p.hidden=p.dataset.academyPanel!==key);
 schoolNav.forEach(b=>{const active=b.dataset.schoolTab===school;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active))});
 nav.forEach(b=>{const active=b.dataset.academyTab===key;b.classList.toggle("selected",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 const secondary=document.getElementById("academySecondary");secondary.classList.toggle("martial-active",martial);
 const common=secondary.querySelector(".academy-common-btn");common.classList.toggle("selected",key==="system");
 document.querySelector("#academy .academy-hero h1 small").textContent=martial?"무학원편":schoolData.find(v=>v.id===school)?.name||"다섯 학원, 일곱 자리";
 document.body.dataset.academySchool=school;
};
// Before universe.js clones the royal cards, add empty, individually keyed image slots.
const royalIds={"한옥련":"han-okryeon","이연겸":"lee-yeongyeom","이연성":"lee-yeonseong","이연정":"lee-yeonjeong"};
document.querySelectorAll("#characters .person, #characters .sovereign").forEach(card=>{const name=Object.keys(royalIds).find(n=>card.querySelector("h3")?.textContent.includes(n));if(name){const container=document.createElement("div");container.className="royal-portrait-container";container.innerHTML=placeholder(name,royalIds[name]);card.prepend(container);}});
window.renderAcademyRoute(location.hash.split("/")[1],location.hash.split("/")[2]);
})();
