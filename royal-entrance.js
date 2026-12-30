(() => {
"use strict";
const root=document.documentElement,host=document.getElementById("royalGateHost");
if(!host||!root.classList.contains("royal-entry-active")){host?.remove();return;}
let shadow=host.shadowRoot;
if(!shadow){
 const template=host.querySelector("template");
 if(!template){root.classList.remove("royal-entry-active");host.remove();return;}
 shadow=host.attachShadow({mode:"open"});
 shadow.append(template.content.cloneNode(true));template.remove();
}
const $=id=>shadow.getElementById(id);
const stage=$("stage"),scene=$("gateScene"),invitation=$("invitation"),sound=$("sound"),fx=$("doorFx"),ost=document.getElementById("ost"),volume=document.getElementById("musicVolume");
const reduce=matchMedia("(prefers-reduced-motion:reduce)");
let phase="closed",enabled=true,started=false,timers=[],swellFrame=0;
const blocked=[...document.querySelectorAll("body > header,body > main,body > footer,body > .music-player")].map(el=>[el,el.inert]);
blocked.forEach(([el])=>{el.inert=true;});
function resize(){scene.style.setProperty("--perspective",Math.round(scene.getBoundingClientRect().width*.89)+"px");}

const targetVolume=()=>Math.max(0,Math.min(1,Number(volume?.value??45)/100));
function updateSound(){
 sound.setAttribute("aria-pressed",String(started&&enabled));
 sound.querySelector("span").textContent=started&&enabled?"음악 끄기":"음악 켜기";
}
function safePlay(audio){if(!audio)return;try{Promise.resolve(audio.play()).catch(()=>{});}catch{}}
function setMusic(on){
 window.royalEntryMusicChoice=on;
 // A genuine touch can occur before the site's later music script loads.
 if(window.realmMusicReady)document.dispatchEvent(new CustomEvent("royal-entry:music",{detail:on}));
 else if(on)safePlay(ost);else{try{ost?.pause();}catch{}}
}
function finish(){
 if(phase==="complete")return;
 phase="complete";
 timers.forEach(clearTimeout);cancelAnimationFrame(swellFrame);
 try{fx?.pause();}catch{}
 try{if(ost)ost.volume=targetVolume();}catch{}
 root.classList.remove("royal-entry-active","royal-entry-revealing","royal-entry-title-in");
 root.classList.add("royal-entry-complete");
 blocked.forEach(([el,inert])=>{el.inert=inert;});
 host.remove();
 document.dispatchEvent(new Event("royal-entry:complete"));
 window.removeEventListener("resize",resize);
 window.removeEventListener("hashchange",onHash);
 if(!location.hash||location.hash==="#intro"||location.hash==="#home")document.querySelector(".hero-copy .primary")?.focus({preventScroll:true});
}
function enter(immediate=false){
 if(phase!=="closed")return;
 phase="opening";started=true;updateSound();
 invitation.inert=true;
 // Install the escape timer before optional audio or expensive animation setup.
 timers.push(setTimeout(finish,8500));
 try{
  if(enabled){
   if(ost)ost.volume=targetVolume()*(immediate||reduce.matches?1:.31);
   setMusic(true);
   if(!immediate&&!reduce.matches&&fx){try{fx.currentTime=0;}catch{}safePlay(fx);}
  }else setMusic(false);
 }catch{}
 if(immediate||reduce.matches){finish();return;}
 stage.classList.add("traversing");
 const t0=performance.now();
 function swell(now){
   if(phase!=="opening")return;
   try{if(enabled&&ost)ost.volume=targetVolume()*(.31+.69*Math.max(0,Math.min(1,(now-t0-2300)/3600)));}catch{}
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
function activate(button,action){
 button.addEventListener("click",action);
 // Retain native keyboard clicks and handle touch directly on devices that
 // suppress a synthetic click after an animated or composited layer changes.
 if(window.PointerEvent)button.addEventListener("pointerup",e=>{if(e.pointerType==="touch"&&e.isPrimary){e.preventDefault();action();}});
 else button.addEventListener("touchend",e=>{if(e.changedTouches.length===1){e.preventDefault();action();}},{passive:false});
}
activate($("enter"),()=>enter());
activate($("skip"),()=>phase==="closed"?enter(true):finish());
window.addEventListener("resize",resize);window.addEventListener("hashchange",onHash);
window.royalEntryReady=true;
try{window.scrollTo(0,0);}catch{}
try{if(fx)fx.volume=.76;}catch{}
try{resize();}catch{}
})();
