"use strict";
(()=>{
 const motion=document.getElementById("motionToggle");
 let enabled=motion.getAttribute("aria-pressed")==="true";
 const configs={
   "#cinema-atlas":"motes","#cinema-world":"motes","#cinema-houses":"petals","#cinema-palace":"snow","#cinema-works":"embers","#academy .academy-hero":"petals",
   "#home .home-intro":"embers","#world-works .section-head":"embers","#world-lore .section-head":"petals",
   "#world-houses .section-head":"petals","#world-government .section-head":"embers","#world-geography .section-head":"motes","#world-characters .section-head":"petals","#world-updates .section-head":"embers","#world-history .section-head":"leaves","#overview .section-head":"motes","#characters .section-head":"petals",
   "#map .section-head":"motes","#gazetteer .section-head":"rain","#episodes .section-head":"motes"
 };
 const scenes=[];
 function makeParticle(s,initial){
   const r=Math.random(), speed=Math.random();
   return {x:Math.random()*s.w,y:initial?Math.random()*s.h:(s.kind==="embers"||s.kind==="motes"?s.h+12:-12),
     radius:s.kind==="petals"||s.kind==="leaves"?2+r*3:0.7+r*1.6,
     speed:0.25+speed*0.9,phase:Math.random()*Math.PI*2,alpha:0.2+Math.random()*0.45};
 }
 function size(s){
   const r=s.el.getBoundingClientRect();if(!r.width||!r.height)return;
   const dpr=Math.min(window.devicePixelRatio||1,1.5);s.w=r.width;s.h=r.height;
   s.canvas.width=Math.round(s.w*dpr);s.canvas.height=Math.round(s.h*dpr);
   s.ctx.setTransform(dpr,0,0,dpr,0,0);
   const count=s.kind==="rain"?Math.min(75,Math.round(s.w/18)):Math.min(63,Math.round(s.w/25+13));
   s.items=Array.from({length:count},()=>makeParticle(s,true));
 }
 function draw(s,dt,time){
   if(!s.w||!s.h)return;
   const ctx=s.ctx;ctx.clearRect(0,0,s.w,s.h);
   for(const f of s.items){
     const wave=Math.sin(time*.001+f.phase);
     if(s.kind==="rain"){f.x-=dt*1.5;f.y+=dt*(3.5+f.speed*4);}
     else if(s.kind==="embers"||s.kind==="motes"){f.x+=dt*(wave*.28);f.y-=f.speed*.6*dt;}
     else {f.x+=dt*(s.kind==="leaves"?.55:0)+wave*.5*dt;f.y+=f.speed*dt;}
     if(f.y>s.h+15||f.y<-15){Object.assign(f,makeParticle(s,false));}
     if(f.x<-15)f.x=s.w+10;if(f.x>s.w+15)f.x=-10;
     ctx.globalAlpha=f.alpha;
     if(s.kind==="rain"){
       ctx.strokeStyle="#e3f1ff";ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x-3,f.y+11+f.speed*9);ctx.stroke();
     }else if(s.kind==="petals"||s.kind==="leaves"){
       ctx.fillStyle=s.kind==="petals"?"#f8c9d6":"#eab77c";ctx.beginPath();ctx.ellipse(f.x,f.y,f.radius,f.radius*.43,wave*2.6,0,Math.PI*2);ctx.fill();
     }else{
       ctx.fillStyle=s.kind==="snow"?"#f7fbff":s.kind==="embers"?"#ffbc81":"#ffdeaa";
       if(s.kind!=="snow"){ctx.globalAlpha=f.alpha*(.65+.35*wave);ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=8;}
       ctx.beginPath();ctx.arc(f.x,f.y,f.radius,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
     }
   }
   ctx.globalAlpha=1;
 }
 let frame=0,last=0;
 const loop=(time)=>{
   frame=0; if(!enabled)return;
   const dt=Math.min(2,Math.max(.2,(time-(last||time-16))/16));last=time;
   const active=scenes.filter(s=>s.visible);
   for(const s of active)draw(s,dt,time);
   if(active.length)frame=requestAnimationFrame(loop);
 };
 function restart(){
   for(const s of scenes){s.canvas.style.display=enabled?"block":"none";if(s.button){s.button.textContent=enabled?"배경 효과 끄기":"배경 효과 켜기";s.button.setAttribute("aria-pressed",String(enabled));}}
   if(!enabled){if(frame)cancelAnimationFrame(frame);frame=0;return;}
   if(!frame&&scenes.some(s=>s.visible)){last=0;frame=requestAnimationFrame(loop);}
 }
 const observer=new IntersectionObserver(entries=>{for(const e of entries){const s=scenes.find(s=>s.el===e.target);if(!s)continue;s.visible=e.isIntersecting;if(s.visible)size(s);}restart();},{threshold:0});
 const resize=new ResizeObserver(entries=>entries.forEach(e=>{const s=scenes.find(s=>s.el===e.target);if(s&&s.visible)size(s);}));
 for(const [selector,kind] of Object.entries(configs)){
   const el=document.querySelector(selector);if(!el)continue;
   const art=document.createElement("div");art.className="scene-scenery";art.setAttribute("aria-hidden","true");
   const canvas=document.createElement("canvas");canvas.className="scene-particles";canvas.setAttribute("aria-hidden","true");
   el.prepend(art,canvas);let button=null;
   if(el.matches(".section-head,.home-intro")){button=document.createElement("button");button.className="scene-motion";button.type="button";button.addEventListener("click",()=>motion.click());el.append(button);}
   const s={el,canvas,ctx:canvas.getContext("2d"),kind,button,visible:false,w:0,h:0,items:[]};scenes.push(s);observer.observe(el);resize.observe(el);
 }
 document.addEventListener("yeonhwi:motion",e=>{enabled=e.detail;restart();});
 let previous="";
 function entrance(){
   const key=document.body.dataset.scene;
   if(key===previous)return;previous=key;
   const s=scenes.find(s=>s.el.matches(".section-head,.home-intro")&&!s.el.closest("[hidden]"));
   if(s){s.el.classList.remove("scene-enter");void s.el.offsetWidth;s.el.classList.add("scene-enter");}
 }
 window.addEventListener("hashchange",entrance);entrance();restart();
})();
