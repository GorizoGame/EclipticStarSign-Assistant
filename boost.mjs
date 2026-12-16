// Verification only; SPEC-08 usage conditions are not defined here.
export function boostOverrides(cards,target){
 return cards.length>=2&&cards.length<=3&&cards.includes(target)?{[target]:5-cards.length}:{};
}
