import PhysicsModels from "./PhysicsModels"
import {useState} from 'react'

function Diagram({title,description,children,controls}) {
  return <figure className="am-figure">
    <strong>{title}</strong>
    <svg viewBox="0 0 320 200" role="img" aria-label={description}>
      <g stroke="var(--metal)" strokeWidth="2">{children}</g>
    </svg>
    {controls}<figcaption>{description}</figcaption>
  </figure>
}

function Plot({kind}){
  const [title,xAxis,yAxis,coords,description]={
    bus:['A bus between two stops','Time (s)','Speed (m/s)',[[0,0],[4,12],[9,12],[12,0]],'Read the shaded region as two triangles and a rectangle. The flat top lasts five seconds.'],
    distance:['Walking with a pause','Time (s)','Distance (m)',[[0,0],[4,8],[6,8],[10,12]],'The walker stays at 8 m from 4 to 6 seconds. The last slope is half as steep as the first.'],
    spring:['Load against extension','Extension (cm)','Force (N)',[[0,0],[2,2],[4,4],[6,6],[10,8]],'The line is straight as far as 6 cm and 6 N. It then bends as the same extra load produces more extension.']
  }[kind]
  const maxY=Math.max(...coords.map(point=>point[1]))
  const x=v=>40+252*v/coords.at(-1)[0], y=v=>155-122*v/maxY
  const line=coords.map(([a,b],i)=>kind==='spring'&&i===4
    ? 'Q'+x(8)+' '+y(8)+' '+x(a)+' '+y(b)
    : (i?'L':'M')+x(a)+' '+y(b)).join(' ')
  return <Diagram title={title} description={description}>
    <path d="M40 24V155H299" stroke="currentColor" strokeWidth="1.2"/>
    <text x="12" y="16">{yAxis}</text><text x="164" y="196" textAnchor="middle">{xAxis}</text>
    {[...new Set(coords.map(c=>c[1]))].map(b=><g key={b}>
      <text textAnchor="end" x="32" y={y(b)+4}>{b}</text>
      {b!==0 && <path d={'M40 '+y(b)+'H292'} strokeDasharray="3 4" opacity=".5"/>}
    </g>)}
    {kind==='bus' && <path d={line+'Z'} fill="var(--metal)" opacity=".16"/>}
    <path d={line} strokeWidth="2.5"/>
    {coords.map(([a,b])=><g key={a}>
      <path d={'M'+x(a)+' 155V'+y(b)} strokeDasharray="3 4" opacity=".65"/>
      <circle cx={x(a)} cy={y(b)} r="3" fill="var(--metal)"/>
      <text x={x(a)} y="173" textAnchor="middle">{a}</text>
    </g>)}
  </Diagram>
}

function Beam(){
  const [cm,set]=useState(30)
  const x=160+cm*2.5, right=8*cm/100
  const outcome=cm===30?'Balanced':cm<30?'Left side turns down':'Right side turns down'
  return <Diagram title="Which way will the beam turn?" description="The beam is shown just before release. Move the right load and compare the moments about the pivot."
    controls={<><label>Right distance · {cm} cm
      <input aria-label="Right distance in centimetres" type="range" min="10" max="50" step="5" value={cm} onChange={e=>set(Number(e.target.value))}/>
    </label><output aria-live="polite">Left 2.4 N m · Right {right.toFixed(1)} N m<br/>{outcome}</output></>}>
    <path d="M20 73H300V83H20ZM160 83L139 115H181Z"/>
    <path strokeDasharray="4 3" strokeWidth="1" d={'M60 69V35M160 69V35M'+x+' 69V35M60 47H'+x}/>
    <g textAnchor="middle">
      <text x="110" y="32">40 cm</text><text x={(160+x)/2} y="32">{cm} cm</text>
      <text x="160" y="133">Pivot</text>
      {[[60,6],[x,8]].map(([cx,f])=><g key={f} transform={'translate('+cx+' 83)'}>
        <path d={'M0 0V'+f*10+'m-6 -9l6 9 6 -9'}/><text x="0" y={f*10+20}>{f} N</text>
      </g>)}
    </g>
  </Diagram>
}

function Depth(){
  const [cm,set]=useState(150)
  const Y=34+cm*0.72
  return <Diagram title="How much pressure does water add?" description="The surface is the zero for added pressure. At the same depth, moving the point sideways would leave the reading unchanged."
    controls={<><label>Depth · {(cm/100).toFixed(2)} m
      <input aria-label="Depth in centimetres" type="range" min="0" max="200" step="25" value={cm} onChange={e=>set(Number(e.target.value))}/>
    </label><output aria-live="polite">Added pressure · {(cm*98).toLocaleString('en-GB')} Pa</output></>}>
    <path d="M90 34H295V187H90Z" fill="var(--metal)" opacity=".13"/>
    <path d="M90 20V187H295V20M90 34H295"/>
    <text x="190" y="20" textAnchor="middle">Water surface</text>
    {[0,0.5,1,1.5,2].map(d=><g key={d}>
      <text x="73" y={39+d*72} textAnchor="end">{d} m</text>
      <path d={'M80 '+(34+d*72)+'H100'}/>
    </g>)}
    <path d={'M90 '+Y+'H197V34'} strokeDasharray="4 4" stroke="currentColor"/>
    <circle cx="197" cy={Y} r="6" fill="var(--metal)"/>
  </Diagram>
}

export default function PhysicsFigure({kind}) {
  if(kind==='beam')return <Beam/>
  if(kind==='depth')return <Depth/>
  if(kind==='micro')return <Diagram title="Read the sleeve, then the thimble" description="The last short mark below the line is 4.5 mm. The reference line meets the thimble at 23 divisions.">
    <path d="M10 48H197V146H10M197 12V183H304M197 12H304M10 98H197"/>
    {[0,1,2,3,4].map(i=><g key={i} transform={'translate('+(18+38*i)+' 98)'}>
      <path d="M0 0V-24M19 0V19"/><text x="0" y="-31" textAnchor="middle">{i}</text>
    </g>)}
    {[20,21,22,23,24,25,26].map(n=><g key={n} transform={'translate(197 '+(98+(23-n)*22)+')'}>
      <path d={n%5===0?'M0 0H45':'M0 0H26'}/><text x="50" y="5">{n}</text>
    </g>)}
    <text x="100" y="168" textAnchor="middle">Sleeve (mm)</text>
  </Diagram>
  if(kind==='route')return <Diagram title="Route and displacement" description="Walk 60 m east and 80 m north. The diagonal points from the start to the finish.">
    <path d="M72 165H180V21M172 29L180 21L188 29M171 158L180 165L171 172M164 165V149H180"/>
    <path stroke="currentColor" strokeDasharray="6 4" d="M72 165L180 21"/>
    <path d="M167 26L180 21L179 35" stroke="currentColor"/>
    <text x="62" y="169" textAnchor="end">Start</text><text x="196" y="25">Finish</text>
    <text x="126" y="190" textAnchor="middle">60 m east</text><text x="190" y="97">80 m north</text>
    <text x="115" y="87" textAnchor="middle" transform="rotate(-53.13 115 87)">100 m</text>
  </Diagram>
  if(kind==='water')return <Diagram title="Displacement of water" description="Both cylinders have the same scale. Compare the water levels before and after the stone goes in.">
    {[40,64].map((v,i)=><g key={v} transform={'translate('+(30+i*155)+' 0)'}>
      <path d={'M0 '+(159-v*2)+'H80V159H0Z'} fill="var(--metal)" opacity=".2"/>
      <path d={'M0 14V159H80V14M0 '+(159-v*2)+'H80'}/>
      {[20,40,60].map(h=><g key={h}><path d={'M80 '+(159-h*2)+'h-10'}/><text x="87" y={164-h*2}>{h}</text></g>)}
      {i===1 && <path d="M15 129Q14 105 40 108Q69 106 63 141L52 158H27Z" fill="var(--metal)"/>}
      <text x="40" y="185" textAnchor="middle">{v} cm³</text>
    </g>)}
  </Diagram>
  if(kind==='crate')return <Diagram title="Forces on the crate" description="The vertical arrows are equal. The pull to the right is three times the friction to the left.">
    <circle cx="135" cy="100" r="4" fill="currentColor"/>
    <path d="M135 100V20m-6 9 6 -9 6 9M135 100V180m-6 -9 6 9 6 -9M135 100H118.67m8 -6 -8 6 8 6M135 100H184m-8 -6 8 6 -8 6"/>
    <text x="148" y="25">Support 98 N</text><text x="148" y="183">Weight 98 N</text>
    <text x="99" y="90" textAnchor="end">Friction</text><text x="99" y="111" textAnchor="end">20 N</text>
    <text x="194" y="105">Pull 60 N</text>
  </Diagram>
  if(['distance','bus','spring'].includes(kind)) return <Plot kind={kind}/>
  return <PhysicsModels kind={kind}/>
}
