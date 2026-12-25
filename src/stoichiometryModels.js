// Amounts in moles for 2H₂ + O₂ → 2H₂O with 2 mol of O₂ available.
export function waterReaction(hydrogen) {
  const batches=Math.min(hydrogen/2,2)
  return {water:2*batches,spareH:hydrogen-2*batches,spareO:2-batches}
}

// Coefficients for N₂ + H₂ → NH₃
export function ammoniaCounts([nitrogen,hydrogen,ammonia]) {
  const left=[2*nitrogen,2*hydrogen],right=[ammonia,3*ammonia]
  const balanced=left.every((count,i)=>count===right[i])
  return {left,right,balanced,simplest:balanced && nitrogen===1}
}

// Hundredths of a cm³ keep both subtractions and graduation marks exact.
export const trials=[[110,1355],[205,1495],[320,1575]]
export const titre=([start,end])=>end-start
export const saltConcentration=cm3=>0.0500/(cm3/1000)

// The interactive sample spans 0.25–2 mol of water (up to 6 mol of atoms).
// Work in thousandths of 10²³ to keep the quarter-mole increments exact.
export function particleCount(mol) {
  const thousandths=mol*6020
  return thousandths>=10000 ? thousandths/10000+' × 10²⁴' : thousandths/1000+' × 10²³'
}
