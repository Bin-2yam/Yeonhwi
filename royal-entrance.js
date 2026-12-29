(() => {
"use strict";
const root=document.documentElement,host=document.getElementById("royalGateHost");
if(!host||!root.classList.contains("royal-entry-active")){host?.remove();return;}
let shadow=host.shadowRoot;
if(!shadow){
 const template=host.querySelector("template");
 if(!template){root.classList.remove("royal-entry-active");return;}
 shadow=host.attachShadow({mode:"open"});
 shadow.append(template.content.cloneNode(true));template.remove();
}
const $=id=>shadow.getElementById(id);
const stage=$("stage"),scene=$("gateScene"),invitation=$("invitation"),sound=$("sound"),fx=$("doorFx"),ost=document.getElementById("ost"),volume=document.getElementById("musicVolume");
const reduce=matchMedia("(prefers-reduced-motion:reduce)");
let phase="closed",enabled=true,started=false,timers=[],swellFrame=0;
const blocked=[...document.querySelectorAll("body > header,body > main,body > footer,body > .music-player")].map(el=>[el,el.inert]);
blocked.forEach(([el])=>{el.inert=true;});
window.royalEntryReady=true;
window.scrollTo({top:0,behavior:"instant"});
function resize(){scene.style.setProperty("--perspective",Math.round(scene.getBoundingClientRect().width*.89)+"px");}
if(fx)fx.volume=.76;
const targetVolume=()=>Math.max(0,Math.min(1,Number(volume?.value??45)/100));
function updateSound(){
 sound.setAttribute("aria-pressed",String(started&&enabled));
 sound.querySelector("span").textContent=started&&enabled?"음악 끄기":"음악 켜기";
}
function setMusic(on){document.dispatchEvent(new CustomEvent("royal-entry:music",{detail:on}));}
function finish(){
 if(phase==="complete")return;
 phase="complete";
 timers.forEach(clearTimeout);cancelAnimationFrame(swellFrame);
 if(fx)fx.pause();
 if(ost)ost.volume=targetVolume();
 root.classList.remove("royal-entry-active","royal-entry-revealing","royal-entry-title-in");
 root.classList.add("royal-entry-complete");
 blocked.forEach(([el,inert])=>{el.inert=inert;});
 host.remove();
 window.removeEventListener("resize",resize);
 window.removeEventListener("hashchange",onHash);
 if(!location.hash||location.hash==="#intro"||location.hash==="#home")document.querySelector(".hero-copy .primary")?.focus({preventScroll:true});
}
function enter(immediate=false){
 if(phase!=="closed")return;
 phase="opening";started=true;updateSound();
 invitation.inert=true;
 if(enabled){
  if(ost)ost.volume=targetVolume()*(immediate||reduce.matches?1:.31);
  setMusic(true);
  if(!immediate&&!reduce.matches&&fx){fx.currentTime=0;fx.play().catch(()=>{});}
 }else setMusic(false);
 if(immediate||reduce.matches){finish();return;}
 stage.classList.add("traversing");
 const t0=performance.now();
 function swell(now){
   if(phase!=="opening")return;
   if(enabled&&ost)ost.volume=targetVolume()*(.31+.69*Math.max(0,Math.min(1,(now-t0-2300)/3600)));
   if(now-t0<5900)swellFrame=requestAnimationFrame(swell);
 }
 swellFrame=requestAnimationFrame(swell);
 // The archive becomes visible ONLY under the already opaque loading screen.
 timers.push(setTimeout(()=>{stage.classList.add("reveal-site");root.classList.add("royal-entry-revealing");},4480));
 timers.push(setTimeout(()=>root.classList.add("royal-entry-title-in"),6400));
 timers.push(setTimeout(finish,8000));
}
function onHash(){if(location.hash&&location.hash!=="#intro"&&location.hash!=="#home")finish();}
sound.addEventListener("click",()=>{
 if(started&&enabled){enabled=false;setMusic(false);if(fx)fx.pause();}
 else{enabled=true;started=true;if(ost&&phase==="closed")ost.volume=targetVolume();setMusic(true);}
 updateSound();
});
$("enter").addEventListener("click",()=>enter());
$("skip").addEventListener("click",()=>phase==="closed"?enter(true):finish());
window.addEventListener("resize",resize);window.addEventListener("hashchange",onHash);
resize();
})();
