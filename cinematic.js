"use strict";
(()=>{
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const intro=document.getElementById("intro"),hero=intro.querySelector(".cinematic-hero");
const canvas=document.getElementById("snowCanvas"),ctx=canvas.getContext("2d");
const motion=document.getElementById("motionToggle");
const sceneLabels={winter:"눈발·달빛",spring:"꽃잎·물결",dusk:"노을빛·낙엽"};
let scene=hero.dataset.courtScene||"winter",particles=[],w=1,h=1,dpr=1,anim=0,last=0,visible=true,enabled=!reduced.matches;
const random=(min,max)=>min+Math.random()*(max-min);
function sprite(kind){
 const c=document.createElement("canvas");c.width=c.height=64;const p=c.getContext("2d");
 if(kind==="snow"||kind==="spark"||kind==="warm"){
   const g=p.createRadialGradient(32,32,0,32,32,30);
   if(kind==="snow"){g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.23,"rgba(237,248,255,.96)");g.addColorStop(.48,"rgba(207,230,255,.40)");g.addColorStop(1,"rgba(207,230,255,0)");}
   else{const rgb=kind==="warm"?"255,185,79":"255,227,160";g.addColorStop(0,"rgba(255,251,220,1)");g.addColorStop(.16,"rgba("+rgb+",.96)");g.addColorStop(.45,"rgba("+rgb+",.30)");g.addColorStop(1,"rgba("+rgb+",0)");}
   p.fillStyle=g;p.fillRect(0,0,64,64);return c;
 }
 const petal=kind==="petal",grad=p.createLinearGradient(5,5,56,55);
 if(petal){grad.addColorStop(0,"#fff2ee");grad.addColorStop(.46,"#f6acc5");grad.addColorStop(1,"#b74579");}
 else{grad.addColorStop(0,"#ffdd8e");grad.addColorStop(.4,"#eab45a");grad.addColorStop(1,"#a65330");}
 p.fillStyle=grad;p.beginPath();p.moveTo(32,8);
 if(petal){p.bezierCurveTo(58,2,65,28,48,39);p.bezierCurveTo(37,50,31,60,17,53);p.bezierCurveTo(2,44,10,20,32,8);}
 else{p.bezierCurveTo(51,13,59,31,47,47);p.quadraticCurveTo(40,56,32,59);p.bezierCurveTo(11,45,9,27,32,8);}
 p.closePath();p.fill();p.strokeStyle=petal?"#fff0e8a6":"#ffe1a2a0";p.lineWidth=1.6;p.beginPath();p.moveTo(30,52);p.quadraticCurveTo(32,34,34,17);p.stroke();return c;
}
const sprites={snow:sprite("snow"),spark:sprite("spark"),warm:sprite("warm"),petal:sprite("petal"),leaf:sprite("leaf")};
function newParticle(kind,initial=true){
 const z=random(.11,1),p={kind,z,x:random(-30,w+30),y:initial?random(-20,h+20):-28,phase:random(0,Math.PI*2),spin:random(-1.5,1.5),a:random(.35,.85),rot:random(0,Math.PI*2)};
 if(kind==="snow"){p.size=1.5+z*z*12;p.v=20+z*82;p.d=12+z*42;}
 else if(kind==="petal"||kind==="leaf"){p.size=8+z*z*32;p.v=17+z*32;p.d=(kind==="leaf"?32:18)+z*34;}
 else if(kind==="ripples"){p.x=random(0,w);p.y=random(h*.68,h*.95);p.size=16+z*90;p.a=random(.14,.38);p.v=random(.4,1.4);}
 else{if(!initial)p.y=h+15;p.size=3+z*z*12;p.v=7+z*22;p.d=random(-12,16);}
 return p;
}
function rebuild(){
 particles=[];
 const amount=Math.min(1.55,Math.max(.6,w*h/1250000));
 const add=(kind,n)=>{for(let i=0;i<Math.round(n*amount);i++)particles.push(newParticle(kind));};
 if(scene==="winter"){add("snow",165);add("spark",16)}
 if(scene==="spring"){add("petal",65);add("spark",52);add("ripples",28)}
 if(scene==="dusk"){add("leaf",46);add("warm",94)}
}
function resize(){
 const r=hero.getBoundingClientRect();if(r.width<2||r.height<2)return;
 w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.6);
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);rebuild();
}
function refill(p){const q=newParticle(p.kind,false);if(p.kind==="snow"||p.kind==="petal"||p.kind==="leaf"){if(Math.random()<.35){q.x=-32;q.y=random(-10,h*.83)}}Object.assign(p,q)}
function frame(time){
 anim=0;if(!enabled||intro.hidden||!visible||document.hidden)return;
 const dt=Math.min(.05,Math.max(.001,(time-(last||time-16))/1000));last=time;ctx.clearRect(0,0,w,h);
 const breeze=Math.sin(time*.00048)*.42+Math.sin(time*.00113)*.22;
 for(const p of particles){
   const wave=Math.sin(time*.0014+p.phase);
   if(p.kind==="ripples"){
     const shimmer=Math.pow(Math.max(0,Math.sin(time*.001*p.v+p.phase)),2);
     ctx.globalAlpha=p.a*shimmer;ctx.strokeStyle="#ffe7cf";ctx.lineWidth=.6+p.z*.45;ctx.beginPath();ctx.ellipse(p.x,p.y,p.size*(.58+.41*shimmer),1.2+p.z*2,0,.12,Math.PI-.12);ctx.stroke();continue;
   }
   if(p.kind==="snow"){p.x+=(p.d*(.8+breeze)+wave*12)*dt;p.y+=p.v*dt;}
   else if(p.kind==="petal"||p.kind==="leaf"){p.x+=(p.d*(.78+breeze*.8)+wave*25)*dt;p.y+=(p.v+wave*15)*dt;p.rot+=p.spin*dt;}
   else{p.x+=(p.d+wave*13)*dt;p.y-=p.v*dt;}
   if(p.y>h+45||p.y<-45||p.x>w+45||p.x<-65){refill(p)}
   const size=p.size;
   if(p.kind==="snow"){
     ctx.globalAlpha=p.a*(.65+.35*p.z);if(p.z>.78){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.47+breeze*.11);ctx.drawImage(sprites.snow,-size/2,-size*.75,size,size*1.55);ctx.restore();}
     else ctx.drawImage(sprites.snow,p.x-size/2,p.y-size/2,size,size);
   }else if(p.kind==="petal"||p.kind==="leaf"){
     ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot+wave*.8);ctx.scale(.35+.65*Math.abs(Math.sin(time*.0012+p.phase)),1);ctx.globalAlpha=p.a;ctx.drawImage(sprites[p.kind],-size/2,-size/2,size,size);ctx.restore();
   }else{
     ctx.globalAlpha=p.a*(.32+.68*Math.pow(Math.abs(wave),2));ctx.drawImage(sprites[p.kind],p.x-size/2,p.y-size/2,size,size);
   }
 }
 ctx.globalAlpha=1;anim=requestAnimationFrame(frame);
}
function setLabel(){
 const name=sceneLabels[scene]||"풍경";
 motion.textContent=name+" 효과 "+(enabled?"끄기":"켜기");
 motion.setAttribute("aria-pressed",String(enabled));
 motion.setAttribute("aria-label",name+" 효과 "+(enabled?"끄기":"켜기"));
}
function restart(){
 setLabel();canvas.style.display=enabled?"block":"none";
 if(anim)cancelAnimationFrame(anim);anim=0;last=0;
 if(enabled&&!intro.hidden&&visible&&!document.hidden){resize();anim=requestAnimationFrame(frame)}
}
function syncMotion(){restart();document.dispatchEvent(new CustomEvent("yeonhwi:motion",{detail:enabled}));}
motion.addEventListener("click",()=>{enabled=!enabled;syncMotion()});
window.addEventListener("resize",()=>{if(enabled&&visible&&!intro.hidden)resize()});
window.addEventListener("hashchange",restart);
document.addEventListener("visibilitychange",restart);
reduced.addEventListener?.("change",e=>{if(e.matches){enabled=false;syncMotion()}});
let sceneFadeTimer=0;
new MutationObserver(()=>{const next=hero.dataset.courtScene||"winter";if(next!==scene){scene=next;clearTimeout(sceneFadeTimer);canvas.style.transition="none";canvas.style.opacity="0";restart();sceneFadeTimer=setTimeout(()=>{canvas.style.transition="opacity .45s ease";canvas.style.opacity="1"},650)}}).observe(hero,{attributes:true,attributeFilter:["data-court-scene"]});
if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;restart()},{threshold:0.01}).observe(hero);
syncMotion();
document.querySelectorAll("[data-scroll]").forEach(button=>button.addEventListener("click",()=>{document.getElementById(button.dataset.scroll)?.scrollIntoView({behavior:reduced.matches?"instant":"smooth",block:"start"});}));
if("IntersectionObserver" in window&&!reduced.matches){document.body.classList.add("cinematic-enhanced");const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("revealed");observer.unobserve(e.target);}});},{threshold:.10});document.querySelectorAll(".reveal-cinema").forEach(el=>observer.observe(el));}
const ost=document.getElementById("ost"),toggle=document.getElementById("musicToggle"),symbol=document.getElementById("musicSymbol"),status=document.getElementById("musicStatus"),volume=document.getElementById("musicVolume"),value=document.getElementById("musicVolumeValue");
ost.volume=Number(volume.value)/100;
let savedVolume;try{savedVolume=localStorage.getItem("yeonhwiVolume");}catch{}
if(savedVolume!==null&&savedVolume!==undefined&&/^\d+$/.test(savedVolume)){volume.value=String(Math.max(0,Math.min(100,Number(savedVolume))));ost.volume=Number(volume.value)/100;value.textContent=volume.value;}
let autoPending=true, attempt=0;
function syncMusic(){const playing=!ost.paused;const waiting=autoPending&&!playing;toggle.setAttribute("aria-pressed",String(playing));toggle.setAttribute("aria-label",playing?"배경음악 일시정지":"배경음악 재생");symbol.textContent=playing?"Ⅱ":"♫";status.textContent=playing?"재생 중":waiting?"화면을 클릭하면 재생":"음악 재생";}
async function startMusic(){
  const current=++attempt;
  try{await ost.play();if(current!==attempt)return;autoPending=false;syncMusic();}
  catch(error){if(current!==attempt)return;if(error.name==="NotAllowedError"){autoPending=true;syncMusic();}else{autoPending=false;syncMusic();status.textContent="음악을 재생할 수 없음";}}
}
const entryActive=()=>document.documentElement.classList.contains("royal-entry-active");
function activateMusic(event){if(entryActive()||!autoPending||!ost.paused||event.target.closest?.("#musicPlayer"))return;if(event.type==="keydown"&&(event.key==="Escape"||event.ctrlKey||event.metaKey||event.altKey))return;void startMusic();}
document.addEventListener("click",activateMusic,true);
document.addEventListener("keydown",activateMusic,true);
toggle.addEventListener("click",()=>{if(!ost.paused){++attempt;autoPending=false;ost.removeAttribute("autoplay");ost.pause();syncMusic();}else{void startMusic();}});
ost.addEventListener("play",()=>{autoPending=false;syncMusic();});ost.addEventListener("pause",syncMusic);
volume.addEventListener("input",()=>{ost.volume=Number(volume.value)/100;value.textContent=volume.value;try{localStorage.setItem("yeonhwiVolume",volume.value);}catch{}});
document.addEventListener("royal-entry:music",e=>{
 if(e.detail===true){if(ost.paused)void startMusic();}
 else{++attempt;autoPending=false;ost.pause();syncMusic();}
});
syncMusic();
if(!entryActive())void startMusic();
})();
