/* Royal archive: data-driven maps, institutional plates and dress palettes. */
(()=>{
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=s=>window.realmT(s), L=window.realmLanguage;
const lang=(ko,en,ja)=>L==='en'?en:L==='ja'?ja:ko;
const G=window.gazetteer, gov=window.content.gov;
const A='assets/royal-atlas/';
window.atlasAgencyIds=[6,7,8,9,10,11,12,13,14,15,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33];
const galleryTitles=['봄 · 정면 전경','가을 · 조감도','겨울 · 야경 및 내부'];
const img=(path,alt,more='')=>`<img src="${A+path}" alt="${E(T(alt))}" loading="lazy" ${more}>`;
const photo=(asset,title,extra='')=>`<button type="button" class="atlas-photo ${extra}" data-image="royal-atlas/${asset}" data-title="${E(T(title))}">${img(asset,title)}<span>${E(T(title))}<b aria-hidden="true">＋</b></span></button>`;
window.atlasAgencyGallery=i=>`<section class="atlas-gallery"><div class="atlas-subhead"><h3>${E(T('기관 건축 화보'))}</h3><span>建築圖錄</span></div><div class="atlas-gallery-grid">${galleryTitles.map((t,j)=>photo(`agency-${i}-${j}.webp`,t,j===0?'atlas-main-photo':'')).join('')}<button class="atlas-photo atlas-original" type="button" data-gaz-photo="${i}" aria-label="${E(T('원본 기록화'))}">${gazArt(i,'original')}<span>${E(T('원본 기록화'))}<b aria-hidden="true">＋</b></span></button></div></section>`;
// Preserve established coordinates independently from background artwork, and use actual text labels.
const previousArt=window.realmArt;
const provinces=[
[29,20,'북서 설령주','NW · Seollyeong','北西・ソルリョン州','빙원성','Bingwon','ピンウォン城'],
[59,25,'북동 운하주','NE · Unha','北東・ウンハ州','운석성','Unseok','ウンソク城'],
[24,35,'중서 담원주','Midwest · Damwon','中西・タムウォン州','담계성','Damgye','タムゲ城'],
[78,42,'중동 청벽주','Mideast · Cheongbyeok','中東・チョンビョク州','벽림성','Byeokrim','ピョンニム城'],
[51,49,'중앙 연평주','Central · Yeonpyeong','中央・ヨンピョン州','연수성','Yeonsu','ヨンス城'],
[21,53,'남서 금수주','SW · Geumsu','南西・クムス州','금악성','Geumak','クマク城'],
[80,61,'남동 해란주','SE · Haeran','南東・ヘラン州','란진성','Ranjin','ランジン城'],
[52,71,'남부 월포주','South · Wolpo','南部・ウォルポ州','월진성','Woljin','ウォルジン城']];
const capitals=[[40,15.5,'백린경','Baekrin','ペクリン京'],[49,40,'천월경','Cheonwol','チョヌォル京'],[60,82,'해명경','Haemyeong','ヘミョン京']];
function atlasMap(asset,alt,options){
 const palace=asset==='palace-expanded.png', title=palace?lang('연휘국 궁궐 및 관청 전도','YEONHWI · PALACE & OFFICES','燕輝国 宮殿・官庁全図'):lang('연휘국 팔주삼경전도','YEONHWI · EIGHT PROVINCES & THREE CAPITALS','燕輝国 八州三京全図');
 let labels='';
 if(palace){
  labels=G.places.slice(0,26).map((p,i)=>{
   const txt=E(L==='ko'?p[0]:p[0]), attrs=`class="atlas-map-label palace-label${i===options.selected?' selected':''}" style="--x:${p[3]}%;--y:${p[4]}%" title="${E(p[0]+' · '+p[1])}"`;
   return options.interactive?`<a ${attrs} href="#archive/places/${i}">${txt}</a>`:`<span ${attrs}>${txt}</span>`;
  }).join('');
  labels+=`<span class="atlas-north" aria-hidden="true">北 ↑</span><span class="atlas-map-band" style="--x:50%;--y:68.5%">${E(T('중앙 육부'))}</span>`;
 }else{
  labels=provinces.map(([x,y,ko,en,ja,c,ce,cj])=>`<span class="atlas-map-label province-label" style="--x:${x}%;--y:${y}%"><b>${E(lang(ko,en,ja))}</b><small>${E(lang(c,ce,cj))}</small></span>`).join('')+capitals.map(([x,y,ko,en,ja])=>`<span class="atlas-map-label capital-label" style="--x:${x}%;--y:${y}%"><b>◆ ${E(lang(ko,en,ja))}</b></span>`).join('');
 }
 return `<span class="localized-art atlas-map-art ${palace?'palace-atlas':'country-atlas'}" data-art="${E(asset)}" style="--art-native:${palace?1400:1200}px"><img class="art-original" src="${A+(palace?'palace.webp':'national.webp')}" alt="${E(T(alt))}" ${options.eager?'':'loading="lazy"'}><span class="atlas-map-title">${E(title)}</span>${labels}</span>`;
}
window.realmArt=(asset,alt='',options={})=>['national-map.png','palace-expanded.png'].includes(asset)?atlasMap(asset,alt,options):previousArt(asset,alt,options);
// All organization, ranks and office names come from the existing canonical data.
const institution=(i,detail=false)=>{
 const p=G.places[i], r=G.records[i];
 return `<a class="atlas-institution" href="#archive/places/${i}"><span class="atlas-institution-hanja">${E(r.h)}</span><strong>${E(p[0])}</strong><small>${E(r.chief)}</small>${detail?`<span>${E(r.lead)}</span>`:''}</a>`;
};
const group=(title,ids)=>`<section class="atlas-institution-group"><h4>${E(T(title))}</h4><div class="atlas-institution-grid">${ids.map(i=>institution(i,true)).join('')}</div></section>`;
const rowTable=(head,rows)=>`<div class="atlas-table-scroll"><table class="atlas-table"><thead><tr>${head.map(x=>`<th scope="col">${E(T(x))}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>i===0?`<th scope="row">${E(T(x))}</th>`:`<td>${E(T(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const panel=(han,title,body)=>`<section class="atlas-panel"><div class="atlas-panel-header"><span>${han}</span><h3>${E(T(title))}</h3></div>${body}</section>`;
window.royalOfficeAtlas=()=>{
 const hero=`<div class="atlas-office-hero">${img('office-0.webp','국왕과 조정')}<div><span>官制錄</span><h3>${E(lang('왕조를 움직이는 관제','The institutions of the realm','王朝を動かす官制'))}</h3><p>${E(lang('국왕의 정무부터 각 관청의 직무, 문무 관직과 품계까지 한눈에 살펴봅니다.','Explore the sovereign, ministries, civil and military offices, and grades.','国王の政務、官庁の職務、文武官職と品階を一望できます。'))}</p></div></div>`;
 const diagram=`<div class="atlas-system"><div class="atlas-monarch"><span>王</span><strong>${E(T('국왕'))}</strong></div><div class="atlas-branches"><div>${institution(10)}</div><div>${institution(17)}</div><div>${institution(18)}</div></div><div class="atlas-coordination">${institution(14)}${institution(11)}${institution(12)}${institution(13)}</div><p class="atlas-note">${E(T('기관을 선택하면 상세 업무를 읽을 수 있습니다.'))} ${E(lang('이 도식은 주요 기능의 관계를 정리한 것으로, 모든 기관의 법적 상하 관계를 뜻하지는 않습니다.','The diagram groups functions; it is not an exhaustive legal chain of command.','この図は主要機能の関係を示し、すべての法的指揮系統を意味するものではありません。'))}</p></div>`;
 const example=`<div class="atlas-example">${photo('office-5.webp','왕명 전달 예시')}<div><h4>${E(T('왕명 전달 예시'))}</h4><ol><li>${E(lang('국왕이 명을 내린다.','The sovereign issues a decree.','国王が命を下す。'))}</li><li>${E(G.places[10][0])} · ${E(G.records[10].work[0])}</li><li>${E(G.places[17][0])} · ${E(G.records[17].work[1])}</li><li>${E(G.places[20][0])} · ${E(G.records[20].work[0])}</li></ol><p class="atlas-note">${E(lang('관료 인사에 관한 왕명이라는 가상의 사례입니다.','Illustrative case: a decree concerning appointments.','官僚人事の王命を想定した例。'))}</p></div></div>`;
 const ranks=`<p class="atlas-note">${E(T('정1품부터 정9품까지의 예시이며, 종품은 각 정품의 다음 서열입니다.'))}</p><div class="atlas-rank-ladder">${gov.governmentRanks.map((x,i)=>`<div style="--level:${i}"><b>${E(lang(`${i+1}품`,`Grade ${i+1}`,`${i+1}品`))}</b><span>${E(T(x))}</span></div>`).join('')}</div>${rowTable(['품계','문관','무관'],gov.gradeComparison)}`;
 const offices=`<div class="atlas-role-gallery">${['문관','무관','지방관'].map((x,i)=>photo(`office-${i+2}.webp`,x)).join('')}</div><details open><summary>${E(T('중앙 정무'))}</summary>${rowTable(['관직','품계','정원','업무'],gov.centralPosts)}</details><details><summary>${E(T('중앙 육부'))}</summary>${rowTable(['관직','품계','업무'],gov.ministryRanks)}</details><details><summary>${E(T('무관'))}</summary>${rowTable(['관직','품계','업무'],gov.militaryPosts)}</details><details><summary>${E(T('지방관'))}</summary>${rowTable(['관직','품계','업무'],gov.localPosts)}</details>`;
 return `<div class="royal-office-atlas">${hero}${panel('王朝官制','계통도',diagram+example)}${panel('六部與官署','기관',`${photo('office-1.webp','중앙 육부','atlas-wide-photo')}${group('중앙 육부',[20,21,22,23,24,25])}${group('궐내각사',[10,11,12,13,14,15])}${group('왕실 전속 관청',[6,7,8,9])}${group('궐외 관청',[17,18,19])}${group('독립기관',[26,27,28,29,30,31,32,33])}`)}${panel('九品之序','품계와 관직',ranks)}${panel('文武百官','관직의 종류',offices)}</div>`;
};
// Distinct primary / secondary / embroidery palettes. Existing production clans retained;
// proposed new unused colors are made explicit without changing their symbols.
const P=(a,b,c)=>[['대표색',a],['보조색',b],['자수색',c]];
window.royalHousePalette=[
 P('#831F29','#DBB566','#E6C36B'),P('#A85B76','#F0E5CC','#D9AB8C'),P('#391820','#963449','#D8B56E'),P('#263D60','#E0E8E9','#DCE7ED'),P('#164F54','#252B34','#A7B9B8'),P('#B98238','#583C29','#EBC56C'),P('#C5A5AA','#9A839E','#F2E5DB'),P('#9F3530','#262227','#D4A64C'),
 P('#756D76','#D78A83','#D6BFB7'),P('#B7DCE5','#3A7394','#B7C1C6'),P('#486134','#AD8E4A','#E3C483'),P('#875B44','#D2A64B','#D8B777'),P('#21283D','#663347','#AD613D'),P('#9986AF','#E5DDEB','#C4C9D3'),P('#9AAB43','#506E45','#E0D6A8'),P('#A34D91','#59365C','#BCA28B'),P('#B8AF83','#473B2E','#CBAC77'),P('#6E7E91','#D3BDA7','#DBD5C6'),P('#C97030','#F5E1C7','#E0B280'),P('#E7D27A','#394459','#DCD6C1'),P('#212124','#9E6744','#C18C53'),P('#112C54','#F1F3F6','#B8CADC')];
})();
