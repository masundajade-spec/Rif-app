import {useState} from 'react'
import {Pick,Options,Slider,Quiz} from './ChemistryControls'
import {series,pairs,exchange,corrosion} from './metalModels'
import './metals.css'

function Layers({alloy=false}){
  const [i,set]=useState(0)
  const mixed=alloy && i===1
  const slip=!alloy && i===1
  return <>
    <strong>{alloy?'Spot the disrupted rows':'Shape a pure metal'}</strong>
    <Options items={alloy?['Copper','Brass']:['Before','After slip']} value={i} set={set}/>
    <svg viewBox="0 0 256 118" role="img" aria-label={mixed?'Larger outlined atoms distort two rows in brass.':slip?'The upper two rows have moved one place to the right.':'Four regular rows of equal particles.'}>
      {Array.from({length:32},(_,n)=>{
        const row=Math.floor(n/8),col=n%8
        const zinc=mixed && (n===10||n===21)
        const offset=mixed && (row===1||row===2) ? Math.sign(col-(row===1?2:5))*3 : 0
        return <circle key={n} cx={21+col*27+offset+(slip&&row<2?27:0)} cy={20+row*26}
          r={zinc?14:10} strokeWidth={zinc?2:1} fill={zinc?'none':'var(--metal)'} fillOpacity=".4"/>
      })}
    </svg>
    <figcaption>{alloy?(mixed?'The larger rings represent zinc. Nearby copper atoms shift, making slip harder. Sizes exaggerated.':'All the copper atoms fit into regular rows. Compare with brass.'):(slip?'The layers have slipped. Attraction to mobile electrons still holds the metal together.':'The circles represent ions. The mobile electrons between them are omitted.')}</figcaption>
  </>
}

function Cable(){
  const [volume,set]=useState(100)
  return <>
    <strong>Same volume, different mass</strong>
    <Slider label={'Volume of each sample · '+volume+' cm³'} min={10} max={200} step={10} value={volume} set={set}/>
    <output>{[['Aluminium',27],['Copper',89]].map(([name,d])=>
      <span key={name}>{name} · {volume*d/10} g<span className="mt-bar" style={{width:(volume*d/178)+'%'}}/></span>)}</output>
    <figcaption>Both bars use the same scale, from 0 to 1780 g. Double the volume and compare the masses.</figcaption>
  </>
}
function Series(){
  const [i,set]=useState(6)
  const [symbol,name]=series[i]
  return <>
    <strong>Most reactive first</strong>
    <Pick name="Locate an element" items={series.map(([s,n])=>n+' ('+s+')')} value={i} set={set}/>
    <div className="mt-series">{series.map(([s])=><span key={s} aria-current={s===symbol}>{s}</span>)}</div>
    <output>{name}{i===5?' is the comparison point for carbon reduction.':i===8?' is the comparison point for acid reactions.':
      i<5?' is above carbon. Its oxide resists reduction with carbon.':
      i<8?' is below carbon but above hydrogen. It can displace hydrogen from dilute hydrochloric acid.':
      ' is below hydrogen. It will not displace hydrogen from dilute hydrochloric acid.'}</output>
    <figcaption>Read each row from left to right, starting at the top. C and H are non-metals.</figcaption>
  </>
}
function Swap(){
  const [a,solid]=useState(2)
  const [b,solution]=useState(3)
  const result=exchange(a,b)
  return <>
    <strong>Predict the deposit</strong>
    <Pick name="Solid metal" items={pairs.map(p=>p[0])} value={a} set={solid}/>
    <Pick name="Ions in solution" items={pairs.map(p=>p[1])} value={b} set={solution}/>
    <output>{result.equation||'No displacement'}<br/>{result.reason}</output>
    <figcaption>Compare clean metals in the simple displacement model. Unchanged ions are omitted.</figcaption>
  </>
}

function Rust({protect=false}){
  const [oxygen,setAir]=useState(true)
  const [water,setWater]=useState(true)
  const [scratched,setScratch]=useState(true)
  const [i,set]=useState(protect?2:0)
  const coatings=['Bare steel','Paint','Zinc']
  const coated=i!==0
  const exposed=!coated||scratched
  return <>
    <strong>{protect?'Does the coating still work?':'Change one condition at a time'}</strong>
    {protect?<><Options items={coatings} value={i} set={set}/>
      {coated&&<label><input type="checkbox" checked={scratched} onChange={e=>setScratch(e.target.checked)}/> Scratch through coating</label>}</>:
      <><label><input type="checkbox" checked={water} onChange={e=>setWater(e.target.checked)}/> Water present</label>
      <label><input type="checkbox" checked={oxygen} onChange={e=>setAir(e.target.checked)}/> Oxygen present</label></>}
    <svg viewBox="0 0 260 108" role="img" aria-label={coatings[i]+(coated&&scratched?' with a scratch':'')+(water?' under a film of water':' in dry conditions')+(oxygen?' with oxygen':' without oxygen')}>
      {water&&<rect x="12" y="28" width="236" height="36" fill="#53a4cf" fillOpacity=".28" stroke="none"/>}
      <text x="130" y="19" textAnchor="middle">{oxygen?'Oxygen present':'No oxygen'}</text>
      <rect x="12" y="64" width="236" height="34" fill="currentColor" fillOpacity=".09"/>
      <text x="130" y="86" textAnchor="middle">Steel</text>
      {coated&&<path d={scratched?'M12 57H112 M148 57H248':'M12 57H248'} stroke="var(--metal)" strokeWidth="12"/>}
      {exposed&&water&&oxygen&&i!==2&&<path d="M117 64l6-7 8 4 4-5 8 8Z" fill="#b7582b"/>}
      {water&&<text x="130" y="44" textAnchor="middle">Water</text>}
    </svg>
    <output>{corrosion(oxygen,water,coatings[i],scratched)}</output>
    <figcaption>{protect?'The coating is in electrical contact with steel. Compare paint and zinc at the same scratch.':'The brown patch represents rust after several days. Salt is absent in this model.'}</figcaption>
  </>
}
function Furnace(){
  const [i,set]=useState(0)
  const stages=['Hot air and coke','Carbon monoxide','Ore reduction','Slag separation']
  const notes=['Carbon burns in the hot air near the base. It releases heat and forms CO₂.',
    'CO₂ passes over more hot coke, forming CO. The gas rises.',
    'CO removes oxygen from Fe₂O₃ in the descending ore. Iron forms and moves down.',
    'CaO from limestone reacts with silica. Molten slag floats above the denser iron.']
  return <>
    <strong>Inside the blast furnace</strong>
    <Pick name="Follow a stage" items={stages} value={i} set={set}/>
    <svg viewBox="0 0 262 226" role="img" aria-label="Ore, coke and limestone descend against rising gases. Hot air enters low down. Slag collects above molten iron.">
      <text x="131" y="15" textAnchor="middle">Ore, coke, limestone ↓</text>
      <path d="M52 24L25 144L36 174V214H146V174L157 144L130 24" strokeWidth="3"/>
      <path d="M54 120V44m-6 8 6-8 6 8 M112 44V119m-6-8 6 8 6-8" strokeWidth="2"/>
      <text x="64" y="79">Gas</text>
      <path d="M7 157H47l-7-6m7 6-7 6 M173 157H132l7-6m-7 6 7 6" strokeWidth="2"/>
      <rect x="36" y="174" width="110" height="15" fill="#e4bd65" fillOpacity=".65"/>
      <rect x="36" y="189" width="110" height="25" fill="#d76437" fillOpacity=".65"/>
      {['Ore + CO','CO forms','Hot air','Slag','Iron'].map((s,j)=>{
        const y=[53,122,157,182,205][j]
        return <g key={s}><path d={'M'+[119,126,145,146,146][j]+' '+y+'H177'} strokeDasharray="3 2"/>
          <text x="181" y={y+4} fontWeight={i===[2,1,0,3,3][j]?800:400}>{s}</text></g>
      })}
    </svg>
    <output>{notes[i]}</output>
    <figcaption>The furnace runs continuously. These stages occur together in different regions.</figcaption>
  </>
}
function Cell(){
  const [i,set]=useState(0)
  return <>
    <strong>Follow the ions</strong>
    <Options items={['Cathode','Anode']} value={i} set={set}/>
    <svg viewBox="0 0 260 184" role="img" aria-label="Positive carbon anodes dip into the electrolyte above liquid aluminium. The negative carbon lining lies beneath it.">
      <text x="130" y="17" textAnchor="middle">Carbon anodes (+)</text>
      <path d="M14 50V150H246V50" strokeWidth="10"/>
      <rect x="19" y="55" width="222" height="68" fill="#57a5cf" fillOpacity=".22"/>
      <rect x="19" y="123" width="222" height="22" fill="var(--metal)" fillOpacity=".33"/>
      {[38,184].map(x=><rect key={x} x={x} y="26" width="38" height="60" fill="currentColor"/>)}
      <text x="130" y="75" textAnchor="middle" fontWeight="bold">{i?'O²⁻ →':'Al³⁺ ↓'}</text>
      <text x="130" y="110" textAnchor="middle">Molten electrolyte</text>
      <text x="130" y="139" textAnchor="middle">Liquid aluminium</text>
      <text x="130" y="176" textAnchor="middle">Carbon lining (−)</text>
    </svg>
    <output>{i?'2O²⁻ → O₂ + 4e⁻':'Al³⁺ + 3e⁻ → Al'}</output>
    <figcaption>{i?'Oxide ions lose electrons. Oxygen reacts with the hot anode.':'Aluminium ions gain electrons at the cathode. The liquid metal collects below the bath.'}</figcaption>
  </>
}
const panels={slip:Layers,alloy:Layers,cable:Cable,series:Series,swap:Swap,rust:Rust,protect:Rust,furnace:Furnace,cell:Cell,
  products:()=> <Quiz prompt="A white oxide and hydrogen form when hot magnesium reacts. Which reactant fits both products?" items={['Oxygen','Steam','Dilute HCl']} answer={1} reason="Steam supplies both O and H. Oxygen has no hydrogen, and hydrochloric acid gives a chloride."/>,
  evidence:()=> <Quiz prompt="P displaces Q. R displaces Q. Which comparison would settle the order?" items={['P with Q ions','R with Q ions','P with R ions']} answer={2} reason="Compare P with R directly. Both are already known to be above Q."/>
}
export default function MetalFigures({kind}){
  const Panel=panels[kind]
  return <figure className="am-figure chem-figure rx-figure mt-figure"><Panel alloy={kind==='alloy'} protect={kind==='protect'}/></figure>
}
