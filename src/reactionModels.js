// Illustrative data in cm³, recorded at 20 s intervals under common conditions.
export const runs=[[0,24,41,52,58,60,60],[0,48,59,60,60,60,60]]
export function interval(run,i){
  const readings=runs[run]
  const start=readings[i],end=readings[i+1]
  return {start,end,rate:(end-start)/20}
}
export function cubes(n){
  return {side:6/n,count:n**3,area:216*n}
}
export const salts=[
  {name:'Copper(II) sulfate',dry:'CuSO₄',water:5,colours:['Blue','White']},
  {name:'Cobalt(II) chloride',dry:'CoCl₂',water:6,colours:['Pink','Blue']}
]
// Counts before each equal interval, followed by the numbers changing within it.
export const exchanges=[[20,0,8,0],[12,8,5,2],[9,11,4,3],[8,12,3,3],[8,12,3,3]]
export const systems=[
  {equation:'2NO₂ ⇌ N₂O₄',left:2,right:1,exo:true},
  {equation:'N₂ + 3H₂ ⇌ 2NH₃',left:4,right:2,exo:true},
  {equation:'2SO₂ + O₂ ⇌ 2SO₃',left:3,right:2,exo:true},
  {equation:'H₂ + I₂ ⇌ 2HI',left:2,right:2,exo:true},
  {equation:'N₂O₄ ⇌ 2NO₂',left:1,right:2,exo:false}
]
export const disturbances=['Compress','Expand','Heat','Cool','Add reactant','Remove reactant','Add product','Remove product','Add catalyst']
export function shift({left,right,exo},index){
  if(index<2){
    const direction=Math.sign((left-right)*(index===0?1:-1))
    const reason=left===right?'The gas counts are equal.':(index===0?'Higher pressure favours fewer gas molecules.':'Lower pressure favours more gas molecules.')
    return [direction+1,left+' mol of gas on the left and '+right+' on the right. '+reason]
  }
  if(index<4)return [(index===2)!==exo?2:0,index===2?'Heating favours the direction that absorbs energy.':'Cooling favours the direction that releases energy.']
  if(index===8)return [1,'Both directions speed up. The equilibrium proportions stay the same.']
  return [[2,0,0,2][index-4],index%2?'The mixture replaces some of the substance removed.':'The mixture uses some of the substance added.']
}
export const oxidation=[
  ['Fe in Fe₂O₃',2,-6,0],['S in SO₄²⁻',1,-8,-2],['N in NH₄⁺',1,4,1],
  ['Mn in MnO₄⁻',1,-8,-1],['Cu in Cu₂O',2,-2,0],['O in O₂',2,0,0],['Cl in Cl⁻',1,0,-1]
]
export const numberOf=([,count,others,charge])=>(charge-others)/count
export const agents=[
  ['Zn + Cu²⁺ → Zn²⁺ + Cu','Zn','Cu²⁺','Zn goes from 0 to +2. Cu goes from +2 to 0.'],
  ['CuO + CO → Cu + CO₂','CO','CuO','Carbon goes from +2 to +4. Copper goes from +2 to 0.'],
  ['2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺','Sn²⁺','Fe³⁺','Tin goes from +2 to +4. Each iron goes from +3 to +2.']
]
