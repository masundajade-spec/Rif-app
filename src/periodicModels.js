import {elements,shells,ionCharge} from './atomicModels.js'

// Main-group labels used in the Cambridge 5070 syllabus.
export const groups=['I','II','III','IV','V','VI','VII','VIII']
export function position(z){
  if(!Number.isInteger(z)||z<1||z>20)throw new RangeError('Choose an atom from H to Ca')
  const rings=shells(z)
  return {symbol:elements[z-1],period:rings.length,group:groups[z===2?7:rings.at(-1)-1],rings}
}
export const ionAtoms=[11,12,13,7,8,9,16,17,19,20]
export function asIon(z){
  if(!ionAtoms.includes(z))throw new RangeError('Choose a modelled ion')
  const symbol=position(z).symbol
  const charge=ionCharge[symbol]
  const suffix=['','','²','³'][Math.abs(charge)]+(charge>0?'⁺':'⁻')
  return {charge,formula:symbol+suffix,rings:shells(z-charge)}
}
// Approximate school data. Royal Society of Chemistry element pages 3, 11, 19.
export const metals=[
  {z:3,name:'Lithium',mp:180.5,density:0.53},
  {z:11,name:'Sodium',mp:98,density:0.97},
  {z:19,name:'Potassium',mp:64,density:0.89}
]
export const halogens=[
  {element:'Cl₂',ion:'Cl⁻',name:'Chlorine',appearance:'pale yellow-green gas',colour:'#d8e684'},
  {element:'Br₂',ion:'Br⁻',name:'Bromine',appearance:'red-brown liquid',colour:'#9a3620'},
  {element:'I₂',ion:'I⁻',name:'Iodine',appearance:'grey-black solid',colour:'#484653'}
]
// Indices run from the strongest to the weakest oxidising agent.
export function displacement(incoming,target){
  const a=halogens[incoming],b=halogens[target]
  if(incoming===target)return {reason:'Same element on both sides. There is no net change.'}
  if(incoming>target)return {reason:a.name+' is less reactive. It cannot oxidise '+b.ion+'.'}
  return {reason:a.element+' gains two electrons. Two '+b.ion+' ions each lose one.',
    equation:a.element+' + 2'+b.ion+' → 2'+a.ion+' + '+b.element}
}
