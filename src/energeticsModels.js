export const signed=n=>n<0?'−'+Math.abs(n):n>0?'+'+n:'0'

export function pathway(start,peak,end){
  return {delta:end-start,activation:peak-start,reverse:peak-end}
}
export const sketches=[
  {start:40,delta:50,activation:100},
  {start:110,delta:-70,activation:60}
]
export function checkSketch({start,delta,activation},peak,end,label){
  const actual=pathway(start,peak,end)
  if(actual.delta!==delta){
    if(Math.sign(actual.delta)!==Math.sign(delta))
      return delta<0?'Place products below the reactants for a negative ΔH.':'Place products above the reactants for a positive ΔH.'
    return 'The direction is right. Add the signed ΔH to the starting level to find the product height.'
  }
  if(actual.activation!==activation)return 'The products are correct. Measure the peak from the reactant level, then add the activation energy.'
  if(label!==1)return 'Both heights are right. Label the rise to the peak with the activation energy.'
  return 'Correct. The peak and both end levels match the data, and both arrows are labelled correctly.'
}
export const energies={'H–H':436,'Cl–Cl':243,'H–Cl':432,'O=O':498,'O–H':463,'C–H':413,'C=O':799,'N≡N':945,'N–H':391}
export const examples=[
  {name:'Hydrogen chloride',equation:'H₂(g) + Cl₂(g) → 2HCl(g)',broken:{'H–H':1,'Cl–Cl':1},formed:{'H–Cl':2}},
  {name:'Steam',equation:'2H₂(g) + O₂(g) → 2H₂O(g)',broken:{'H–H':2,'O=O':1},formed:{'O–H':4}},
  {name:'Methane combustion',equation:'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)',broken:{'C–H':4,'O=O':2},formed:{'C=O':2,'O–H':4}},
  {name:'Ammonia decomposition',equation:'2NH₃(g) → N₂(g) + 3H₂(g)',broken:{'N–H':6},formed:{'N≡N':1,'H–H':3}}
]
export const total=counts=>Object.entries(counts).reduce((s,[bond,n])=>s+n*energies[bond],0)
export function markTotals({broken,formed},values){
  const a=total(broken),b=total(formed)
  const checks=['Count each reactant bond, including the coefficients.','Count every bond in all the product molecules.','Subtract the released energy from the absorbed energy.']
  return [a,b,a-b].map((answer,i)=>{
    const input=values[i].trim().replace('−','-')
    if(!/^[+-]?\d+(?:\.\d+)?$/.test(input))return 'Enter a number without units.'
    const n=Number(input)
    if(n===answer)return 'Correct'
    if(i===2 && n===-answer)return 'Check the sign. Which transfer is larger?'
    if(i<2 && n<0)return 'Enter the size of this transfer as a positive value.'
    return checks[i]
  })
}
