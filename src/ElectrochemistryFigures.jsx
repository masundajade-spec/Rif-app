import {useState} from 'react'
import {reactions,transfer,melts,salts,copperModel,cases} from './electrochemistryModels'
import Notation from './Notation'
import './electrochemistry.css'

function Choices({labels,index,change}){
  return <div className="chem-switch">{labels.map((label,i)=><button type="button" key={label}
    aria-pressed={i===index} onClick={()=>change(i)}>{label}</button>)}</div>
}
function Select({label,values,value,change}){
  return <label>{label}<select value={value} onChange={e=>change(e.target.value)}>
    {values.map(v=><option key={v}>{v}</option>)}
  </select></label>
}
function Arrow({x,y,angle=0,length=32}){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'} stroke="var(--metal)" strokeWidth="2">
    <path d={'M0 0h'+length+'m-6 -5l6 5 -6 5'}/>
  </g>
}
function Bubbles({x}){
  return <g>{[[0,0,4],[5,-15,5],[-3,-28,3],[5,-36,3]].map(([dx,dy,r])=>
    <circle key={dy} cx={x+dx} cy={159+dy} r={r} strokeWidth="1.6"/>)}</g>
}
function Cell({children,blue=0,copper=false,reverse=false,plate=false,step=0}){
  const half=14+(copper?4:0)
  const left=reverse?'Anode +':'Cathode −',right=reverse?'Cathode −':'Anode +'
  return <svg viewBox="0 0 280 222" aria-hidden="true">
    <path d="M48 50V21H91M189 21H232V50" strokeWidth="2"/>
    <rect x="91" y="5" width="98" height="32" rx="6"/>
    <text x="140" y="26" textAnchor="middle">DC</text>
    <text x="98" y="27" className="chem-sign">{reverse?'+':'−'}</text>
    <text x="166" y="27" className="chem-sign">{reverse?'−':'+'}</text>
    <Arrow x={reverse?52:86} y={21} angle={reverse?0:180}/>
    <Arrow x={reverse?194:228} y={21} angle={reverse?0:180}/>
    <text x="62" y="41">e⁻</text><text x="203" y="41">e⁻</text>
    <text x="48" y="65" textAnchor="middle">{left}</text>
    <text x="232" y="65" textAnchor="middle">{right}</text>
    <path d="M48 71V90M232 71V90"/>
    <rect x="14" y="112" height="78" width="252" fill={blue?'#159fea':'var(--metal)'} opacity={blue||.11} stroke="none"/>
    <path d="M14 97V190H266V97M14 112H266" strokeWidth="1.7"/>
    {plate?<g fill="var(--edge)" strokeWidth="1.5"><path d="M44 86h8v55c19 16 10 37 -4 37s-23-21-4-37Z"/>
      {!reverse&&<path d="M44 114v27c-19 16-10 37 4 37s23-21 4-37v-27" stroke="#8b9bb1" strokeWidth="4" fill="none"/>}</g>:
      <rect x={48-half} y="84" width={2*half} height="91" rx="2" fill={copper?'#bb734e':'var(--ink)'}/>}
    <rect x={232-half} y="84" width={2*half} height={28} rx="2" fill={copper?'#bb734e':plate?'var(--edge)':'var(--ink)'}/>
    <rect x={232-half+step} y="112" width={2*(half-step)} height="63" rx="2" fill={copper?'#bb734e':plate?'var(--edge)':'var(--ink)'}/>
    {children}
  </svg>
}
function Pair({left,right}){
  return <g textAnchor="middle" className="ec-product"><text x="48" y="212">{left}</text><text x="232" y="212">{right}</text></g>
}
function ChargePath(){
  const [view,set]=useState(0)
  const captions=['Follow the arrows marked e⁻. The negative terminal sends electrons to the cathode. Electrons leave the anode for the positive terminal.',
    'In molten magnesium chloride, Mg²⁺ drifts left to the negative cathode. Cl⁻ drifts right to the positive anode. Arrows show the direction of drift.',
    'At the left electrode each Mg²⁺ gains two electrons. At the right electrode two Cl⁻ give up two electrons between them. No free electrons cross the melt.']
  return <>
    <strong>Trace the circuit through molten MgCl₂</strong>
    <Choices labels={['Wires','Melt','Surfaces']} index={view} change={set}/>
    <Cell>
      {view===0?<><Arrow x={48} y={26} angle={90} length={20}/><Arrow x={232} y={46} angle={-90} length={20}/></>:
        view===1?<><text x="128" y="137">Mg²⁺</text><Arrow x={120} y={132} angle={180}/>
          <text x="113" y="170">Cl⁻</text><Arrow x={144} y={165}/></>:
          <><text x="75" y="136">Gain 2e⁻</text><text x="153" y="169">Lose 2e⁻</text></>}
      <Pair left={view===2?'Mg':'−'} right={view===2?'Cl₂':'+'}/>
    </Cell>
    <figcaption aria-live="polite">{captions[view]}</figcaption>
  </>
}
function Balance(){
  const [choice,set]=useState(reactions[0].label)
  const [side,setSide]=useState(0),[n,setN]=useState(0)
  const r=reactions.find(r=>r.label===choice),state=transfer(r,side?'right':'left',n+1)
  const term=(n?n+1:'')+'e⁻'
  const equation=r.left+(side?'':' + '+term)+' → '+r.right+(side?' + '+term:'')
  return <>
    <strong>Balance the electrical charge</strong>
    <Select label="Reaction" values={reactions.map(r=>r.label)} value={choice} change={set}/>
    <Choices labels={['Electrons on left','Electrons on right']} index={side} change={setSide}/>
    <Choices labels={['1e⁻','2e⁻','3e⁻']} index={n} change={setN}/>
    <div className="ec-formula"><Notation>{equation}</Notation></div>
    <output>Left charge {state.left} · Right charge {state.right}</output>
    <figcaption aria-live="polite">{state.balanced?(side?'Balanced. Electrons leave in oxidation at the anode.':'Balanced. Electrons enter in reduction at the cathode.'):
      (r.charge>0)===Boolean(side)?'Try the opposite side. Electrons make the charge on their side more negative.':'Adjust the number of electrons until the charges match.'}</figcaption>
  </>
}
function Products({molten=false}){
  const [index,set]=useState(molten?0:1)
  const rows=molten?melts:salts
  const [,left,right,notes]=rows[index]
  return <>
    <strong>{molten?'Compare three molten salts':'Sodium chloride in three conditions'}</strong>
    <Choices labels={rows.map(r=>r[0])} index={index} change={set}/>
    <Cell>
      {left==='H₂'?<Bubbles x={80}/>:<path d={left==='Pb'?'M31 186Q48 169 65 186Z':'M26 113Q30 97 34 113Z'} fill="#a6adb4"/>}
      <Bubbles x={200}/>
      <text x="140" y="147" textAnchor="middle">{molten?rows[index][0]+'(l)':index?'NaCl(aq)':'NaCl(l)'}</text>
      <Pair left={left} right={right}/>
    </Cell>
    <figcaption aria-live="polite">{notes} Symbols beneath each electrode identify the products. Their collection positions are schematic.</figcaption>
  </>
}
function Volumes(){
  const [oxygen,set]=useState(12)
  return <>
    <strong>Collect the gases above dilute acid</strong>
    <label>Oxygen collected · {oxygen} cm³
      <input type="range" min="0" max="25" value={oxygen} onChange={e=>set(e.target.valueAsNumber)}/>
    </label>
    <svg viewBox="0 0 272 198" aria-hidden="true">
      {[2*oxygen,oxygen].map((v,i)=><g key={i} transform={'translate('+(i?170:37)+' 0)'}>
        <text x="27" y="19" textAnchor="middle">{i?'O₂':'H₂'}</text>
        <rect x="0" y="30" width="54" height={v*2.4} fill="var(--metal)" stroke="none" opacity=".35"/>
        <rect x="0" y={30+v*2.4} width="54" height={128-v*2.4} fill="#159fea" stroke="none" opacity=".18"/>
        <path d="M0 158V30H54V158" strokeWidth="2"/>
        {[0,10,20,30,40,50].map(t=><g key={t}><path d={'M44 '+(30+t*2.4)+'h10'}/><text x="59" y={35+t*2.4}>{t}</text></g>)}
        <text x="27" y="184" textAnchor="middle">{i?'Anode +':'Cathode −'}</text>
      </g>)}
    </svg>
    <output>H₂ · {2*oxygen} cm³ · O₂ · {oxygen} cm³</output>
    <figcaption>The gas at the top displaces liquid downwards. Both scales read in cm³. Compare equal temperatures and pressures with no gas lost.</figcaption>
  </>
}
function Copper(){
  const [mode,setMode]=useState(0),[step,set]=useState(4)
  const {cathode,anode,dissolved}=copperModel(mode,step)
  return <>
    <strong>Where does the replacement copper come from?</strong>
    <Choices labels={['Graphite rods','Copper rods']} index={mode} change={setMode}/>
    <label>Charge passed · {step} of 8 equal steps
      <input type="range" min="0" max="8" value={step} onChange={e=>set(e.target.valueAsNumber)}/>
    </label>
    <Cell copper={mode===1} blue={.44*dissolved/128} step={mode?step:0}>
      {step>0 && <path d={mode?'M30 114v61h36v-61':'M34 114v61h28v-61'} stroke="#c17545" strokeWidth={step*1.9}/>}
      {step>0 && !mode && <Bubbles x={198}/>}
      <text x="136" y="151" textAnchor="middle">CuSO₄(aq)</text>
      <Pair left={(cathode/100).toFixed(2)+' g'} right={(anode/100).toFixed(2)+' g'}/>
    </Cell>
    <output>Copper in solution · {(dissolved/100).toFixed(2)} g</output>
    <figcaption aria-live="polite">{!step?'Before electrolysis, both cells have the same starting masses and colour.':mode?
      'Copper leaves the anode as ions at the same rate as copper deposits on the cathode. The colour holds steady.':
      'Oxygen bubbles form at the graphite anode. The blue fades as copper ions leave the solution.'} Masses below the rods are model readings at constant solution volume.</figcaption>
  </>
}
function Plating(){
  const [mode,set]=useState(0)
  return <>
    <strong>Which lead should the spoon use?</strong>
    <Choices labels={['Spoon negative','Spoon positive']} index={mode} change={set}/>
    <Cell plate reverse={mode===1}>
      <text x="140" y="139" textAnchor="middle">Ag⁺</text>
      <Arrow x={mode?160:120} y={134} angle={mode?0:180}/>
      <text x="140" y="171" textAnchor="middle">AgNO₃(aq)</text>
      <Pair left="Spoon" right="Silver"/>
    </Cell>
    <figcaption aria-live="polite">{mode?'The silver electrode is now the cathode. Silver ions gain electrons there. The spoon is the anode and may corrode.':'Silver ions gain electrons at the spoon. The grey outline marks the deposited layer of silver. The silver anode replenishes the solution.'}</figcaption>
  </>
}
function Predict(){
  const [index,set]=useState(0)
  const [left,setLeft]=useState('Choose'),[right,setRight]=useState('Choose')
  const [name,cat,an,reason]=cases[index]
  const done=left!=='Choose'&&right!=='Choose'
  const correct=left===cat&&right===an
  function next(){
    set((index+1)%cases.length)
    setLeft('Choose')
    setRight('Choose')
  }
  return <>
    <strong>Predict the products · {index+1} of {cases.length}</strong>
    <div className="ec-formula">{name}</div>
    <Select label="Cathode (−)" values={['Choose','Cu','H₂','Na','Mg','K']} value={left} change={setLeft}/>
    <Select label="Anode (+)" values={['Choose','Cl₂','O₂','Br₂','I₂']} value={right} change={setRight}/>
    <output>{!done?'Use inert electrodes. Choose both products.':correct?'Correct. '+reason:
      left!==cat && right!==an?'Check both electrodes. First decide whether water is present.':
      left!==cat?'The anode is correct. At the cathode, consider whether water can compete with the metal ions.':
      'The cathode is correct. Check the anion and the concentration at the anode.'}</output>
    <button type="button" onClick={next}>{index===cases.length-1?'Start again':'Next case'} ›</button>
    <figcaption>Try again as often as you need. This practice does not affect your checkpoint score.</figcaption>
  </>
}
function Fuel(){
  const [view,set]=useState(0)
  const note=['Hydrogen enters on the left. Oxygen enters on the right. Water forms at the cathode in this membrane design.',
    'Electrons travel from the negative anode through the motor to the positive cathode. The cell supplies electrical energy.',
    'Hydrogen ions pass through the membrane. At the cathode, oxygen, hydrogen ions and electrons combine to form water.']
  return <>
    <strong>Two routes through a fuel cell</strong>
    <Choices labels={['Gases','Electrons','Ions']} index={view} change={set}/>
    <svg viewBox="0 0 280 226" aria-hidden="true">
      <path d="M63 80V26H107M173 26H217V80" strokeWidth={view===1?3:1.5}/>
      <rect x="107" y="10" width="66" height="32" rx="6"/>
      <text x="140" y="31" textAnchor="middle">Motor</text>
      <Arrow x={67} y={26}/><Arrow x={178} y={26}/>
      <text x="77" y="18">e⁻</text><text x="187" y="18">e⁻</text>
      <text x="72" y="63">−</text><text x="193" y="63">+</text>
      <rect x="48" y="80" width="30" height="99" rx="3" fill="var(--ink)" opacity=".65"/>
      <rect x="202" y="80" width="30" height="99" rx="3" fill="var(--ink)" opacity=".65"/>
      <rect x="78" y="80" width="124" height="99" fill="var(--metal)" opacity={view===2 ? .28 : .09}/>
      <text x="140" y="101" textAnchor="middle">Membrane</text>
      <text x="140" y="132" textAnchor="middle">H⁺</text>
      <Arrow x={89} y={147} length={101}/>
      <text x="10" y="103">H₂</text><Arrow x={7} y={115}/>
      <text x="250" y="103">O₂</text><Arrow x={273} y={115} angle={180}/>
      <Arrow x={237} y={149}/><text x="242" y="171">H₂O</text>
      <text x="63" y="202" textAnchor="middle">Anode −</text>
      <text x="217" y="202" textAnchor="middle">Cathode +</text>
    </svg>
    <figcaption aria-live="polite">{note[view]}</figcaption>
  </>
}
const figures={path:ChargePath,balance:Balance,melt:Products,salt:Products,volumes:Volumes,copper:Copper,plate:Plating,predict:Predict,fuel:Fuel}
export default function ElectrochemistryFigures({kind}){
  const Diagram=figures[kind]
  return <figure className="am-figure chem-figure ec-figure"><Diagram molten={kind==='melt'}/></figure>
}
