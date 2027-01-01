/* Restored canonical palace and government-office gazetteer. */
const G=window.gazetteer;
const gazCategories=['전체',...new Set(G.places.map(p=>p[2]))];
let gazFilter='전체',gazSearch='';
const gazURL='archive/places';
function gazArt(i,extra=''){
 const p=G.places[i],r=G.records[i], label=esc(p[0]+' · '+G.scenes[i]);
 if(window.atlasAgencyIds.includes(i)&&extra!=='original')return '<div class="gaz-art '+extra+'"><img src="assets/royal-atlas/agency-'+i+'-0.webp" loading="lazy" alt="'+label+'"></div>';
 if(i<20)return '<div class="gaz-art '+extra+'" role="img" aria-label="'+label+'" style="background-image:url(assets/palace-art-'+Math.floor(i/4)+'.webp);background-size:200% 200%;background-position:'+((i%2)*100)+'% '+(Math.floor(i%4/2)*100)+'%"></div>';
 if(i<33){const n=i-20,single=n===12,sheet=single?3:Math.floor(n/4),size=single?'cover':'200% 200%',pos=single?'center':(n%2)*100+'% '+Math.floor(n%4/2)*100+'%';return '<div class="gaz-art '+extra+'" role="img" aria-label="'+label+'" style="background-image:url(assets/government-art-'+sheet+'.webp);background-size:'+size+';background-position:'+pos+'"></div>';}
 return '<div class="gaz-art '+extra+'" role="img" aria-label="'+label+'" style="background-image:url(assets/academy-scenes.png);background-size:200% 200%;background-position:100% 100%"></div>';
}
function gazCards(){
 const q=gazSearch.trim().toLocaleLowerCase();
 const entries=G.places.map((p,i)=>({p,i,r:G.records[i]})).filter(({p,r,i})=>(gazFilter==='전체'||p[2]===gazFilter)&&(!q||[...p,r.h,r.lead,r.chief,r.access,...r.work,r.story,G.scenes[i]].join(' ').toLocaleLowerCase().includes(q)));
 return '<p class="gaz-count" aria-live="polite">'+entries.length+(window.realmLanguage==='en'?(entries.length===1?' location':' locations'):'개 장소')+'</p><div class="gaz-grid">'+entries.map(({p,i,r})=>'<a class="gaz-card" href="#'+gazURL+'/'+i+'">'+gazArt(i)+'<div class="gaz-card-copy"><small>'+esc(p[2])+' · '+esc(r.h)+'</small><h3>'+esc(p[0])+'</h3><p>'+esc(p[1])+'</p><span>'+esc(r.lead)+'</span></div></a>').join('')+'</div>'+(entries.length?'':'<p class="page-intro">검색 결과가 없습니다.</p>');
}
function gazIndex(){
 return '<h2>궁궐 및 관청 백과사전</h2><p class="page-intro">왕실의 거처부터 중앙 육부와 독립기관까지, 연휘국의 장소와 기관을 외관·직무·관련 기록으로 살펴보세요.</p><div class="gaz-quick">'+link(gazURL+'/map','궁궐·관청 전도 열람','secondary')+link('archive/offices','관제·관직 체계','secondary')+'</div><div class="gaz-controls"><input id="gaz-search" class="search" type="search" value="'+esc(gazSearch)+'" placeholder="장소 · 기관 · 관직 · 업무 검색" aria-label="궁궐 및 관청 검색"><div class="gaz-filters" role="group" aria-label="기관 분류">'+gazCategories.map(t=>'<button type="button" data-gaz-filter="'+esc(t)+'" aria-pressed="'+(t===gazFilter)+'">'+esc(t)+'</button>').join('')+'</div></div><div id="gaz-cards">'+gazCards()+'</div>';
}
function gazMap(focus){
 const f=Number(focus), selected=focus!==undefined&&focus!==''&&Number.isInteger(f)&&f>=0&&f<26;
 return '<div class="gaz-back">'+link(gazURL,'← 궁궐 및 관청 백과사전')+'</div><h2>궁궐 및 관청 전도</h2><p class="page-intro">지도 위의 표식이나 아래 기관명을 선택하면 상세 기록으로 이동합니다.</p><div class="gaz-map">'+window.realmArt("palace-expanded.png","연휘국 궁궐 및 중앙 관청 전도",{interactive:true,selected:selected?f:-1})+''+'</div>'+(selected?'<p class="gaz-selected">선택한 장소: '+link(gazURL+'/'+f,esc(G.places[f][0]),'textlink')+'</p>':'')+'<div class="gaz-map-list">'+G.places.slice(0,26).map((p,i)=>link(gazURL+'/'+i,esc(p[0]),selected&&f===i?'selected':'')).join('')+'</div>';
}
function gazDetail(i){
 const p=G.places[i],r=G.records[i];
 return '<div class="gaz-back">'+link(gazURL,'← 궁궐 및 관청 백과사전')+'</div><div class="gaz-detail-head"><div><div class="kicker">'+esc(p[2])+'</div><h2>'+esc(p[0])+(p[0]===r.h?'':' <small>'+esc(r.h)+'</small>')+'</h2><p class="page-intro">'+esc(r.lead)+'</p></div>'+(i<26?link(gazURL+'/map/'+i,'지도에서 위치 보기','secondary'):'')+'</div>'+(window.atlasAgencyIds.includes(i)?window.atlasAgencyGallery(i):'<figure class="gaz-figure"><button class="gaz-zoom" data-gaz-photo="'+i+'" aria-label="'+esc(p[0])+' 이미지 확대">'+gazArt(i,'original')+'<span>이미지 크게 보기 ↗</span></button><figcaption>'+esc(G.scenes[i])+'</figcaption></figure>')+'<p class="gaz-summary">'+esc(p[5])+'</p><div class="gaz-facts"><section><h3>대표 관직 및 담당 인원</h3><p>'+esc(r.chief)+'</p></section><section><h3>출입 및 이용 대상</h3><p>'+esc(r.access)+'</p></section><section><h3>주요 직무</h3><ul>'+r.work.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul></section><section><h3>세계관 속 역할</h3><p>'+esc(r.story)+'</p></section></div><h3 class="gaz-related-title">관련 장소 및 기관</h3><div class="gaz-related">'+r.relation.filter(j=>G.places[j]).map(j=>'<a href="#'+gazURL+'/'+j+'">'+gazArt(j)+'<span>'+esc(G.places[j][0])+'</span></a>').join('')+'</div><div class="gaz-quick">'+link('archive/offices','관제·관직 체계','secondary')+(i===33?link('archive/academy','천월학궁 공개 안내','secondary'):'')+'</div>';
}
function gazetteerPage(record='',focus){
 if(record==='map')return gazMap(focus);
 if(record!==''&&/^\d+$/.test(record)&&G.places[Number(record)])return gazDetail(Number(record));
 return gazIndex();
}
function gazRefresh(){const cards=document.getElementById('gaz-cards');if(cards)cards.innerHTML=gazCards();document.querySelectorAll('[data-gaz-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.gazFilter===gazFilter)));}
document.addEventListener('input',e=>{if(e.target.id==='gaz-search'){gazSearch=e.target.value;gazRefresh();}});
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-gaz-filter]');if(f){gazFilter=f.dataset.gazFilter;gazRefresh();return;}
 const z=e.target.closest('[data-gaz-photo]');if(!z)return;
 const i=Number(z.dataset.gazPhoto);let d=document.getElementById('gaz-modal');
 if(!d){d=document.createElement('dialog');d.id='gaz-modal';d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-gaz-close]'))d.close();});document.body.append(d);}
 d.innerHTML='<div class="gaz-modal-bar"><span>'+esc(G.places[i][0])+' · '+esc(G.scenes[i])+'</span><button data-gaz-close aria-label="닫기">×</button></div>'+gazArt(i,'original');d.showModal();
});
