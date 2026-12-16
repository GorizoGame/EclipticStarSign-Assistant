// Verification only; SPEC-08 strength adjustment only; re-action and point consumption are outside this tool.
export function boostOverrides(cards,target){
 return cards.length>=2&&cards.length<=3&&cards.includes(target)?{[target]:5-cards.length}:{};
}
