// SPEC-07 6.2–7.4: single-piece verification.
export function effectsFromAttack(p){return [...(p.poison?[{kind:p.regen?'regen':'poison',remaining:p.poison}]:[]),...(p.bind?[{kind:p.defer?'defer':'bind',remaining:p.bind}]:[])];}
export function effectState(effects){const deferred=effects.some(e=>e.kind==='defer'&&e.remaining>0);return {deferred,bound:!deferred&&effects.some(e=>e.kind==='bind'&&e.remaining>0)};}
export function isEffectStopped(effect, deferred){return deferred && effect.kind !== 'defer';}
export function tickEffects({hp,maxHp,effects}) {
 if(!Number.isInteger(hp)||!Number.isInteger(maxHp)||hp<1||hp>maxHp||effects.some(e=>!['poison','regen','bind','defer'].includes(e.kind)||!Number.isInteger(e.remaining)||e.remaining<1))throw Error('継続効果入力が無効');
 const {deferred}=effectState(effects),stopped=e=>isEffectStopped(e,deferred);
 const damage=effects.filter(e=>e.kind==='poison'&&!stopped(e)).length,heal=effects.filter(e=>e.kind==='regen'&&!stopped(e)).length;
 const nextHp=Math.max(0,Math.min(maxHp,hp+heal-damage));
 const next=nextHp===0?[]:effects.map(e=>({...e,remaining:e.remaining-(stopped(e)?0:1)})).filter(e=>e.remaining>0);
 return {hp:nextHp,maxHp,effects:next,damage,heal,destroyed:nextHp===0,...effectState(next)};
}
