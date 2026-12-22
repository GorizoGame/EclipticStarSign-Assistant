// Mobile presentation only; game state remains in ui.mjs.
const $=id=>document.getElementById(id);
const media=matchMedia('(max-width:760px)');
const sections=[...document.querySelectorAll('.workspace section')];
const names=['星座カード','星座強化','攻撃条件','攻撃範囲','一括検証','継続効果'];
const select=$('mobile-page');
names.forEach((name,i)=>select.add(new Option(name,i)));
let page=0,cardPage=0;
function cards(){
 const buttons=[...$('cards').children];
 const count=innerHeight<340?4:6;
 const total=Math.max(1,Math.ceil(buttons.length/count));
 cardPage=Math.min(cardPage,total-1);
 buttons.forEach((b,i)=>b.hidden=media.matches&&(i<cardPage*count||i>=(cardPage+1)*count));
 $('card-count').textContent=(cardPage+1)+' / '+total;
 $('card-prev').disabled=cardPage===0;
 $('card-next').disabled=cardPage>=total-1;
}
function show(){
 sections.forEach((s,i)=>s.hidden=media.matches&&i!==page);
 select.value=page;
 $('mobile-prev').disabled=page===0;
 $('mobile-next').disabled=page===names.length-1;
 if(media.matches&&$('boards').dataset.view==='all')document.querySelector('[data-view="final"]').click();
 cards();
}
select.onchange=()=>{page=Number(select.value);show();};
$('mobile-prev').onclick=()=>{page=Math.max(0,page-1);show();};
$('mobile-next').onclick=()=>{page=Math.min(names.length-1,page+1);show();};
$('card-prev').onclick=()=>{cardPage--;cards();};
$('card-next').onclick=()=>{cardPage++;cards();};
new MutationObserver(cards).observe($('cards'),{childList:true});
media.addEventListener('change',show);
addEventListener('resize',show);
show();
