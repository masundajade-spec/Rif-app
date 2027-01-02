import AtomicFigures from './AtomicFigures'
import {lazy,Suspense,useState} from 'react'
import './chemistry.css'
const EnvironmentFigures=lazy(()=>import('./EnvironmentFigures'))
const MetalFigures=lazy(()=>import('./MetalFigures'))
const PeriodicFigures=lazy(()=>import('./PeriodicFigures'))
const AcidFigures=lazy(()=>import('./AcidFigures'))
const ReactionFigures=lazy(()=>import('./ReactionFigures'))
const EnergeticsFigures=lazy(()=>import('./EnergeticsFigures'))
const StoichiometryFigures=lazy(()=>import('./StoichiometryFigures'))
const ElectrochemistryFigures=lazy(()=>import('./ElectrochemistryFigures'))

function Switch({labels,value,change}) {
  return <div className="chem-switch">{labels.map((label,i)=>
    <button key={label} aria-pressed={value===i} onClick={()=>change(i)}>{label}</button>)}</div>
}

function Dots({points,radius=6}){
  return points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={radius} fill="var(--metal)" stroke="none"/>)
}

function States(){
  const [phase,setPhase]=useState(0)
  const solid=Array.from({length:12},(_,i)=>[113+i%4*13,106-Math.floor(i/4)*13])
  const gas=[[62,24],[87,82],[147,20],[125,63],[172,96],[196,72],[183,41],[62,97],[101,43],[201,16],[151,62],[121,99]]
  const notes=['Closely spaced particles vibrate about fixed positions. The crystal retains its shape.',
    'The particles are close but can move around one another. The liquid spreads across the base.',
    'Particles move freely between collisions and spread through the container. The spaces between particles grow.']
  // Match the width of the container to a single close-packed liquid layer.
  const liquid=[[54,105],[68,103],[81,105],[97,105],[113,104],[127,105],[141,103],[154,105],[168,104],[182,105],[194,102],[207,105]]
  return <>
    <strong>One substance, twelve particles</strong>
    <Switch labels={['Solid','Liquid','Gas']} value={phase} change={setPhase}/>
    <svg viewBox="0 0 264 124" aria-hidden="true">
      <rect x="46" y="6" width="168" height="106" rx="3" strokeWidth="1.7"/>
      <Dots points={[solid,liquid,gas][phase]}/>
    </svg>
    <figcaption aria-live="polite">{notes[phase]} Each view is a snapshot. Particle sizes stay the same.</figcaption>
  </>
}

function Curve(){
  const [cool,setCool]=useState(0)
  const points=[[0,0],[2,20],[5,20],[8,80],[13,80],[15,100]]
  const data=cool?[...points].reverse().map(([t,y])=>[15-t,y]):points
  const x=t=>34+14*t,y=temp=>172-1.35*temp
  const note=cool?'Condensation at 80 °C from 2 to 7 min. Freezing at 20 °C from 10 to 13 min.':
    'Melting at 20 °C from 2 to 5 min. Boiling at 80 °C from 8 to 13 min.'
  return <>
    <strong>One sample, two journeys</strong>
    <Switch labels={['Heating','Cooling']} value={cool} change={setCool}/>
    <svg viewBox="0 0 264 227" role="img" aria-label={'Time in minutes and temperature in degrees Celsius. '+data.map(([t,T])=>t+' minutes, '+T+' degrees').join('. ')}>
      <text x="4" y="17">Temperature (°C)</text>
      {[0,20,40,60,80,100].map(t=><g key={t}>
        <text x="29" y={y(t)+5} textAnchor="end">{t}</text>
        <path d={'M34 '+y(t)+'h210'} opacity=".22"/>
      </g>)}
      {data.map(([t,T])=><g key={t}>
        <text x={x(t)} y="191" textAnchor="middle">{t}</text>
        <path d={'M'+x(t)+' 172V'+y(T)} opacity=".55" strokeDasharray="3 3"/>
      </g>)}
      <path d="M34 29V172H250" strokeWidth="1.5"/>
      <polyline points={data.map(([t,T])=>x(t)+','+y(T)).join(' ')} stroke="var(--metal)" strokeWidth="3.2" strokeLinejoin="round"/>
      <text x="139" y="217" textAnchor="middle">Time (min)</text>
    </svg>
    <figcaption aria-live="polite">{note} The graph shows an imaginary pure substance at constant pressure.</figcaption>
  </>
}

function Piston(){
  const [warm,setWarm]=useState(0)
  const [step,setStep]=useState(0)
  const volume=warm?100*(1+step/5):100/(1+step/5)
  // The piston must fit even when heating doubles the initial volume.
  const right=20+volume*1.05
  const label=warm?'Temperature (K)':'External pressure (kPa)'
  return <>
    <strong>Predict the piston position</strong>
    <Switch labels={['Compress','Warm']} value={warm} change={i=>{setWarm(i);setStep(0)}}/>
    <svg viewBox="0 0 264 113" role="img" aria-label={'A sealed gas in a cylinder occupies '+volume.toFixed(1)+' cubic centimetres.'}>
      <path d="M243 10H20V100H243" strokeWidth="2"/>
      <path d={'M'+right+' 11v88m0 -44H259'} strokeWidth="5"/>
      <Dots radius={4.5} points={Array.from({length:12},(_,i)=>[
        20+(right-20)*(.14+.235*(i%4)+.012*Math.sin(2*i)),
        27+Math.floor(i/4)*28+6*Math.cos(i*8)
      ])}/>
    </svg>
    <label>{label}
      <input type="range" min="0" max="5" value={step} aria-valuetext={warm?(300+step*60)+' kelvin':(100+step*20)+' kilopascals'} onChange={e=>setStep(Number(e.target.value))}/>
    </label>
    <output>{warm?(300+step*60)+' K':(100+step*20)+' kPa'} · {Number(volume.toFixed(1))} cm³</output>
    <figcaption>Ideal gas model with a fixed number of particles. {warm?'Pressure stays at 100 kPa. Warming moves the piston outwards.':'Temperature stays at 300 K. More pressure pushes the piston inwards.'} Each position shows the gas after it settles.</figcaption>
  </>
}

function Spread(){
  const [step,setStep]=useState(0)
  const n=[0,3,6][step]
  const dye=Array.from({length:12},(_,i)=>{
    if(i<n) return [151+i%3*40,25+Math.floor(i/3)*47+7*Math.sin(i*5)]
    if(step===2) return [30+i%3*37,26+Math.floor((i-6)/3)*43+6*Math.sin(i)]
    return [22+(i%4)*28,19+Math.floor(i/4)*28+5*Math.cos(i*3)]
  })
  return <>
    <strong>Watch a concentration difference disappear</strong>
    <Switch labels={['Start','Later','Mixed']} value={step} change={setStep}/>
    <svg viewBox="0 0 264 120" aria-hidden="true">
      <rect x="6" y="4" width="252" height="89" rx="5"/>
      <path d="M132 4v89" strokeDasharray="4 4"/>
      <Dots points={dye}/>
      <text x="69" y="113" textAnchor="middle">{12-n} left</text>
      <text x="195" y="113" textAnchor="middle">{n} right</text>
    </svg>
    <figcaption aria-live="polite">{12-n} dye particles on the left and {n} on the right. The dashed line is imaginary. Water molecules are omitted. {step===2?'Even after mixing, numbers on either side can fluctuate.':'Particles can cross in either direction.'}</figcaption>
  </>
}
const figures={states:States,curve:Curve,piston:Piston,spread:Spread}
export default function ChemistryFigure({kind}){
  if(kind.startsWith('env-'))return <Suspense fallback={<p>Loading diagram…</p>}><EnvironmentFigures kind={kind.slice(4)}/></Suspense>
  if(kind.startsWith('mt-'))return <Suspense fallback={<p>Loading diagram…</p>}><MetalFigures kind={kind.slice(3)}/></Suspense>
  if(kind.startsWith('pt-'))return <Suspense fallback={<p>Loading diagram…</p>}><PeriodicFigures kind={kind.slice(3)}/></Suspense>
  if(kind.startsWith('ab-'))return <Suspense fallback={<p>Loading diagram…</p>}><AcidFigures kind={kind.slice(3)}/></Suspense>
  if(kind.startsWith('rx-'))return <Suspense fallback={<p>Loading diagram…</p>}><ReactionFigures kind={kind.slice(3)}/></Suspense>
  if(kind.startsWith('en-'))return <Suspense fallback={<p>Loading diagram…</p>}><EnergeticsFigures kind={kind.slice(3)}/></Suspense>
  if(kind.startsWith('ec-'))return <Suspense fallback={<p>Loading diagram…</p>}><ElectrochemistryFigures kind={kind.slice(3)}/></Suspense>
  if(kind.startsWith('sto-'))return <Suspense fallback={<p>Loading diagram…</p>}><StoichiometryFigures kind={kind.slice(4)}/></Suspense>
  const Figure=figures[kind]
  return <figure className="am-figure chem-figure">{Figure?<Figure/>:<AtomicFigures kind={kind}/>}</figure>
}
