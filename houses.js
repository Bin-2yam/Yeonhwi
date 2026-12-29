"use strict";
(()=>{
 const {main,minor,relations,common}=window.houseArchive;
 const qs=s=>document.querySelector(s),root=qs("#houseArchive"),dialog=qs("#houseDialog");
 const all=main.map((a,i)=>({id:i,name:a[0],hanja:a[1],type:a[2],motto:a[3],colors:a[4],symbol:a[5],text:a[6],status:a[7],seat:a[8],power:a[9],values:a[10],reputation:a[11],ratings:a[12],color:a[13],accent:a[14],group:i===0?"royal":"major"})).concat(minor.map((a,i)=>({id:i+8,name:a[0],hanja:a[1],symbol:a[2],text:a[3],seat:a[4],type:"유력가문",group:"minor",color:"#465a51",accent:"#e0cba3"})));
 const labels=["왕실 혼맥","정치","군사","재력","학술"],groupText={royal:"왕실",major:"칠대명문",minor:"유력가문"};
 const style=f=>'--house-color:'+f.color+';--house-accent:'+f.accent;
 function crest(f,extra=""){
   let sheet,pos,size;
   if(f.id<2){sheet="crests.webp";pos=(f.id?"100%":"0%")+" 0%";size="200% 100%";}
   else{const n=f.id-2,slot=n%9;sheet="house-crests-"+Math.floor(n/9)+".webp";pos=(slot%3)*50+"% "+Math.floor(slot/3)*50+"%";size="300% 300%";}
   return '<div class="archive-crest '+extra+'" role="img" aria-label="'+f.name+' '+f.symbol+' 창작 문장" style="--crest-image:url(assets/'+sheet+');--crest-position:'+pos+';--crest-size:'+size+'"><span>'+f.symbol+'</span></div>';
 }
 function card(f){return '<button class="archive-house-card '+f.group+'" type="button" data-house="'+f.id+'" style="'+style(f)+'">'+crest(f)+'<div class="archive-house-copy"><span class="house-class">'+f.type+'</span><h3>'+f.name+'</h3><span class="house-hanja">'+f.hanja+'</span><p>'+f.symbol+' · '+(f.group==="minor"?f.text:f.status)+'</p><span class="house-open-label">상세 기록 열람</span></div></button>'}
 function group(name,key,items){return '<section class="house-tier" data-tier="'+key+'"><div class="house-tier-title"><h3>'+name+'</h3><span>'+items.length+'개 가문</span></div><div class="archive-house-grid">'+items.map(card).join("")+'</div></section>'}
 function nameButton(i){return '<button class="house-name-btn" data-house="'+i+'" type="button">'+all[i].name+'</button>'}
 function relationLine(row){return '<article class="house-relation"><div>'+nameButton(row[0])+'<span class="relation-kind">'+row[2]+'</span>'+nameButton(row[1])+'</div><p>'+row[3]+'</p></article>'}
 function ratingRows(){return '<div class="house-power-wrap"><table class="house-power-table"><thead><tr><th scope="col">가문</th>'+labels.map(l=>'<th scope="col">'+l+'</th>').join("")+'</tr></thead><tbody>'+all.slice(1,8).map(f=>'<tr style="'+style(f)+'"><th scope="row">'+nameButton(f.id)+'</th>'+f.ratings.map(n=>'<td><span class="house-meter" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<i class="'+(i<n?"filled":"")+'"></i>').join("")+'</span><span class="meter-value">'+n+'/5</span></td>').join("")+'</tr>').join("")+'</tbody></table></div>'}
 root.innerHTML='<div class="house-intro"><div><h3>한 왕가와 칠대명문</h3><p>왕실 혼맥, 개국 공훈, 관직, 군권, 재력, 학문을 바탕으로 전국적 영향력을 행사하는 일곱 가문을 칠대명문이라 부른다. 이는 법적 작위나 신분이 아니라 역사와 명망을 통한 사회적 통칭이며 시대에 따라 변할 수 있다.</p></div><div class="house-counts"><span><strong>1</strong>왕실</span><span><strong>7</strong>칠대명문</span><span><strong>12</strong>유력가문</span></div></div><nav class="house-jump" aria-label="가문 도감 목차"><button data-house-section="houseDirectory">가문 목록</button><button data-house-section="housePower">세력 분포</button><button data-house-section="houseRelations">가문 관계</button><button data-house-section="houseRules">공통 설정</button></nav><section id="houseDirectory"><div class="house-controls"><label>가문 검색<input id="houseSearch" type="search" placeholder="가문명, 본관, 상징, 가풍 검색"></label><div class="house-filters" aria-label="가문 분류">'+[["all","전체"],["royal","왕실"],["major","칠대명문"],["minor","유력가문"]].map(([k,l])=>'<button data-house-filter="'+k+'" aria-pressed="'+(k==="all")+'">'+l+'</button>').join("")+'</div></div><p id="houseCount" role="status"></p><div id="houseList"></div></section><section class="house-block" id="housePower"><h3>칠대명문 세력 분포</h3><p>가문별 상대적인 영향력 · 설정상 기준 (5점 척도)</p>'+ratingRows()+'</section><section class="house-block" id="houseRelations"><h3>가문 간 주요 관계</h3><p>가문의 관계는 절대적인 적대나 동맹으로 고정되지 않는다. 개별 인물의 혼인, 우정, 정치적 입장과 시대의 사건에 따라 변화한다.</p><div class="house-relations">'+relations.map(relationLine).join("")+'</div></section><section class="house-block" id="houseRules"><h3>가문 공통 설정</h3><ul class="house-rules">'+common.map(x=>'<li>'+x+'</li>').join("")+'</ul></section><p class="house-source-note">가문 명칭, 상징, 세력 및 관계는 최종 가문 설정집을 따릅니다. 휘장 그림은 상징을 시각화한 창작 디자인이며, 미등장 인물과 족보는 아직 확정하지 않았습니다.</p>';
 let filter="all",lastTrigger=null;
 function render(){
   const q=qs("#houseSearch").value.trim().toLowerCase();
   const rows=all.filter(f=>(filter==="all"||filter===f.group)&&(!q||Object.values(f).join(" ").toLowerCase().includes(q)));
   qs("#houseCount").textContent=rows.length+"개 가문";
   qs("#houseList").innerHTML=Object.entries(groupText).map(([key,label])=>{let items=rows.filter(f=>f.group===key);return items.length?group(label,key,items):""}).join("")||'<p class="house-empty">해당하는 가문이 없습니다.</p>';
 }
 function detail(f){
 const members={0:[["이연성","#work/characters/lee-yeonseong"],["이연정","#work/characters/lee-yeonjeong"],["이연겸","#work/characters/lee-yeongyeom"]],1:[["한옥련","#work/characters/han-okryeon"]]};
 const known=members[f.id]?'<div class="house-relations">'+members[f.id].map(([n,href])=>'<a class="outline" href="'+href+'">'+n+' 인물 기록</a>').join("")+'</div>'+(f.id===1?'<p>한문겸 · 청원부원군</p>':''):'<p>공개 인물은 아직 등록되지 않았습니다.</p>';

 const rel=relations.filter(row=>row[0]===f.id||row[1]===f.id);
 const facts=[["본관",f.seat],["상징",f.symbol],["가문색",f.colors],["위상",f.status],["세력 기반",f.power],["가풍",f.values]].filter(a=>a[1]);
 qs("#houseDialogBody").innerHTML='<div class="house-detail-cover" style="'+style(f)+'">'+crest(f,"detail-crest")+'<div><p>'+groupText[f.group]+' · '+f.type+'</p><h2 id="houseDialogTitle">'+f.name+'</h2><p class="house-detail-hanja">'+f.hanja+'</p>'+(f.motto?'<blockquote>'+f.motto+'</blockquote>':'')+'</div></div><div class="house-detail-body"><h3>가문 개요</h3><p>'+f.text+'</p><dl class="house-facts">'+facts.map(a=>'<div><dt>'+a[0]+'</dt><dd>'+a[1]+'</dd></div>').join("")+'</dl>'+(f.reputation?'<h3>'+(f.id===0?'특징':'가문의 명암')+'</h3><p>'+f.reputation+'</p>':'')+(f.ratings?'<h3>세력 분포</h3><div class="house-individual-power" style="'+style(f)+'">'+labels.map((l,i)=>'<div><span>'+l+'</span><meter min="0" max="5" value="'+f.ratings[i]+'"></meter><strong>'+f.ratings[i]+'/5</strong></div>').join("")+'</div>':'')+'<h3>관련 가문</h3>'+(rel.length?'<div class="house-relations">'+rel.map(relationLine).join("")+'</div>':'<p>공개된 개별 가문 관계는 아직 없습니다.</p>')+'<h3>소속 인물</h3>'+known+'<p class="house-source-note">가주·후계자·족보 및 세부 혼맥은 관련 작품의 제작과 함께 순차적으로 확정합니다.</p></div>';
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 }
 document.addEventListener("click",e=>{
 const b=e.target.closest("[data-house]");if(b){if(!dialog.open)lastTrigger=b;detail(all[Number(b.dataset.house)]);return;}
 const f=e.target.closest("[data-house-filter]");if(f){filter=f.dataset.houseFilter;root.querySelectorAll("[data-house-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===f)));render();return;}
 const j=e.target.closest("[data-house-section]");if(j)qs("#"+j.dataset.houseSection).scrollIntoView({behavior:"smooth",block:"start"});
 if(dialog.open&&e.target.closest('a[href^="#"]'))dialog.close();
 });
 qs("#houseClose").onclick=()=>dialog.close();dialog.addEventListener("close",()=>lastTrigger?.focus({preventScroll:true}));
 qs("#houseSearch").addEventListener("input",render);render();
})();
