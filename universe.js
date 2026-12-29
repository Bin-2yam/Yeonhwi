"use strict";
(()=>{
 const regions=[
 {name:"천월경",type:"경",direction:"중앙",x:49.0,y:42.0,desc:"연평주의 중앙 평야와 물길에 자리한 경.",province:"연평주"},
 {name:"백린경",type:"경",direction:"북서",x:40.0,y:15.7,desc:"설령주의 북쪽 산맥에 자리한 경.",province:"설령주"},
 {name:"해명경",type:"경",direction:"남부",x:60.0,y:81.5,desc:"월포주 남쪽 해안에 자리한 경.",province:"월포주"},
 {name:"설령주",type:"주",direction:"북서",city:"빙원성",county:"설담군",district:"백설현",x:27.8,y:20.1,desc:"높은 산맥과 눈 덮인 봉우리가 이어지는 북서부."},
 {name:"운하주",type:"주",direction:"북동",city:"운석성",county:"적운군",district:"송림현",x:59.0,y:24.8,desc:"북동부의 산악 지대와 굽이치는 물길."},
 {name:"담원주",type:"주",direction:"중서",city:"담계성",county:"청담군",district:"풍곡현",x:22.4,y:34.1,desc:"중서부의 숲과 구릉, 서쪽 해안."},
 {name:"청벽주",type:"주",direction:"중동",city:"벽림성",county:"벽해군",district:"암월현",x:76.0,y:41.2,desc:"동쪽 바다와 가파른 산줄기가 만나는 중동부."},
 {name:"연평주",type:"주",direction:"중앙",city:"연수성",county:"화연군",district:"녹수현",x:49.5,y:48.2,desc:"국토의 중심을 지나는 큰 강과 넓은 평야."},
 {name:"금수주",type:"주",direction:"남서",city:"금악성",county:"금란군",district:"비단현",x:20.1,y:51.5,desc:"남서쪽의 구릉과 깊게 굽은 만을 품은 지역."},
 {name:"해란주",type:"주",direction:"남동",city:"란진성",county:"청파군",district:"난도현",x:79.0,y:59.7,desc:"산악이 해안에 맞닿는 남동부."},
 {name:"월포주",type:"주",direction:"남부",city:"월진성",county:"은포군",district:"남월현",x:53.4,y:70.1,desc:"남쪽으로 길게 뻗은 해안과 여러 섬."}
 ];
 const el=id=>document.getElementById(id);
 let active=0,mode="map";
 const guides=window.regionDetails;
 const dialog=el("regionDialog"),photoDialog=el("regionPhotoDialog");
 // Each sheet has six separate panoramic paintings in a 2×3 arrangement.
 const sheetSlots=[[0,0],[0,3],[1,0],[1,3],[2,0],[2,3],[3,0],[3,3],[4,0],[4,3],[5,0]];
 function artStyle(region,place){
   const [sheet,first]=sheetSlots[region],n=first+place;
   return "--region-sheet:url('assets/regions-"+sheet+".webp');--region-pos:"+(n%2?"100%":"0%")+" "+(Math.floor(n/2)*50)+"%";
 }
 function art(region,place,cls=""){return '<div class="region-art '+cls+'" style="'+artStyle(region,place)+'" role="img" aria-label="'+guides[region].places[place][0]+' 창작 일러스트"></div>';}
 const local=window.localAtlas;
 function localArtStyle(i,kind){
   const sheet=Math.floor(i/3),n=(i%3)*2+kind;
   return "--region-sheet:url('assets/local-atlas-"+sheet+".webp');--region-pos:"+(n%2?"100%":"0%")+" "+(Math.floor(n/2)*50)+"%";
 }
 function localArt(i,kind,cls=""){
   return '<div class="region-art local-art '+cls+'" style="'+localArtStyle(i,kind)+'" role="img" aria-label="'+regions[i].name+(kind===0?' 마을 생활권':' 특산품')+' 콘셉트 일러스트"></div>';
 }
 const kinds={villages:"고을·마을",events:"즐길거리",goods:"특산품"};
 const kindSections={villages:"guideVillages",events:"guideExperiences",goods:"guideProducts"};
 function recordCard(a,k,j){
   return '<details class="local-record '+k+'" id="local-'+k+'-'+j+'"><summary><span class="record-type">'+a[1]+'</span><strong>'+a[0]+'</strong><span class="record-intro">'+a[2]+'</span><span class="record-expand" aria-hidden="true">＋</span></summary><div class="record-extra"><h5>'+(k==="goods"?"산지·구입처":k==="events"?"즐길거리":"생활과 이야기")+'</h5><p>'+a[3]+'</p></div></details>';
 }
 function localSections(i){
   const l=local[i],r=regions[i];
   return '<section id="guideVillages" class="local-section"><div class="local-title"><div><p class="local-eyebrow">邑里 · 聚落</p><h3>고을과 마을</h3><p>'+l.intro+'</p></div><span class="local-total">'+l.villages.length+'곳</span></div><div class="local-illustration">'+localArt(i,0)+'<span>'+r.name+' 마을의 생활 풍경 · 창작 이미지</span></div><div class="local-record-grid">'+l.villages.map((a,j)=>recordCard(a,"villages",j)).join("")+'</div></section><section id="guideExperiences" class="local-section"><div class="local-title"><div><p class="local-eyebrow">遊覽 · 歲時</p><h3>즐길거리와 계절 행사</h3><p>고을 사람들이 일상을 보내고, 여행자가 풍경과 풍습을 만나는 장소와 계절.</p></div><span class="local-total">'+l.events.length+'가지</span></div><div class="local-record-grid event-grid">'+l.events.map((a,j)=>recordCard(a,"events",j)).join("")+'</div></section><section id="guideProducts" class="local-section"><div class="local-title"><div><p class="local-eyebrow">土産 · 物産</p><h3>지역의 특산품</h3><p>'+r.name+'에서 생산하거나 거래되는 대표적인 물산과 장터를 소개합니다.</p></div><span class="local-total">'+l.goods.length+'가지</span></div><div class="local-product-layout"><div class="local-illustration products-illustration">'+localArt(i,1)+'<span>'+r.name+'의 주요 물산 · 창작 이미지</span></div><div class="local-record-grid products-grid">'+l.goods.map((a,j)=>recordCard(a,"goods",j)).join("")+'</div></div></section><section id="guideRoute" class="local-section"><div class="local-title"><div><p class="local-eyebrow">遊覽路</p><h3>추천 유람 경로</h3><p>이야기의 배경이나 가상의 여행 코스로 활용할 수 있는 경로.</p></div></div><ol class="local-route">'+l.route.map(a=>'<li>'+a+'</li>').join("")+'</ol>'+(l.note?'<p class="route-note">'+l.note+'</p>':'')+'</section>';
 }
 function openLocalRecord(i,k,j){
   openGuide(i);
   const record=el("local-"+k+"-"+j);if(record){record.open=true;requestAnimationFrame(()=>record.scrollIntoView({behavior:"smooth",block:"start"}));}
 }
 function openGuide(i){
   active=i;render();const r=regions[i],g=guides[i];
   el("regionDialogWhere").textContent=(r.type==="주"?"八州":"三京")+" · "+r.direction+" · "+r.name;
   dialog.dataset.weather=g.season.startsWith("겨울")?"snow":g.season.startsWith("봄")?"petals":g.season.startsWith("가을")?"embers":"mist";dialog.dataset.motion=document.getElementById("motionToggle").getAttribute("aria-pressed");dialog.style.setProperty("--guide-dark",g.color);dialog.style.setProperty("--guide-accent",g.accent);
   const admin=r.type==="주"?'<div><span>중심 성</span><strong>'+r.city+'</strong></div><div><span>군</span><strong>'+r.county+'</strong></div><div><span>현</span><strong>'+r.district+'</strong></div>':'<div><span>지도상 위치</span><strong>'+r.province+'</strong></div><div><span>행정구역</span><strong>경 · 京</strong></div>';
   el("regionDialogBody").innerHTML='<header class="region-cover">'+art(i,0,"region-cover-art")+'<div class="region-cover-shade"></div><div class="region-cover-text"><p class="region-overline">'+(r.type==="주"?"八州 · ":"三京 · ")+r.direction+' · '+g.season+'</p><h2 id="regionDialogTitle">'+r.name+'</h2><p>'+g.tagline+'</p></div><button class="cover-zoom" data-region-photo="0">대표 풍경 크게 보기</button></header><div class="region-travel-body"><nav class="guide-nav" aria-label="지역 기록 목차"><button data-guide-scroll="guideOverview">지역 개요</button><button data-guide-scroll="guidePlaces">명소와 풍경</button><button data-guide-scroll="guideVillages">고을·마을</button><button data-guide-scroll="guideExperiences">즐길거리</button><button data-guide-scroll="guideProducts">특산품</button><button data-guide-scroll="guideRoute">유람 경로</button><button data-guide-scroll="guideLife">생활과 교역</button></nav><section id="guideOverview" class="guide-overview"><div><p class="region-overline">地域誌</p><h3>'+r.name+'의 이야기</h3><p>'+g.overview+'</p></div><aside class="guide-facts">'+admin+'<div><span>지형</span><strong>'+g.geography+'</strong></div></aside></section><section id="guidePlaces" class="guide-places"><div class="guide-section-title"><h3>명소와 풍경</h3><p>'+g.travel+'</p></div><div class="guide-cards">'+g.places.map((p,j)=>'<button class="guide-place" data-region-photo="'+j+'" aria-label="'+p[0]+' 이미지 크게 보기">'+art(i,j)+'<div class="guide-place-copy"><span>'+p[1]+'</span><h4>'+p[0]+'</h4><p>'+p[2]+'</p><span class="guide-zoom-label">이미지 크게 보기</span></div></button>').join("")+'</div></section>'+localSections(i)+'<section id="guideLife" class="guide-life"><h3>지역의 생활과 교역</h3><div><article><h4>자연 환경</h4><p>'+g.geography+'</p></article><article><h4>문화와 풍습</h4><p>'+g.culture+'</p></article><article><h4>주요 산업</h4><p>'+g.economy+'</p></article></div></section><section class="guide-related"><h3>이어지는 지역</h3><div>'+g.related.map(j=>'<button data-region="'+j+'" class="guide-destination">'+art(j,0)+'<span><strong>'+regions[j].name+'</strong><small>'+guides[j].tagline+'</small></span></button>').join("")+'</div></section><p class="guide-disclosure">기존 팔주삼경 지명과 지형을 기반으로 확장한 창작 설정 초안입니다. 명소, 고을·마을, 행사와 특산품의 세부 설정은 향후 확정하거나 조정할 수 있습니다.</p><div class="guide-footer"><button data-region="'+((i+regions.length-1)%regions.length)+'">이전 지역 · '+regions[(i+regions.length-1)%regions.length].name+'</button><button data-region="'+((i+1)%regions.length)+'">다음 지역 · '+regions[(i+1)%regions.length].name+'</button></div></div>';
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;
 }
 function showRegionPhoto(j){
   const p=guides[active].places[j];
   el("regionPhotoTitle").textContent=regions[active].name+" · "+p[0];
   el("regionPhotoArt").style.cssText=artStyle(active,j);
   el("regionPhotoArt").setAttribute("role","img");el("regionPhotoArt").setAttribute("aria-label",p[0]+" 창작 일러스트");
   el("regionPhotoCaption").textContent=p[2];
   photoDialog.showModal();
 }
 document.addEventListener("yeonhwi:motion",e=>{dialog.dataset.motion=String(e.detail);});
 el("regionClose").onclick=el("regionBack").onclick=()=>dialog.close();
 el("regionPhotoClose").onclick=()=>photoDialog.close();
 photoDialog.addEventListener("click",e=>{if(e.target===photoDialog)photoDialog.close();});
 dialog.addEventListener("close",()=>{const button=document.querySelector("#provinceList .selected, #capitalList .selected");if(button){button.focus({preventScroll:true});}});
 dialog.addEventListener("click",e=>{
   const j=e.target.closest("[data-region-photo]");if(j){showRegionPhoto(Number(j.dataset.regionPhoto));return;}
   const nav=e.target.closest("[data-guide-scroll]");if(nav)el(nav.dataset.guideScroll)?.scrollIntoView({behavior:"smooth",block:"start"});
 });

 const cards=el("characters").querySelector(".character-grid").cloneNode(true);
 const sovereign=el("characters").querySelector(".sovereign-grid").cloneNode(true);
 const wrap=el("worldPeople");wrap.append(sovereign,cards);
 cards.querySelectorAll(".person").forEach((card,i)=>{
 const links=document.createElement("div");links.className="person-links";
 links.innerHTML='<a href="#work/gazetteer/'+(i===0?2:5)+'">거처 열람</a><a href="#world/lore">가문</a><a href="#work">등장 작품</a>';card.append(links);
 });
 function render(){
 const r=regions[active];
 el("atlasDetail").innerHTML='<div class="region-detail"><p class="eyebrow">'+(r.type==="경"?"三京 · ":"八州 · ")+r.direction+'</p><h3>'+r.name+'</h3>'+art(active,0,'region-mini-art')+'<p>'+r.desc+'</p><dl>'+ (r.type==="주"?'<div><dt>중심 성</dt><dd>'+r.city+'</dd></div><div><dt>군</dt><dd>'+r.county+'</dd></div><div><dt>현</dt><dd>'+r.district+'</dd></div>':'<div><dt>지도상 위치</dt><dd><button class="region-inline" data-region="'+regions.findIndex(p=>p.name===r.province)+'">'+r.province+'</button></dd></div>')+'</dl><button class="guide-open" data-region="'+active+'">지역 도감 열람 · 고을·명소·물산</button></div>';
 const btn=(v,i)=>'<button class="region-button '+(i===active?'selected':'')+'" data-region="'+i+'" aria-pressed="'+(i===active)+'"><strong>'+v.name+'</strong><small>'+v.direction+(v.city?' · '+v.city:'')+'</small></button>';
 el("capitalList").innerHTML=regions.slice(0,3).map(btn).join("");
 el("provinceList").innerHTML=regions.slice(3).map((v,i)=>btn(v,i+3)).join("");
 // Transparent hotspots align with the original engraved labels; no alteration to the map.
 el("atlasPins").innerHTML=regions.map((v,i)=>'<button title="'+v.name+'" aria-label="'+v.name+' 기록 열기" class="atlas-pin '+(i===active?'selected':'')+' '+(v.type==='경'?'capital':'')+'" data-region="'+i+'" style="left:'+v.x+'%;top:'+v.y+'%"></button>').join("");
 }
 function setMode(next){mode=next;el("atlasImage").src='assets/national-'+(mode==='terrain'?'terrain':'map')+'.png';el("atlasImage").alt=mode==='terrain'?'초승달 반도의 위성 조감도':'해월국 팔주삼경전도';el("atlasPins").hidden=mode==='terrain';document.querySelectorAll("[data-atlas-mode]").forEach(b=>{const selected=b.dataset.atlasMode===mode;b.classList.toggle("selected",selected);b.setAttribute("aria-pressed",String(selected));});}
 document.addEventListener("click",e=>{const b=e.target.closest("[data-region]");if(b){openGuide(Number(b.dataset.region));}const sw=e.target.closest("[data-atlas-mode]");if(sw)setMode(sw.dataset.atlasMode);});
 el("atlasZoom").onclick=()=>{el("modalTitle").textContent=mode==='terrain'?'초승달 반도 위성 조감도':'팔주삼경전도';el("modalImage").src=el("atlasImage").src;el("modalImage").alt=el("atlasImage").alt;el("lightbox").showModal();};
 render();
 // Searchable national directory with independent region and category filters.
 let filterKind="all",visibleLimit=12;
 const allRecords=local.flatMap((l,i)=>Object.keys(kinds).flatMap(k=>l[k].map((a,j)=>({i,k,j,a}))));
 const select=el("localRegion");
 regions.forEach((r,i)=>{const option=document.createElement("option");option.value=String(i);option.textContent=r.name;select.append(option);});
 function renderDirectory(){
   const q=el("localSearch").value.trim().toLocaleLowerCase(),region=select.value;
   const matches=allRecords.filter(v=>(filterKind==="all"||v.k===filterKind)&&(region==="all"||v.i===Number(region))&&(!q||[regions[v.i].name,kinds[v.k],...v.a].join(" ").toLocaleLowerCase().includes(q)));
   el("localCategories").innerHTML=[["all","전체"],...Object.entries(kinds)].map(([k,label])=>'<button class="directory-filter '+(filterKind===k?'selected':'')+'" data-local-filter="'+k+'" aria-pressed="'+(filterKind===k)+'">'+label+'</button>').join("");
   el("localResultCount").textContent=matches.length+"개 기록 · "+Math.min(visibleLimit,matches.length)+"개 표시";
   el("localResults").innerHTML=matches.slice(0,visibleLimit).map(v=>'<button class="directory-entry" data-local-region="'+v.i+'" data-local-kind="'+v.k+'" data-local-index="'+v.j+'"><span class="directory-entry-meta"><span>'+regions[v.i].name+'</span><span>'+kinds[v.k]+'</span></span><strong>'+v.a[0]+'</strong><small>'+v.a[1]+'</small><p>'+v.a[2]+'</p></button>').join("")||'<p class="directory-empty">일치하는 기록이 없습니다. 다른 지역이나 검색어로 다시 찾아보세요.</p>';
   el("localMore").hidden=matches.length<=visibleLimit;
 }
 el("localSearch").addEventListener("input",()=>{visibleLimit=12;renderDirectory();});
 select.addEventListener("change",()=>{visibleLimit=12;renderDirectory();});
 el("localMore").addEventListener("click",()=>{visibleLimit+=12;renderDirectory();});
 el("localCategories").addEventListener("click",e=>{const b=e.target.closest("[data-local-filter]");if(b){filterKind=b.dataset.localFilter;visibleLimit=12;renderDirectory();}});
 el("localResults").addEventListener("click",e=>{const b=e.target.closest("[data-local-region]");if(b)openLocalRecord(Number(b.dataset.localRegion),b.dataset.localKind,Number(b.dataset.localIndex));});
 renderDirectory();
})();
