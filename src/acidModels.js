// Approximate school colour chart. Indicator papers and formulations vary.
const chart=['Crimson','Red','Red','Orange red','Orange','Yellow','Yellow green','Green','Blue green','Blue','Blue','Indigo','Violet','Purple','Purple']
export const colours={
  Crimson:'#a91937',Red:'#dc3040','Orange red':'#f15321',Orange:'#f58b1d',Yellow:'#ffdb32',
  'Yellow green':'#acc83c',Green:'#2f9a4a','Blue green':'#188f91',Blue:'#2066d7',
  Indigo:'#494bb5',Violet:'#7845b8',Purple:'#842b97',Colourless:'#ffffff',
  'Pale blue':'#a4cdf2','Red purple':'#ad356f','Blue purple':'#62479d'
}
const methyl=p=>p<3.1?'Red':p>4.4?'Yellow':'Orange'
export function indicators(p){
  return [chart[p],p<5?'Red':p<6?'Red purple':p<8?'Purple':p<9?'Blue purple':'Blue',
    methyl(p),p<=9?'Colourless':p>=11?'Blue':'Pale blue']
}
// 20.00 cm³ of 0.100 mol/dm³ NaOH and 0.100 mol/dm³ HCl at 25 °C.
// Store volume in hundredths of a cm³ so individual drops add exactly.
export function titrate(dose){
  const excess=0.1*Math.abs(2000-dose)/(2000+dose)
  const pH=dose===2000?7:dose<2000?14+Math.log10(excess):-Math.log10(excess)
  return {pH,shade:methyl(pH),reading:((135+dose)/100).toFixed(2),volume:(dose/100).toFixed(2)}
}
export function neutralise(h,oh){
  return {acid:Math.max(0,h-oh),alkali:Math.max(0,oh-h),water:Math.min(h,oh)}
}
export const oxideCases=[
  ['CO₂','Acidic'],['SO₂','Acidic'],['CuO','Basic'],['CaO','Basic'],['Al₂O₃','Amphoteric'],['ZnO','Amphoteric']
]
export const compounds=[
  ['Na₂CO₃','Sodium carbonate','Soluble','Sodium salts are soluble.'],
  ['CaCO₃','Calcium carbonate','Insoluble','Most carbonates are insoluble. Calcium is outside the exceptions.'],
  ['(NH₄)₂CO₃','Ammonium carbonate','Soluble','Ammonium salts are soluble.'],
  ['AgNO₃','Silver nitrate','Soluble','Nitrates are soluble.'],
  ['AgCl','Silver chloride','Insoluble','Silver is a chloride exception.'],
  ['PbCl₂','Lead(II) chloride','Insoluble','Lead(II) chloride is a chloride exception in cold water.'],
  ['CaCl₂','Calcium chloride','Soluble','Calcium is outside the chloride exceptions.'],
  ['CuSO₄','Copper(II) sulfate','Soluble','Copper(II) is outside the sulfate exceptions.'],
  ['BaSO₄','Barium sulfate','Insoluble','Barium is a sulfate exception.'],
  ['CaSO₄','Calcium sulfate','Sparingly soluble','Calcium is a sulfate exception.'],
  ['PbSO₄','Lead(II) sulfate','Insoluble','Lead(II) is a sulfate exception.'],
  ['KOH','Potassium hydroxide','Soluble','Potassium hydroxide is an alkali.'],
  ['Ca(OH)₂','Calcium hydroxide','Sparingly soluble','Calcium hydroxide dissolves partly. Its solution is limewater.'],
  ['Cu(OH)₂','Copper(II) hydroxide','Insoluble','Most metal hydroxides are insoluble.']
]
export const routes=[
  ['CuO','Copper(II) oxide','No gas','Black oxide','CuSO₄','Copper(II) sulfate'],
  ['Zn','Zinc','Hydrogen','Grey metal','ZnSO₄','Zinc sulfate'],
  ['ZnCO₃','Zinc carbonate','Carbon dioxide','White carbonate','ZnSO₄','Zinc sulfate']
]
export function excess(portions){
  const salt=Math.min(3,portions)
  return {salt,solid:portions-salt,acid:3-salt}
}
export const pairs=[
  ['CaCl₂ + Na₂CO₃','CaCO₃','Ca²⁺ + CO₃²⁻','Na⁺ and Cl⁻'],
  ['AgNO₃ + NaCl','AgCl','Ag⁺ + Cl⁻','Na⁺ and NO₃⁻'],
  ['BaCl₂ + Na₂SO₄','BaSO₄','Ba²⁺ + SO₄²⁻','Na⁺ and Cl⁻'],
  ['KCl + NaNO₃','','','K⁺, Cl⁻, Na⁺ and NO₃⁻']
]
