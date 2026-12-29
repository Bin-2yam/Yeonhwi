"use strict";
(()=>{
  const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const hero=q(".cinematic-hero"), intro=q("#intro"), rail=q("#royalRail");
  const names={winter:"왕도의 설야",spring:"꽃 핀 연못",dusk:"노을 진 전각"};
  qa("[data-court]").forEach(b=>b.addEventListener("click",()=>{
    hero.dataset.courtScene=b.dataset.court;
    qa("[data-court]").forEach(t=>t.setAttribute("aria-pressed",String(t===b)));
    q("#courtSceneLabel").textContent=names[b.dataset.court];
  }));
  const motion=q("#motionToggle");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const updateMotion=()=>{const enabled=motion.getAttribute("aria-pressed")==="true";document.body.classList.toggle("royal-still",!enabled||reduced.matches);};
  document.addEventListener("yeonhwi:motion",updateMotion);updateMotion();
  const menu=q("#royalMenu"), person=q("#royalPersonDialog");
  q("#royalMenuOpen").addEventListener("click",()=>menu.showModal());
  qa("[data-royal-close]").forEach(b=>b.addEventListener("click",()=>document.getElementById(b.dataset.royalClose).close()));
  menu.addEventListener("click",e=>{if(e.target.closest("a[href]"))menu.close();if(e.target===menu)menu.close()});
  person.addEventListener("click",e=>{if(e.target===person)person.close()});
  window.addEventListener("hashchange",()=>{if(menu.open)menu.close();if(person.open)person.close();});
  const links=qa("#royalRail button");
  const sections=links.map(b=>document.getElementById(b.dataset.scroll));
  let frame=0;
  function updateRail(){
    frame=0;rail.hidden=intro.hidden||window.scrollY<hero.offsetHeight*.70;
    if(rail.hidden)return;
    const pos=window.innerHeight*.48;
    let current=0;sections.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=pos)current=i});
    links.forEach((b,i)=>{if(i===current)b.setAttribute("aria-current","location");else b.removeAttribute("aria-current")});
  }
  function requestRail(){if(!frame)frame=requestAnimationFrame(updateRail)}
  window.addEventListener("scroll",requestRail,{passive:true});window.addEventListener("resize",requestRail);window.addEventListener("hashchange",requestRail);requestRail();
  // Registered artwork is copied from the creator's supplied originals, in attachment order.
  const portraits={
    "lee-yeonseong":{name:"이연성",images:["lee-yeonseong.webp"]},
    "lee-yeonjeong":{name:"이연정",images:["lee-yeonjeong.webp"]},
    "han-okryeon":{name:"한옥련",images:["han-okryeon.webp","han-okryeon-1.webp","han-okryeon-2.webp","han-okryeon-3.webp","han-okryeon-4.webp"]},
    "lee-yeongyeom":{name:"이연겸",images:["lee-yeongyeom.webp","lee-yeongyeom-1.webp","lee-yeongyeom-2.webp","lee-yeongyeom-3.webp","lee-yeongyeom-4.webp"]}
  };
  const imageLabel=i=>i===0?"대표 이미지":"추가 이미지 "+i;
  const imageUrl=(record,i)=>"assets/portraits/"+record.images[i];
  function artworkImage(record,i,thumb=false){
    const image=document.createElement("img");
    image.src=imageUrl(record,i);image.alt=record.name+" "+imageLabel(i);
    image.width=930;image.height=1536;image.loading=thumb?"lazy":"eager";image.decoding="async";
    return image;
  }
  function getPortrait(card){
    const id=q(".royal-portrait-container [data-portrait-id]",card)?.dataset.portraitId;
    return portraits[id];
  }
  function fillPortraitSlots(card){
    const container=q(".royal-portrait-container",card),record=getPortrait(card);
    if(!container||!record)return;
    const main=q(".portrait-slot",container);
    if(main){
      const button=document.createElement("button");
      button.className="royal-existing-portrait royal-registered-portrait";
      button.type="button";button.dataset.portraitId=main.dataset.portraitId;
      button.setAttribute("aria-label",record.name+" 대표 이미지 및 인물 기록 열기");
      button.append(artworkImage(record,0,true));
      main.replaceWith(button);
      button.addEventListener("click",()=>openRecord(card,0));
    }
    if(record.images.length>1){
      const gallery=q(".portrait-detail",container);
      const summary=q("summary",gallery);
      summary.textContent="추가 이미지 갤러리 ("+(record.images.length-1)+")";
      gallery.open=true;
      const extras=q(".portrait-extras",gallery);
      extras.replaceChildren();
      record.images.slice(1).forEach((_,offset)=>{
        const i=offset+1,button=document.createElement("button");
        button.className="royal-gallery-thumb";button.type="button";
        button.dataset.portraitId=q(".royal-registered-portrait",container).dataset.portraitId+"-"+i;
        button.setAttribute("aria-label",record.name+" "+imageLabel(i)+" 크게 보기");
        button.append(artworkImage(record,i,true));
        button.addEventListener("click",()=>openRecord(card,i));
        extras.append(button);
      });
    }
  }
  function openRecord(card,selected=0){
    const heading=q("h3",card);if(!heading)return;
    const title=heading.textContent.trim();q("#royalPersonTitle").textContent=title;
    const layout=document.createElement("div");layout.className="royal-person-layout";
    const record=getPortrait(card);
    if(record){
      const artwork=document.createElement("div");artwork.className="royal-record-artwork";
      const figure=document.createElement("figure");figure.className="royal-record-figure";
      const image=artworkImage(record,selected),caption=document.createElement("figcaption");
      caption.textContent=imageLabel(selected);
      figure.append(image,caption);artwork.append(figure);
      if(record.images.length>1){
        const thumbs=document.createElement("div");thumbs.className="royal-record-thumbs";
        thumbs.setAttribute("role","group");thumbs.setAttribute("aria-label",record.name+" 이미지 갤러리");
        record.images.forEach((_,i)=>{
          const b=document.createElement("button");b.type="button";b.className="royal-gallery-thumb";
          b.setAttribute("aria-label",imageLabel(i)+" 보기");
          b.setAttribute("aria-pressed",String(i===selected));b.append(artworkImage(record,i,true));
          b.addEventListener("click",()=>{
            image.src=imageUrl(record,i);image.alt=record.name+" "+imageLabel(i);
            caption.textContent=imageLabel(i);
            qa("button",thumbs).forEach(t=>t.setAttribute("aria-pressed",String(t===b)));
          });thumbs.append(b);
        });
        artwork.append(thumbs);
      }
      layout.append(artwork);
    }else{layout.style.gridTemplateColumns="1fr";}
    const detail=document.createElement("div");
    for(const child of card.children){if(child.matches("h3, .person-label, .person-summary, dl, .person-quote, p.eyebrow, p:not(.caption)")){const clone=child.cloneNode(true);clone.removeAttribute("id");detail.append(clone)}}
    layout.append(detail);q("#royalPersonBody").replaceChildren(layout);
    q("#royalPersonBody").scrollTop=0;person.showModal();
  }
  qa("#characters .person,#characters .sovereign,#worldPeople .person,#worldPeople .sovereign").forEach(card=>{
    fillPortraitSlots(card);
    const btn=document.createElement("button");btn.className="royal-record-open";btn.type="button";btn.textContent="인물 기록 열기";btn.addEventListener("click",()=>openRecord(card));card.append(btn);
  });
})();
