(()=> {
'use strict';
const supported=['ko','en','ja'];
const stored=()=>{try{return localStorage.getItem('yeonhwi-language')}catch{return null}};
const requested=new URLSearchParams(location.search).get('lang');
const detected=(navigator.languages||[navigator.language]).map(s=>String(s||'').split('-')[0]).find(s=>supported.includes(s));
const language=supported.includes(requested)?requested:supported.includes(stored())?stored():detected||'ko';
// The site's three built-in languages own translation. Browser translation
// should not wrap or repeatedly rewrite our dynamically rendered archive.
document.documentElement.lang=language;
document.documentElement.translate=false;
document.documentElement.classList.add('notranslate');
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
function skipElement(el){return excluded.has(el.tagName)||el.hasAttribute('data-language');}
function translateAttrs(el){
 if(skipElement(el))return;
 for(const a of attrs){const old=el.getAttribute(a);if(old!==null){const next=tr(old);if(next!==old)el.setAttribute(a,next)}}
}
function one(node){
 if(node.nodeType===3){if(node.parentElement&&!skipElement(node.parentElement)){const v=tr(node.nodeValue);if(v!==node.nodeValue)node.nodeValue=v}return}
 if(node.nodeType!==1&&node.nodeType!==11)return;
 if(node.nodeType===1){if(skipElement(node))return;translateAttrs(node)}
 for(const child of node.childNodes)one(child);
}
function watch(root){
 one(root);
 if(language==='ko')return;
 // Process a burst of DOM mutations once per frame rather than synchronously
 // rescanning a subtree on every attribute change or translated text update.
 const subtrees=new Set(),textNodes=new Set(),attrNodes=new Set();
 let frame=0;
 function flush(){
  frame=0;
  const trees=[...subtrees],texts=[...textNodes],elements=[...attrNodes];
  subtrees.clear();textNodes.clear();attrNodes.clear();
  for(const node of trees)if(node.isConnected)one(node);
  for(const node of texts)if(node.isConnected)one(node);
  for(const node of elements)if(node.isConnected)translateAttrs(node);
 }
 const observer=new MutationObserver(records=>{
  for(const rec of records){
   if(rec.type==='characterData')textNodes.add(rec.target);
   else if(rec.type==='attributes')attrNodes.add(rec.target);
   else for(const n of rec.addedNodes)subtrees.add(n);
  }
  if(!frame&&(subtrees.size||textNodes.size||attrNodes.size))frame=requestAnimationFrame(flush);
 });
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
