"use strict";
(()=>{
 const root=document.querySelector("#governmentArchive"); if(!root)return;
 const link=i=>`<a class="gov-link" href="#work/gazetteer/${i}">${places[i][0]}</a>`;
 const table=(heads,rows,caption="")=>`<div class="gov-table-wrap" tabindex="0" role="region" aria-label="${caption||heads.join(" · ")}"><table class="gov-table">${caption?`<caption>${caption}</caption>`:""}<thead><tr>${heads.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>`<${i===0?"th scope='row'":"td"}>${x}</${i===0?"th":"td"}>`).join("")}</tr>`).join("")}</tbody></table></div>`;
 const groups=[["궐외각사 · 闕外各司",0,3,"광연문 밖의 관청. 국가 정무, 간언과 감찰, 국가 교육을 담당한다."],["궐내각사 · 闕內各司",3,9,"정명전 남쪽에 자리한 관청. 왕명, 자문, 문서, 기록, 회의와 호위를 맡는다."],["왕실 전속 관청",9,13,"궁궐 생활과 의례를 지원하는 네 관청. 인장, 의료, 복식, 음식이 주요 업무다."],["중앙 행정 육부 · 六部",13,19,"광연문 남쪽 중앙 관청가의 여섯 행정기관. 국가의 분야별 실무를 수행한다."],["독립 전문기관 및 학궁",19,27,"수도 내 별도 시설. 업무와 수장 및 품계는 확정했으며 정확한 위치와 세부 조직은 추후 정한다."]];
 const tabs=[["structure","통치 조직"],["offices","관청 일람"],["ranks","품계·문관"],["military","무관"],["local","지방관"],["special","전문기관"],["academy","천월학궁 진로"],["gallery","그림 도감"]];
 const posters={
  central:{title:"연휘국 중앙 조정과 육부",src:"assets/government-central.png",theme:"crimson",desc:"국왕과 정령의 관계, 육부 수장과 담당 업무",tab:"structure",alt:"국왕과 총정각의 상하 관계, 좌정령과 우정령, 중앙 행정 육부의 업무를 나타낸 조선풍 조직도"},
  palace:{title:"연휘국 궁궐 관청 도감",src:"assets/government-palace.png",theme:"jade",desc:"기존 13개 관청의 수장·품계·직무",tab:"offices",alt:"궐외각사 3곳, 궐내각사 6곳, 왕실 전속 관청 4곳의 수장, 품계, 직무 그림 도감"},
  ranks:{title:"연휘국 문무관과 지방 관직",src:"assets/government-ranks.png",theme:"navy",desc:"문무관 품계 비교, 군 지휘 체계, 지방관",tab:"ranks",alt:"1품부터 9품까지 문관과 무관의 비교 및 군사 지휘 체계, 지방 관직과 담당 지역"},
  special:{title:"연휘국 전문기관과 천월학궁",src:"assets/government-special.png",theme:"plum",desc:"전문기관 8곳의 역할과 학궁의 등용 경로",tab:"special",alt:"전문기관 일곱 곳과 천월학궁의 최고 관직 및 품계, 학궁 졸업 후 등용 과정"}
 };
 const figure=(id,short=false)=>{const p=posters[id];return `<figure class="gov-poster gov-theme-${p.theme}"><button type="button" data-gov-image="${id}" class="gov-poster-image" aria-label="${p.title} 확대해서 읽기"><img src="${p.src}" alt="${p.alt}" width="1024" height="1536" loading="lazy" decoding="async"><span class="gov-poster-zoom">도감 크게 보기</span></button><figcaption><strong>${p.title}</strong><span>${p.desc}</span>${short?`<a href="#world/government/${p.tab}">관련 설정 열람</a>`:`<button type="button" data-gov-image="${id}" class="gov-image-action">원본 확대</button>`}</figcaption></figure>`};
 const note=(title,body)=>`<aside class="gov-explain"><h4>${title}</h4><p>${body}</p></aside>`;
 const feature=(id,title,body,items)=>`<div class="gov-feature gov-theme-${posters[id].theme}">${figure(id)}<div class="gov-feature-copy"><h3>${title}</h3><p>${body}</p>${items.map(([t,d])=>`<div class="gov-feature-item"><strong>${t}</strong><p>${d}</p></div>`).join("")}</div></div>`;
 const officeTable=(a,b,caption)=>table(["관청","최고 관직","품계","담당 업무"],governmentOffices.slice(a,b).map(o=>[`${link(o[0])} <small>${o[1]}</small>`,o[2],o[3],o[4]]),caption);
 const groupSections=groups.map(([name,a,b,desc])=>`<section class="gov-office-group"><h4>${name}</h4><p>${desc}</p>${officeTable(a,b,name)}</section>`).join("");
 const gallery=Object.keys(posters).map(id=>figure(id,true)).join("");
 const flow=(steps)=>`<ol class="gov-flow">${steps.map(([t,d])=>`<li><strong>${t}</strong><span>${d}</span></li>`).join("")}</ol>`;
 root.innerHTML=`<div class="gov-summary"><div><strong>27</strong><span>관청·기관</span></div><div><strong>6</strong><span>중앙 행정 육부</span></div><div><strong>18</strong><span>정·종 품계</span></div><a href="#work/map">확장 궁궐 전도 열람</a></div>
 <div class="gov-intro"><div><h3>관청·관직·품계의 차이</h3><p>관청은 일을 맡는 기관, 관직은 개인이 맡는 보직, 품계는 관료의 서열이다. 세 가지를 구분하면 연휘국의 인물 관계와 권력 구조를 쉽게 이해할 수 있다.</p></div><div class="gov-term-example"><span>관청</span><strong>선관부</strong><span>관직</span><strong>선관경</strong><span>품계</span><strong>정2품</strong></div></div>
 <nav class="gov-nav" role="group" aria-label="관제 세부 메뉴">${tabs.map(([id,label],i)=>`<button type="button" data-gov-tab="${id}" aria-pressed="${!i}" class="${i?"":"selected"}">${label}</button>`).join("")}</nav>
 <section class="gov-panel" data-gov-panel="structure">
 ${feature("central","국가 통치 조직","국왕은 통치권자로서 관료 품계의 바깥에 있으며, 총정각은 중앙 정무를 총괄한다. 중앙 행정 육부가 각 분야의 실무를 분담한다.",[["국왕과 총정각","총정령이 국가 정무를 총괄하고 좌정령은 내정·행정, 우정령은 군정·외정을 보좌한다. 부정령은 정책 조율을 담당한다."],["국왕 직속·감찰","승명원은 왕명 전달과 국왕 보좌를 담당한다. 청의원은 독립적인 간언·감찰을 맡는다."],["의정청과 육부","의정청은 대신들이 국정 사안을 논의하는 회의 기관이며, 육부는 확정된 분야별 정책의 실무를 담당한다."]])}
 <h3>최고 정무 관직</h3>${table(["관직","품계","정원","직무"],centralPosts,"총정각의 최고 정무 관원")}
 <h3>중앙 행정 육부</h3><div class="gov-ministry-grid">${governmentOffices.slice(13,19).map(o=>`<article><span class="gov-ministry-mark" aria-hidden="true">${o[1][0]}</span><div><h4>${link(o[0])}</h4><strong>${o[2]} · ${o[3]}</strong><p>${o[4]}</p></div></article>`).join("")}</div>
 <h3>국정 업무 흐름 예시</h3>${flow([["의정청","대신들과 안건 논의"],["총정각","국정 조율 및 검토"],["국왕","재가와 명령"],["승명원","왕명 전달"],["담당 관청","업무 집행"]])}
 ${note("왕실 신분과 관료 신분","국왕·중전·대군·공주 등 왕실 신분과 봉호는 관직·품계와 별개다. 칠대명문 또한 법적 관직이나 작위가 아니며, 명문가 출신이라고 자동으로 품계를 얻는 것은 아니다.")}
 </section>
 <section class="gov-panel" data-gov-panel="offices" hidden>
 ${feature("palace","궁궐과 국가의 관청","기존 궁궐 전도에 등장하는 관청 13개, 중앙 육부 6개, 독립 전문기관 및 학궁 8개를 아래에 모두 분류했다. 기관명을 누르면 개별 상세 기록으로 이동한다.",[["13개 기존 관청","궐외각사 3곳 · 궐내각사 6곳 · 왕실 전속 관청 4곳"],["6개 중앙 행정기관","선관부 · 민재부 · 예교부 · 군정부 · 형율부 · 영선부"],["8개 전문기관 및 학궁","업무와 최고 관직 및 품계 확정. 정확한 외관과 위치는 별도 설정 대상."]])}
 <div class="gov-inline-links"><a href="#work/gazetteer">34개 시설 개별 상세 도감</a><a href="#work/map">궁궐 및 관청 전도</a><a href="#world/government/special">전문기관 상세 해설</a></div>
 ${groupSections}
 <p class="gov-note">정명전·청연당·화영전·연화원·연경루·광연문·운서궁은 관청이 아니라 왕실 전각 및 장소로 분류한다. 따라서 전체 34개 시설 중 관청·기관은 27개다.</p>
 </section>
 <section class="gov-panel" data-gov-panel="ranks" hidden>
 ${feature("ranks","정1품에서 종9품까지","연휘국의 관료 품계는 1품이 가장 높고 9품이 가장 낮다. 각 품을 정과 종으로 구분해 총 18단계의 관료 서열을 둔다.",[["정과 종","같은 숫자의 품계에서는 정품이 종품보다 높다. 정1품, 종1품, 정2품, 종2품 순으로 이어진다."],["직책과 품계","문관과 무관은 같은 품계를 가질 수 있지만 실제 업무와 직책은 다르다. 관직이 품계 그 자체인 것은 아니다."],["관료의 등용","가문이나 학궁 졸업 여부만으로 품계가 지급되지 않는다. 국가의 임명 또는 등용 절차를 거쳐 관직을 얻는다."]])}
 <h3>18단계 품계 일람</h3>
 <div class="gov-rank-list">${governmentRanks.map((v,i)=>`<article><span class="gov-rank-num">${i+1}品</span><div><strong>정${i+1}품</strong><span>종${i+1}품</span></div><p>${v}</p></article>`).join("")}</div>
 <h3>문관과 무관의 품계 비교</h3>${table(["품계","문관 (정무·육부 기준)","무관"],gradeComparison,"품계별 대표 관직")}
 <h3>중앙 육부의 공통 관직</h3>${table(["관직","품계","직책"],ministryRanks,"육부의 실무 관직")}
 ${note("읽는 예시","선관경은 선관부의 수장인 정2품 관직이다. 선관부 정무관은 같은 기관에 소속된 정5품 실무 책임 관료다. 정·종 18단계에 모두 별도의 관직명이 지정된 것은 아니며, 표에 없는 세부 직책과 정원은 아직 확정하지 않았다.")}
 </section>
 <section class="gov-panel" data-gov-panel="military" hidden>
 ${feature("ranks","무관과 군 지휘","무관의 관직은 군 지휘 및 수비 업무에 맞추어진다. 군정부는 국가 차원의 군사 행정을, 호위부는 왕실과 궁궐 경비를 맡는다.",[["대원수","정1품의 특별 임명 직책. 대규모 전쟁이나 국가 위기 시 국왕의 명에 따라 전군을 지휘하며 상설 관직은 아니다."],["군단과 지역 수비","진군대장·방위대장·절군장 등이 대규모 군단, 주요 지역 및 예하 군단의 지휘를 맡는다."],["실무 지휘","기위장·호위장·군위관·부위관이 각 보직의 실무와 부대 지휘, 호위를 맡는다."]])}
 <h3>무관 관직과 품계</h3>${table(["관직","품계","직무"],militaryPosts,"연휘국 무관의 관직")}
 <h3>군사 관련 관청</h3><div class="gov-difference"><article><h4>${link(23)}</h4><p>병력 및 군수·군사 행정 담당.</p></article><article><h4>${link(15)}</h4><p>궁궐 경비와 왕실의 안전 담당. 수장은 호위대장(정2품)이며 무관 호위장(정4품)과 구분된다.</p></article><article><h4>${link(31)}</h4><p>군사 장비의 제작 및 관리 담당.</p></article></div><p class="gov-note">개별 군영의 정원, 부대 규모, 해당 관직에 있는 인물은 별도 설정으로 확정한다.</p>
 </section>
 <section class="gov-panel" data-gov-panel="local" hidden>
 ${feature("ranks","삼경·팔주와 지방 관료","연휘국의 지방 관직은 행정구역별로 구분하며, 지방 감찰과 국경 수비는 별도 직책이 담당한다.",[["경윤과 주령","경윤은 삼경의 행정을 총괄하고, 주령은 각 주의 행정을 총괄한다."],["부령·군령·현령","도시 및 부·군·현의 지역 행정을 맡는다."],["순찰사와 변진장","순찰사는 지방 관료의 감찰, 변진장은 국경 및 변경 수비를 담당한다."]])}
 <h3>지방 행정 및 수비 관직</h3>${table(["관직","품계","담당 범위"],localPosts,"팔주삼경의 지방 관직")}
 <div class="gov-inline-links"><a href="#world/geography">팔주삼경 국토 도감</a><a href="#world/government/military">무관과 군 지휘 체계</a></div>${note("행정과 군사의 구분","군령(郡令)은 군(郡)의 지방 행정관이다. 군정부(軍政部) 및 무관 지휘 직책의 군(軍)과 한자 및 업무가 다르다.")}
 </section>
 <section class="gov-panel" data-gov-panel="special" hidden>
 ${feature("special","전문기관과 학궁","중앙 육부 외에도 특정 분야의 업무를 전담하는 기관이 존재한다. 각 기관은 고유한 관직과 업무를 가지며 천월학궁은 왕실의 지원을 받는 특별 교육기관이다.",[["법률과 중대 사건","형율부는 법률·형벌과 사법 행정, 명율원은 중대 범죄 수사와 재판을 맡는다."],["경제·생활과 과학","교역원, 진휼원, 천문각 등은 특정 분야의 전문적인 업무를 전담한다."],["기록과 인재","전보원과 장서각은 소식과 서책을 관리하며, 천월학궁은 국가의 인재를 교육한다."]])}
 <h3>독립기관 및 학궁 8곳</h3>${officeTable(19,27,"전문기관 수장과 품계")}
 <h3>비슷한 업무를 맡은 기관의 차이</h3><div class="gov-difference"><article><h4>${link(24)} · ${link(26)}</h4><p>형율부는 법률과 사법 행정, 명율원은 중대 사건의 수사와 재판을 담당한다.</p></article><article><h4>${link(21)} · ${link(29)} · ${link(30)}</h4><p>민재부는 국가 재정, 교역원은 교역과 상단, 진휼원은 구휼과 재난 대응을 맡는다.</p></article><article><h4>${link(13)} · ${link(32)} · ${link(28)}</h4><p>사록관은 역사 기록, 장서각은 서책 보존, 전보원은 공문서 및 소식 전달을 맡는다.</p></article><article><h4>${link(19)} · ${link(33)}</h4><p>숭학관은 국가 교육·학술 관리, 천월학궁은 왕실 지원을 받는 특별 인재 교육기관이다.</p></article></div>
 <p class="gov-note">전문기관의 정확한 위치, 하위 관직명, 정원 및 출입 규칙은 추후 확정한다. 도감 속 외관은 이해를 돕는 예시 일러스트다.</p>
 </section>
 <section class="gov-panel" data-gov-panel="academy" hidden>
 ${feature("special","천월학궁에서 관직까지","천월학궁의 생도 신분은 관료 품계와 별개이며, 졸업만으로 관직을 자동 부여하지 않는다.",[["학궁주","정2품 상당의 교육기관 수장. 학궁주의 해당 지위는 생도들에게 부여되는 품계가 아니다."],["졸업과 별도 등용","학궁 수학 및 졸업 후 과거시험이나 별도의 국가 등용 절차를 거쳐야 한다."],["관청 진출","학원별 전공과 관련 관청의 세부 연결 기록은 공개 이후 열람할 수 있다."]])}
 ${flow([["학궁 입궁","전형을 통한 선발"],["수학·졸업","각 학원의 교육"],["과거·별도 등용","국가 선발 절차"],["관직 임명","관청 배치"]])}
 <h3>학원별 진출 분야</h3>${table(["학원","세부 진로 공개 상태"],academyPaths.map(([name,slug])=>[`<a class="gov-link" href="#academy/${slug}">${name}</a>`,"미공개"]),"천월학궁의 학원별 진로 공개 상태")}
 <div class="gov-inline-links"><a href="#academy">천월학궁 전체 안내</a><a href="#work/gazetteer/33">학궁 기관 상세 기록</a></div><p class="gov-note">이곳은 전체 학궁의 공통 세계관을 설명하는 페이지이며, 개별 작품의 미공개 인물·사건·에피소드 설정은 다루지 않는다.</p></section>
 <section class="gov-panel" data-gov-panel="gallery" hidden><h3>연휘국 관직 그림 도감</h3><p>이미지를 선택하면 확대해서 읽을 수 있다. 각 도감 아래의 설정 열람을 통해 관련 관직과 기관의 자세한 설명으로 바로 이동한다.</p><div class="gov-gallery">${gallery}</div><p class="gov-note">건물, 관복, 문양은 제도 이해를 위한 예시 일러스트이며 독립기관의 정확한 위치와 관복의 세부 규정은 별도 확정 대상이다.</p></section>`;
 const dialog=document.createElement("dialog");dialog.id="govPosterDialog";dialog.className="gov-poster-dialog";dialog.setAttribute("aria-labelledby","govPosterTitle");
 dialog.innerHTML='<div class="gov-dialog-bar"><div><h2 id="govPosterTitle"></h2><span>세부 글자는 원본 크기로 열어 확인할 수 있습니다.</span></div><a id="govOriginalLink" target="_blank" rel="noopener">원본 이미지</a><button type="button" id="govPosterClose" aria-label="도감 닫기">닫기 ×</button></div><div class="gov-dialog-image"><img id="govPosterLarge" alt=""></div>';document.body.append(dialog);
 const showPoster=id=>{const p=posters[id];if(!p)return;dialog.querySelector("#govPosterTitle").textContent=p.title;const img=dialog.querySelector("#govPosterLarge");img.src=p.src;img.alt=p.alt;dialog.querySelector("#govOriginalLink").href=p.src;dialog.showModal();dialog.querySelector(".gov-dialog-image").scrollTop=0;};
 dialog.querySelector("#govPosterClose").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
 function show(id){root.querySelectorAll("[data-gov-panel]").forEach(x=>x.hidden=x.dataset.govPanel!==id);root.querySelectorAll("[data-gov-tab]").forEach(x=>{const active=x.dataset.govTab===id;x.classList.toggle("selected",active);x.setAttribute("aria-pressed",String(active))});}
 window.renderGovernmentRoute=(id)=>show(tabs.some(t=>t[0]===id)?id:"structure");
 if(location.hash.startsWith("#world/government"))window.renderGovernmentRoute(location.hash.split("/")[2]);
 root.addEventListener("click",e=>{const image=e.target.closest("[data-gov-image]");if(image){showPoster(image.dataset.govImage);return;}const button=e.target.closest("[data-gov-tab],[data-gov-jump]");if(button){const id=button.dataset.govTab||button.dataset.govJump;show(id);if(location.hash.startsWith("#world/government")&&location.hash!=="#world/government/"+id)location.hash="world/government/"+id;if(button.dataset.govJump)root.querySelector(".gov-nav").scrollIntoView({block:"start"});}});
})();
