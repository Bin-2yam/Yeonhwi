(()=>{
const ost=document.getElementById("ost"),toggle=document.getElementById("musicToggle"),symbol=document.getElementById("musicSymbol"),status=document.getElementById("musicStatus"),volume=document.getElementById("musicVolume"),value=document.getElementById("musicVolumeValue");
ost.volume=Number(volume.value)/100;
let savedVolume;try{savedVolume=localStorage.getItem("yeonhwiVolume");}catch{}
if(savedVolume!==null&&savedVolume!==undefined&&/^\d+$/.test(savedVolume)){volume.value=String(Math.max(0,Math.min(100,Number(savedVolume))));ost.volume=Number(volume.value)/100;value.textContent=volume.value;}
let autoPending=window.royalEntryMusicChoice!==false, attempt=0;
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
window.realmMusicReady=true;
syncMusic();
if(!entryActive()&&window.royalEntryMusicChoice!==false&&ost.paused)void startMusic();

})();
