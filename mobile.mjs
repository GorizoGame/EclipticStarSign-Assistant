// Mobile presentation only; preserve all calculation state and desktop layout.
const $=id=>document.getElementById(id);
const media=matchMedia('(max-width:760px)');
const sections=[...document.querySelectorAll('.workspace section')];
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
document.querySelector('header').after(actions);
const details=document.createElement('section');
const detailAnchor=document.createComment('result details');
$('message').before(detailAnchor);
const detailDialog=document.createElement('dialog');detailDialog.className='mobile-dialog';
const close=document.createElement('button');close.textContent='閉じる';close.onclick=()=>detailDialog.close();detailDialog.append(close,details);document.body.append(detailDialog);
const detailButton=document.createElement('button');detailButton.textContent='効果詳細';detailButton.onclick=()=>detailDialog.showModal();actions.append(detailButton);
const detailNodes=[$('message'),$('effects'),$('svg')];
function show(){
 const mobile=media.matches;
 dialogs.forEach(({section,anchor,dialog})=>{
  if(mobile){if(section.parentNode!==dialog)dialog.append(section);}
  else{if(dialog.open)dialog.close();anchor.after(section);}
 });
 if(mobile){details.append(...detailNodes);}else{if(detailDialog.open)detailDialog.close();detailAnchor.after(...detailNodes);}
 if(mobile&&$('boards').dataset.view==='all')document.querySelector('[data-view="final"]').click();
}
media.addEventListener('change',show);
show();
