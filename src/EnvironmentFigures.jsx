import {useState} from 'react'
import {Pick,Options,Slider,Quiz} from './ChemistryControls'
import {reagents,steps,salts,airVolumes,reactions,scrub,balance,leaf} from './environmentModels'
import './environment.css'

const colours={White:'#fff',Blue:'#5796d5',Pink:'#ee96b3'}
function Tests(){
  const [index,set]=useState(0)
  const [sample,choose]=useState(1)
  const salt=reagents[index]
  const after=sample===0?salt.dry:salt.wet
  return <>
    <strong>Read the colour change</strong>
    <Pick name="Anhydrous reagent" items={reagents.map(s=>s.name)} value={index} set={set}/>
    <Options items={['Dry control','Pure water','Salt solution']} value={sample} set={choose}/>
    <div className="env-pair">
      {[salt.dry,after].map((name,i)=><div key={i}>{i?'After':'Before'}
        <span className="env-sample" style={{background:colours[name]}}/>{name}</div>)}
    </div>
    <output>{sample===0?'No colour change in the dry control.':'Water detected. Both aqueous samples give this result.'}</output>
  </>
}
function Purity(){
  const [i,set]=useState(0)
  const reference=[100,96][i]
  return <>
    <strong>Compare at the same pressure</strong>
    <Options items={['Standard','Lower pressure']} value={i} set={set}/>
    <output>Reference · {reference.toFixed(1)} °C<br/>Sample · {(reference+1.5).toFixed(1)} °C</output>
    <figcaption>Illustrative measurements. Both boiling points fall as pressure falls. Here the sample still boils 1.5 °C above its local reference.</figcaption>
  </>
}

function River(){
  const [end,set]=useState(3)
  const loss=8-end
  return <>
    <strong>Dissolved oxygen in a lake</strong>
    <Slider label={'Final reading · '+end+' mg/L'} min={0} max={8} value={end} set={set}/>
    <svg viewBox="0 0 252 107" role="img" aria-label={'Oxygen falls from 8 to '+end+' milligrams per litre'}>
      {[8,end].map((v,i)=><g key={i} transform={'translate(0 '+(i*34)+')'}>
        <text x="4" y="23">{i?'Final':'Initial'}</text>
        <rect x="58" y="9" width={22*v} height="18" rx="2" fill={i?'var(--metal)':'#5085ad'} stroke="none"/>
      </g>)}
      <path d="M58 72H234"/>
      {[0,2,4,6,8].map(v=><g key={v}><path d={'M'+(58+22*v)+' 72v4'}/><text x={58+22*v} y="93" textAnchor="middle">{v}</text></g>)}
    </svg>
    <output>Decrease · {loss} mg/L ({loss*12.5}%)</output>
    <figcaption>In milligrams per litre. The percentage uses the initial reading. The measurements alone cannot identify the cause.</figcaption>
  </>
}

function Works(){
  const [i,set]=useState(0)
  return <>
    <strong>Follow the water</strong>
    <div className="env-steps">{steps.map(([name],j)=><button type="button" key={name} aria-pressed={j===i} onClick={()=>set(j)}>{j+1} · {name}</button>)}</div>
    <svg viewBox="0 0 260 115" role="img" aria-label={steps[i].join('. ')}>
      <path d="M30 6V104H230V6" strokeWidth="2.5"/>
      <rect x="32" y="22" width="196" height="80" fill="#559fc9" fillOpacity=".23" stroke="none"/>
      {i===0&&<><path d="M32 98Q70 79 131 94T228 90V103H32Z" fill="var(--metal)" stroke="none"/>
        {[68,129,190].map(x=><g key={x}><circle cx={x} cy="35" r="4" fill="var(--metal)"/><path d={'M'+x+' 44v30m-6-7 6 7 6-7'}/></g>)}</>}
      {i===1&&<><path d="M31 59H229" strokeWidth="6" strokeDasharray="6 2"/>
        {[64,80,137,164,196].map(x=><circle key={x} cx={x} cy="50" r="5" fill="var(--metal)"/>)}
        <text x="130" y="88" textAnchor="middle">Filtrate</text></>}
      {i===2&&[60,130,200].map(x=><g key={x}><circle cx={x} cy="62" r="21" fill="currentColor"/>
        {[0,80,150,225,280].map(a=><circle key={a} cx={x} cy="37" r="4" fill="var(--metal)" transform={'rotate('+a+' '+x+' 62)'}/>)}</g>)}
      {i===3&&<><path d="M130 3q-16 20 0 20q16 0 0-20Z" fill="#549ac1"/>
        <text x="130" y="53" textAnchor="middle">Disinfection</text>
        <text x="130" y="80" textAnchor="middle">Ca²⁺     Mg²⁺     Cl⁻</text></>}
    </svg>
    <output>{steps[i][1]}</output>
    <figcaption>{['Arrows show settling. Sludge collects below.','The broken line represents the filter.','The small dots represent molecules adsorbed on carbon grains.','The symbols show examples of dissolved ions that may remain.'][i]}</figcaption>
  </>
}
function Nutrients(){
  const [i,set]=useState(1)
  const [,formula,counts]=salts[i]
  return <>
    <strong>Count the nutrient atoms</strong>
    <Pick name="Choose a salt" items={salts.map(s=>s[0])} value={i} set={set}/>
    <output className="rx-formula">{formula}</output>
    <div className="env-pair">{['N','P','K'].map((el,j)=><div key={el}>{el}<br/>{counts[j]}</div>)}</div>
    <figcaption>Atoms per formula unit, not percentages by mass. Look for a salt with nitrogen in two different ions.</figcaption>
  </>
}
function Air(){
  const [v,set]=useState(500)
  const parts=airVolumes(v)
  return <>
    <strong>Divide a volume of dry air</strong>
    <Slider label={v+' cm³ of air'} value={v} min={100} max={1000} step={100} set={set}/>
    <div className="env-strip" aria-hidden="true"><span style={{width:'78%'}}/><span style={{width:'21%'}}/><span style={{width:'1%'}}/></div>
    <output>{['Nitrogen · 78%','Oxygen · 21%','Other gases · 1%'].map((name,i)=><div key={name}>{name} ≈ {parts[i]} cm³</div>)}</output>
    <figcaption>The narrow band on the right includes argon and carbon dioxide. Changing the sample size leaves the proportions unchanged.</figcaption>
  </>
}
function Burn(){
  const [i,set]=useState(0)
  return <>
    <strong>Keep two methane molecules</strong>
    <Options items={['4O₂','3O₂','2O₂']} value={i} set={set}/>
    <output className="rx-formula">{reactions[i][0]}</output>
    <figcaption>{reactions[i][1]} These are three possible equations. Real flames can give mixed products.</figcaption>
  </>
}
function Engine(){
  const [i,set]=useState(0)
  const gases=i?['CO₂','CO₂','N₂']:['CO','CO','NO','NO']
  return <>
    <strong>Track a converter reaction</strong>
    <Options items={['Inlet','Outlet']} value={i} set={set}/>
    <div className="env-gases">{gases.map((gas,j)=><span key={j}>{gas}</span>)}</div>
    <output>{i?'2CO₂ + N₂':'2CO + 2NO'}</output>
    <figcaption>Count atoms on both sides. Each view contains two carbon, four oxygen and two nitrogen atoms. Only the reacting molecules are shown.</figcaption>
  </>
}
function Scrub(){
  const [p,set]=useState(90)
  const {captured,released}=scrub(80,p)
  return <>
    <strong>Track 80 kg of sulfur dioxide</strong>
    <Slider label={'Removal · '+p+'%'} value={p} set={set} max={100} step={5}/>
    <div className="env-strip" aria-hidden="true"><span style={{width:p+'%'}}/><span style={{width:(100-p)+'%'}}/></div>
    <output>Removed · {captured} kg<br/>Released · {released} kg</output>
    <figcaption>The left part shows SO₂ removed. The mass of the solid product also includes the mass of the reacting calcium oxide.</figcaption>
  </>
}
function Energy(){
  const [emitted,set]=useState(68)
  const {absorbed,net,trend}=balance(30,emitted)
  return <>
    <strong>Energy entering and leaving</strong>
    <Slider label={'Infrared escaping · '+emitted+' units'} value={emitted} min={60} max={80} set={set}/>
    <svg viewBox="0 0 270 186" role="img" aria-label={'100 units of sunlight arrive. 30 reflected. '+emitted+' infrared units escape. Some infrared returns to the surface.'}>
      <rect x="3" y="59" width="264" height="51" rx="9" fill="#549ac1" fillOpacity=".16" stroke="none"/>
      <path d="M4 157Q122 143 266 157" strokeWidth="4"/>
      <text x="135" y="177" textAnchor="middle">Surface</text>
      <text x="46" y="15" textAnchor="middle">Sunlight</text><text x="46" y="33" textAnchor="middle">100 ↓</text>
      <path d="M46 40V143m-6-7 6 7 6-7M46 85L107 42m-9-1 9 1-3 9" stroke="var(--metal)" strokeWidth="2.5"/>
      <text x="117" y="15" textAnchor="middle">Reflected</text><text x="117" y="33" textAnchor="middle">30</text>
      <text x="214" y="15" textAnchor="middle">Infrared</text><text x="214" y="33" textAnchor="middle">{emitted}</text>
      <text x="159" y="90" textAnchor="middle">CO₂ and CH₄</text>
      <path d="M144 144V101m-6 7 6-7 6 7 M194 100v44m-6-7 6 7 6-7 M193 74l21-32m-9 4 9-4 1 10" strokeDasharray="5 2" strokeWidth="2"/>
    </svg>
    <output>{absorbed} − {emitted} = {net} units<br/>{trend}</output>
    <figcaption>Solid arrows show sunlight. Dashed arrows show infrared radiation. Adjust the amount escaping until the energy balance is zero.</figcaption>
  </>
}
function Actions(){
  return <Quiz prompt="Which action most directly reduces methane from digestion?" items={['Use solar power','Keep fewer cattle','Remove sulfur']} answer={1} reason="Cattle release methane during digestion. Solar power can displace fossil fuels. Removing sulfur targets sulfur dioxide."/>
}
function Leaf(){
  const [n,set]=useState(1)
  const {co2,water,oxygen,atoms}=leaf(n)
  return <>
    <strong>Scale the whole equation</strong>
    <Slider label={'Glucose molecules · '+n} min={1} max={5} value={n} set={set}/>
    <output className="rx-formula">{co2}CO₂ + {water}H₂O<br/>↓ light and chlorophyll<br/>{n===1?'':n}C₆H₁₂O₆ + {oxygen}O₂</output>
    <div className="env-pair">{['C','H','O'].map((el,j)=><div key={el}>{el}<br/>{atoms[j]}</div>)}</div>
    <figcaption>Atoms of each element on either side. The coefficients change together. The subscripts in glucose stay the same.</figcaption>
  </>
}
const panels={tests:Tests,purity:Purity,river:River,works:Works,nutrients:Nutrients,air:Air,
  burn:Burn,engine:Engine,scrub:Scrub,energy:Energy,actions:Actions,leaf:Leaf}
export default function EnvironmentFigures({kind}){
  const Panel=panels[kind]
  return <figure className="am-figure chem-figure rx-figure env-figure"><Panel/></figure>
}
