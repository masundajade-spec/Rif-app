import {useState} from 'react'
import Notation from './Notation'
import {signed,pathway,sketches,checkSketch,examples,energies,total,markTotals} from './energeticsModels'
import './energetics.css'

function Switch({labels,value,change}){
  return <div className="chem-switch">{labels.map((label,i)=>
    <button type="button" key={label} aria-pressed={i===value} onClick={()=>change(i)}>{label}</button>)}</div>
}
function Range({name,value,min,max,change,step=10,unit='kJ/mol'}){
  return <label>{name} · {value} {unit}
    <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={value+' '+unit} onChange={e=>change(e.target.valueAsNumber)}/>
  </label>
}
function Arrow({x,from,to,label}){
  if(from===to)return <text x={x+6} y={to-6}>0</text>
  const dy=Math.sign(from-to)*6
  return <g><path d={'M'+x+' '+from+'V'+to+'m-4 '+dy+'l4 '+(-dy)+' 4 '+dy} strokeWidth="2" stroke="var(--metal)"/>
    <text className="en-arrow" x={x+6} y={(from+to)/2+5}>{label}</text></g>
}
function Temperature(){
  const [cool,set]=useState(0)
  const data=cool?[22,22,17,14,15,16,17]:[22,22,27,30,29,28,27]
  const x=i=>38+37*i,y=t=>38+(32-t)*6
  return <>
    <strong>Read the surroundings</strong>
    <Switch labels={['Warming','Cooling']} value={cool} change={set}/>
    <svg viewBox="0 0 290 219" role="img" aria-label={'Temperature in degrees Celsius at one-minute intervals from minute zero. '+data.join(', ')}>
      <text x="9" y="20">Temperature (°C)</text>
      {[14,18,22,26,30].map(t=><g key={t}><text x="29" textAnchor="end" y={y(t)+5}>{t}</text><path d={'M38 '+y(t)+'H268'} opacity=".18"/></g>)}
      <path d="M38 32V160H270"/>
      <path d="M75 34V160" strokeDasharray="4 4"/>
      <text x="81" y="48">Mix</text>
      <polyline stroke="var(--metal)" strokeWidth="2.5" points={data.map((t,i)=>x(i)+','+y(t)).join(' ')}/>
      {data.map((t,i)=><g key={i}><circle cx={x(i)} cy={y(t)} r={i===3?5:3} fill="var(--metal)" stroke="none"/>
        <text x={x(i)} textAnchor="middle" y="180">{i}</text></g>)}
      <text x="150" y="206" textAnchor="middle">Time (min)</text>
    </svg>
    <output>{data[3]} − 22 = {signed(data[3]-22)} °C</output>
    <figcaption aria-live="polite">{cool?'The liquid cools as the reaction absorbs energy. ΔH is positive.':'The liquid warms as the reaction releases energy. ΔH is negative.'} The turn at minute 3 marks the largest change from the starting temperature.</figcaption>
  </>
}
function Levels(){
  const [end,set]=useState(40)
  const diff=end-100
  return <>
    <strong>Move the product level</strong>
    <Range name="Products" value={end} min={20} max={180} change={set}/>
    <svg viewBox="0 0 290 184" aria-hidden="true">
      <text x="8" y="18">Energy (kJ/mol)</text>
      <path d="M14 103H278" strokeDasharray="3 4" opacity=".5"/>
      <path d={'M14 103H104M184 '+(183-.8*end)+'H278'} strokeWidth="3"/>
      <text x="59" y="94" textAnchor="middle">Reactants</text>
      <text x="231" y={175-.8*end} textAnchor="middle">Products</text>
      <path d={'M130 '+(183-.8*end)+'H184'} strokeDasharray="3 4" opacity=".5"/>
      <Arrow x={130} from={103} to={183-.8*end} label="ΔH"/>
    </svg>
    <output>ΔH = {end} − 100 = {signed(diff)} kJ/mol</output>
    <figcaption aria-live="polite">{diff===0?'No net enthalpy change. The levels coincide.':diff>0?'The products are higher. The reaction absorbs energy.':'The products are lower. The reaction releases energy.'}</figcaption>
  </>
}
function Barrier(){
  const [energy,adjust]=useState(70),[catalyst,set]=useState(0)
  const barrier=catalyst?50:90
  return <>
    <strong>Can this collision succeed?</strong>
    <Switch labels={['Original path','With catalyst']} value={catalyst} change={set}/>
    <Range name="Collision energy" min={10} max={120} change={adjust} value={energy}/>
    <svg viewBox="0 0 290 116" aria-hidden="true">
      <text x="12" y="20">Energy (kJ/mol)</text>
      <rect x="18" y="38" width="252" height="20" rx="4"/>
      <rect x="18" y="38" width={energy*2.1} height="20" fill="var(--metal)" stroke="none" rx="4"/>
      <path d={'M'+(18+barrier*2.1)+' 28v42'} strokeWidth="2.5"/>
      <text x={18+barrier*2.1} y="88" textAnchor="middle">Eₐ = {barrier}</text>
      <text x="18" y="86">0</text><text x="270" y="86" textAnchor="end">120</text>
    </svg>
    <output>{energy<barrier?'Below threshold':energy===barrier?'At threshold':'Above threshold'}</output>
    <figcaption aria-live="polite">{energy<barrier?'This collision has too little energy to react.':'There is enough energy for a reaction if the particles meet in a suitable orientation.'} Values are on a per-mole scale. Try 70 kJ/mol on both paths.</figcaption>
  </>
}

// Use the same vertical scale for the original, reverse and student-drawn pathways.
function Graph({start,peak,end,labels=['Eₐ','ΔH']}){
  const y=n=>237-n
  const r=y(start),p=y(peak),f=y(end)
  return <svg viewBox="0 0 306 288" role="img" aria-label={'Reaction pathway in kilojoules per mole. Reactants '+start+', peak '+peak+', products '+end+'. First arrow '+labels[0]+', second arrow '+labels[1]+'.'}>
    <text x="5" y="17">Energy (kJ/mol)</text>
    {[0,50,100,150,200].map(t=><g key={t}>
      <text x="31" y={y(t)+5} textAnchor="end">{t}</text><path d={'M38 '+y(t)+'H298'} opacity=".13"/>
    </g>)}
    <path d="M38 28V237H300"/>
    <path d={'M84 '+r+'H258M53 '+p+'H150'} strokeDasharray="4 4" opacity=".6"/>
    <path d={'M46 '+r+'H90C118 '+r+' 119 '+p+' 152 '+p+'S191 '+f+' 243 '+f+'H294'} strokeWidth="2.8" stroke="var(--metal)"/>
    <text x="152" y={p-9} textAnchor="middle">{peak}</text>
    <text x="78" y={r+18} textAnchor="middle">{start}</text>
    <text x="281" y={f+(f>=r?17:-9)} textAnchor="middle">{end}</text>
    <Arrow x={53} from={r} to={p} label={labels[0]}/>
    <Arrow x={258} from={r} to={f} label={labels[1]}/>
    <text x="43" y="256">Reactants</text><text x="296" y="256" textAnchor="end">Products</text>
    <text x="171" y="280" textAnchor="middle">Reaction progress →</text>
  </svg>
}
function Profile(){
  const [reverse,set]=useState(0)
  const [start,end]=reverse?[40,100]:[100,40]
  const {activation,delta}=pathway(start,180,end)
  return <>
    <strong>Read the same pathway in both directions</strong>
    <Switch labels={['Forward','Reverse']} value={reverse} change={set}/>
    <Graph start={start} peak={180} end={end}/>
    <output><Notation>{'Eₐ = 180 − '+start+' = '+activation+' kJ/mol'}</Notation><br/>ΔH = {end} − {start} = {signed(delta)} kJ/mol</output>
    <figcaption>{reverse?'The reaction now absorbs energy. It starts lower and has a larger barrier.':'The reaction releases energy overall. It still has a barrier to overcome.'}</figcaption>
  </>
}
function Drawing({task}){
  const [end,move]=useState(70),[peak,raise]=useState(180)
  const [label,select]=useState(0),[feedback,show]=useState('')
  const update=fn=>value=>{fn(value);show('')}
  const names=[['A','B'],['Eₐ','ΔH'],['ΔH','Eₐ']]
  return <>
    <p><Notation>{'Start at '+task.start+' kJ/mol. Draw a pathway with ΔH = '+signed(task.delta)+' kJ/mol and Eₐ = '+task.activation+' kJ/mol.'}</Notation></p>
    <Graph start={task.start} peak={peak} end={end} labels={names[label]}/>
    <Range name="Products" value={end} min={20} max={120} change={update(move)}/>
    <Range name="Peak" value={peak} min={140} max={200} change={update(raise)}/>
    <label>Label the arrows, left to right
      <select value={label} onChange={e=>update(select)(Number(e.target.value))}>
        <option value="0">Choose the labels</option><option value="1">Eₐ then ΔH</option><option value="2">ΔH then Eₐ</option>
      </select>
    </label>
    <button type="button" onClick={()=>show(checkSketch(task,peak,end,label))}>Check my diagram</button>
    <output>{feedback}</output>
  </>
}
function Draw(){
  const [i,set]=useState(0)
  return <>
    <strong>Build your own pathway</strong>
    <Switch labels={['Task 1','Task 2']} value={i} change={set}/>
    <Drawing key={i} task={sketches[i]}/>
    <figcaption>Move the two sliders to draw the curve. You can adjust your answer after checking.</figcaption>
  </>
}
function Bonds(){
  const [step,set]=useState(0)
  const symbols=step===2?['H','Cl','H','Cl']:['H','H','Cl','Cl']
  return <>
    <strong>Keep track of the same four atoms</strong>
    <Switch labels={['Reactants','Separate','Products']} value={step} change={set}/>
    <svg viewBox="0 0 290 104" aria-hidden="true">
      {step!==1&&<path d="M31 40H100M190 40H259" strokeWidth="3"/>}
      {symbols.map((atom,i)=><g key={i} transform={'translate('+[31,100,190,259][i]+' 40)'}>
        <circle r={atom==='H'?16:23} strokeWidth="2" stroke={atom==='H'?'currentColor':'var(--metal)'} fill="var(--paper)"/>
        <text y="5" textAnchor="middle">{atom}</text>
      </g>)}
      {step===1?<text x="145" y="90" textAnchor="middle">Four separate atoms</text>:
        <><text x="65" y="90" textAnchor="middle">{step?'H–Cl':'H–H'}</text><text x="225" y="90" textAnchor="middle">{step?'H–Cl':'Cl–Cl'}</text></>}
    </svg>
    <output>{['1 H–H and 1 Cl–Cl','Energy in · 436 + 243 = 679 kJ','Energy out · 2 × 432 = 864 kJ'][step]}</output>
    <figcaption aria-live="polite">{['Each pair shares a bond. Predict the number of bonds in the products.','Breaking the two bonds requires energy. This is an imaginary step for the calculation.','Two new bonds release more than the 679 kJ absorbed. The net transfer is 185 kJ to the surroundings.'][step]} Energy values refer to one mole of reaction.</figcaption>
  </>
}
function Count(){
  const [copies,set]=useState(1)
  return <>
    <strong>How many bonds are in the steam?</strong>
    <Switch labels={['1 H₂O','2 H₂O','3 H₂O']} value={copies} change={set}/>
    <svg viewBox="0 0 300 106" aria-hidden="true">
      {Array.from({length:copies+1},(_,i)=><g key={i} transform={'translate('+(150+(i-copies/2)*99)+' 30)'}>
        <path d="M-36 28L0 0L36 28" strokeWidth="2.5" stroke="var(--metal)"/>
        <circle r="17" fill="var(--paper)"/><text y="5" textAnchor="middle">O</text>
        {[-36,36].map(x=><g key={x}><circle cx={x} cy="28" r="12" fill="var(--paper)"/><text x={x} y="33" textAnchor="middle">H</text></g>)}
        <text y="65" textAnchor="middle">2 bonds</text>
      </g>)}
    </svg>
    <output>{copies+1} × 2 = {2*(copies+1)} O–H bonds</output>
    <figcaption aria-live="polite">Each water molecule has two bonds. Forming {2*(copies+1)} mol of O–H bonds from gaseous atoms releases {2*(copies+1)*energies['O–H']} kJ using 463 kJ/mol.</figcaption>
  </>
}
function Calculation({reaction}){
  const [values,set]=useState(['','',''])
  const [feedback,mark]=useState(null)
  const {equation,broken,formed}=reaction
  const working=counts=>Object.entries(counts).map(([bond,n])=>n+' × '+energies[bond]).join(' + ')+' = '+total(counts)+' kJ'
  return <>
    <div className="en-equation"><Notation>{equation}</Notation></div>
    <table><thead><tr><th>Bond</th><th>Energy (kJ/mol)</th></tr></thead>
      <tbody>{Object.keys({...broken,...formed}).map(b=><tr key={b}><th scope="row">{b}</th><td>{energies[b]}</td></tr>)}</tbody>
    </table>
    {['Energy absorbed (kJ)','Energy released (kJ)','ΔH (kJ/mol of reaction)'].map((name,i)=>
      <label key={name}>{name}
        <input type="text" inputMode={i===2?'text':'decimal'} autoComplete="off" value={values[i]} maxLength={14}
          onChange={e=>{set(values.map((v,j)=>i===j?e.target.value:v));mark(null)}}/>
        {feedback&&<span className="en-feedback">{feedback[i]}</span>}
      </label>)}
    <button type="button" onClick={()=>mark(markTotals(reaction,values))}>Check my calculation</button>
    <output>{feedback&&(feedback.every(x=>x==='Correct')?'All three correct. The reaction is '+(total(broken)>total(formed)?'endothermic.':'exothermic.'):'Review the feedback beside your numbers.')}</output>
    <details><summary>Show the calculation</summary>
      <p>Breaking · {working(broken)}</p><p>Making · {working(formed)}</p>
      <p>ΔH = {total(broken)} − {total(formed)} = {signed(total(broken)-total(formed))} kJ/mol</p>
    </details>
  </>
}
function Totals(){
  const [index,set]=useState(2)
  return <>
    <strong>Check each part of a calculation</strong>
    <label>Reaction
      <select value={index} onChange={e=>set(Number(e.target.value))}>
        {examples.map(({name},i)=><option key={name} value={i}>{name}</option>)}
      </select>
    </label>
    <p>Enter two positive energy totals, then the signed change. Use numbers only.</p>
    <Calculation key={index} reaction={examples[index]}/>
    <figcaption>Practise as often as you like. Changing the reaction clears your answers.</figcaption>
  </>
}
const figures={trace:Temperature,levels:Levels,threshold:Barrier,profile:Profile,draw:Draw,bonds:Bonds,count:Count,totals:Totals}
export default function EnergeticsFigures({kind}){
  const Diagram=figures[kind]
  return <figure className="am-figure chem-figure en-figure"><Diagram/></figure>
}
