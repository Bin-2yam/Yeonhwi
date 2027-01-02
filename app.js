const C=window.content,A='assets/', app=document.getElementById('app');
const works=[{id:'court',title:'내 아우를 사랑했던 중전',series:'왕실편',state:'공개',image:'portraits/han-okryeon.webp',desc:'왕이 된 자, 중전이 된 여인, 그리고 그녀의 옛 연인.'},{id:'academy',title:'천월학궁',series:'무학원편',state:'공개 예정',image:'cinematic-palace.webp',desc:'왕실이 세운 최고 인재의 배움터.'}];
const exhibits=[['people','人物錄','인물록','portraits/lee-yeongyeom.webp'],['houses','家門錄','가문 도감','house-crests-0.webp'],['costumes','王室服飾','왕실 복식관','royal-costumes.png'],['places','宮闕官署錄','궁궐·관청 백과','cinematic-palace.webp'],['offices','官制錄','관제·관직','government-central.png'],['map','地理誌','지도·지리','national-map.png']];
const archNav=[['','기록관 홈'],['people','인물록'],['houses','가문 도감'],['costumes','왕실 복식관'],['places','궁궐·관청 백과'],['offices','관제·관직'],['map','지도·지리'],['academy','천월학궁']];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(name,alt='',more='')=>'<img src="'+A+name+'" alt="'+esc(alt)+'" '+more+'>';
const link=(href,label,cls='')=>'<a href="#'+href+'" class="'+cls+'">'+label+'</a>';
const plot=w=>{
 const motion=w.id==='court';
 const media=motion?'<video class="cover-motion" muted loop playsinline preload="metadata" src="assets/queen-motion-fast.mp4" poster="assets/queen-motion-poster.webp" data-motion-src="assets/queen-motion-fast.mp4" aria-label="한옥련 모션 표지"></video>':img(w.image,w.title);
 return '<div class="plot-entry '+(motion?'motion-entry':'')+'"><a class="plot '+(w.id==='academy'?'locked':'')+'" href="#story/'+w.id+'"><div class="cover">'+media+'<span class="status">'+w.state+'</span></div><h3>'+w.title+'</h3><p>'+w.series+' · '+w.state+'</p></a>'+(motion?'<button type="button" class="cover-control" data-cover-play aria-label="모션 커버 처음부터 재생" title="모션 커버 다시 재생">↻ 재생</button>':'')+'</div>';
};
let motionObserver=null;
const motionVisible=new Set();
function syncCover(video){
 if(!video.isConnected)return;
 if(document.documentElement.classList.contains("royal-entry-active")||document.hidden||(!motionVisible.has(video)&&video.dataset.manual!=='true')){video.pause();return}
 video.muted=true; video.defaultMuted=true; video.loop=true;
 if(!video.getAttribute('src'))video.src=video.dataset.motionSrc;
 video.play().catch(()=>{}); // a real user gesture on "재생" always permits an explicit retry
}
function initCovers(){
 if(motionObserver)motionObserver.disconnect();
 motionVisible.clear();
 const videos=[...document.querySelectorAll('.cover-motion')];
 videos.forEach(v=>{
  v.muted=true;v.defaultMuted=true;v.autoplay=false;v.loop=true;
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
document.addEventListener('royal-entry:complete',()=>document.querySelectorAll('.cover-motion').forEach(syncCover));
document.addEventListener('pointerdown',()=>document.querySelectorAll('.cover-motion').forEach(v=>{if(motionVisible.has(v)&&v.paused)syncCover(v)}),{passive:true,capture:true});
const archiveCards=()=>exhibits.map(([id,hanja,name,asset])=>'<a class="exhibit" href="#archive/'+id+'">'+img(id==='map'?'royal-atlas/national.webp':id==='offices'?'royal-atlas/office-0.webp':asset,name,'loading="lazy"')+'<div><small>'+hanja+'</small><h3>'+name+' ↗</h3></div></a>').join('');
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
 return '<section id="hero" class="hero realm-hero '+(snowEnabled?'snow-enabled':'')+'"><div class="hero-bg" role="img" aria-label="번영하는 연휘국의 대궁궐과 X자로 교차 고정된 천율 이씨 황금 용 문장기 및 燕輝國 군기"></div><div class="hero-shade"></div><div class="realm-snow" aria-hidden="true">'+snowflakes()+'</div><div class="hero-copy"><div class="kicker">왕조의 기록 · YEONHWI UNIVERSE</div><h1>燕輝國</h1><div class="roman">Y E O N H W I</div><h2>태평성대, 연휘의 시대.</h2><p>건국 203년, 찬란한 왕도의 기록.<br>하나의 나라에서 이어지는 수많은 이야기.</p><div class="actions">'+link('works','작품 탐색','primary')+link('archive','세계관 기록관','secondary')+'</div></div><div class="hero-caption">연휘국 · 왕도의 설경</div><div class="hero-controls"><button type="button" class="snow-toggle" data-snow aria-pressed="'+snowEnabled+'">'+(snowEnabled?'❄ 눈 효과 끄기':'❄ 눈 효과 켜기')+'</button></div></section><section class="wrap shelf">'+heading('STORY ARCHIVE','플롯 목록','works','전체 작품 →')+'<div class="plot-grid home">'+works.map(plot).join('')+'<aside class="shelf-tip"><div class="kicker">CONNECTED WORLD</div><h3>하나의 세계에 이어지는 이야기</h3><p>각 작품을 선택해 등장인물, 에피소드와 관련 설정을 바로 확인할 수 있습니다.</p>'+link('archive','세계관 둘러보기 →','textlink')+'</aside></div></section><section class="archive-strip"><div class="wrap">'+heading('ROYAL MUSEUM','연휘국 기록관','archive','기록관 입장 →')+'<div class="archive-grid">'+archiveCards()+'</div></div></section>';
}
function worksPage(){return '<div class="wrap page"><div class="breadcrumbs">'+link('home','홈')+' / 작품</div><div class="kicker">STORY ARCHIVE</div><h1>연휘국 연작</h1><p class="page-intro">같은 세계에서 펼쳐지는 서로 다른 이야기.</p><div class="works-tabs">'+[['all','전체'],['public','공개'],['soon','공개 예정']].map(([v,t])=>'<button data-filter="'+v+'" class="'+(filter===v?'on':'')+'">'+t+'</button>').join('')+'</div><div class="plot-grid">'+works.filter(w=>filter==='all'||(filter==='public'?w.id==='court':w.id==='academy')).map(plot).join('')+'</div></div>'}
// The royal portraits use the original artwork until a visible, muted video can play.
const royalMovingPortraits=new Set(['lee-yeonseong','lee-yeonjeong','han-okryeon','lee-yeongyeom']);
const realmPortrait=(id,name,rank=false)=>{
 const still=img('portraits/'+id+'.webp',name,rank?'loading="lazy"':'');
 if(!royalMovingPortraits.has(id))return still;
 return '<div class="realm-portrait-frame '+(rank?'rank-portrait-frame':'detail-portrait-frame')+'" data-portrait-id="'+id+'">'+still+'<video class="realm-portrait-video" muted playsinline loop preload="none" aria-hidden="true" data-src="assets/portraits/motion/'+id+'.mp4"></video></div>';
};
const realmPortraitControl=(id,name)=>'<button class="realm-portrait-control" type="button" data-portrait-toggle="'+id+'" data-name="'+esc(name)+'" aria-label="'+esc(name)+' 모션 끄기" aria-pressed="true">모션 끄기</button>';
const reducedPortraits=matchMedia('(prefers-reduced-motion: reduce)');
const portraitPreferences=new Map();
let realmPortraitObserver=null,portraitPlayers=[];
const portraitEnabled=id=>portraitPreferences.has(id)?portraitPreferences.get(id):!reducedPortraits.matches;
function controlState(player){
 const {control,id}=player;
 const enabled=portraitEnabled(id),label=player.blocked?'모션 재생':enabled?'모션 끄기':'모션 켜기';
 control.textContent=label;
 control.setAttribute('aria-label',control.dataset.name+' '+label);
 control.setAttribute('aria-pressed',String(enabled&&!player.blocked));
}
function portraitInView(player){
 const {frame}=player;
 if(!frame.isConnected||document.hidden||document.documentElement.classList.contains('royal-entry-active')||document.querySelector('dialog[open]'))return false;
 const r=frame.getBoundingClientRect();
 return player.visible&&r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
}
function syncPortrait(player,manual=false){
 const {video,frame,id}=player;
 if(!portraitEnabled(id)||!portraitInView(player)){
  video.pause();
  if(!portraitEnabled(id)){frame.classList.remove('is-playing');player.blocked=false;}
  controlState(player);return;
 }
 if(player.blocked&&!manual){controlState(player);return;}
 if(!video.hasAttribute('src'))video.src=video.dataset.src;
 video.muted=true;video.defaultMuted=true;
 player.blocked=false;controlState(player);
 if(!video.paused&&video.readyState>=2)frame.classList.add('is-playing');
 else if(!player.pending){
  player.pending=true;
  video.play().then(()=>{
    if(portraitEnabled(id)&&portraitInView(player))frame.classList.add('is-playing');
    else video.pause();
  }).catch(error=>{
    if(error.name==='AbortError')return;
    player.blocked=true;frame.classList.remove('is-playing');controlState(player);
  }).finally(()=>{player.pending=false;});
 }
}
function initPortraits(){
 realmPortraitObserver?.disconnect();
 portraitPlayers.forEach(p=>{p.video.pause();p.video.removeAttribute('src');p.video.load();});
 portraitPlayers=[];
 for(const frame of app.querySelectorAll('.realm-portrait-frame')){
  const id=frame.dataset.portraitId,video=frame.querySelector('video'),control=app.querySelector('[data-portrait-toggle="'+id+'"]');
  if(!control)continue;
  const player={id,video,frame,control,visible:!('IntersectionObserver' in window),blocked:false,pending:false};
  portraitPlayers.push(player);
  video.addEventListener('playing',()=>{if(portraitEnabled(id)&&portraitInView(player))frame.classList.add('is-playing');else video.pause();});
  video.addEventListener('error',()=>{if(!video.hasAttribute('src'))return;player.blocked=true;frame.classList.remove('is-playing');controlState(player);});
  control.addEventListener('click',()=>{
   const next=player.blocked||!portraitEnabled(id);
   portraitPreferences.set(id,next);player.blocked=false;
   if(next){player.visible=true;if(video.error)video.load();}
   syncPortrait(player,true);
  });
  controlState(player);
 }
 if('IntersectionObserver' in window){
  realmPortraitObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
   const player=portraitPlayers.find(p=>p.frame===e.target);
   if(player){player.visible=e.isIntersecting;syncPortrait(player);}
  }),{threshold:.08});
  portraitPlayers.forEach(p=>realmPortraitObserver.observe(p.frame));
 }else portraitPlayers.forEach(syncPortrait);
}
const refreshPortraits=()=>portraitPlayers.forEach(p=>syncPortrait(p));
document.addEventListener('visibilitychange',refreshPortraits);
reducedPortraits.addEventListener?.('change',refreshPortraits);
new MutationObserver(refreshPortraits).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
new MutationObserver(refreshPortraits).observe(document.getElementById('viewer'),{attributes:true,attributeFilter:['open']});
if(!('IntersectionObserver' in window))window.addEventListener('scroll',refreshPortraits,{passive:true});
const royalPerson=(id,role)=>{
 const p=C.people.find(x=>x.id===id);
 if(!p)return '';
 const card='<a class="rank-person" href="#person/'+p.id+'">'+realmPortrait(p.id,p.name,true)+'<div class="rank-person-text"><span class="rank-person-role">'+esc(role)+'</span><h3>'+esc(p.name)+(p.name===p.hanja?'':' <small>'+esc(p.hanja)+'</small>')+'</h3><p>'+esc(p.summary)+'</p><span class="rank-open">인물 상세</span></div></a>';
 return royalMovingPortraits.has(p.id)?'<div class="rank-motion-entry">'+card+realmPortraitControl(p.id,p.name)+'</div>':card;
};
const people=()=>'<section class="royal-hierarchy" aria-label="왕실 신분별 인물"><div class="rank-intro"><div><span class="kicker">王室 人物錄</span><h3>왕실 인물 계층도</h3></div><p>제9대 국왕은 플레이어 설정에 따라 이연성 또는 이연정 중 한 명입니다.</p></div><div class="rank-list"><section class="rank-tier rank-sovereign"><div class="rank-label"><span class="rank-hanja">國王</span><h3>주상 전하</h3><small>왕실의 수장 · 플레이어</small></div><div class="rank-content"><div class="rank-name"><strong>이연성 <span class="rank-slash">/</span> 이연정</strong><span class="rank-choice">택 1 · 동일한 국왕 자리</span></div><div class="rank-pair">'+royalPerson('lee-yeonseong','남성 국왕')+'<span class="rank-pair-or" aria-hidden="true">/</span>'+royalPerson('lee-yeonjeong','여성 국왕')+'</div></div></section><section class="rank-tier rank-queen"><div class="rank-label"><span class="rank-hanja">中殿</span><h3>중전 마마</h3><small>왕실의 정비</small></div><div class="rank-content">'+royalPerson('han-okryeon','혜정중전 · 청원 한씨')+'</div></section><section class="rank-tier rank-prince"><div class="rank-label"><span class="rank-hanja">大君</span><h3>왕실 종친</h3><small>국왕의 친아우</small></div><div class="rank-content">'+royalPerson('lee-yeongyeom','청헌대군 · 천율 이씨')+'</div></section></div></section>';
const plate=(a,t)=>'<button class="plate zoom" data-image="'+a+'" data-title="'+esc(t)+'">'+window.realmArt(a,t)+'<span class="plate-caption">'+t+'　↗ 크게 보기</span></button>';
function story(id,tab='overview'){const w=works.find(w=>w.id===id);if(!w)return notFound();const academy=id==='academy';let tabs=academy?[['overview','학궁 안내'],['schools','학원 안내']]:[['overview','작품 소개'],['characters','등장인물'],['episodes','에피소드'],['locations','관련 장소']];let body='';if(academy){body='<div class="prose"><h2>천월학궁</h2><p>왕실이 세운 최고 인재의 배움터. 다섯 학원으로 이루어진 학궁의 개별 설정은 작품 공개 전까지 비공개입니다.</p></div>'+schools()}else if(tab==='characters'){body='<h2>왕실 인물록</h2>'+people()+'<h2>인물 관계도</h2>'+plate('relations.png','세 사람의 관계')}else if(tab==='episodes'){body='<h2>에피소드</h2>'+C.episodes.map(e=>'<details class="episode"><summary>'+esc(e.title)+'<small>'+esc(e.loc)+'</small></summary>'+e.parts.map(([who,line])=>who==='n'?'<p>'+esc(line)+'</p>':'<p class="speaker">'+esc(who)+'</p><p class="dialogue">'+esc(line)+'</p>').join('')+'</details>').join('')}else if(tab==='locations'){body=gazetteerPage()}else{body='<div class="prose">'+C.overview.map(v=>'<h3>'+esc(v.title)+'</h3>'+v.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')).join('')+'<h3>인연의 기록</h3><p>과거의 연정 → 새 국왕 즉위와 중전 간택 → 국혼 → 국혼 1년 후의 현재.</p></div><div class="actions">'+link('story/court/characters','인물 상세 보기 →','primary')+link('story/court/episodes','에피소드 열람','secondary')+'</div>'}return '<section class="storyhead">'+img(academy?'cinematic-palace.webp':'hero.png',w.title)+'<div class="wrap"><div class="breadcrumbs">'+link('works','전체 작품')+' / '+w.series+'</div><div class="kicker">'+w.series+' · '+w.state+'</div><h1>'+w.title+'</h1><p>'+w.desc+'</p></div></section><nav class="subnav" aria-label="작품 상세">'+tabs.map(([v,t])=>link('story/'+id+'/'+v,t,v===tab?'active':'')).join('')+'</nav><div class="wrap storybody">'+body+'</div>'}
function schools(){return '<div class="schools">'+['무학원','문학원','의학원','격물원','예학원'].map(s=>'<div class="school"><small>비공개</small><strong>'+s+'</strong><small>공개 예정</small></div>').join('')+'</div>'}
const rawHouses=window.houseArchive;
const revisedHouseBadges=new Set([5,8,9,10,11,13,14,15,16,17,18,19]);
function crestStyle(id){
 if(id===21)return '--crest:url(assets/house-badges-v2/crest-21-eunryong.webp);--crest-size:100% 100%;--crest-pos:center;--crest-height:100%';
 if(revisedHouseBadges.has(id))return '--crest:url(assets/house-badges-v2/crest-'+String(id).padStart(2,'0')+'.webp);--crest-size:100% 100%;--crest-pos:center;--crest-height:100%';
 if(id===20)return '--crest:url(assets/royal-atlas/heuksan-jin.webp);--crest-size:100% 100%;--crest-pos:center;--crest-height:100%';
 if(id<2)return '--crest:url(assets/crests.webp);--crest-size:200% 100%;--crest-pos:'+(id?'100%':'0%')+' 0%;--crest-height:100%';
 const n=id-2,slot=n%9,sheet=Math.floor(n/9),col=slot%3,row=Math.floor(slot/3);
 const top=sheet===1?[0,392,798][row]:row*418;
 const height=sheet===1?[392,406,418][row]:418;
 const sizeY=1254/height*100, posY=100*top/(1254-height);
 return '--crest:url(assets/house-crests-'+sheet+'.webp);--crest-size:300% '+sizeY.toFixed(6)+'%;--crest-pos:'+(col*50)+'% '+posY.toFixed(6)+'%;--crest-height:'+(height/418*100).toFixed(6)+'%';
}
const houseEffects=['dragon','peony','phoenix','tiger','crane','koi','lotus','hawk'];
let houseFxObserver=null;
function initHouseEffects(){
 houseFxObserver?.disconnect();
 houseFxObserver=null;
 const cards=document.querySelectorAll('.house-record[data-house-fx]');
 if(!cards.length||!('IntersectionObserver' in window))return;
 houseFxObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  target.classList.toggle('house-fx-active',isIntersecting);
 }),{threshold:0.12});
 cards.forEach(card=>houseFxObserver.observe(card));
}
function houseCard(h,id,minor=false){
 const name=h[0],hanja=h[1],type=minor?'유력 가문':h[2],symbol=minor?h[2]:h[5],desc=minor?h[3]:h[6],power=minor?h[4]:h[9],colors=minor?(id===21?h[5]:''):h[4];
 const effect=minor?'':houseEffects[id];
 const palette=window.royalHousePalette[id]||[];
 const particles=effect?'<div class="house-fx" aria-hidden="true">'+('<i></i>'.repeat(id===0?8:5))+'</div>':'';
 return '<article class="house-record '+(id===0?'house-royal':'')+'"'+(effect?' data-house-fx="'+effect+'"':'')+' style="'+crestStyle(id)+';--house-primary:'+(palette[0]?.[1]||'#661d25')+'"><div class="house-watermark" aria-hidden="true"><span></span></div><div class="house-record-crest"><div class="house-crest-img" role="img" aria-label="'+esc(name+' · '+symbol)+'"><span></span>'+particles+'</div><span class="house-symbol">'+esc(symbol)+'</span></div><div class="house-record-copy"><span class="house-class">'+esc(type)+' · '+esc(hanja)+'</span><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p><dl><dt>문양</dt><dd>'+esc(symbol)+'</dd>'+(colors?'<dt>상징색</dt><dd>'+esc(colors)+'</dd>':'')+'<dt>'+(minor?'본관':'세력 기반')+'</dt><dd>'+esc(power)+'</dd></dl></div></article>';
}
function houseArchivePage(){
 return '<h2>가문 도감</h2><p class="page-intro">왕실과 명문가, 유력 가문의 문양과 상징을 가문별로 확인합니다.</p><section class="house-group"><h3>왕실</h3><div class="house-roster">'+houseCard(rawHouses.main[0],0)+'</div></section><section class="house-group"><h3>칠대명문</h3><div class="house-roster">'+rawHouses.main.slice(1).map((h,i)=>houseCard(h,i+1)).join('')+'</div></section><section class="house-group"><h3>그 밖의 유력 가문</h3><div class="house-roster">'+rawHouses.minor.map((h,i)=>houseCard(h,i+8,true)).join('')+'</div></section>';
}
function archive(tab='',record='',focus){let body='';if(tab==='people'){body='<h2>인물록</h2>'+people()}else if(tab==='houses'){body=houseArchivePage()}else if(tab==='costumes'){body=window.royalCostumePage(record)}else if(tab==='places'){body=gazetteerPage(record,focus)}else if(tab==='offices'){body='<h2>관제·관직</h2>'+window.royalOfficeAtlas()+'<h2>기관별 대표 관직</h2><input id="office-search" class="search" type="search" placeholder="기관 · 관직 · 업무 검색" aria-label="관직 검색"><table><thead><tr><th>기관</th><th>관직</th><th>품계</th><th>업무</th></tr></thead><tbody id="offices">'+officeRows('')+'</tbody></table>'}else if(tab==='map'){body=window.realmGeographyPage(record,focus)}else if(tab==='academy'){body='<h2>천월학궁</h2><p class="page-intro">학궁의 상세 설정은 작품 공개 전에 열람할 수 없습니다.</p>'+schools()+link('story/academy','학궁 작품 안내 →','textlink')}else{body='<h2>기록관</h2><p class="page-intro">이야기 속 인물과 가문, 왕조를 운영하는 제도, 지도와 궁궐을 열람하세요.</p><div class="archive-grid">'+archiveCards()+'</div><div style="margin-top:22px">'+link('archive/academy','천월학궁 기록 →','textlink')+'</div>'}return '<div class="wrap page"><div class="breadcrumbs">'+link('home','홈')+' / 기록관</div><div class="kicker">ROYAL MUSEUM</div><h1>왕실 기록관</h1><div class="archive-layout"><nav class="archive-nav" aria-label="기록관 분류">'+archNav.map(([v,t])=>link('archive'+(v?'/'+v:''),t,tab===v?'active':'')).join('')+'</nav><section class="archive-main">'+body+'</section></div></div>'}
function officeRows(q){return C.gov.governmentOffices.filter(row=>[G.places[row[0]][0],...row.slice(1)].join(' ').toLocaleLowerCase().includes(q.toLocaleLowerCase())).map(r=>'<tr>'+'<td>'+link('archive/places/'+r[0],esc(G.places[r[0]][0])+' <small>'+esc(r[1])+'</small>','atlas-office-name')+'</td>'+r.slice(2).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="4">검색 결과가 없습니다.</td></tr>'}
function person(id){const p=C.people.find(p=>p.id===id);if(!p)return notFound();const portrait=realmPortrait(id,p.name);const artwork=royalMovingPortraits.has(id)?'<div class="detail-motion-entry">'+portrait+realmPortraitControl(id,p.name)+'</div>':portrait;return '<div class="wrap page"><div class="breadcrumbs">'+link('archive/people','인물록')+' / '+esc(p.name)+'</div><div class="person-detail">'+artwork+'<div><div class="kicker">'+esc(p.label)+'</div><h1>'+esc(p.name)+(p.name===p.hanja?'':' <small style="font-size:.5em;color:var(--gold)">'+esc(p.hanja)+'</small>')+'</h1><p class="page-intro">'+esc(p.summary)+'</p>'+p.paragraphs.map(t=>'<p class="page-intro">'+esc(t)+'</p>').join('')+'<dl>'+p.details.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl>'+link('story/court/characters','관련 작품 인물록 →','textlink')+(['lee-yeonseong','lee-yeonjeong','han-okryeon','lee-yeongyeom'].includes(id)?'<div style="margin-top:18px">'+link('archive/costumes/'+id,'왕실 복식관','secondary')+'</div>':'')+'</div></div>'+(['han-okryeon','lee-yeongyeom'].includes(id)?'<h2 style="font-family:var(--serif);margin-top:35px">인물 화보</h2><div class="gallery">'+[1,2,3,4].map(i=>'<button data-image="portraits/'+id+'-'+i+'.webp" data-title="'+esc(p.name)+' 화보">'+img('portraits/'+id+'-'+i+'.webp',p.name+' 화보','loading="lazy"')+'</button>').join('')+'</div>':'')+'</div>'}
const newsUpdate={
 ko:{date:'2026.12.30',type:'사이트 업데이트',title:'왕실 인물 모션 및 다국어 지원 업데이트',intro:'연휘국을 더욱 생생하게 감상하고 다양한 언어로 기록을 열람할 수 있도록 홈페이지를 개선했습니다.',items:[
 ['왕실 인물 모션','이연성, 이연정, 한옥련, 이연겸의 움직이는 초상화를 인물록 및 인물 상세에 적용하고, 미리보기 구도와 재생 제어를 개선했습니다.'],
 ['작품 커버 개선','움직이는 작품 표지를 가리지 않도록 제목을 이미지 아래에 배치했습니다.'],
 ['다국어 지원','한국어·영어·일본어를 각각의 언어 버튼으로 전환할 수 있으며, 일본어 인물명은 한국어 발음에 맞춘 가타카나로 표기됩니다.'],
 ['지도 및 관제 도감','궁궐·관청 전도, 팔주삼경 지도, 중앙 조정과 육부, 관청 및 품계 도감의 주요 명칭과 설명을 다국어로 제공합니다. 확대 열람에도 적용됩니다.'],
 ['기록 정비','국토 지도 명칭 및 왕실 인물 관계도 표기를 정비했습니다. 천월학궁의 세부 설정은 공개 전까지 비공개 상태로 유지됩니다.']
 ],people:'인물록',maps:'지도·지리'},
 en:{date:'Dec 30, 2026',type:'Site update',title:'Animated royal portraits and multilingual support',intro:'The Yeonhwi website has been improved to bring its royal figures to life and make its records accessible in multiple languages.',items:[
 ['Animated royal portraits','Animated portraits of Lee Yeonseong, Lee Yeonjeong, Han Okryeon and Lee Yeongyeom are available in the character records and detail pages, with improved framing and motion controls.'],
 ['Story cover improvements','Story titles now appear beneath the cover so the animation remains unobstructed.'],
 ['Language support','Separate Korean, English and Japanese language buttons are now available. Japanese character names use katakana based on Korean pronunciation.'],
 ['Maps and government records','Key names and descriptions on the palace map, national map, Six Ministries, government bureaus and official rank illustrations are available in multiple languages, including in the enlarged view.'],
 ['Record corrections','National map and royal relationship labels have been corrected. Detailed Cheonwol Royal Academy settings remain unreleased.']
 ],people:'Character records',maps:'Maps & geography'},
 ja:{date:'2026年12月30日',type:'サイト更新',title:'王室人物モーションと多言語対応の更新',intro:'燕輝国の世界をより生き生きと楽しみ、複数の言語で記録を閲覧できるよう、公式サイトを改善しました。',items:[
 ['王室人物モーション','イ・ヨンソン、イ・ヨンジョン、ハン・オクリョン、イ・ヨンギョムの動く肖像画を人物録と人物詳細に追加し、構図と再生操作を改善しました。'],
 ['作品カバーの改善','動画を遮らないよう、作品タイトルをカバー画像の下に配置しました。'],
 ['多言語対応','韓国語・英語・日本語を個別のボタンで切り替えられるようになりました。日本語の人物名は韓国語の発音に合わせてカタカナ表記に変更しました。'],
 ['地図・官制図鑑','宮殿・官庁全図、八州三京の地図、中央朝廷と六部、官庁・品階図鑑の主要名称と説明を多言語化しました。拡大表示にも対応しています。'],
 ['記録の修正','国土地図の名称と王室人物関係図の表記を修正しました。天月学宮の詳細設定は公開まで非公開です。']
 ],people:'人物録',maps:'地図・地理'}
};
const newsDecember31={
 ko:{date:'2026.12.31',type:'사이트 업데이트',title:'왕실 테마 개편 및 가문·인물 이펙트 업데이트',intro:'연휘국의 왕실 자수와 문양을 중심으로 기록관의 시각 디자인을 개편했습니다.',items:[
 ['왕실 UI 개편','붉은 곤룡포의 비단 질감과 황금 용·운문 자수를 배경에 적용하고, 색상과 전시 카드 디자인을 정비했습니다.'],
 ['인물록 개선','홈 인물록 배너의 얼굴 잘림을 보정했으며 이연성·이연정·한옥련·이연겸의 카드에 각각의 상징색을 따라 움직이는 빛의 테두리를 적용했습니다.'],
 ['가문 도감 이펙트','천율 이씨 왕실과 칠대명문의 문양 및 상징색에 맞춘 빛의 테두리를 적용했습니다. 그 밖의 유력 가문은 기존 전시 형태를 유지합니다.'],
 ['접속 안정성','한국어 첫 접속에서도 적색 왕실 테마가 적용되도록 개선하고, 테두리 효과를 영상·눈 효과와 별도로 켜고 끌 수 있도록 했습니다.']
 ],people:'인물록',houses:'가문 도감'},
 en:{date:'Dec 31, 2026',type:'Site update',title:'Royal visual theme and animated heraldic frames',intro:'The archives now feature a new visual identity inspired by the royal embroidery and emblems of Yeonhwi.',items:[
 ['Royal visual theme','Crimson silk, golden dragon embroidery and cloud motifs now form the backdrop, with coordinated colors and exhibition cards.'],
 ['Character records','The home page portrait banner has been reframed, and the four royal figures have animated borders in their individual signature colors.'],
 ['Clan heraldry','The royal House of Lee and the Seven Great Houses receive animated borders matching their emblems and signature colors. Other influential clans retain the original exhibition style.'],
 ['Loading and motion controls','The crimson theme is applied on the initial Korean-language visit. Border effects can be controlled separately from portrait animations and snow.']
 ],people:'Character records',houses:'Clan heraldry'},
 ja:{date:'2026年12月31日',type:'サイト更新',title:'王室テーマの刷新と家門・人物エフェクトの更新',intro:'燕輝国の王室刺繍と紋様を中心に、記録館のビジュアルデザインを刷新しました。',items:[
 ['王室UIの刷新','深紅の絹地に金の龍と雲紋の刺繍を配した背景を使用し、配色と展示カードを調整しました。'],
 ['人物録の改善','ホームの人物録バナーの構図を調整し、イ・ヨンソン、イ・ヨンジョン、ハン・オクリョン、イ・ヨンギョムのカードに、それぞれの象徴色の光が巡る枠を追加しました。'],
 ['家門図鑑エフェクト','天栗李氏の王室と七大名門に、紋様と象徴色に合わせた光の枠を追加しました。その他の有力家門は従来の展示形式を維持しています。'],
 ['表示の安定化','韓国語での初回アクセスにも深紅の王室テーマを適用し、枠のエフェクトを人物モーションや雪と個別に切り替えられるようにしました。']
 ],people:'人物録',houses:'家門図鑑'}
};
function latestNews(){
 const n=newsDecember31[window.realmLanguage]||newsDecember31.ko;
 return '<article class="museum-item update-entry"><div class="update-meta"><time datetime="2026-12-31">'+esc(n.date)+'</time><span>'+esc(n.type)+'</span></div><h3>'+esc(n.title)+'</h3><p>'+esc(n.intro)+'</p><ul class="update-list">'+n.items.map(([name,detail])=>'<li><strong>'+esc(name)+'</strong><p>'+esc(detail)+'</p></li>').join('')+'</ul><div class="update-links">'+link('archive/people',esc(n.people),'secondary')+link('archive/houses',esc(n.houses),'secondary')+'</div></article>';
}

function news(){
 const n=newsUpdate[window.realmLanguage]||newsUpdate.ko;
 return '<div class="wrap page"><div class="kicker">CHRONICLE</div><h1>새 소식</h1><div class="news-list">'+latestNews()+window.royalCostumeNews()+'<article class="museum-item update-entry"><div class="update-meta"><time datetime="2026-12-30">'+esc(n.date)+'</time><span>'+esc(n.type)+'</span></div><h3>'+esc(n.title)+'</h3><p>'+esc(n.intro)+'</p><ul class="update-list">'+n.items.map(([name,detail])=>'<li><strong>'+esc(name)+'</strong><p>'+esc(detail)+'</p></li>').join('')+'</ul><div class="update-links">'+link('archive/people',esc(n.people),'secondary')+link('archive/map',esc(n.maps),'secondary')+'</div></article><article class="museum-item"><small>공개 예정</small><h3>천월학궁</h3><p>개별 학원 설정은 작품 공개 전까지 비공개입니다.</p>'+link('story/academy','작품 안내 →','textlink')+'</article></div></div>'
}
function notFound(){return '<div class="wrap page"><h1>기록을 찾을 수 없습니다.</h1>'+link('home','홈으로','primary')+'</div>'}
// Decorative border animation is independent of portrait video and snowfall.
const edgeLabels={ko:['테두리 효과 끄기','테두리 효과 켜기'],en:['Turn border effects off','Turn border effects on'],ja:['枠のエフェクトをオフ','枠のエフェクトをオン']};
let edgeEnabled=true, edgeObserver=null;
try{edgeEnabled=localStorage.getItem('yeonhwi-edge-effects')!=='off'}catch{}
const edgeSelector='.rank-person[href="#person/lee-yeonseong"],.rank-person[href="#person/lee-yeonjeong"],.rank-person[href="#person/han-okryeon"],.rank-person[href="#person/lee-yeongyeom"],.house-record[data-house-fx]';
function syncEdgeEffects(){
 document.documentElement.classList.toggle('edge-effects-off',!edgeEnabled);
 for(const b of document.querySelectorAll('[data-edge-toggle]')){
  b.setAttribute('aria-pressed',String(edgeEnabled));
  b.textContent=(edgeLabels[window.realmLanguage]||edgeLabels.ko)[edgeEnabled?0:1];
 }
}
function initEdgeEffects(){
 edgeObserver?.disconnect();
 edgeObserver=null;
 const cards=[...app.querySelectorAll(edgeSelector)];
 if(!cards.length)return;
 const ns='http://www.w3.org/2000/svg';
 for(const [i,card] of cards.entries()){
  card.classList.add('edge-fx-card','edge-fx-active');
  card.style.setProperty('--edge-delay',(-i*0.79)+'s');
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('class','edge-fx-svg');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  for(const [klass,dashes] of [['edge-tail','10 90'],['edge-core','2.6 97.4'],['edge-glints','0.7 31.7 0.5 67.1']]){
   const path=document.createElementNS(ns,'rect');
   path.setAttribute('class','edge-fx-stroke '+klass);
   path.setAttribute('pathLength','100');
   path.setAttribute('rx','4');
   path.setAttribute('ry','4');
   path.setAttribute('fill','none');
   path.setAttribute('stroke-dasharray',dashes);
   path.setAttribute('stroke-linecap','round');
   svg.append(path);
  }
  card.append(svg);
 }
 if('IntersectionObserver' in window){
  edgeObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('edge-fx-active',isIntersecting)),{threshold:0});
  cards.forEach(c=>edgeObserver.observe(c));
 }
 const controls=document.createElement('div');
 controls.className='edge-fx-controls';
 const btn=document.createElement('button');
 btn.type='button';btn.className='secondary edge-fx-toggle';btn.setAttribute('data-edge-toggle','');
 btn.addEventListener('click',()=>{
  edgeEnabled=!edgeEnabled;
  try{localStorage.setItem('yeonhwi-edge-effects',edgeEnabled?'on':'off')}catch{}
  syncEdgeEffects();
 });
 controls.append(btn);
 const hierarchy=app.querySelector('.royal-hierarchy');
 if(hierarchy)hierarchy.querySelector('.rank-intro').after(controls);
 else app.querySelector('.house-group')?.before(controls);
 syncEdgeEffects();
}

function render(scroll=true){let [page,...rest]=(location.hash.slice(1)==='intro'?'home':location.hash.slice(1)||'home').split('/');let selected=page==='story'?'works':page==='person'?'archive':page;document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===selected));app.innerHTML=page==='home'?home():page==='works'?worksPage():page==='story'?story(...rest):page==='archive'?archive(...rest):page==='person'?person(...rest):page==='news'?news():notFound();document.title=window.realmT('연휘국 燕輝國 | '+({home:'ROYAL REALM',works:'연작',story:'작품',archive:'기록관',person:'인물록',news:'새 소식'}[page]||'ROYAL REALM'));if(scroll)window.scrollTo(0,0);initCovers();initPortraits();initHouseEffects();initEdgeEffects();}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-cover-play')){const v=b.closest('.motion-entry').querySelector('.cover-motion');v.dataset.manual='true';v.muted=true;if(!v.getAttribute('src'))v.src=v.dataset.motionSrc;try{v.currentTime=0}catch{}v.play().catch(()=>{});return}if(b.hasAttribute('data-snow')){snowEnabled=!snowEnabled;const hero=document.getElementById('hero');hero.classList.toggle('snow-enabled',snowEnabled);b.setAttribute('aria-pressed',String(snowEnabled));b.textContent=snowEnabled?'❄ 눈 효과 끄기':'❄ 눈 효과 켜기'}else if(b.dataset.filter){filter=b.dataset.filter;render(false)}else if(b.dataset.image){document.getElementById('viewimage').classList.remove('native-size');document.getElementById('viewimage').innerHTML=window.realmArt(b.dataset.image,b.dataset.title,{eager:true,interactive:['national-map.png','palace-expanded.png'].includes(b.dataset.image)});const zoomBtn=document.getElementById('viewzoom');zoomBtn.hidden=!document.getElementById('viewimage').querySelector('.localized-art');zoomBtn.setAttribute('aria-pressed','false');zoomBtn.textContent=window.realmT('원본 크기');document.getElementById('viewtitle').textContent=b.dataset.title;document.getElementById('viewer').showModal()}});
document.getElementById('viewzoom').onclick=()=>{const z=document.getElementById('viewimage'),b=document.getElementById('viewzoom'),on=z.classList.toggle('native-size');b.setAttribute('aria-pressed',String(on));b.textContent=window.realmT(on?'화면 맞춤':'원본 크기');};document.getElementById('closeviewer').onclick=()=>document.getElementById('viewer').close();document.getElementById('viewer').addEventListener('click',e=>{if(e.target.id==='viewer')e.target.close()});document.addEventListener('input',e=>{if(e.target.id==='office-search')document.getElementById('offices').innerHTML=officeRows(e.target.value.trim())});window.addEventListener('hashchange',()=>render());render();
