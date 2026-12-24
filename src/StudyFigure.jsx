import { useState } from 'react'
import WorkedGraph from './WorkedGraph'
import './figures.css'

const figures={
  function:['Read the curve','Graph of y = x² − 1 on [−2, 2], with endpoints (−2, 3) and (2, 3) and minimum (0, −1).'],
  block:['Dimensions of a block','Rectangular block measuring 10 cm by 5 cm by 4 cm.'],
  map:['Practice map · 1 km grid','North is up. School and clinic lie at the centres of squares 2134 and 2334. A river lies between them.'],
  cell:['Animal cell · schematic','An outer membrane surrounds the cytoplasm, nucleus and mitochondria. Sizes are illustrative.'],
  series:['Series circuit','A 6 V source with 4 Ω and 8 Ω resistors in one loop.'],
  parallel:['Parallel circuit','A 12 V source across separate 6 Ω and 3 Ω branches.'],
  sector:['Circular sector','A circular sector with radius 6 cm and arc length 9 cm. The unknown central angle is θ.'],
}
function Drawing({kind}) {
  const [input,setInput]=useState(1)
  const [labels,showLabels]=useState(true)
  const [title,description]=figures[kind]
  const series=kind==='series'
  return <figure className="study-figure">
    <figcaption>{title}</figcaption>
    <svg viewBox="0 0 320 214" role="img" aria-label={description}>
      {kind==='function' && <>
        <path d="M15 145H302M160 16V196" className="axis"/>
        <path d="M40 40Q160 320 280 40"/>
        <g textAnchor="middle">{[-2,-1,0,1,2].map(n=><text key={n} x={160+60*n} y="163">{n}</text>)}</g>
        <text x="304" y="150">x</text><text x="170" y="20">y</text><text x="168" y="45">3</text><text x="171" y="192">−1</text>
        <path className="axis" strokeDasharray="3 3" d="M40 40H280"/>
        <path strokeDasharray="4 3" d={'M'+(160+60*input)+' 145V'+(180-35*input*input)+'H160'}/>
        <circle cx={160+60*input} cy={180-35*input*input} r="5" fill="currentColor"/>
      </>}
      {kind==='block' && <>
        <path d="M42 82H216V164H42ZM42 82L102 34H276L216 82M276 34V116L216 164"/>
        <path className="axis" strokeDasharray="4 4" d="M102 34V116L42 164M102 116H276"/>
        <text x="106" y="187">10 cm</text><text x="222" y="65" transform="rotate(-39 222 65)">5 cm</text><text x="280" y="81">4 cm</text>
      </>}
      {kind==='map' && <>
        <path className="axis" d="M40 20H277V178H40ZM40 99H277M119 20V178M198 20V178"/>
        {[21,22,23,24].map((n,i)=><text key={n} x={32+i*79} y="197">{n}</text>)}
        {[36,35,34].map((n,i)=><text key={n} x="12" y={25+i*79}>{n}</text>)}
        <path d="M164 20C112 76 208 118 154 178" strokeWidth="4"/>
        <text x="187" y="80">River</text><path d="M177 74L149 61M298 65V29M292 39L298 29L304 39"/>
        <text x="292" y="21">N</text><circle cx="79.5" cy="138.5" r="4" fill="currentColor"/><path d="M232 138.5H243M237.5 133V144"/>
        <text x="56" y="122">School</text><text x="220" y="122">Clinic</text>
      </>}
      {kind==='cell' && <>
        <ellipse cx="112" cy="109" rx="91" ry="76" fill="var(--rule)"/>
        <ellipse cx="93" cy="108" rx="35" ry="31" fill="var(--edge)"/>
        <path d="M124 62C110 46 162 44 166 62S138 80 124 62ZM129 61L139 56L147 66L154 58M83 158C68 145 130 135 123 152S94 165 83 158ZM91 154L101 148L110 155"/>
        {labels && <><path className="axis" d="M161 45L211 20H302M162 62L205 62M93 108H215M158 126L210 150"/>
        <text x="213" y="16">Membrane</text><text x="207" y="67" fontSize="13" style={{fontSize:13}}>Mitochondrion</text><text x="218" y="111">Nucleus</text><text x="214" y="155">Cytoplasm</text></>}
      </>}
      {kind==='sector' && <>
        <path d="M76 174H232A156 156 0 0 0 87.035 18.39ZM109 174A33 33 0 0 0 78.33 141.08"/>
        <text x="48" y="108">6 cm</text><text x="138" y="196">6 cm</text><text x="206" y="54">9 cm</text><text x="112" y="146">θ</text>
      </>}
      {(series || kind==='parallel') && <>
        <path d={'M52 95V36H121M198 36H272V178'+(series?'H198M121 178':'H52')+'H52V110M34 95H70M43 110H61M121 25H198V47H121Z'}/>
        <text x="11" y="133">{series?'6':'12'} V</text><text x="146" y="18">{series?'4':'6'} Ω</text>
        <g transform={series?'translate(0 178)':'translate(0 108)'}>
          {!series && <path d="M52 -45H87V0H121M198 0H272"/>}
          <path d="M121 -11H198V11H121Z"/><text x="146" y="-18">{series?'8':'3'} Ω</text>
        </g>
      </>}
    </svg>
    {kind==='function' && <label>x = {input} · f(x) = {input*input-1}
      <input type="range" aria-label="Choose x" min="-2" max="2" step=".5" value={input} onChange={e=>setInput(Number(e.target.value))}/>
    </label>}
    {kind==='cell' && <button onClick={()=>showLabels(!labels)}>{labels?'Hide labels and recall':'Reveal labels'}</button>}
  </figure>
}
export default function StudyFigure({kind}) {
  if(kind==='motion') return <WorkedGraph kind="motion"/>
  return figures[kind] ? <Drawing kind={kind}/> : null
}
