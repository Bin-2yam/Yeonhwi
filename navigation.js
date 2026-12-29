"use strict";
(()=>{
 const link=(href,label,sub="")=>`<a class="direct-link" href="${href}"><strong>${label}</strong>${sub?`<small>${sub}</small>`:""}</a>`;
 const modal=(type,id,label,sub="")=>`<button type="button" class="direct-link" data-${type}="${id}"><strong>${label}</strong>${sub?`<small>${sub}</small>`:""}</button>`;
 const group=(title,items)=>`<div class="direct-group"><h4>${title}</h4><div class="direct-links">${items.join("")}</div></div>`;
 const court=[
 group("작품 기록",[link("#work/overview","작품 소개","국혼과 과거의 인연"),link("#work/characters","인물·관계도","한옥련 · 이연겸 · 두 국왕"),link("#work/episodes","에피소드","네 가지 장면")]),
 group("주요 등장인물",[link("#work/characters/han-okryeon","한옥련","혜정중전"),link("#work/characters/lee-yeongyeom","이연겸","청헌대군"),link("#work/characters/lee-yeonseong","이연성","남성 국왕"),link("#work/characters/lee-yeonjeong","이연정","여성 국왕")]),
 group("이야기의 장소",[link("#work/map","궁궐 전도"),link("#work/gazetteer/2","화영전"),link("#work/gazetteer/5","운서궁"),link("#work/gazetteer/0","연화원"),link("#work/gazetteer/1","청연당"),link("#work/gazetteer/3","연경루"),link("#work/gazetteer/4","정명전")]),
 group("관련 세계관",[modal("house",0,"천율 이씨","왕실"),modal("house",1,"청원 한씨","외척 명문"),link("#world/government/structure","조정 통치 조직"),link("#world/history","통합 연대기")])
 ];
 const schools=[["#academy/martial","무학원","武 · 미공개"],["#academy/literature","문학원","文 · 미공개"],["#academy/medicine","의학원","醫 · 미공개"],["#academy/inquiry","격물원","物 · 미공개"],["#academy/arts","예학원","藝 · 미공개"]];
 const common=group("연휘국 공통 도감",[link("#world/lore","세계관"),link("#world/houses","가문 도감","20개 가문"),link("#world/government/structure","관제·관직"),link("#work/gazetteer","관청 도감","34개 시설"),link("#world/geography","국토 지도","팔주삼경"),link("#world/history","통합 연대기")]);
 const directory=(data,title="작품별 바로가기")=>`<section class="direct-directory"><div class="direct-title"><h3>${title}</h3><p>관련 인물, 장소와 설정을 바로 열람하세요.</p></div>${data.join("")}</section>`;
 const overview=document.querySelector("#work #overview .section-head");
 if(overview)overview.insertAdjacentHTML("afterend",directory(court));
 const card=(work,groups)=>`<article class="work-directory-card"><a class="work-directory-cover ${work.slug==="academy"?"academy-cover":"court-cover"}" href="#${work.slug==="academy"?"academy/martial":"work"}"><div><span>${work.era}</span><h3>${work.title}</h3><p>${work.description}</p></div></a><div class="work-directory-body">${groups.join("")}</div></article>`;
 const render=(id)=>{const root=document.getElementById(id);if(!root)return;root.classList.add("work-directories");root.innerHTML=card(works[0],[group("작품별 기록",[link("#work","작품 소개"),link("#work/characters","인물·관계"),link("#work/episodes","에피소드")]),group("주요 장소·가문",[link("#work/map","궁궐 전도"),link("#work/gazetteer/2","화영전"),link("#work/gazetteer/5","운서궁"),modal("house",0,"천율 이씨"),modal("house",1,"청원 한씨")])])+card(works[1],[group("무학원편 기록",[link("#academy/martial","작품 소개","미공개"),link("#academy/characters","인물록","미공개"),link("#academy/places","풍경 갤러리","미공개"),link("#academy/episodes","에피소드","미공개")]),group("천월학궁 전체",[link("#academy","학궁 안내"),...schools.map(s=>link(...s))])]);};
 render("archiveGrid"); render("worldWorks");
 document.getElementById("worldCommonDirectory").innerHTML=common;
 document.getElementById("homeCommonDirectory").innerHTML=common;
 // Royal person deep-links also target the real card, not the top of the cast page.
 function focusRoyal(){const [page,tab,id]=location.hash.slice(1).split("/");if(page==="work"&&tab==="characters"&&id){const card=document.querySelector('#characters [data-portrait-id="'+CSS.escape(id)+'"]')?.closest(".person,.sovereign");if(card){setTimeout(()=>card.scrollIntoView({block:"center",behavior:"instant"}),30);}}}
 window.addEventListener("hashchange",focusRoyal);focusRoyal();
})();
