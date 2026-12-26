import {useState} from 'react'
import Notation from './Notation'
import {runs,interval,cubes,salts,exchanges,systems,disturbances,shift,oxidation,numberOf,agents} from './reactionModels'
import './reactions.css'

function Options({items,value,set}){
  return <div className={items.length===4?"chem-switch rx-four":"chem-switch"}>{items.map((label,i)=>
    <button type="button" key={label} aria-pressed={value===i} onClick={()=>set(i)}>{label}</button>)}</div>
}
function Pick({name,items,value,set}){
  return <label>{name}<select value={value} onChange={e=>set(Number(e.target.value))}>
    {items.map((label,i)=><option key={label} value={i}>{label}</option>)}
  </select></label>
}
function Slider({label,value,set,min=0,max,step=1}){
  return <label>{label}<input type="range" min={min} max={max} value={value} step={step}
    aria-valuetext={label} onChange={e=>set(e.target.valueAsNumber)}/></label>
}
function Quiz({prompt,items,answer,reason}){
  const [choice,choose]=useState(-1)
  return <>
    <p className="rx-prompt">{prompt}</p>
    <Options items={items} value={choice} set={choose}/>
    <div role="status">{choice!==-1 && <>{choice===answer?'Correct. ':'Look again. '}{reason}</>}</div>
  </>
}
function Change(){
  const [i,set]=useState(0)
  const cases=[
    ['A puddle dries in the sun.',0,'Liquid water becomes water vapour. Both are H₂O.'],
    ['A brown layer of rust forms on an iron gate.',1,'The iron reacts with oxygen and water to form new compounds.'],
    ['Blue hydrated copper(II) sulfate forms a white salt and water vapour.',1,'The hydrated salt becomes a different compound, even though the reaction can be reversed.'],
    ['A lump of marble is crushed into a powder.',0,'The grains are smaller. The substance is still calcium carbonate.']
  ]
  const [prompt,answer,reason]=cases[i]
  return <><strong>What is the evidence?</strong>
    <Options items={['Water','Gate','Crystals','Marble']} value={i} set={set}/>
    <Quiz key={i} prompt={prompt} answer={answer} items={['Physical','Chemical']} reason={reason}/>
  </>
}
function Surface(){
  const [n,set]=useState(1)
  const {side,area,count}=cubes(n)
  const lines=Array.from({length:n-1},(_,i)=>116*(i+1)/n)
  return <><strong>Divide a 6 cm cube</strong>
    <Slider label={n+' piece'+(n===1?'':'s')+' along each edge'} value={n} min={1} max={6} set={set}/>
    <svg viewBox="0 0 268 158" aria-hidden="true">
      <g transform="translate(54 35)">
        <path fill="var(--metal)" fillOpacity=".13" d="M0 0l43 -28h116l-43 28Z"/>
        <path d="M0 0h116v116H0ZM116 0l43 -28v116l-43 28" strokeWidth="2"/>
        {lines.map(d=><g key={d}>
          <path d={'M'+d+' 116V0l43 -28M0 '+d+'H116l43 -28'}/>
          <path d={'M'+d*43/116+' '+(-d*28/116)+'h116v116'}/>
        </g>)}
      </g>
    </svg>
    <output>{count} {n===1?'cube':'cubes'} · {area} cm² exposed</output>
    <figcaption>Each resulting cube has edge length {Number(side.toFixed(1))} cm. All six faces of each separate cube are exposed. Total volume stays at 216 cm³.</figcaption>
  </>
}
function Threshold(){
  const [energy,set]=useState(55)
  return <><strong>Can the collision cross the barrier?</strong>
    <Slider label={'Collision energy · '+energy+' units'} min={0} max={100} step={5} value={energy} set={set}/>
    <svg viewBox="0 0 268 130" aria-hidden="true">
      {[70,40].map((e,i)=><g key={e} transform={'translate(9 '+(i*65+16)+')'}>
        <text>{i?'Catalysed':'Original'} · Eₐ = {e}</text>
        <rect y="13" width="250" height="16" rx="3"/>
        <rect y="13" width={energy*2.5} height="16" rx="3" className="rx-fill"/>
        <path d={'M'+e*2.5+' 7v29'} strokeWidth="3"/>
      </g>)}
    </svg>
    <output>{energy>=70?'Both routes possible':energy>=40?'Catalysed route only':'Below both barriers'}</output>
    <figcaption>The bar shows collision energy. The upright mark shows the minimum for each route. Even with enough energy, the particles must meet in a suitable orientation to react.</figcaption>
  </>
}
function Apparatus(){
  const [i,set]=useState(0)
  return <><strong>Follow escaping carbon dioxide</strong>
    <Options items={['Gas syringe','Balance']} value={i} set={set}/>
    <svg viewBox="0 0 270 168" aria-hidden="true">
      <g transform={i?'translate(78 0)':'translate(0 0)'} strokeWidth="2">
        <path d="M44 37v32l-28 48q-5 10 7 10h67q10 0 5-10L67 69V37"/>
        <path d="M30 94h52l12 23q5 9-5 9H23q-11 0-6-9Z" fill="var(--metal)" fillOpacity=".18"/>
        {[31,46,64,78].map(x=><rect key={x} x={x} y="117" width="7" height="6" rx="2"/>)}
        {[52,57,50,59].map((x,j)=><circle key={j} cx={x} cy={108-j*10} r="2"/>)}
        {i?<><path d="M44 50q-8-12 0-15q5-8 11-2q6-6 14 1q6 10-3 16Z" strokeDasharray="3 2"/>
          <path d="M55 26V6m-6 6 6-6 6 6"/>
          <rect x="-10" y="128" width="130" height="32" rx="6"/><text x="55" textAnchor="middle" y="149">125.42 g</text></>:
          <><rect x="41" y="35" width="29" height="12" fill="var(--metal)"/>
          <path d="M55 52V13h45v39h17" strokeWidth="4"/>
          <rect x="117" y="36" width="120" height="32"/>
          <path d="M188 37v30M188 52h72m0-13v26" strokeWidth="4"/>
          {Array.from({length:9},(_,j)=><path key={j} d={'M'+(122+j*13)+' 37v7'}/>)}
          <text x="182" y="90" textAnchor="middle">Moving plunger</text>
          <text x="56" y="151" textAnchor="middle">Marble + acid</text></>}
      </g>
    </svg>
    <figcaption>{i?'Gas escapes through loose cotton wool and the mass falls.':'The gas passes through the delivery tube and pushes the plunger out.'}</figcaption>
    <Quiz key={i} prompt={i?'If water also evaporates, how will the estimated mass of gas compare with its true mass?':'If the seal leaks, how will the collected volume compare with the true gas volume?'}
      items={['Too low','Too high']} answer={i}
      reason={i?'The balance counts lost water as well as lost gas.':'Some carbon dioxide fails to reach the syringe.'}/>
  </>
}
function Rates(){
  const [run,set]=useState(0)
  const [i,choose]=useState(0)
  const {start,end,rate}=interval(run,i)
  const x=j=>34+36*j,y=v=>156-2.2*v
  return <><strong>Same total, different rates</strong>
    <Options items={['Large chips','Crushed']} value={run} set={set}/>
    <svg viewBox="0 0 270 201" aria-hidden="true">
      <text x="8" y="14">Gas volume (cm³)</text>
      {[0,20,40,60].map(v=><g key={v}>
        <path opacity=".24" d={'M34 '+y(v)+'H250'}/><text x="27" y={y(v)+4} textAnchor="end">{v}</text>
      </g>)}
      <path d="M34 24V156H250"/>
      {runs[0].map((_,j)=><text key={j} x={x(j)} y="174" textAnchor="middle">{j*20}</text>)}
      <text x="144" y="196" textAnchor="middle">Time (s)</text>
      {[1-run,run].map(j=><polyline key={j} points={runs[j].map((v,k)=>x(k)+','+y(v)).join(' ')}
        strokeDasharray={j===run?'none':'5 4'} opacity={j===run?1:.65} className={j===run?'rx-bar':''}/>)}
      {[i,i+1].map(j=><g key={j}>
        <path d={'M'+x(j)+' 156V'+y(runs[run][j])} strokeDasharray="2 3"/>
        <circle cx={x(j)} cy={y(runs[run][j])} r="5" className="rx-fill"/>
      </g>)}
    </svg>
    <Slider label={i*20+' to '+(i+1)*20+' seconds'} max={5} value={i} set={choose}/>
    <output>({end} − {start}) ÷ 20 = {rate} cm³/s</output>
    <figcaption>The solid line shows the selected sample. The dots mark the readings used for its mean rate. Straight lines join sample readings. Both runs end at 60 cm³.</figcaption>
  </>
}
const colours={Blue:'#4195dc',White:'#fff',Pink:'#ed9cae',Purple:'#852aa0',Brown:'#935621',Colourless:'transparent'}
function Swatch({name}){
  return <><span className="rx-swatch" style={{backgroundColor:colours[name]}}/>{name}</>
}
function Hydrates(){
  const [i,set]=useState(0)
  const [dry,change]=useState(0)
  const s=salts[i]
  return <><strong>Which salt is blue?</strong>
    <Pick name="Salt" items={salts.map(x=>x.name)} value={i} set={set}/>
    <Options items={['Add water','Heat to dry']} value={dry} set={change}/>
    <div className="rx-formula"><Notation>{s.dry+(dry?'':'·'+s.water+'H₂O')}</Notation></div>
    <output><Swatch name={s.colours[dry]}/> · {dry?'Anhydrous':'Hydrated'}</output>
    <figcaption>Each formula unit {dry?'loses':'takes up'} {s.water} water molecules on full {dry?'dehydration':'hydration'}. Switch salts to compare the same treatment.</figcaption>
  </>
}
function Balance(){
  const [i,set]=useState(0)
  const [a,b,f,r]=exchanges[i]
  return <><strong>Inside a closed vessel</strong>
    <Slider label={'Interval '+(i+1)+' of 5'} max={4} value={i} set={set}/>
    <svg viewBox="0 0 270 153" aria-hidden="true">
      <rect x="9" y="4" width="252" height="106" rx="8"/>
      {Array.from({length:a+b},(_,j)=>{
        const x=35+(j%5)*50,y=20+Math.floor(j/5)*25
        return j<a?<circle key={j} cx={x} cy={y} r="8" className="rx-fill"/>:
          <rect key={j} x={x-7} y={y-7} width="14" height="14" strokeWidth="2"/>
      })}
      <circle cx="26" cy="134" r="7" className="rx-fill"/><text x="40" y="139">{a} A</text>
      <rect x="151" y="127" width="14" height="14" strokeWidth="2"/><text x="174" y="139">{b} B</text>
    </svg>
    <div className="rx-pair"><strong>A → B · {f}</strong><strong>B → A · {r}</strong></div>
    <output>{f===r?'Equal rates · no net change':'Net gain of '+(f-r)+' B'}</output>
    <figcaption>Particles at the start of this interval. Each arrow counts changes during the interval. {f===r?'Three change each way. Both reactions continue.':'Move forward to see the new counts.'}</figcaption>
  </>
}
function Shifts(){
  const [i,set]=useState(0)
  const [d,change]=useState(0)
  const system=systems[i]
  const [answer,reason]=shift(system,d)
  return <><strong>Predict the shift</strong>
    <Pick name="Gas equilibrium" items={systems.map(s=>s.equation)} value={i} set={set}/>
    <p className="rx-prompt">All substances are gases. The forward reaction {system.exo?'releases':'absorbs'} heat.</p>
    <Pick name="Change one condition" items={disturbances} value={d} set={change}/>
    <Quiz key={i+'-'+d} prompt={d<2?'Keep temperature constant. Which side is favoured?':d<4?'Keep pressure constant. Which side is favoured?':'Keep volume and temperature constant. Which side is favoured?'}
      items={['Left','No shift','Right']} answer={answer} reason={reason}/>
  </>
}
function Industry(){
  const [i,set]=useState(0)
  return <><strong>Choose the converter conditions</strong>
    <Options items={['Haber','Contact']} value={i} set={set}/>
    <div className="rx-formula"><Notation>{systems[i+1].equation}</Notation></div>
    <Quiz key={i} prompt="Both operate at about 450 °C. Choose a pressure and catalyst."
      items={['2 atm · iron','200 atm · iron','2 atm · V₂O₅','200 atm · V₂O₅']} answer={i+1}
      reason={i?'The Contact process achieves high conversion near 2 atm using vanadium(V) oxide.':'The Haber process uses iron. About 200 atm favours ammonia and a useful rate.'}/>
  </>
}
function Numbers(){
  const [i,set]=useState(0)
  const [,n,others,charge]=oxidation[i]
  const signed=v=>v<0?'−'+Math.abs(v):v>0?'+'+v:'0'
  const number=numberOf(oxidation[i])
  return <><strong>Find the oxidation number</strong>
    <Pick name="Atom to track" items={oxidation.map(o=>o[0])} value={i} set={set}/>
    <Solve key={i} number={number} signed={signed} count={n} others={others} charge={charge}/>
  </>
}
function Solve({number,signed,count,others,charge}){
  const [v,set]=useState(0)
  const sum=count*v+others
  return <>
    <Slider label={'Per atom · '+signed(v)} min={-4} max={7} value={v} set={set}/>
    <div className="rx-pair"><strong>Sum<br/>{signed(sum)}</strong><strong>Target<br/>{signed(charge)}</strong></div>
    <output>{number===v?'Correct · '+signed(v):sum<charge?'Raise the number':'Lower the number'}</output>
    <figcaption>Multiply your choice by {count} for the selected element. The other atoms contribute {signed(others)} in total. Match the overall charge.</figcaption>
  </>
}
function Agents(){
  const [i,set]=useState(0)
  const [role,choose]=useState(0)
  const [eq,donor,acceptor,why]=agents[i]
  const items=i===0?[donor,acceptor]:[acceptor,donor]
  return <><strong>Identify the agent</strong>
    <Options items={['Zinc','Copper oxide','Tin ions']} value={i} set={set}/>
    <div className="rx-formula"><Notation>{eq}</Notation></div>
    <Pick name="Look for the" items={['Oxidising agent','Reducing agent']} value={role} set={choose}/>
    <Quiz key={i+'-'+role} prompt={role?'Which reactant loses electrons?':'Which reactant gains electrons?'}
      items={items} answer={items.indexOf(role?donor:acceptor)} reason={why}/>
  </>
}
function Colour(){
  const [i,set]=useState(0)
  return <><strong>Interpret a colour change</strong>
    <Pick name="Reagent" items={['Acidified manganate(VII)','Potassium iodide']} value={i} set={set}/>
    <div className="rx-pair"><span><Swatch name={i?'Colourless':'Purple'}/></span>→<span><Swatch name={i?'Brown':'Colourless'}/></span></div>
    <Quiz key={i} prompt="What role did the unknown substance play?" items={['Oxidising agent','Reducing agent']} answer={1-i}
      reason={i?'Iodide lost electrons to form iodine. The unknown accepted them.':'Manganese went from +7 to +2. The unknown supplied electrons.'}/>
  </>
}
const figures={change:Change,surface:Surface,threshold:Threshold,apparatus:Apparatus,rates:Rates,hydrates:Hydrates,balance:Balance,shifts:Shifts,industry:Industry,numbers:Numbers,agents:Agents,colour:Colour}
export default function ReactionFigures({kind}){
  const Figure=figures[kind]
  return Figure?<figure className="am-figure chem-figure rx-figure"><Figure/></figure>:null
}
