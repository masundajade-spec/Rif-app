import {useState} from 'react'
import {Options,Pick,Quiz} from './ChemistryControls'
import {groups,position,ionAtoms,asIon,metals,halogens,displacement} from './periodicModels'
import './periodic.css'

function MapFigure(){
  const [z,select]=useState(13)
  const {symbol,period,group,rings}=position(z)
  return <>
    <strong>Locate the first 20 elements</strong>
    <Pick name="Atomic number and symbol" items={Array.from({length:20},(_,i)=>(i+1)+' · '+position(i+1).symbol)} value={z-1} set={i=>select(i+1)}/>
    <div className="pt-grid" aria-hidden="true">
      {groups.map((g,i)=><b key={g} style={{gridColumn:i+2}}>{g}</b>)}
      {[1,2,3,4].map(n=><b key={n} style={{gridRow:n+1,gridColumn:1}}>{n}</b>)}
      {Array.from({length:20},(_,i)=>{
        const a=position(i+1)
        return <span key={a.symbol} className={z===i+1?'pt-selected':a.group===group||a.period===period?'pt-guide':''}
          style={{gridRow:a.period+1,gridColumn:groups.indexOf(a.group)+2}}>{a.symbol}</span>
      })}
    </div>
    <output>{symbol} · Period {period} · Group {group} · {rings.join(',')}</output>
    <figcaption>Rows show periods. Columns show main groups. The central block is omitted. {z===1?'Hydrogen is shown above lithium but is a non-metal.':z===2?'Helium fills its only shell with two electrons.':'Choose another atom to compare its position.'}</figcaption>
  </>
}
function Shells({rings}){
  return <svg viewBox="0 0 220 148" aria-hidden="true">
    <circle cx="110" cy="74" r="7" fill="currentColor"/>
    {rings.map((n,i)=>{
      const r=20+16*i
      return <g key={i}><circle cx="110" cy="74" r={r}/>
        {Array.from({length:n},(_,j)=>{
          const angle=2*Math.PI*j/n
          return <circle key={j} cx={110+r*Math.sin(angle)} cy={74-r*Math.cos(angle)} r="4"
            stroke="none" fill={i===rings.length-1?'var(--metal)':'currentColor'}/>
        })}</g>
    })}
  </svg>
}
function IonFigure(){
  const [i,set]=useState(1)
  const [ion,swap]=useState(0)
  const z=ionAtoms[i],atom=position(z),charged=asIon(z)
  const {charge}=charged
  const rings=ion?charged.rings:atom.rings
  return <>
    <strong>Follow the electrons</strong>
    <Pick name="Element" items={ionAtoms.map(z=>position(z).symbol)} value={i} set={set}/>
    <Options items={['Atom','Ion']} value={ion} set={swap}/>
    <Shells rings={rings}/>
    <output>{ion?charged.formula:atom.symbol} · {z} protons · {ion?z-charge:z} electrons · {rings.join(',')}</output>
    <figcaption>The atom {charge>0?'loses':'gains'} {Math.abs(charge)} electron{Math.abs(charge)===1?'':'s'} to become {charged.formula}. The proton count stays fixed.</figcaption>
  </>
}
function Oxides(){
  const [i,set]=useState(1)
  return <>
    <strong>Compare three Period 3 oxides</strong>
    <Options items={['MgO','Al₂O₃','SO₂']} value={i} set={set}/>
    <output>{['Basic · reacts with an acid','Amphoteric · reacts with both','Acidic · reacts with an alkali'][i]}</output>
    <figcaption>{['Magnesium is a metal. Its oxide neutralises hydrochloric acid.','Aluminium is a metal, yet its oxide also reacts with strong alkali.','Sulfur is a non-metal. Its dioxide reacts with sodium hydroxide.'][i]}</figcaption>
  </>
}
function Trends(){
  const [i,set]=useState(0)
  const values=metals.map(m=>i?m.density:m.mp)
  return <>
    <strong>Compare the three alkali metals</strong>
    <Options items={['Melting point','Density']} value={i} set={set}/>
    <div className="pt-bars" aria-live="polite">{metals.map((m,j)=>
      <div key={m.z}><b>{position(m.z).symbol}</b><span><i style={{width:100*values[j]/Math.max(...values)+'%'}}/></span>{values[j]} {i?'g/cm³':'°C'}</div>)}</div>
    <figcaption>{i?'Potassium is less dense than sodium. Follow the values even when a trend has an exception.':'The melting point falls at both steps down this group.'} Approximate values, Royal Society of Chemistry.</figcaption>
  </>
}
function CompareShells({noble=false}){
  const [i,set]=useState(0)
  const zs=noble?[2,10,18]:metals.map(m=>m.z)
  const {symbol,rings}=position(zs[i])
  return <>
    <strong>{noble?'What makes a full shell?':'Find the single outer electron'}</strong>
    <Options items={zs.map(z=>position(z).symbol)} value={i} set={set}/>
    <Shells rings={rings}/>
    <output>{symbol} · {rings.join(',')} · {noble?'full outer shell':(i+1)+' inner shell'+(i===0?'':'s')}</output>
    <figcaption>{noble?'The outer shell holds '+rings.at(-1)+' electrons and is full. Each particle is one atom.':'Each extra inner shell increases shielding. The outer electron is easiest to remove from K.'} Shell sizes are schematic.</figcaption>
  </>
}
const gasCentres=[[27,31],[79,21],[123,39],[194,25],[53,62],[102,72],[152,63],[210,76],[29,107],[76,111],[138,109],[188,115]]
function States(){
  const [i,set]=useState(0)
  const h=halogens[i]
  return <>
    <strong>Pure elements at room temperature</strong>
    <Options items={halogens.map(h=>h.element)} value={i} set={set}/>
    <svg viewBox="0 0 240 140" aria-hidden="true">
      <rect x="8" y="5" width="224" height="130" rx="10"/>
      {Array.from({length:12},(_,j)=>{
        const x=[gasCentres[j][0],32+34*(j%6)+5*(j%2),34+34*(j%6)][i]
        const y=[gasCentres[j][1],80+36*Math.floor(j/6)+3*Math.cos(j),97+22*Math.floor(j/6)][i]
        return <g key={j} transform={`translate(${x} ${y}) rotate(${i===2?0:Math.sin(2*j)*65})`} fill={h.colour} stroke={i===2?'#959698':'#686868'}>
          <circle cx="-7" r="7"/><circle cx="7" r="7"/></g>
      })}
    </svg>
    <output>{h.name} · {h.appearance}</output>
    <figcaption>Each pair represents one molecule. Colours suggest the bulk samples. Distances are schematic. The solid shows a simplified regular arrangement.</figcaption>
  </>
}
function Swap(){
  const [a,choose]=useState(0),[b,set]=useState(1)
  const result=displacement(a,b)
  return <>
    <strong>Will the halogen displace another?</strong>
    <Pick name="Halogen added" value={a} set={choose} items={halogens.map(h=>h.element)}/>
    <Pick name="Halide in solution" value={b} set={set} items={halogens.map(h=>h.ion)}/>
    <output>{result.equation||'No displacement'}<br/>{result.reason}</output>
    <figcaption>Compare the starting halogen with the element in the halide. Change one choice at a time.</figcaption>
  </>
}
function Mystery(){
  return <Quiz prompt="X₂ displaces bromine from Br⁻. Y₂ cannot displace bromine. X and Y are chlorine and iodine in some order. Which is most reactive?" items={['X','Bromine','Y']} answer={0} reason="X is chlorine. It takes electrons from bromide. Y is iodine and cannot do this."/>
}
function Iron(){
  const [i,set]=useState(0)
  return <>
    <strong>Balance the charges</strong>
    <Options items={['FeCl₂','FeCl₃','Fe₂O₃']} value={i} set={set}/>
    <output>{['(+2) + 2(−1) = 0','(+3) + 3(−1) = 0','2(+3) + 3(−2) = 0'][i]}</output>
    <figcaption>{i===0?'Iron(II) chloride contains Fe²⁺.':i===1?'Iron(III) chloride contains Fe³⁺.':'Iron(III) oxide contains two Fe³⁺ for every three oxide ions.'}</figcaption>
  </>
}
const panels={map:MapFigure,ions:IonFigure,oxides:Oxides,trends:Trends,loss:CompareShells,
  states:States,swap:Swap,mystery:Mystery,iron:Iron,noble:CompareShells}
export default function PeriodicFigures({kind}){
  const Panel=panels[kind]
  return <figure className="am-figure chem-figure rx-figure pt-figure"><Panel noble={kind==='noble'}/></figure>
}
