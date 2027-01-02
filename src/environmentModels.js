// Integer inputs are the units used by the sliders. Examples are illustrative.
export const reagents=[
  {name:'Copper(II) sulfate',dry:'White',wet:'Blue'},
  {name:'Cobalt(II) chloride',dry:'Blue',wet:'Pink'}
]
export const steps=[
  ['Sedimentation','Dense suspended particles settle to the bottom as sludge.'],
  ['Filtration','A filter traps smaller suspended particles that have not settled.'],
  ['Activated carbon','Some dissolved molecules stick to the large carbon surface, reducing tastes and odours.'],
  ['Chlorination','A disinfectant kills many harmful microbes. Dissolved minerals can remain.']
]
export const salts=[
  ['Ammonium sulfate','(NH₄)₂SO₄',[2,0,0]],
  ['Potassium nitrate','KNO₃',[1,0,1]],
  ['Ammonium nitrate','NH₄NO₃',[2,0,0]],
  ['Potassium dihydrogen phosphate','KH₂PO₄',[0,1,1]]
]
export function airVolumes(volume){
  return [78,21,1].map(percent=>volume*percent/100)
}
export const reactions=[
  ['2CH₄ + 4O₂ → 2CO₂ + 4H₂O','Carbon dioxide forms in complete combustion.'],
  ['2CH₄ + 3O₂ → 2CO + 4H₂O','One fewer oxygen molecule. The carbon product here is toxic carbon monoxide.'],
  ['2CH₄ + 2O₂ → 2C + 4H₂O','In this example the carbon remains as solid particles.']
]
export function scrub(initial,percent){
  const captured=initial*percent/100
  return {captured,released:initial-captured}
}
export function balance(reflected,emitted){
  const absorbed=100-reflected
  const net=absorbed-emitted
  return {absorbed,net,trend:net>0?'Energy increases':net<0?'Energy decreases':'In balance'}
}
export function leaf(glucose){
  const carbon=6*glucose
  return {co2:carbon,water:carbon,oxygen:carbon,atoms:[carbon,12*glucose,18*glucose]}
}
