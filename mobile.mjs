// Mobile presentation only; preserve all calculation state and desktop layout.
const $=id=>document.getElementById(id);
const media=matchMedia('(max-width:760px)');
const sections=[...document.querySelectorAll('.workspace section')];
const nav=$('mobile-page');
['星座選択','結果盤面'].forEach((name,i)=>nav.add(new Option(name,i)));
let page=0;
const panels=[sections[1],sections[2],sections[4],sections[5]];
const labels=['星座強化','攻撃条件','一括検証','継続効果'];
const dialogs=panels.map((section,i)=>{
 const anchor=document.createComment('desktop section');
 section.before(anchor);
 const dialog=document.createElement('dialog');
 dialog.className='mobile-dialog';
 const close=document.createElement('button');
 close.textContent='閉じる';close.onclick=()=>dialog.close();
 dialog.append(close);document.body.append(dialog);
 return {section,anchor,dialog};
});
const actions=document.createElement('div');actions.id='mobile-actions';
const buttons=labels.map((label,i)=>{
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>dialogs[i].dialog.showModal();actions.append(b);return b;
});
$('mobile-nav').after(actions);
function show(){
 const mobile=media.matches;
 dialogs.forEach(({section,anchor,dialog})=>{
  if(mobile){if(section.parentNode!==dialog)dialog.append(section);}
  else{if(dialog.open)dialog.close();anchor.after(section);}
 });
 sections[0].hidden=mobile&&page!==0;
 sections[3].hidden=mobile&&page!==1;
 buttons.forEach((b,i)=>b.hidden=mobile&&(page===0?i!==0:i===0));
 nav.value=page;
 $('mobile-prev').disabled=page===0;
 $('mobile-next').disabled=page===1;
 if(mobile&&$('boards').dataset.view==='all')document.querySelector('[data-view="final"]').click();
}
nav.onchange=()=>{page=Number(nav.value);show();};
$('mobile-prev').onclick=()=>{page=0;show();};
$('mobile-next').onclick=()=>{page=1;show();};
media.addEventListener('change',show);
show();
