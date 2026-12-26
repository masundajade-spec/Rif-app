import {useState} from 'react'
import Notation from './Notation'
import {Options,Pick,Quiz,Slider} from './ChemistryControls'
import {colours,indicators,titrate,neutralise,oxideCases,compounds,routes,excess,pairs} from './acidModels'
import './acids.css'

function Formula({children}){
  return <div className="rx-formula"><Notation>{children}</Notation></div>
}
function Proton(){
  const [i,set]=useState(0)
  const rows=[
    ['HCl + H₂O → H₃O⁺ + Cl⁻',['HCl','H₂O'],0,'HCl gives up H⁺. Water gains it to become H₃O⁺.'],
    ['NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',['NH₃','H₂O'],1,'Water loses H⁺ to NH₃ in the forward reaction. Water can play either role.'],
    ['NH₄⁺ + OH⁻ → NH₃ + H₂O',['NH₄⁺','OH⁻'],0,'NH₄⁺ donates a proton to OH⁻. One water molecule forms.']
  ]
  const [eq,items,answer,reason]=rows[i]
  return <><strong>Who donates the proton?</strong>
    <Options items={['1','2','3']} value={i} set={set}/>
    <Formula>{eq}</Formula>
    <Quiz key={i} prompt="Read from left to right. Choose the acid." {...{items,answer,reason}}/>
  </>
}
function Strength(){
  const [weak,set]=useState(0)
  return <><strong>Same volume, same amount of acid</strong>
    <Options items={['Strong acid','Weak acid']} value={weak} set={set}/>
    <svg viewBox="0 0 268 145" aria-hidden="true">
      <rect x="5" y="4" width="258" height="136" rx="8"/>
      {Array.from({length:12},(_,j)=><g key={j} transform={'translate('+(37+j%4*64)+' '+(27+Math.floor(j/4)*45)+')'} textAnchor="middle">
        {weak && j!==5?<><rect x="-19" y="-14" width="38" height="28" rx="13"/><text y="5">HA</text></>:
          <><circle cx="-14" r="13" fill="var(--metal)" fillOpacity=".15"/><text x="-14" y="5">H⁺</text>
            <circle cx="15" r="13"/><text x="15" y="5">A⁻</text></>}
      </g>)}
    </svg>
    <output>{weak?'1 separated pair · 11 intact molecules':'12 separated pairs · no intact molecules'}</output>
    <figcaption>HA is an acid with one replaceable proton. Each separated pair contributes one H⁺. Counts illustrate the difference. The fraction that dissociates depends on the acid and concentration.</figcaption>
  </>
}
function Scale(){
  const [p,set]=useState(7)
  const names=['Universal paper','Litmus','Methyl orange','Thymolphthalein']
  return <><strong>Compare four indicators</strong>
    <div className="ab-strip" aria-hidden="true">{Array.from({length:15},(_,i)=>
      <span key={i} className={p===i?'ab-current':''} style={{background:colours[indicators(i)[0]]}}/>)}</div>
    <Slider label={'pH '+p+' · '+(p<7?'Acidic':p>7?'Alkaline':'Neutral')} value={p} set={set} max={14}/>
    <div className="ab-colours" aria-live="polite">{indicators(p).map((shade,i)=>
      <div key={i}><span>{names[i]}</span><b><i style={{background:colours[shade]}}/>{shade}</b></div>)}</div>
    <figcaption>Approximate shades at 25 °C. The white sample represents a colourless liquid. Compare pH 2, 5, 7 and 12.</figcaption>
  </>
}
function Patterns(){
  const [i,set]=useState(0)
  const cases=[
    ['Magnesium',0,'Magnesium displaces hydrogen from dilute hydrochloric acid.'],
    ['Calcium carbonate',1,'A carbonate gives carbon dioxide and water as well as a salt.'],
    ['Copper(II) oxide',2,'The oxide neutralises the acid. Copper(II) chloride and water form.'],
    ['Copper metal',2,'Copper is below hydrogen in the reactivity series. It does not displace hydrogen here.']
  ]
  return <><strong>Predict the gas</strong>
    <Pick name="Solid in dilute hydrochloric acid" items={cases.map(c=>c[0])} value={i} set={set}/>
    <Quiz key={i} prompt="Which gas would you expect?" items={['Hydrogen','Carbon dioxide','No gas']} answer={cases[i][1]} reason={cases[i][2]}/>
  </>
}
function Ions(){
  const [h,setH]=useState(5)
  const [oh,setOH]=useState(8)
  const {acid,alkali,water}=neutralise(h,oh)
  return <><strong>Pair the reacting ions</strong>
    <Slider label={'H⁺ · '+h+' mmol'} max={10} min={1} value={h} set={setH}/>
    <Slider label={'OH⁻ · '+oh+' mmol'} max={10} min={1} value={oh} set={setOH}/>
    <svg viewBox="0 0 270 82" aria-hidden="true">
      {[h,oh].map((count,j)=><g key={j} transform={'translate(0 '+(20+j*42)+')'}>
        <text x="2" y="5">{j?'OH⁻':'H⁺'}</text>
        {Array.from({length:count},(_,k)=><g key={k} transform={'translate('+(48+k*23)+' 0)'}>
          {k<water && j===0 && <path d="M0 9v24" strokeDasharray="3 2"/>}
          <circle r="9" fill={k<water?'var(--metal)':'none'} fillOpacity=".24"/>
          <text y="5" textAnchor="middle">{j?'−':'+'}</text>
        </g>)}
      </g>)}
    </svg>
    <output>{water} mmol of water formed</output>
    <figcaption aria-live="polite">Each joined pair reacts. {acid?acid+' mmol of H⁺ remain. Acidic.':alkali?alkali+' mmol of OH⁻ remain. Alkaline.':'No excess. Neutral for this strong acid and strong alkali.'}</figcaption>
  </>
}
function Oxides(){
  const [i,set]=useState(0)
  const [acid,a]=useState(false)
  const [base,b]=useState(false)
  const type=oxideCases[i][1]
  const options=['Acidic','Basic','Amphoteric']
  return <><strong>Test two portions of an oxide</strong>
    <Pick name="Oxide" items={oxideCases.map(o=>o[0])} value={i} set={n=>{set(n);a(false);b(false)}}/>
    <div className="chem-switch">
      <button type="button" onClick={()=>a(true)}>Test with acid</button>
      <button type="button" onClick={()=>b(true)}>Test with alkali</button>
    </div>
    <div role="status">{acid && <div>Acid · {type==='Acidic'?'No reaction':'Reacts'}</div>}
      {base && <div>Alkali · {type==='Basic'?'No reaction':'Reacts'}</div>}</div>
    {acid&&base?<Quiz key={i} prompt="What kind of oxide is this?" items={options} answer={options.indexOf(type)}
      reason={type==='Amphoteric'?'It reacts with both reagents.':type==='Basic'?'It neutralises the acid only.':'It neutralises the alkali only.'}/>:
      <figcaption>Try both reagents to unlock the classification question.</figcaption>}
  </>
}
function Soluble(){
  const [i,set]=useState(0)
  const [,name,result,reason]=compounds[i]
  const options=['Soluble','Insoluble','Sparingly soluble']
  return <><strong>Check a solubility prediction</strong>
    <Pick name="Compound" value={i} set={set} items={compounds.map(c=>c[0])}/>
    <Quiz key={i} prompt={name+' in water at room temperature'} items={options} answer={options.indexOf(result)} reason={reason}/>
  </>
}

// A separate receiver makes the difference between residue and filtrate visible.
function Filter({residue,liquid,blue,solid}){
  return <svg viewBox="0 0 270 205" aria-hidden="true">
    <path d="M8 17H124L73 74v29H59V74Z" strokeWidth="2"/>
    <path d="M18 20L66 69 114 20Z" fill="#e8e6e1"/>
    {solid && <path d="M39 41Q60 27 93 41L66 68Z" fill={solid} stroke="#7d808b"/>}
    <path d="M95 42H137M107 163H137" strokeDasharray="3 2"/>
    <text x="141" y="36">On paper</text><text x="141" y="56">{residue}</text>
    <path d="M18 116v75q0 6 6 6h84q6 0 6-6v-75" strokeWidth="2"/>
    <path d="M19 151h94v40q0 5-5 5H24q-5 0-5-5Z" fill={blue?'#2189de':'#93b9c4'} fillOpacity={blue ? .65 : .22}/>
    <path d="M66 110q-10 14 0 14q10 0 0-14Z" fill={blue?'#2189de':'#93b9c4'}/>
    <text x="141" y="157">In liquid</text><text x="141" y="177">{liquid}</text>
  </svg>
}
function Excess(){
  const [i,set]=useState(0)
  const [n,add]=useState(1)
  const [filtered,filter]=useState(false)
  const [formula,,gas,solid,product,name]=routes[i]
  const {acid,salt,solid:left}=excess(n)
  const color=['#252229','#9a9da4','#fff'][i]
  return <><strong>When can you filter?</strong>
    <Pick name="Solid in dilute sulfuric acid" items={routes.map(r=>r[1])} value={i} set={v=>{set(v);add(1);filter(false)}}/>
    {filtered?<Filter solid={color} residue={formula} liquid={product} blue={i===0}/>:
      <svg viewBox="0 0 264 142" aria-hidden="true">
        <path d="M11 12v110q0 7 7 7h83q7 0 7-7V12" strokeWidth="2"/>
        <rect x="12" y="47" width="95" height="80" fill={i?'#93b9c4':'#2189de'} fillOpacity={i ? .2 : salt*.22} stroke="none"/>
        {left>0 && Array.from({length:left*6},(_,j)=><circle key={j} r="4" fill={color} stroke="#777" cx={25+j%6*14} cy={121-Math.floor(j/6)*9}/>)}
        <text x="127" y="37">Acid left</text><text x="127" y="59">{acid} mmol</text>
        <text x="127" y="92">Dissolved salt</text><text x="127" y="114">{salt} mmol</text>
      </svg>}
    <Slider label={formula+' added · '+n+' mmol'} min={1} max={5} value={n} set={v=>{add(v);filter(false)}}/>
    <output>{left?solid+' remains':acid?'Acid remains':'Exact amounts'}</output>
    <figcaption>{filtered?name+' is in the filtrate. Keep the liquid for crystallisation.':
      (gas==='No gas'?'No gas forms. ':gas+' is released during the reaction. ')+
      (left?'The leftover solid can be removed.':'Try adding enough to leave visible excess after stirring.')}</figcaption>
    <button type="button" className="ab-action" disabled={!left} onClick={()=>filter(!filtered)}>{filtered?'Back to mixture':'Filter off excess'}</button>
  </>
}
function Titre(){
  const [dose,set]=useState(0)
  const {pH,shade,volume,reading}=titrate(dose)
  const y=8+Number(reading)*5
  return <><strong>Deliver acid from a burette</strong>
    <p className="rx-prompt">Start with 20.00 cm³ NaOH and methyl orange. Both solutions are 0.100 mol/dm³. Try to reach orange without going red.</p>
    <svg viewBox="0 0 268 226" aria-hidden="true">
      <rect x="71" y={y} width="18" height={136-y} fill="#76b6d8" fillOpacity=".4" stroke="none"/>
      <path d="M71 3v133l9 8 9-8V3M80 144v14M69 149h22" strokeWidth="2"/>
      {Array.from({length:26},(_,j)=><g key={j} transform={'translate(71 '+(8+j*5)+')'}>
        <path d={j%5?'M0 0h5':'M0 0h12'}/>
        {j%5===0 && <text x="-8" y="5" textAnchor="end">{j}</text>}
      </g>)}
      <path d={'M71 '+y+'h26'} className="rx-bar"/>
      <text x="114" y="28">Burette (cm³)</text>
      <text x="114" y="53">Start · 1.35</text><text x="114" y="75">Now · {reading}</text>
      <text x="114" y="110">Added · {volume}</text>
      <path d="M70 163v13l-28 36q-5 8 6 8h64q11 0 6-8l-28-36v-13" strokeWidth="2"/>
      <path d={'M'+(49+dose/210)+' '+(204-dose/210)+'h'+(62-2*dose/210)+'L117 213Q120 219 111 219H49Q40 219 43 213Z'} fill={colours[shade]}/>
      <text x="134" y="188">{shade}</text><text x="134" y="211">pH ≈ {pH.toFixed(2)}</text>
    </svg>
    <Slider label={'Acid added · '+volume+' cm³'} value={dose} set={set} max={2100} step={5}/>
    <div className="chem-switch">
      <button type="button" disabled={!dose} onClick={()=>set(dose-5)}>− 0.05 cm³</button>
      <button type="button" disabled={dose===2100} onClick={()=>set(dose+5)}>+ 0.05 cm³</button>
    </div>
    <button type="button" className="ab-action" onClick={()=>set(dose?0:1990)}>{dose?'Reset':'Jump to 19.90 cm³'}</button>
    <output>{shade} · pH ≈ {pH.toFixed(2)}</output>
    <figcaption aria-live="polite">{dose<2000?'Alkali remains. Near 20 cm³, add one drop at a time.':dose===2000?'Exact neutralisation. The indicator is still yellow. Try one more drop.':
      shade==='Orange'?'End-point region. The first orange appears just after exact neutralisation. Use the first persistent change.':'Past the end-point. Step back to find the orange region.'} Idealised at 25 °C.</figcaption>
  </>
}
function Precipitate(){
  const [i,set]=useState(0)
  const [step,next]=useState(0)
  const [,solid,ions,rest]=pairs[i]
  return <><strong>What will the paper catch?</strong>
    <Pick name="Two aqueous solutions" items={pairs.map(p=>p[0])} value={i} set={v=>{set(v);next(0)}}/>
    <Options items={['Mix','Filter','Wash']} value={step} set={next}/>
    {step?<Filter residue={solid||'No solid'} solid={solid?'white':null} liquid={step===2?'Washings':'Soluble ions'}/>:
      <svg viewBox="0 0 268 122" aria-hidden="true">
        <path d="M60 7v105h148V7" strokeWidth="2"/>
        <rect x="61" y="30" width="146" height="81" fill="#6198b6" fillOpacity=".24" stroke="none"/>
        {solid && Array.from({length:43},(_,j)=><circle key={j} r="4" cx={68+31*j%130} cy={42+((j*19)%64)} fill="white" stroke="#868686"/>)}
      </svg>}
    {solid && <Formula>{ions+' → '+solid+'(s)'}</Formula>}
    <figcaption aria-live="polite">{!solid?'All ions stay dissolved. There is no precipitate to collect or wash.':
      step===2?'Distilled water rinses soluble impurities from the solid. Keep and dry the residue.':
      step?'Keep the residue. The filtrate contains '+rest+'.':'A white precipitate forms. '+rest+' stay in solution.'}</figcaption>
  </>
}
function Crystals(){
  const [i,set]=useState(0)
  const [cool,change]=useState(0)
  const dissolved=cool?10:25
  return <><strong>Two filtrations, two decisions</strong>
    <Options items={['First filter','Second filter']} value={i} set={set}/>
    <Filter blue residue={i?'Blue crystals':'Black oxide'} liquid={i?'Mother liquor':'Salt solution'} solid={i?'#277edf':'#242426'}/>
    <Quiz key={i} prompt="Which part should Tariro keep for her product?" items={['Residue','Filtrate']} answer={1-i}
      reason={i?'The crystals are on the paper. Some salt remains dissolved below.':'The product is dissolved in the blue solution. The solid is excess oxide.'}/>
    <p className="rx-prompt">A second example uses 50 g of water and 25 g of a model salt that forms anhydrous crystals.</p>
    <Options items={['Hot','Cool']} value={cool} set={change}/>
    <output>{dissolved} g dissolved · {25-dissolved} g crystals</output>
  </>
}
function Water(){
  const [i,set]=useState(0)
  const [count,change]=useState(1)
  const water=i?6:5
  return <><strong>Read the dot in the formula</strong>
    <Options items={['CuSO₄·5H₂O','CoCl₂·6H₂O']} value={i} set={set}/>
    <Slider label={'Formula units · '+count} value={count} min={1} max={4} set={change}/>
    <svg viewBox={'0 0 266 '+(count*37+6)} aria-hidden="true">
      {Array.from({length:count},(_,j)=><g key={j} transform={'translate(4 '+(j*37+20)+')'}>
        <rect y="-16" width="258" height="32" rx="6"/>
        <text x="7" y="5">{i?'CoCl₂':'CuSO₄'}</text>
        {Array.from({length:water},(_,k)=><g key={k} transform={'translate('+(78+k*33)+' 0)'}>
          <circle r="7.5" fill="var(--metal)"/><circle cx="-7" cy="6" r="4" fill="var(--paper)"/><circle cx="7" cy="6" r="4" fill="var(--paper)"/>
        </g>)}
      </g>)}
    </svg>
    <output>{count} × {water} = {count*water} water molecules</output>
    <figcaption>Count each group of three circles as one H₂O. The rows show the ratio in the formula. The crystal has a three-dimensional arrangement.</figcaption>
  </>
}
const figures={proton:Proton,strength:Strength,scale:Scale,patterns:Patterns,ions:Ions,oxides:Oxides,soluble:Soluble,excess:Excess,titre:Titre,precipitate:Precipitate,crystals:Crystals,water:Water}
export default function AcidFigures({kind}){
  const Figure=figures[kind]
  return Figure?<figure className="am-figure chem-figure rx-figure ab-figure"><Figure/></figure>:null
}
