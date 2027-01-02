/* Yeonhwi: 34 places, four cinematic architectural studies each. */
(()=>{
'use strict';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang=(ko,en,ja)=>window.realmLanguage==='en'?en:window.realmLanguage==='ja'?ja:ko;
const G=window.gazetteer;
const dir='dream-atlas/';
const titles=[
 ['몽환의 여명','Dreamlike light','幻想の光'],
 ['별빛 아래','Starlit evening','星夜の景'],
 ['계절과 조감','Seasonal viewpoint','季節の俯瞰'],
 ['내부 전경','Interior view','内部の景']
];
const special={
 0:{3:['겨울 설경','Winter snow','冬の雪景色']},
 3:{3:['누각의 회랑','Pavilion veranda','楼閣の回廊']},
 5:{3:['겨울의 회랑','Winter veranda','冬の回廊']},
 7:{1:['빗속의 어찬당','Rainy courtyard','雨の庭']},
 16:{3:['문루에서 본 궁궐','View through the gate','門楼からの眺め']},
 27:{0:['별빛 관측대','Starlit observatory','星夜の観測台'],1:['여명의 관측대','Observatory at dawn','夜明けの観測台']}
};
const caption=(i,j)=>special[i]?.[j]||titles[j];
window.atlasAgencyIds=Array.from({length:G.places.length},(_,i)=>i);
// Intentionally vary card covers so the record index is not one repeated dawn palette.
const cover=[0,1,0,1,0,2,1,1,0,0,2,0,0,1,2,1,2,0,2,0,0,0,1,0,0,1,0,0,0,1,2,1,2,2];
window.dreamAtlasAsset=(i,j=0)=>dir+'place-'+i+'-'+j+'.webp';
window.dreamAtlasCover=i=>window.dreamAtlasAsset(i,cover[i]??0);
window.dreamAtlasTitle=(i,j)=>escape(G.places[i][0]+' · '+lang(...caption(i,j)));
window.atlasAgencyGallery=i=>{
 const cards=titles.map((t,j)=>{
 const asset=window.dreamAtlasAsset(i,j),title=window.dreamAtlasTitle(i,j);
 return '<button type="button" class="atlas-photo dream-photo" data-image="'+asset+'" data-title="'+title+'" aria-label="'+title+'"><img src="assets/'+asset+'" alt="'+title+'" width="768" height="512" loading="'+(j===0?'eager':'lazy')+'" decoding="async"><span>'+escape(lang(...caption(i,j)))+'<b aria-hidden="true">↗</b></span></button>';
 }).join('');
 return '<section class="atlas-gallery dream-gallery"><div class="atlas-subhead"><h3>'+lang('건축 화보','Architectural gallery','建築図録')+'</h3><span>'+lang('사진 4장','4 photographs','写真4枚')+'</span></div><div class="atlas-gallery-grid">'+cards+'</div></section>';
};
const css=document.createElement('style');css.id='dream-architecture-gallery-style';css.textContent=`
.gaz-art.dream-thumb{position:relative;aspect-ratio:3/2;overflow:hidden;background:#131c27}
.gaz-art.dream-thumb>img{width:100%;height:100%;display:block;object-fit:cover;object-position:center;transition:transform .35s ease}
a:hover>.gaz-art.dream-thumb>img{transform:scale(1.025)}
.dream-gallery .atlas-gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.dream-gallery .dream-photo{min-width:0}
.dream-gallery .dream-photo>img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;display:block}
.dream-gallery .dream-photo>span{min-height:42px;padding:9px 12px}
@media(max-width:620px){.dream-gallery .atlas-gallery-grid{grid-template-columns:minmax(0,1fr);gap:10px}.dream-gallery .dream-photo>span{min-height:44px}}
@media(prefers-reduced-motion:reduce){.gaz-art.dream-thumb>img,.dream-gallery .dream-photo>img{transition:none}}
`;document.head.append(css);
})();
