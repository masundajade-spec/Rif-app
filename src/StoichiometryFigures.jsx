import {useState} from 'react'
import {particleCount,ammoniaCounts,waterReaction,trials,titre,saltConcentration} from './stoichiometryModels'
import './stoichiometry.css'

const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i))
function Options({choices,value,onChange}){
  return <div className="chem-switch">{choices.map((choice,i)=>
    <button key={choice} type="button" aria-pressed={i===value} onClick={()=>onChange(i)}>{choice}</button>)}</div>
}
function Slider({value,onChange,min,max,step=1,label,unit}){
  return <label>{label} · {value} {unit}
    <input type="range" min={min} max={max} step={step} value={value}
      aria-valuetext={value+' '+unit} onChange={e=>onChange(e.target.valueAsNumber)}/>
  </label>
}
function Molecules(){
  const [count,setCount]=useState(2)
  return <>
    <strong>Count the molecules of peroxide</strong>
    <Slider value={count} onChange={setCount} label="Molecules" unit="H₂O₂" min={1} max={4}/>
    <svg viewBox={'0 0 260 '+(count*42)} aria-hidden="true">
      {series(count,i=><g key={i} transform={'translate(0 '+(i*42+21)+')'}>
        <path d="M52 0H208" strokeWidth="2"/>
        {['H','O','O','H'].map((symbol,j)=><g key={j} transform={'translate('+(52+j*52)+' 0)'}>
          <circle r={symbol==='O'?17:13} fill="var(--paper)" stroke={symbol==='O'?'var(--metal)':'currentColor'} strokeWidth="2"/>
          <text textAnchor="middle" y="5">{symbol}</text>
        </g>)}
      </g>)}
    </svg>
    <output>{count===1?'':count}H₂O₂ · {2*count} H atoms and {2*count} O atoms</output>
    <figcaption>Each row is a separate molecule. The lines show which atoms are joined. Bond angles are omitted. The simplest ratio stays 1 to 1.</figcaption>
  </>
}
function Charges(){
  const [al,setAl]=useState(1),[so,setSo]=useState(1)
  const net=3*al-2*so
  return <>
    <strong>Can you make aluminium sulfate?</strong>
    <Slider value={al} onChange={setAl} min={1} max={4} label="Aluminium ions" unit="Al³⁺"/>
    <Slider value={so} onChange={setSo} min={1} max={6} label="Sulfate ions" unit="SO₄²⁻"/>
    <svg viewBox="0 0 264 88" aria-hidden="true">
      {[al,so].map((n,row)=> <g key={row} transform={'translate(0 '+(row*42)+')'}>
        {series(n,i=><g key={i} transform={'translate('+(i*(row?42:63)+6)+' 0)'}>
          <rect x="0" y="4" rx="6" width={row?38:59} height="34" stroke="var(--metal)"/>
          {series(row?2:3,j=><text x={10+19*j} y="26" textAnchor="middle" key={j}>{row?'−':'+'}</text>)}
        </g>)}
      </g>)}
    </svg>
    <output>+{al*3} − {so*2} = {net>0?'+':''}{net}</output>
    <figcaption aria-live="polite">Each box represents one ion. {net>0?'More positive charge. Add sulfate or remove aluminium ions.':net<0?'More negative charge. Add aluminium or remove sulfate ions.':al===2?'Neutral in the simplest ratio. The formula is Al₂(SO₄)₃.':'Neutral. Divide both counts by two to find the simplest ratio.'}</figcaption>
  </>
}
function Balance(){
  const [coeff,setCoeff]=useState([1,1,1])
  const {left,right,balanced,simplest}=ammoniaCounts(coeff)
  return <>
    <strong>Balance the formation of ammonia</strong>
    <div className="sto-coeff">{['N₂','H₂','NH₃'].map((label,i)=>
      <label key={label}>{i===0?'':i===1?'+ ':'→ '}{label}
        <select aria-label={label+' coefficient'} value={coeff[i]} onChange={e=>setCoeff(coeff.map((n,j)=>i===j?Number(e.target.value):n))}>
          {series(6,j=><option key={j}>{j+1}</option>)}
        </select>
      </label>)}</div>
    <output className="sto-centre">{coeff[0]}N₂ + {coeff[1]}H₂ → {coeff[2]}NH₃</output>
    <table className="sto-table"><thead><tr><th>Atoms</th><th>Left</th><th>Right</th></tr></thead>
      <tbody>{['N','H'].map((atom,i)=><tr key={atom}><th scope="row">{atom}</th><td>{left[i]}</td><td>{right[i]}</td></tr>)}</tbody>
    </table>
    <figcaption aria-live="polite">{simplest?'Balanced in the smallest integers. Omit the 1 when writing N₂ + 3H₂ → 2NH₃.':balanced?'Balanced. Can you divide all three numbers by the same factor?':left[0]!==right[0]?'Match the nitrogen atoms. Each N₂ gives two N atoms.':'Nitrogen balances. Count three H atoms for each NH₃ molecule.'}</figcaption>
  </>
}
function Moles(){
  const [mass,setMass]=useState(9)
  const mol=mass/18
  return <>
    <strong>Count particles in a water sample</strong>
    <Slider value={mass} onChange={setMass} min={4.5} max={36} step={4.5} label="Water mass" unit="g"/>
    <svg viewBox="0 0 264 98" aria-hidden="true">
      {series(8,i=><g key={i} transform={'translate('+(i*32+20)+' 28)'}>
        <rect x="-14" y="-13" width="28" height="26" rx="4" stroke="var(--metal)" fill={i<mol*4?'var(--metal)':'none'}/>
        <rect x="-14" y="22" width="28" height="26" rx="4" stroke="var(--metal)" fill={i<4?'var(--metal)':'none'}/>
      </g>)}
      <text x="5" y="94">Reference · 1 mol</text>
    </svg>
    <output>{mass} ÷ 18 = {mol} mol of H₂O</output>
    <figcaption aria-live="polite">The top row is your sample. Each filled block represents 0.25 mol. You have {particleCount(mol)} molecules and {particleCount(mol*3)} atoms in total, approximately.</figcaption>
  </>
}
function Limiting(){
  const [h,setH]=useState(6)
  const {water,spareH,spareO}=waterReaction(h)
  return <>
    <strong>Which gas runs out first?</strong>
    <Slider label="Hydrogen" value={h} onChange={setH} min={1} max={8} unit="mol"/>
    <svg viewBox="0 0 266 137" aria-hidden="true">
      {[[h,'H₂ supplied'],[2,'O₂ supplied'],[water,'H₂O made'],[spareH,'H₂ left'],[spareO,'O₂ left']].map(([amount,name],i)=>
        <g key={name} transform={'translate(0 '+(i*27+2)+')'}>
          <text x="4" y="16">{name}</text>
          {series(8,j=><rect key={j} x={94+j*17} y="4" width="14" height="15" rx="2" opacity=".25"/>)}
          {series(Math.ceil(amount),j=><rect key={j} x={94+j*17} y="4" width={14*Math.min(1,amount-j)} height="15" rx="2" fill="var(--metal)" stroke="none"/>)}
          <text x="262" y="16" textAnchor="end">{amount}</text>
        </g>)}
    </svg>
    <output>{spareH?'Oxygen limits the reaction':spareO?'Hydrogen limits the reaction':'Both gases are used up'}</output>
    <figcaption aria-live="polite">Each full block is 1 mol. With 2 mol of oxygen available, {water} mol of water forms. There is {spareH} mol of H₂ and {spareO} mol of O₂ left.</figcaption>
  </>
}
function Dilution(){
  const [volume,setVolume]=useState(250)
  const c=saltConcentration(volume)
  return <>
    <strong>Add water to a fixed amount of salt</strong>
    <Slider label="Final volume" value={volume} onChange={setVolume} min={100} max={500} step={50} unit="cm³"/>
    <svg viewBox="0 0 264 166" aria-hidden="true">
      <path d="M38 8V150H176V8" strokeWidth="2"/>
      <rect x="39" y={150-volume/4} width="136" height={volume/4} fill="var(--metal)" opacity=".16" stroke="none"/>
      <path d={'M38 '+(150-volume/4)+'h138'} stroke="var(--metal)" strokeWidth="2"/>
      {series(5,i=><g key={i}><path d={'M170 '+(125-i*25)+'h14'}/><text x="190" y={130-i*25}>{(i+1)*100} cm³</text></g>)}
      {series(12,i=><circle key={i} r="3.2" cx={54+(i%6)*21} cy={150-volume/4*(i<6 ? .28 : .72)} fill="var(--ink)" stroke="none"/>)}
    </svg>
    <output>0.0500 ÷ {(volume/1000).toFixed(3)} ≈ {c.toPrecision(3)} mol/dm³</output>
    <figcaption>Dots represent equal portions of the original solute. The total stays at 0.0500 mol. Compare 250 cm³ with 500 cm³. What happens to the concentration?</figcaption>
  </>
}
function Reading({value,x,title}){
  // Each magnified view is centred around the lower tenth of a cm³.
  const base=Math.floor(value/10)*10
  const bottom=92+(value-base)*.95
  return <g transform={'translate('+x+' 0)'}>
    <text y="17" x="57" textAnchor="middle">{title}</text>
    <path d="M9 27V156M65 27V156" strokeWidth="1.5"/>
    <path d={'M10 '+(bottom-10)+'q27 20 54 0 V156H10Z'} fill="var(--metal)" opacity=".23" stroke="none"/>
    <path d={'M10 '+(bottom-10)+'q27 20 54 0'} strokeWidth="2"/>
    {series(13,i=>{
      const mark=base+(i-6)*10,y=92+(i-6)*9.5
      return <g key={i}><path d={'M65 '+y+'h'+(mark%50===0?'-21':'-9')}/>
        {mark%50===0 && <text x="70" y={y+4}>{(mark/100).toFixed(1)}</text>}</g>
    })}
    <path d={'M9 '+bottom+'h58'} stroke="var(--metal)" strokeDasharray="3 3"/>
    <text x="54" y="177" textAnchor="middle">{(value/100).toFixed(2)} cm³</text>
  </g>
}
function Titration(){
  const [index,setIndex]=useState(0)
  const pair=trials[index]
  return <>
    <strong>Compare three repeat titres</strong>
    <Options choices={['Trial 1','Trial 2','Trial 3']} value={index} onChange={setIndex}/>
    <svg viewBox="0 0 248 185" aria-hidden="true">
      <Reading value={pair[0]} x={6} title="Initial"/>
      <Reading value={pair[1]} x={133} title="Final"/>
    </svg>
    <output>{(pair[1]/100).toFixed(2)} − {(pair[0]/100).toFixed(2)} = {(titre(pair)/100).toFixed(2)} cm³</output>
    <figcaption>The two views magnify different parts of the scale. Read downwards to the dashed line at the lowest point of each meniscus. Each small division is 0.10 cm³.</figcaption>
  </>
}
const comparisons=[
  ['Calcium in CaCO₃','Calcium','Pure carbonate',40,100,'relative mass'],
  ['Carbonate in limestone','Pure carbonate','Sample',20,25,'g'],
  ['Calcium oxide recovered','Actual product','Predicted product',9.52,11.2,'g']
]
function Percent(){
  const [choice,setChoice]=useState(0)
  const [heading,part,whole,a,b,unit]=comparisons[choice]
  const percent=Math.round(100*a/b)
  return <>
    <strong>What counts as the whole?</strong>
    <Options choices={['Composition','Purity','Yield']} value={choice} onChange={setChoice}/>
    <svg viewBox="0 0 260 120" aria-hidden="true">
      <text x="8" y="20">{heading}</text>
      <rect x="8" y="36" width="244" height="34" rx="3"/>
      <rect x="8" y="36" width={2.44*percent} height="34" rx="3" stroke="none" fill="var(--metal)"/>
      <text x="8" y="92">{part} · {a} {unit==='g'?unit:''}</text>
      <text x="8" y="112">{whole} · {b} {unit==='g'?unit:''}</text>
    </svg>
    <output>{a} ÷ {b} × 100 = {percent}%</output>
    <figcaption aria-live="polite">{heading}. The full bar represents {whole.toLowerCase()} ({b}{unit==='g'?' g':' on the relative mass scale'}). The shaded part represents {part.toLowerCase()} ({a}{unit==='g'?' g':''}).</figcaption>
  </>
}
const diagrams={model:Molecules,ions:Charges,balance:Balance,moles:Moles,limit:Limiting,dilute:Dilution,titre:Titration,percent:Percent}
export default function StoichiometryFigures({kind}){
  const Diagram=diagrams[kind]
  return <figure className="am-figure chem-figure sto-figure"><Diagram/></figure>
}
