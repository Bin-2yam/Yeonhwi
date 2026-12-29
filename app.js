const C=window.content,A='assets/', app=document.getElementById('app');
const works=[{id:'court',title:'내 아우를 사랑했던 중전',series:'왕실편',state:'공개',image:'portraits/han-okryeon.webp',desc:'왕이 된 자, 중전이 된 여인, 그리고 그녀의 옛 연인.'},{id:'academy',title:'천월학궁',series:'학궁편',state:'공개 예정',image:'cinematic-palace.webp',desc:'왕실이 세운 최고 인재의 배움터.'}];
const exhibits=[['people','人物錄','인물록','portraits/lee-yeongyeom.webp'],['houses','家門錄','가문 도감','house-crests-0.webp'],['places','宮闕官署錄','궁궐·관청 백과','cinematic-palace.webp'],['offices','官制錄','관제·관직','government-central.png'],['map','地理誌','지도·지리','national-map.png']];
const archNav=[['','기록관 홈'],['people','인물록'],['houses','가문 도감'],['places','궁궐·관청 백과'],['offices','관제·관직'],['map','지도·지리'],['academy','천월학궁']];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(name,alt='',more='')=>'<img src="'+A+name+'" alt="'+esc(alt)+'" '+more+'>';
const link=(href,label,cls='')=>'<a href="#'+href+'" class="'+cls+'">'+label+'</a>';
const plot=w=>{
 const motion=w.id==='court';
 const media=motion?'<video class="cover-motion" muted loop autoplay playsinline preload="auto" src="assets/queen-motion-fast.mp4" poster="assets/queen-motion-poster.webp" data-motion-src="assets/queen-motion-fast.mp4" aria-label="한옥련 모션 표지"></video>':img(w.image,w.title);
 return '<div class="plot-entry '+(motion?'motion-entry':'')+'"><a class="plot '+(w.id==='academy'?'locked':'')+'" href="#story/'+w.id+'"><div class="cover">'+media+'<span class="status">'+w.state+'</span><div class="cover-title"><small>'+w.series+'</small>'+w.title+'</div></div><h3>'+w.title+'</h3><p>'+w.series+' · '+w.state+'</p></a>'+(motion?'<button type="button" class="cover-control" data-cover-play aria-label="모션 커버 처음부터 재생" title="모션 커버 다시 재생">↻ 재생</button>':'')+'</div>';
};
let motionObserver=null;
const motionVisible=new Set();
function syncCover(video){
 if(!video.isConnected)return;
 if(document.hidden||(!motionVisible.has(video)&&video.dataset.manual!=='true')){video.pause();return}
 video.muted=true; video.defaultMuted=true; video.loop=true;
 if(!video.getAttribute('src'))video.src=video.dataset.motionSrc;
 video.play().catch(()=>{}); // a real user gesture on "재생" always permits an explicit retry
}
function initCovers(){
 if(motionObserver)motionObserver.disconnect();
 motionVisible.clear();
 const videos=[...document.querySelectorAll('.cover-motion')];
 videos.forEach(v=>{
  v.muted=true;v.defaultMuted=true;v.autoplay=true;v.loop=true;
  v.addEventListener('canplay',()=>syncCover(v));
  v.addEventListener('error',()=>{if(v.dataset.fallback!=='true'){v.dataset.fallback='true';v.src='assets/queen-motion.mp4';v.load();syncCover(v)}});
 });
 if('IntersectionObserver' in window){
  motionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting)motionVisible.add(e.target);else{motionVisible.delete(e.target);delete e.target.dataset.manual}
   syncCover(e.target)
  }),{threshold:.02});
  videos.forEach(video=>{motionObserver.observe(video); const r=video.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){motionVisible.add(video);syncCover(video)}});
 }else{videos.forEach(v=>{motionVisible.add(v);syncCover(v)})}
}
document.addEventListener('visibilitychange',()=>document.querySelectorAll('.cover-motion').forEach(syncCover));
document.addEventListener('pointerdown',()=>document.querySelectorAll('.cover-motion').forEach(v=>{if(motionVisible.has(v)&&v.paused)syncCover(v)}),{passive:true,capture:true});
const archiveCards=()=>exhibits.map(([id,hanja,name,asset])=>'<a class="exhibit" href="#archive/'+id+'">'+img(asset,name,'loading="lazy"')+'<div><small>'+hanja+'</small><h3>'+name+' ↗</h3></div></a>').join('');
const heading=(en,kr,href,label)=>'<div class="section-head"><div><div class="kicker">'+en+'</div><h2>'+kr+'</h2></div>'+(href?link(href,label,'textlink'):'')+'</div>';
let filter='all';
let snowEnabled=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function snowflakes(){
 return Array.from({length:138},(_,i)=>{
  const x=(i*137.508)%100, layer=i%8===0?2:i%3===0?1:0;
  const size=layer===2?6.5+(i%4)*1.15:layer===1?3.5+(i%5)*.55:1.8+(i%4)*.55;
  const dur=layer===2?5.0+(i%5)*.68:layer===1?7.5+(i%7)*.67:10+(i%9)*.7;
  const delay=-((i*2.731)%dur), drift=45+(i%8)*19, alpha=layer===2?.75:layer===1?.78:.51+(i%4)*.11;
  return '<i class="snow-layer-'+layer+'" style="--x:'+x.toFixed(2)+'%;--size:'+size.toFixed(2)+'px;--dur:'+dur.toFixed(2)+'s;--delay:'+delay.toFixed(2)+'s;--drift:'+drift+'px;--alpha:'+alpha+'"></i>';
 }).join('');
}
function home(){
 return '<section id="hero" class="hero realm-hero '+(snowEnabled?'snow-enabled':'')+'"><div class="hero-bg" role="img" aria-label="번영하는 연휘국의 대궁궐과 X자로 교차 고정된 천율 이씨 황금 용 문장기 및 燕輝國 군기"></div><div class="hero-shade"></div><div class="realm-snow" aria-hidden="true">'+snowflakes()+'</div><div class="hero-copy"><div class="kicker">왕조의 기록 · YEONHWI UNIVERSE</div><h1>燕輝國</h1><div class="roman">Y E O N H W I</div><h2>태평성대, 연휘의 시대.</h2><p>건국 203년, 찬란한 왕도의 기록.<br>하나의 나라에서 이어지는 수많은 이야기.</p><div class="actions">'+link('works','작품 탐색','primary')+link('archive','세계관 기록관','secondary')+'</div></div><div class="hero-caption">연휘국 · 왕도의 설경</div><div class="hero-controls"><button type="button" class="snow-toggle" data-snow aria-pressed="'+snowEnabled+'">'+(snowEnabled?'❄ 눈 효과 끄기':'❄ 눈 효과 켜기')+'</button></div></section><section class="wrap shelf">'+heading('STORY ARCHIVE','연작 목록','works','전체 작품 →')+'<div class="plot-grid home">'+works.map(plot).join('')+'<aside class="shelf-tip"><div class="kicker">CONNECTED WORLD</div><h3>하나의 세계에 이어지는 이야기</h3><p>각 작품을 선택해 등장인물, 에피소드와 관련 설정을 바로 확인할 수 있습니다.</p>'+link('archive','세계관 둘러보기 →','textlink')+'</aside></div></section><section class="archive-strip"><div class="wrap">'+heading('ROYAL MUSEUM','연휘국 기록관','archive','기록관 입장 →')+'<div class="archive-grid">'+archiveCards()+'</div></div></section>';
}
function worksPage(){return '<div class="wrap page"><div class="breadcrumbs">'+link('home','홈')+' / 작품</div><div class="kicker">STORY ARCHIVE</div><h1>연휘국 연작</h1><p class="page-intro">같은 세계에서 펼쳐지는 서로 다른 이야기.</p><div class="works-tabs">'+[['all','전체'],['public','공개'],['soon','공개 예정']].map(([v,t])=>'<button data-filter="'+v+'" class="'+(filter===v?'on':'')+'">'+t+'</button>').join('')+'</div><div class="plot-grid">'+works.filter(w=>filter==='all'||(filter==='public'?w.id==='court':w.id==='academy')).map(plot).join('')+'</div></div>'}
const royalPerson=(id,role)=>{
 const p=C.people.find(x=>x.id===id);
 if(!p)return '';
 return '<a class="rank-person" href="#person/'+p.id+'">'+img('portraits/'+p.id+'.webp',p.name,'loading="lazy"')+'<div class="rank-person-text"><span class="rank-person-role">'+esc(role)+'</span><h3>'+esc(p.name)+' <small>'+esc(p.hanja)+'</small></h3><p>'+esc(p.summary)+'</p><span class="rank-open">인물 상세</span></div></a>';
};
const people=()=>'<section class="royal-hierarchy" aria-label="왕실 신분별 인물"><div class="rank-intro"><div><span class="kicker">王室 人物錄</span><h3>왕실 인물 계층도</h3></div><p>제9대 국왕은 플레이어 설정에 따라 이연성 또는 이연정 중 한 명입니다.</p></div><div class="rank-list"><section class="rank-tier rank-sovereign"><div class="rank-label"><span class="rank-hanja">國王</span><h3>주상 전하</h3><small>왕실의 수장 · 플레이어</small></div><div class="rank-content"><div class="rank-name"><strong>이연성 <span class="rank-slash">/</span> 이연정</strong><span class="rank-choice">택 1 · 동일한 국왕 자리</span></div><div class="rank-pair">'+royalPerson('lee-yeonseong','남성 국왕')+'<span class="rank-pair-or" aria-hidden="true">/</span>'+royalPerson('lee-yeonjeong','여성 국왕')+'</div></div></section><section class="rank-tier rank-queen"><div class="rank-label"><span class="rank-hanja">中殿</span><h3>중전 마마</h3><small>왕실의 정비</small></div><div class="rank-content">'+royalPerson('han-okryeon','혜정중전 · 청원 한씨')+'</div></section><section class="rank-tier rank-prince"><div class="rank-label"><span class="rank-hanja">大君</span><h3>왕실 종친</h3><small>국왕의 친아우</small></div><div class="rank-content">'+royalPerson('lee-yeongyeom','청헌대군 · 천율 이씨')+'</div></section></div></section>';
const plate=(a,t)=>'<button class="plate zoom" data-image="'+a+'" data-title="'+esc(t)+'">'+img(a,t,'loading="lazy"')+'<span>'+t+'　↗ 크게 보기</span></button>';
function story(id,tab='overview'){const w=works.find(w=>w.id===id);if(!w)return notFound();const academy=id==='academy';let tabs=academy?[['overview','학궁 안내'],['schools','학원 안내']]:[['overview','작품 소개'],['characters','등장인물'],['episodes','에피소드'],['locations','관련 장소']];let body='';if(academy){body='<div class="prose"><h2>천월학궁</h2><p>왕실이 세운 최고 인재의 배움터. 다섯 학원으로 이루어진 학궁의 개별 설정은 작품 공개 전까지 비공개입니다.</p></div>'+schools()}else if(tab==='characters'){body='<h2>왕실 인물록</h2>'+people()+'<h2>인물 관계도</h2>'+plate('relations.png','세 사람의 관계')}else if(tab==='episodes'){body='<h2>에피소드</h2>'+C.episodes.map(e=>'<details class="episode"><summary>'+esc(e.title)+'<small>'+esc(e.loc)+'</small></summary>'+e.parts.map(([who,line])=>who==='n'?'<p>'+esc(line)+'</p>':'<p class="speaker">'+esc(who)+'</p><p class="dialogue">'+esc(line)+'</p>').join('')+'</details>').join('')}else if(tab==='locations'){body=gazetteerPage()}else{body='<div class="prose">'+C.overview.map(v=>'<h3>'+esc(v.title)+'</h3>'+v.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')).join('')+'<h3>인연의 기록</h3><p>과거의 연정 → 새 국왕 즉위와 중전 간택 → 국혼 → 국혼 1년 후의 현재.</p></div><div class="actions">'+link('story/court/characters','인물 상세 보기 →','primary')+link('story/court/episodes','에피소드 열람','secondary')+'</div>'}return '<section class="storyhead">'+img(academy?'cinematic-palace.webp':'hero.png',w.title)+'<div class="wrap"><div class="breadcrumbs">'+link('works','전체 작품')+' / '+w.series+'</div><div class="kicker">'+w.series+' · '+w.state+'</div><h1>'+w.title+'</h1><p>'+w.desc+'</p></div></section><nav class="subnav" aria-label="작품 상세">'+tabs.map(([v,t])=>link('story/'+id+'/'+v,t,v===tab?'active':'')).join('')+'</nav><div class="wrap storybody">'+body+'</div>'}
function schools(){return '<div class="schools">'+['무학원','문학원','의학원','격물원','예학원'].map(s=>'<div class="school"><small>비공개</small><strong>'+s+'</strong><small>공개 예정</small></div>').join('')+'</div>'}
const rawHouses=window.houseArchive;
function crestStyle(id){
 if(id<2)return '--crest:url(assets/crests.webp);--crest-size:200% 100%;--crest-pos:'+(id?'100%':'0%')+' 0%;--crest-height:100%';
 const n=id-2,slot=n%9,sheet=Math.floor(n/9),col=slot%3,row=Math.floor(slot/3);
 const top=sheet===1?[0,392,798][row]:row*418;
 const height=sheet===1?[392,406,418][row]:418;
 const sizeY=1254/height*100, posY=100*top/(1254-height);
 return '--crest:url(assets/house-crests-'+sheet+'.webp);--crest-size:300% '+sizeY.toFixed(6)+'%;--crest-pos:'+(col*50)+'% '+posY.toFixed(6)+'%;--crest-height:'+(height/418*100).toFixed(6)+'%';
}
function houseCard(h,id,minor=false){
 const name=h[0],hanja=h[1],type=minor?'유력 가문':h[2],symbol=minor?h[2]:h[5],desc=minor?h[3]:h[6],power=minor?h[4]:h[9],colors=minor?'':h[4];
 return '<article class="house-record '+(id===0?'house-royal':'')+'" style="'+crestStyle(id)+'"><div class="house-watermark" aria-hidden="true"><span></span></div><div class="house-record-crest"><div class="house-crest-img" role="img" aria-label="'+esc(name+' · '+symbol)+'"><span></span></div><span class="house-symbol">'+esc(symbol)+'</span></div><div class="house-record-copy"><span class="house-class">'+esc(type)+' · '+esc(hanja)+'</span><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p><dl><dt>문양</dt><dd>'+esc(symbol)+'</dd>'+(colors?'<dt>상징색</dt><dd>'+esc(colors)+'</dd>':'')+'<dt>'+(minor?'본관':'세력 기반')+'</dt><dd>'+esc(power)+'</dd></dl></div></article>';
}
function houseArchivePage(){
 return '<h2>가문 도감</h2><p class="page-intro">왕실과 명문가, 유력 가문의 문양과 상징을 가문별로 확인합니다.</p><section class="house-group"><h3>왕실</h3><div class="house-roster">'+houseCard(rawHouses.main[0],0)+'</div></section><section class="house-group"><h3>칠대명문</h3><div class="house-roster">'+rawHouses.main.slice(1).map((h,i)=>houseCard(h,i+1)).join('')+'</div></section><section class="house-group"><h3>그 밖의 유력 가문</h3><div class="house-roster">'+rawHouses.minor.map((h,i)=>houseCard(h,i+8,true)).join('')+'</div></section>';
}
function archive(tab='',record='',focus){let body='';if(tab==='people'){body='<h2>인물록</h2>'+people()}else if(tab==='houses'){body=houseArchivePage()}else if(tab==='places'){body=gazetteerPage(record,focus)}else if(tab==='offices'){body='<h2>관제·관직</h2><p class="page-intro">조정과 궁궐을 운영하는 기관, 관직과 품계를 그림 및 기록으로 열람합니다.</p><div class="gaz-quick">'+link('archive/places','궁궐 및 관청 백과사전 →','secondary')+'</div><div class="plate-grid">'+[['government-central.png','중앙 관제'],['government-palace.png','궁궐 관제'],['government-ranks.png','품계 체계'],['government-special.png','특별 기관']].map(([a,t])=>plate(a,t)).join('')+'</div><h2>기관별 대표 관직</h2><input id="office-search" class="search" type="search" placeholder="기관 · 관직 · 업무 검색" aria-label="관직 검색"><table><thead><tr><th>기관</th><th>관직</th><th>품계</th><th>업무</th></tr></thead><tbody id="offices">'+officeRows('')+'</tbody></table>'}else if(tab==='map'){body='<h2>지도·지리</h2><div class="gaz-quick">'+link('archive/places/map','궁궐·관청 전도 상세 열람','secondary')+'</div>'+plate('national-map.png','팔주삼경 국토 지도')+plate('national-terrain.png','연휘국 지형도')+plate('palace-expanded.png','궁궐 및 관청 전도')}else if(tab==='academy'){body='<h2>천월학궁</h2><p class="page-intro">학궁의 상세 설정은 작품 공개 전에 열람할 수 없습니다.</p>'+schools()+link('story/academy','학궁 작품 안내 →','textlink')}else{body='<h2>기록관</h2><p class="page-intro">이야기 속 인물과 가문, 왕조를 운영하는 제도, 지도와 궁궐을 열람하세요.</p><div class="archive-grid">'+archiveCards()+'</div><div style="margin-top:22px">'+link('archive/academy','천월학궁 기록 →','textlink')+'</div>'}return '<div class="wrap page"><div class="breadcrumbs">'+link('home','홈')+' / 기록관</div><div class="kicker">ROYAL MUSEUM</div><h1>왕실 기록관</h1><div class="archive-layout"><nav class="archive-nav" aria-label="기록관 분류">'+archNav.map(([v,t])=>link('archive'+(v?'/'+v:''),t,tab===v?'active':'')).join('')+'</nav><section class="archive-main">'+body+'</section></div></div>'}
function officeRows(q){return C.gov.governmentOffices.filter(row=>row.slice(1).join(' ').includes(q)).map(r=>'<tr>'+r.slice(1).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="4">검색 결과가 없습니다.</td></tr>'}
function person(id){const p=C.people.find(p=>p.id===id);if(!p)return notFound();return '<div class="wrap page"><div class="breadcrumbs">'+link('archive/people','인물록')+' / '+esc(p.name)+'</div><div class="person-detail">'+img('portraits/'+id+'.webp',p.name)+'<div><div class="kicker">'+esc(p.label)+'</div><h1>'+esc(p.name)+' <small style="font-size:.5em;color:var(--gold)">'+esc(p.hanja)+'</small></h1><p class="page-intro">'+esc(p.summary)+'</p>'+p.paragraphs.map(t=>'<p class="page-intro">'+esc(t)+'</p>').join('')+'<dl>'+p.details.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+link('story/court/characters','관련 작품 인물록 →','textlink')+'</div></div>'+(['han-okryeon','lee-yeongyeom'].includes(id)?'<h2 style="font-family:var(--serif);margin-top:35px">인물 화보</h2><div class="gallery">'+[1,2,3,4].map(i=>'<button data-image="portraits/'+id+'-'+i+'.webp" data-title="'+esc(p.name)+' 화보">'+img('portraits/'+id+'-'+i+'.webp',p.name+' 화보','loading="lazy"')+'</button>').join('')+'</div>':'')+'</div>'}
function news(){return '<div class="wrap page"><div class="kicker">CHRONICLE</div><h1>새 소식</h1><article class="museum-item"><small>공개 예정</small><h3>천월학궁</h3><p>개별 학원 설정은 작품 공개 전까지 비공개입니다.</p>'+link('story/academy','작품 안내 →','textlink')+'</article></div>'}
function notFound(){return '<div class="wrap page"><h1>기록을 찾을 수 없습니다.</h1>'+link('home','홈으로','primary')+'</div>'}
function render(scroll=true){let [page,...rest]=(location.hash.slice(1)==='intro'?'home':location.hash.slice(1)||'home').split('/');let selected=page==='story'?'works':page==='person'?'archive':page;document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===selected));app.innerHTML=page==='home'?home():page==='works'?worksPage():page==='story'?story(...rest):page==='archive'?archive(...rest):page==='person'?person(...rest):page==='news'?news():notFound();document.title='연휘국 燕輝國 | '+({home:'ROYAL REALM',works:'연작',story:'작품',archive:'기록관',person:'인물록',news:'새 소식'}[page]||'ROYAL REALM');if(scroll)window.scrollTo({top:0,behavior:'instant'});initCovers();}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-cover-play')){const v=b.closest('.motion-entry').querySelector('.cover-motion');v.dataset.manual='true';v.muted=true;if(!v.getAttribute('src'))v.src=v.dataset.motionSrc;try{v.currentTime=0}catch{}v.play().catch(()=>{});return}if(b.hasAttribute('data-snow')){snowEnabled=!snowEnabled;const hero=document.getElementById('hero');hero.classList.toggle('snow-enabled',snowEnabled);b.setAttribute('aria-pressed',String(snowEnabled));b.textContent=snowEnabled?'❄ 눈 효과 끄기':'❄ 눈 효과 켜기'}else if(b.dataset.filter){filter=b.dataset.filter;render(false)}else if(b.dataset.image){document.getElementById('viewimage').src=A+b.dataset.image;document.getElementById('viewimage').alt=b.dataset.title;document.getElementById('viewtitle').textContent=b.dataset.title;document.getElementById('viewer').showModal()}});
document.getElementById('closeviewer').onclick=()=>document.getElementById('viewer').close();document.getElementById('viewer').addEventListener('click',e=>{if(e.target.id==='viewer')e.target.close()});document.addEventListener('input',e=>{if(e.target.id==='office-search')document.getElementById('offices').innerHTML=officeRows(e.target.value.trim())});window.addEventListener('hashchange',()=>render());render();
