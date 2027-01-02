// Entries are in decreasing reactivity. Only the five specified metal/ion pairs
// belong in the aqueous displacement model. Iron here forms iron(II).
export const series = [
  ['K','Potassium'],['Na','Sodium'],['Ca','Calcium'],['Mg','Magnesium'],
  ['Al','Aluminium'],['C','Carbon'],['Zn','Zinc'],['Fe','Iron'],
  ['H','Hydrogen'],['Cu','Copper'],['Ag','Silver'],['Au','Gold']
]
export const pairs = [
  ['Mg','Mg²⁺'],['Zn','Zn²⁺'],['Fe','Fe²⁺'],['Cu','Cu²⁺'],['Ag','Ag⁺']
]
export function exchange(solid,solution){
  const [a,ionA]=pairs[solid]
  const [b,ionB]=pairs[solution]
  if(solid===solution)return {reason:'Both contain the same element. There is no net change.'}
  if(solid>solution)return {reason:a+' is below '+b+' in the series. It cannot displace '+b+'.'}
  const count=b==='Ag'?'2':''
  return {
    equation:a+' + '+count+ionB+' → '+ionA+' + '+count+b,
    reason:a+' loses two electrons. '+(count?'Two Ag⁺ ions each accept one.':ionB+' gains both.')+' A deposit of '+b+' forms.'
  }
}

export function corrosion(oxygen,water,coating,scratched){
  if(!oxygen||!water)return 'No rust. Iron needs both oxygen and water.'
  if(coating!=='Bare steel'&&!scratched)return 'No rust. The intact coating keeps water and oxygen away from steel.'
  if(coating==='Zinc')return 'Protected while connected zinc remains. Zinc loses electrons in place of iron.'
  return 'Rust develops. Water and oxygen can reach exposed iron.'
}
