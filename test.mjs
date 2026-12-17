import assert from 'node:assert/strict';import {calculate,defaults,combinations,statusLabel,canAssumeHit} from './rules.mjs';
const c=(cards,opts={})=>calculate({...defaults,cards,...opts});assert.equal(combinations().length,299);assert.equal(c([]).final.length,1);assert.equal(c([3]).main.length,7);assert.equal(c([3],{facing:1}).main.length,7);assert.equal(c([8],{distance:4}).final.length,1);assert.equal(c([2,8],{left:2,right:3}).basic.length,2);assert.equal(c([4,5]).final[0].heal,36);assert.equal(c([5,7]).p.regen,true);assert.equal(c([5,9]).p.defer,true);assert.equal(c([9]).p.bind,6);assert.equal(c([2,11]).extra.some(x=>x.d===null),true);assert.ok(c([],{y:7}).message);let count=0;for(const cards of combinations())for(let facing=0;facing<8;facing++){const r=c(cards,{facing});assert.ok(!r.message);assert.equal(new Set(r.final.map(x=>`${x.x},${x.y}`)).size,r.final.length);assert.ok(r.final.every(x=>x.x>=0&&x.y>=0&&x.x<8&&x.y<8&&(x.x!==3||x.y!==3)));assert.deepEqual(r.final,c([...cards].reverse(),{facing}).final);count++;}console.log(`${count} cases passed + targeted assertions`);

import {effectsFromAttack,tickEffects} from './effects.mjs';
assert.equal(c([3,4,11],{overrides:{4:2}}).final[0].power,18);
assert.equal(c([10,2],{overrides:{10:3}}).p.offsets.length,8);
assert.deepEqual(effectsFromAttack(c([5,7,9],{overrides:{7:2,9:3}}).p),[{kind:'regen',remaining:4},{kind:'defer',remaining:6}]);
let state={hp:5,maxHp:10,effects:[{kind:'poison',remaining:3},{kind:'regen',remaining:2},{kind:'bind',remaining:2},{kind:'defer',remaining:1},{kind:'defer',remaining:2}]};
state=tickEffects(state);assert.equal(state.hp,5);assert.equal(state.heal,0);assert.equal(state.effects.find(e=>e.kind==='regen').remaining,2);assert.equal(state.effects[0].remaining,3);assert.equal(state.bound,false);
state.effects.push({kind:'poison',remaining:2});state=tickEffects(state);assert.equal(state.hp,5);assert.equal(state.effects.find(e=>e.kind==='regen').remaining,2);assert.equal(state.bound,true);assert.equal(state.effects.find(e=>e.kind==='poison').remaining,3);
state=tickEffects(state);assert.equal(state.hp,4);assert.equal(state.damage,2);assert.equal(state.heal,1);
assert.equal(tickEffects({hp:1,maxHp:10,effects:[{kind:'poison',remaining:1},{kind:'regen',remaining:1}]}).hp,1);
assert.equal(tickEffects({hp:1,maxHp:10,effects:[{kind:'poison',remaining:1}]}).destroyed,true);

import {boostOverrides} from './boost.mjs';
assert.deepEqual(boostOverrides([],2),{});
assert.deepEqual(boostOverrides([2],2),{});
assert.deepEqual(boostOverrides([2,3],2),{2:3});
assert.deepEqual(boostOverrides([2,3,11],11),{11:2});
assert.deepEqual(boostOverrides([2,3],11),{});
assert.deepEqual(boostOverrides([2,3],null),{});
assert.equal(c([2,3,11],{overrides:boostOverrides([2,3,11],2)}).p.base,4);

// Newly applied regeneration is also stopped; expiry does not trigger retroactive healing.
let postponed={hp:5,maxHp:36,effects:[{kind:'defer',remaining:1},{kind:'regen',remaining:2}]};
postponed=tickEffects(postponed);assert.equal(postponed.hp,5);assert.equal(postponed.effects[0].remaining,2);assert.equal(postponed.deferred,false);
postponed=tickEffects(postponed);assert.equal(postponed.hp,6);assert.equal(postponed.effects[0].remaining,1);

// SPEC-05 2.3 / SPEC-07 3.2 boundary cases.
assert.equal(c([10],{y:7,offset:4}).status,'invalid');
assert.equal(c([8,10],{y:7,offset:2}).allowed.length,0);
const empty=c([2,7,11],{x:0,y:0,facing:1});
assert.equal(empty.status,'empty');assert.equal(empty.final.length,0);assert.equal(empty.extra.length,0);assert.equal(canAssumeHit(empty),false);
assert.equal(statusLabel(empty),'攻撃成立（有効マスなし）');
assert.equal(c([2],{x:0,y:3}).basic.length,1);
assert.equal(c([2,8],{x:1,left:2}).status,'invalid');
assert.equal(c([2,8,10],{offset:1,left:2,right:1}).basic.length,2);
assert.equal(c([10],{offset:-100}).status,'invalid');
assert.equal(canAssumeHit(c([])),true);
console.log('Boundary assertions passed');
