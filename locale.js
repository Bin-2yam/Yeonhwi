(()=> {
'use strict';
const supported=['ko','en','ja'];
const stored=()=>{try{return localStorage.getItem('yeonhwi-language')}catch{return null}};
const requested=new URLSearchParams(location.search).get('lang');
const detected=(navigator.languages||[navigator.language]).map(s=>String(s||'').split('-')[0]).find(s=>supported.includes(s));
const language=supported.includes(requested)?requested:supported.includes(stored())?stored():detected||'ko';
document.documentElement.lang=language;
const dict=window.realmTranslations?.[language]||{};
const keys=Object.keys(dict).filter(s=>/[가-힣]/.test(s)).sort((a,b)=>b.length-a.length);
const re=keys.length?new RegExp(keys.map(s=>s.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')).join('|'),'g'):null;
const tr=s=>language==='ko'||typeof s!=='string'||!/[가-힣]/.test(s)?s:Object.hasOwn(dict,s)?dict[s]:re?s.replace(re,m=>dict[m]):s;
window.realmLanguage=language;window.realmT=tr;
function deep(o){if(Array.isArray(o))for(let i=0;i<o.length;i++){if(typeof o[i]==='string')o[i]=tr(o[i]);else if(o[i]&&typeof o[i]==='object')deep(o[i])}else if(o&&typeof o==='object')for(const k of Object.keys(o)){if(typeof o[k]==='string')o[k]=tr(o[k]);else if(o[k]&&typeof o[k]==='object')deep(o[k]);}}
if(language!=='ko'){
 const c=window.content,h=window.houseArchive,g=window.gazetteer;
 [c.people,c.overview,c.episodes,c.gov.governmentOffices,h.main,h.minor,g].forEach(deep);
}
const attrs=['aria-label','title','alt','placeholder'];
const excluded=new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','OPTION']);
function one(node){if(node.nodeType===3){if(node.parentElement&&!excluded.has(node.parentElement.tagName)&&!node.parentElement.hasAttribute('data-language')){const v=tr(node.nodeValue);if(v!==node.nodeValue)node.nodeValue=v}return}
 if(node.nodeType!==1&&node.nodeType!==11)return;
 if(node.nodeType===1){if(excluded.has(node.tagName)||node.hasAttribute('data-language'))return;for(const a of attrs){const old=node.getAttribute(a);if(old!==null){const next=tr(old);if(next!==old)node.setAttribute(a,next)}}}
 for(const child of node.childNodes)one(child);
}
function watch(root){
 one(root);
 if(language==='ko')return;
 const observer=new MutationObserver(records=>{for(const rec of records){if(rec.type==='characterData'||rec.type==='attributes')one(rec.target);else for(const n of rec.addedNodes)one(n)}});
 observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
}
function makeSelect(inGate){
 const group=document.createElement('div');group.className=inGate?'gate-language':'site-language';group.setAttribute('role','group');group.setAttribute('aria-label',language==='ko'?'언어 선택':language==='ja'?'言語を選択':'Select language');
 for(const [id,label] of [['ko','한국어'],['en','ENGLISH'],['ja','日本語']]){
  const button=document.createElement('button');button.type='button';button.lang=id;button.textContent=label;button.setAttribute('aria-pressed',String(language===id));button.setAttribute('aria-label',label);button.dataset.language=id;
  button.addEventListener('click',()=>{
   if(id===language)return;
   try{localStorage.setItem('yeonhwi-language',id);sessionStorage.setItem('yeonhwi-language-skip-gate',document.documentElement.classList.contains('royal-entry-active')?'0':'1')}catch{}
   const url=new URL(location.href);url.searchParams.set('lang',id);location.replace(url.toString());
  });
  group.append(button);
 }
 return group;
}
const header=document.querySelector('header.top');if(header)header.append(makeSelect(false));
const gate=document.getElementById('royalGateHost');
function attachGate(){if(!gate?.isConnected||!gate.shadowRoot)return;const stage=gate.shadowRoot.getElementById('stage');if(!stage||stage.querySelector('.gate-language'))return;stage.append(makeSelect(true));watch(gate.shadowRoot)}
watch(document.documentElement);
attachGate();document.addEventListener('DOMContentLoaded',attachGate,{once:true});
})();
