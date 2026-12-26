// Half-equation choices show the charge on the reacting ion(s) before electrons.
export const reactions=[
  {label:'Copper deposition',left:'Cu²⁺',right:'Cu',charge:2},
  {label:'Lead deposition',left:'Pb²⁺',right:'Pb',charge:2},
  {label:'Chlorine formation',left:'2Cl⁻',right:'Cl₂',charge:-2},
  {label:'Aluminium deposition',left:'Al³⁺',right:'Al',charge:3},
  {label:'Iodine formation',left:'2I⁻',right:'I₂',charge:-2},
  {label:'Silver deposition',left:'Ag⁺',right:'Ag',charge:1}
]
export function transfer({charge},side,n){
  const left=charge-(side==='left'?n:0)
  const right=side==='right'?-n:0
  return {left,right,balanced:left===right}
}
export const melts=[
  ['PbBr₂','Pb','Br₂','Silvery-grey liquid lead collects below the cathode. Red-brown bromine vapour forms at the anode.'],
  ['MgCl₂','Mg','Cl₂','Magnesium forms at the cathode. Chlorine gas bubbles off at the anode.'],
  ['KBr','K','Br₂','Potassium forms at the cathode. Bromine vapour forms at the anode. Two potassium ions gain one electron each for every two bromide ions oxidised.']
]
export const salts=[
  ['Molten','Na','Cl₂','Only sodium and chloride ions are available. Sodium forms at the cathode and chlorine at the anode.'],
  ['Brine','H₂','Cl₂','Water is reduced to hydrogen at the cathode. Abundant chloride ions give chlorine at the anode.'],
  ['Very dilute','H₂','O₂','Water provides hydrogen at the cathode and oxygen at the anode. Sodium ions remain in solution.']
]
export function copperModel(copperAnode,step){
  // Hundredths of a gram. The starting solution contains 1.28 g of dissolved copper.
  const deposited=step*8
  const replaced=copperAnode?deposited:0
  return {anode:860-replaced,cathode:510+deposited,dissolved:128-deposited+replaced}
}
export const cases=[
  ['Concentrated CuCl₂(aq)','Cu','Cl₂','Copper ions are reduced and chloride ions are oxidised.'],
  ['Concentrated KBr(aq)','H₂','Br₂','Water supplies hydrogen. Bromide ions form bromine, colouring the solution orange-brown.'],
  ['Very dilute NaCl(aq)','H₂','O₂','Water is the source of both gases under the conditions assumed here.'],
  ['Concentrated KI(aq)','H₂','I₂','Potassium ions remain in solution. Iodide ions lose electrons and iodine forms.'],
  ['CuSO₄(aq)','Cu','O₂','Copper ions gain electrons. Water is oxidised at the inert anode.'],
  ['Molten MgCl₂','Mg','Cl₂','Without water, magnesium ions are reduced. Chloride ions form chlorine.']
]
