import {useState} from 'react'
import {elements,ionCharge,molecules,shells} from './atomicModels'

function Choices({labels,value,onChange}){
  return <div className="chem-switch">{labels.map((text,i)=>
    <button key={text} aria-pressed={value===i} onClick={()=>onChange(i)}>{text}</button>)}</div>
}
function Samples(){
  const [type,set]=useState(0)
  const descriptions=['Only oxygen molecules, O₂. The two atoms in each pair are alike.',
    'Only water molecules, H₂O. Each has two smaller hydrogen atoms bonded to one oxygen.',
    'Three oxygen molecules and three water molecules. There are two substances.']
  return <>
    <strong>What is in the box?</strong>
    <Choices labels={['Element','Compound','Mixture']} value={type} onChange={set}/>
    <svg viewBox="0 0 280 138" aria-hidden="true">
      <rect x="5" y="4" width="270" height="130" rx="6"/>
      {Array.from({length:6},(_,i)=>{
        const water=type===1 || (type===2 && i%2===1)
        return <g key={i} transform={'translate('+(52+88*(i%3))+' '+(38+60*Math.floor(i/3))+') rotate('+i*47+')'}>
          <circle cx={water?0:-12} r="12" fill="var(--metal)" stroke="none"/>
          {water ? <><circle cx="-12" cy="10" r="6" fill="var(--paper)"/><circle cx="12" cy="10" r="6" fill="var(--paper)"/></>
            : <circle cx="12" r="12" fill="var(--metal)" stroke="none"/>}
        </g>
      })}
    </svg>
    <figcaption aria-live="polite">{descriptions[type]}</figcaption>
  </>
}
function Shells(){
  const [z,set]=useState(11)
  const [ion,toggle]=useState(false)
  const symbol=elements[z-1], q=ion?ionCharge[symbol]:0, counts=shells(z-q)
  const group=z===2?8:shells(z).at(-1)
  const label=symbol+(ion?['','','²','³'][Math.abs(q)]+(q>0?'⁺':'⁻'):'')
  return <>
    <strong>Build an atom or ion</strong>
    <label>Element
      <select value={z} onChange={e=>{set(Number(e.target.value));toggle(false)}}>
        {elements.map((s,i)=><option key={s} value={i+1}>{i+1} · {s}</option>)}
      </select>
    </label>
    {ionCharge[symbol] && <Choices labels={['Atom','Ion']} value={Number(ion)} onChange={i=>toggle(Boolean(i))}/>}
    <svg viewBox="0 0 250 210" aria-hidden="true">
      <text className="chem-symbol" x="125" y="110">{label}</text>
      {counts.map((n,i)=>{
        const r=30+22*i
        return <g key={i}>
          <circle cx="125" cy="105" r={r} opacity=".55"/>
          {Array.from({length:n},(_,j)=>{
            const angle=2*Math.PI*j/n-Math.PI/2
            return <circle key={j} cx={125+r*Math.cos(angle)} cy={105+r*Math.sin(angle)} r="4.6" fill="var(--metal)" stroke="none"/>
          })}
        </g>
      })}
    </svg>
    <figcaption aria-live="polite">{label} has {z} proton{z!==1?'s':''} and {z-q} electron{z-q!==1?'s':''}. {counts.join(',')||'No occupied shells'}. {ion?'The nucleus is unchanged. ':''}The neutral atom is in Period {shells(z).length}, Group {['','I','II','III','IV','V','VI','VII','VIII'][group]}.</figcaption>
  </>
}
function Isotopes(){
  const [n,set]=useState(5)
  return <>
    <strong>Change the isotope mixture</strong>
    <label>Chlorine-37 atoms out of 20
      <input type="range" min="0" max="20" value={n} aria-valuetext={n+' out of 20'} onChange={e=>set(+e.target.value)}/>
    </label>
    <svg viewBox="0 0 280 100" aria-hidden="true">{Array.from({length:20},(_,i)=>
      <g key={i} transform={'translate('+(14+28*(i%10))+' '+(19+32*Math.floor(i/10))+')'}>
        <circle r="12" fill={i<20-n?'none':'var(--metal)'} stroke="var(--metal)"/>
        <text textAnchor="middle" y="5" style={i<20-n?{}:{fill:'var(--paper)'}}>{i<20-n?35:37}</text>
      </g>)}
      <text x="140" y="91" textAnchor="middle">{100-n*5}% chlorine-35 · {n*5}% chlorine-37</text>
    </svg>
    <output>Mean = {((35*(20-n)+37*n)/20).toFixed(1)}</output>
    <figcaption>{20-n} × 35 + {n} × 37 gives {700+2*n}. Divide by 20. Replacing one lighter atom raises the mean by 0.1.</figcaption>
  </>
}
function Mark({x,y,cross}){
  return cross ? <path transform={'translate('+x+' '+y+')'} strokeWidth="2.3" d="M-3.6 -3.6l7.2 7.2m0 -7.2l-7.2 7.2"/>
    : <circle cx={x} cy={y} r="4" fill="var(--metal)" stroke="none"/>
}
function LonePairs({atom}){
  const dirs={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}
  return Array.from(atom.lone,d=>{
    const [dx,dy]=dirs[d]
    return [-6,6].map(a=><Mark key={d+a} x={atom.x+dx*26+a*dy} y={atom.y+dy*26+a*dx} cross={atom.cross}/>)
  })
}
function Transfer(){
  const [after,set]=useState(0)
  return <>
    <strong>Track the cross from sodium</strong>
    <Choices labels={['Before','After transfer']} value={after} onChange={set}/>
    <svg viewBox="0 0 280 122" aria-hidden="true">
      <text className="chem-symbol" x="55" y="68">Na</text>
      <text className="chem-symbol" x="200" y="68">Cl</text>
      <LonePairs atom={{x:200,y:61,lone:'nse'}}/>
      <Mark x="174" y="55"/>
      <Mark x={after?174:81} y={after?67:61} cross/>
      {after ? <g strokeWidth="1.6">
        <path d="M25 20h-9v82h9M85 20h9v82h-9M170 20h-9v82h9M230 20h9v82h-9"/>
        <text x="99" y="22" className="chem-sign">+</text><text x="244" y="22" className="chem-sign">−</text>
      </g>:<path d="M96 61H157l-8 -5m8 5l-8 5" strokeWidth="1.6"/>}
    </svg>
    <figcaption aria-live="polite">{after?'Na⁺ has lost its original outer electron. Cl⁻ has seven dots and one cross in its outer shell.':'Sodium supplies one cross. Chlorine has seven dots. Only the original outer electrons are shown.'}</figcaption>
  </>
}
function Molecules(){
  const [name,set]=useState('H₂O')
  const {atoms,bonds}=molecules[name]
  const shared=bonds.reduce((sum,b)=>sum+b[2],0)
  const lone=atoms.reduce((sum,a)=>sum+a.lone.length,0)
  return <>
    <strong>Count shared pairs and lone pairs</strong>
    <label>Molecule
      <select value={name} onChange={e=>set(e.target.value)}>
        {Object.keys(molecules).map(s=><option key={s}>{s}</option>)}
      </select>
    </label>
    <svg viewBox="0 0 280 180" aria-hidden="true">
      {atoms.map((a,i)=><g key={i}>
        <text className="chem-symbol" x={a.x} y={a.y+6}>{a.symbol}</text>
        <LonePairs atom={a}/>
      </g>)}
      {bonds.map(([from,to,n],i)=>{
        const a=atoms[from], b=atoms[to], dx=Math.sign(b.x-a.x), dy=Math.sign(b.y-a.y)
        return <g key={i} transform={'translate('+(a.x+b.x)/2+' '+(a.y+b.y)/2+')'}>
          {Array.from({length:n},(_,j)=>{
            const off=14*(j-(n-1)/2)
            return <g key={j}>
              <Mark x={-6*dx+off*dy} y={-6*dy+off*dx} cross={a.cross}/>
              <Mark x={6*dx+off*dy} y={6*dy+off*dx} cross={b.cross}/>
            </g>
          })}
        </g>
      })}
    </svg>
    <figcaption aria-live="polite">{name} has {shared} shared {shared===1?'pair':'pairs'} and {lone} lone {lone===1?'pair':'pairs'}. {2*(shared+lone)} outer electrons in total.
      {' '}{bonds.map(([a,b,n])=>atoms[a].symbol+['','–','=','≡'][n]+atoms[b].symbol).join(', ')}. Each shared pair has a dot and a cross. The layout shows connections, not bond angles.</figcaption>
  </>
}

function Lattice(){
  const [melt,set]=useState(0)
  const liquid=[[37,31],[73,59],[119,25],[158,48],[203,22],[239,52],
    [28,83],[80,99],[114,77],[166,94],[213,76],[252,101],
    [32,139],[69,159],[112,133],[155,156],[204,124],[235,154]]
  return <>
    <strong>Can the ions carry charge?</strong>
    <Choices labels={['Solid','Molten']} value={melt} onChange={set}/>
    <svg viewBox="0 0 280 180" aria-hidden="true">
      {liquid.map((point,i)=>{
        const row=Math.floor(i/6), plus=(i+row)%2===0
        const [x,y]=melt?point:[30+44*(i%6),45+44*row]
        return <g key={i} transform={'translate('+x+' '+y+')'}>
          <circle r={plus?13:17} stroke={plus?'currentColor':'var(--metal)'} strokeWidth="2"/>
          <text className="chem-symbol" y="6">{plus?'+':'−'}</text>
        </g>
      })}
    </svg>
    <figcaption aria-live="polite">{melt?'The pattern has broken up. The same nine positive and nine negative ions are free to move, so the melt conducts.':'This slice of a sodium chloride lattice shows alternating Na⁺ and Cl⁻ ions. They vibrate in fixed positions, so the solid cannot carry current.'}</figcaption>
  </>
}

function Graphite(){
  // A strip of fused hexagons, projected twice to show separate sheets.
  const ring=Array.from({length:6},(_,i)=>[25*Math.sin(i*Math.PI/3),25*Math.cos(i*Math.PI/3)])
  return [0,1].map(layer=><g key={layer} transform={'translate('+(layer?63:44)+' '+(layer?126:44)+')'}>
    {[0,1,2,3,4].map(i=><g key={i} transform={'translate('+i*25*Math.sqrt(3)+' 0)'}>
      <polygon points={ring.map(p=>p.join(',')).join(' ')} strokeWidth="2"/>
      {ring.map(([x,y],j)=><circle key={j} cx={x} cy={y} r="4.5" stroke="none" fill="var(--metal)"/>)}
    </g>)}
  </g>)
}

function Network({silica}){
  // Perspective fragment with four nearest neighbours. Two bonds project out of the page.
  return <>
    {[[52,34],[228,34],[77,141],[203,141]].map(([x,y],i)=>
      <g key={i}>
        <line x1="140" y1="84" x2={x} y2={y} strokeWidth={i<2?2:4} strokeDasharray={i<2?'4 3':undefined}/>
        {silica && <g>
          <circle cx={(140+x)/2} cy={(84+y)/2} r="13" fill="var(--paper)"/>
          <text x={(140+x)/2} y={(84+y)/2+5} textAnchor="middle">O</text>
        </g>}
        <circle cx={x} cy={y} r="15" stroke="var(--metal)" fill="var(--paper)" strokeWidth="2"/>
        <text x={x} y={y+5} textAnchor="middle">{silica?'Si':'C'}</text>
      </g>)}
    <circle cx="140" cy="84" r="16" stroke="var(--metal)" fill="var(--paper)" strokeWidth="2"/>
    <text x="140" y="89" textAnchor="middle">{silica?'Si':'C'}</text>
  </>
}
function Networks(){
  const [kind,set]=useState(0)
  return <>
    <strong>Compare three giant structures</strong>
    <Choices labels={['Diamond','Graphite','SiO₂']} value={kind} onChange={set}/>
    <svg viewBox="0 0 280 170" aria-hidden="true">{kind===1?<Graphite/>:<Network silica={kind===2}/>}</svg>
    <figcaption aria-live="polite">{[
      'The central carbon bonds to four other carbon atoms. The dashed bonds point away from you and the thick bonds towards you. The network continues in three dimensions.',
      'Two strips of carbon hexagons. Each carbon bonds to three others in its sheet. Weak attractions between sheets let them slide. The sheets extend beyond the drawing.',
      'Follow each bond outwards from the central silicon. Four oxygen atoms each link it to another silicon atom. The dashed links point away from you. The network continues beyond the fragment.'
    ][kind]}</figcaption>
  </>
}

function Metal(){
  const [shift,set]=useState(0)
  return <>
    <strong>Shape a piece of metal</strong>
    <Choices labels={['Before','Slide a layer']} value={shift} onChange={set}/>
    <svg viewBox="0 0 280 170" aria-hidden="true">
      {Array.from({length:15},(_,i)=>{
        const row=Math.floor(i/5), col=i%5
        return <g key={i}>
          <g transform={'translate('+(32+col*48+(row===0?shift*24:0))+' '+(26+row*50)+')'}>
            <circle r="16" strokeWidth="1.7"/>
            <text className="chem-symbol" y="6">+</text>
          </g>
          <circle cx={40+col*48+12*Math.cos(i*3+shift)} cy={51+row*50+3*Math.sin(i+shift)} r="4.5" fill="var(--metal)" stroke="none"/>
        </g>
      })}
    </svg>
    <figcaption aria-live="polite">{shift?'The top layer has moved to the right. Attraction between the ions and the mobile electrons still holds the metal together.':'Circles represent positive ions. The small dots represent delocalised electrons shared throughout the metal. This model uses one mobile electron per ion.'}</figcaption>
  </>
}

const models={samples:Samples,shells:Shells,isotopes:Isotopes,transfer:Transfer,lattice:Lattice,
  molecules:Molecules,networks:Networks,metal:Metal}
export default function AtomicFigures({kind}){
  const Model=models[kind]
  return <Model/>
}
