// SPEC-03,05,06,07 snapshot 2026-12-16. Specification baseline: 446b82917d3129a3b4167b58f0ded115c85b0c57.
export const signs=['おひつじ座','おうし座','ふたご座','かに座','しし座','おとめ座','てんびん座','さそり座','いて座','やぎ座','みずがめ座','うお座'];
export const D=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]], arrows=['↑','↗','→','↘','↓','↙','←','↖'];
export const defaults={size:8,x:3,y:3,facing:0,offset:0,distance:1,left:1,right:1,cards:[]};
export function parameters(cards, overrides={}){if(cards.length>3||new Set(cards).size!==cards.length||cards.some(c=>!Number.isInteger(c)||c<0||c>11))throw Error('星座選択が無効');const n=cards.length,k=4-n,h=i=>cards.includes(i);for(const [i,v] of Object.entries(overrides))if(!cards.includes(Number(i))||!Number.isInteger(v)||v<1||v>3)throw Error('検証用強度が無効');const level=i=>h(i)?(overrides[i]??k):0;return {strength:['なし','強','中','弱'][n],max:1+level(8),offsets:h(10)?(level(10)===3?[-3,-2,-1,0,1,2,3,4]:level(10)===2?[-2,-1,0,1,2]:[-1,0,1]):[0],move:1+level(1),knock:level(0),base:h(2)?2*level(2):6,expand:level(3),bonus:level(11),mult:1+level(4),heal:level(5),absorb:2*level(6),poison:2*level(7),bind:2*level(9),regen:h(5)&&h(7),defer:h(5)&&h(9)};}
const key=(x,y)=>`${x},${y}`; const mod=d=>(d+8)%8;
export function calculate(s){const p=parameters(s.cards,s.overrides),inside=(x,y)=>x>=0&&y>=0&&x<s.size&&y<s.size,valid=(x,y)=>inside(x,y)&&(x!==s.x||y!==s.y),at=(d,r)=>({x:s.x+D[d][0]*r,y:s.y+D[d][1]*r,d}); const allowed=[],basic=new Map(),main=new Map(),extra=new Map(); const add=(map,c)=>{if(!valid(c.x,c.y))return;const k=key(c.x,c.y),old=map.get(k);map.set(k,{...c,d:old&&old.d!==c.d?null:c.d});};
if(!inside(s.x,s.y)||![s.x,s.y,s.size,s.facing,s.offset,s.distance,s.left,s.right].every(Number.isInteger)||s.facing<0||s.facing>7)throw Error('入力が無効');
const fail=message=>({p,allowed,basic:[],main:[],extra:[],final:[],status:'invalid',message});
const forward=at(s.facing,1);
if(!valid(forward.x,forward.y))return fail('星座効果適用前の基本攻撃が不成立');
for(const o of p.offsets)for(let r=1;r<=p.max;r++){const c=at(mod(s.facing+o),r);if(valid(c.x,c.y))allowed.push(c);}
if(!p.offsets.includes(s.offset))return fail('最初の攻撃指定が無効');
const d=mod(s.facing+s.offset),target=at(d,s.distance);
if(!p.offsets.includes(s.offset)||s.distance<1||s.distance>p.max||!valid(target.x,target.y))return fail('最初の攻撃指定が無効');
if(s.cards.includes(2)){for(const [side,r] of [[-2,s.left],[2,s.right]]){const sd=mod(d+side);const near=at(sd,1);if(!valid(near.x,near.y))continue;const c=at(sd,r);if(r<1||r>p.max||!valid(c.x,c.y))return fail('左右の攻撃距離が無効');add(basic,c);}}else add(basic,target);
for(const c of basic.values()){add(main,c);const [dx,dy]=D[mod(c.d+2)];for(let i=-p.expand;i<=p.expand;i++)add(main,{x:c.x+dx*i,y:c.y+dy*i,d:c.d});}
if(p.bonus)for(const c of main.values()){const r=p.bonus===3?2:1;for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++){if(p.bonus===1&&Math.abs(dx)+Math.abs(dy)>1)continue;const x=c.x+dx,y=c.y+dy;if(!main.has(key(x,y)))add(extra,{x,y,d:c.d});}}
const final=[...Array.from(main.values(),c=>({...c,kind:'main',power:p.base*p.mult})),...Array.from(extra.values(),c=>({...c,kind:'extra',power:p.bonus*p.mult}))].map(c=>({...c,damage:p.heal?0:c.power,heal:p.heal*c.power}));return {p,allowed,basic:[...basic.values()],main:[...main.values()],extra:[...extra.values()],final,target,status:final.length?'valid':'empty'};}
export const statusLabel=r=>({invalid:'攻撃不成立',empty:'攻撃成立（有効マスなし）',valid:'攻撃成立（有効マスあり）'}[r.status]);
export const canAssumeHit=r=>r.status==='valid';
export function combinations(){const out=[[]];function walk(a,start){if(a.length===3)return;for(let i=start;i<12;i++){const b=[...a,i];out.push(b);walk(b,i+1);}}walk([],0);return out;}
