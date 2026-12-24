import {useId} from 'react'
import ChemistryFigure from './ChemistryFigure'
import PhysicsFigure from './PhysicsFigure'
import StudyFigure from './StudyFigure'

const cubic=x=>(x+1)*(x-1)*(x-3)
const diagrams={
  inverse:['Inverse by reflection',[-1,4,-1,4],[x=>x>=0&&x<=2?x*x-1:NaN,x=>x<=3?Math.sqrt(x+1):NaN,x=>x],'The solid curve turns into the dashed inverse when folded across the dotted diagonal. The point (2, 3) trades places with (3, 2).'],
  fold:['Distance from the axis',[-2,2,-2,3],[x=>Math.abs(x*x-1),x=>Math.abs(x)<=1?x*x-1:NaN],'Between −1 and 1 the dashed valley rises into a solid arch. Outside that interval the two graphs coincide.'],
  quadratic:['A minimum inside the interval',[0,6,-6,14],[x=>2*(x-3)**2-5],'The minimum is (3, −5). The height at 1 exceeds the height at 4.'],
  cubic:['Reading a level crossing',[-2,4,-6,6],[cubic,()=>3],'The solid cubic has three zeros. Read the three intersections with the dashed line at height 3.'],
  exponential:['Two inverse curves',[-3,4,-3,4],[Math.exp,Math.log],'The solid exponential approaches the horizontal axis. Its dashed inverse approaches the vertical axis from the right.'],
  bisector:['Equal distances',[0,6,0,6],[x=>x>=1&&x<=5?0.5*x+0.5:NaN,x=>8-2*x],'The dashed line crosses the segment from (1, 1) to (5, 3) at a right angle, halfway along.'],
  wave:['One full cycle',[0,180,-1,3],[x=>1+2*Math.sin(x*Math.PI/90),()=>1],'The horizontal axis is in degrees. The maximum at 45° and minimum at 135° are equally far from the dashed midline.'],
  tangent:['A gradient at one point',[0,4,-1,10],[x=>x*x,x=>4*x-4],'The dashed tangent rises four units for each unit across. It touches the parabola at (2, 4).'],
  area:['Area between two graphs',[0,3,0,6],[x=>x*x,x=>2*x],'From 0 to 2 the dashed line lies above the solid parabola. The shaded region ends where they cross.']
}
const motion=[
  ['Displacement (m)',-2,8,t=>t*t-4*t+3,'The particle starts at 3 m and turns at −1 m. It crosses the origin at 1 s and 3 s.'],
  ['Distance (m)',0,13,t=>t<=2?4*t-t*t:4+(t-2)**2,'By the turn it has travelled 4 m. It travels another 9 m on the way back, making 13 m in total.'],
  ['Velocity (m/s)',-4,6,t=>2*t-4,'Velocity changes from negative to positive at 2 s. The signed area is −4 + 9 = 5 m.'],
  ['Speed (m/s)',0,6,t=>Math.abs(2*t-4),'Speed falls to zero, then rises. The two triangular areas add to 13 m.'],
  ['Acceleration (m/s²)',0,4,()=>2,'Acceleration stays at 2 m/s², even at the instant the particle stops and turns.']
]
function Plot({spec,time=false}) {
  const id=useId()
  const [title,[l,r,b,t],curves,caption]=spec
  const side=title==='Equal distances'||title==='Inverse by reflection'
  const w=side?180:252,h=time?108:180
  const X=x=>40+(x-l)*w/(r-l), Y=y=>12+(t-y)*h/(t-b)
  const ticks=(a,z)=>Array.from({length:z-a+1},(_,i)=>a+i).filter(n=>
    z===180?n%45===0:z-a>9?n%((z-a)>15?5:2)===0:n!==0)
  function path(fn){
    let pen=false, d=''
    for(let k=0;k<=360;k++){
      const x=l+(r-l)*k/360, y=fn(x)
      if(!Number.isFinite(y)){pen=false;continue}
      d+=(pen?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2)
      pen=true
    }
    return d
  }
  return <figure className="am-figure">
    <strong>{title}</strong>
    <svg viewBox={'0 0 '+(w+84)+' '+(h+48)} role="img" aria-label={title+'. '+caption}>
      <defs><clipPath id={id}><rect x="39" y="11" width={w+2} height={h+2}/></clipPath></defs>
      {ticks(l,r).map(n=><g key={n}><path opacity=".14" d={'M'+X(n)+' 12v'+h}/><text textAnchor="middle" x={X(n)} y={h+29}>{n}</text></g>)}
      {ticks(b,t).map(n=><g key={n}><path opacity=".14" d={'M40 '+Y(n)+'h'+w}/><text textAnchor="end" x="33" y={Y(n)+4}>{n}</text></g>)}
      <path d={'M40 '+Y(0)+'h'+w+'M'+X(0)+' 12v'+h}/>
      <text x={w+47} y={Y(0)+6}>{time?'t (s)':'x'}</text>
      {!time && <text x={X(0)+5} y="12">y</text>}
      <g clipPath={'url(#'+id+')'}>
        {spec===diagrams.area && <path fill="var(--metal)" opacity=".22" d={'M40 '+Y(0)+'L'+X(2)+' '+Y(4)+' Q'+X(1)+' '+Y(0)+' 40 '+Y(0)+'Z'}/>}
        {curves.map((fn,i)=><path key={i} stroke={i?'currentColor':'var(--metal)'} strokeWidth={i?1.6:2.7} strokeDasharray={['','6 4','2 4'][i]} d={path(fn)}/>)}
        {time && <path strokeDasharray="2 3" d={'M'+X(2)+' 12v'+h}/>}
      </g>
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>
}
function Geometry({kind}){
  const [caption,drawing]={
    circle:['The horizontal chord joins A and B. The tangent at B is perpendicular to radius OB.',<>
      <circle cx="134" cy="119" r="95"/><path d="M58 62H210L134 119M180 22L291 170M200.4 69.2L207.6 78.8L217.2 71.6"/>
      <text x="41" y="59">A</text><text x="217" y="56">B</text><text x="120" y="132">O</text><text x="111" y="54">y = 3</text>
    </>],
    sector:['The segment lies between the dashed chord and the circular arc. Both radii measure 6 cm.',<>
      <path d="M65 194H245A180 180 0 0 0 155 38.115Z M112 194A47 47 0 0 0 88.5 153.297"/>
      <path d="M245 194A180 180 0 0 0 155 38.115Z" fill="var(--metal)" opacity=".22"/>
      <path d="M245 194L155 38.115" strokeDasharray="5 4"/>
      <text x="45" y="200">O</text><text x="122" y="171">π/3</text><text x="128" y="215">6 cm</text><text x="210" y="80">arc</text>
    </>],
    vector:['The dashed steps show 3 units east and 4 north. The arrow joins the starting point to the final position.',<>
      <path d="M77 195H197V35" strokeDasharray="5 3"/><path d="M77 195L197 35L182 42M197 35L195 52M181 195V179H197"/>
      <text x="112" y="215">3 east</text><text x="207" y="116">4 north</text><text x="108" y="110">5</text><text x="60" y="200">O</text>
    </>]
  }[kind]
  return <figure className="am-figure"><svg viewBox="0 0 310 228" role="img" aria-label={caption}><g stroke="var(--metal)" strokeWidth="2">{drawing}</g></svg><figcaption>{caption}</figcaption></figure>
}
export default function BookDiagram({kind}){
  if(kind.startsWith('chem-')) return <ChemistryFigure kind={kind.slice(5)}/>
  if(kind.startsWith('physics-')) return <PhysicsFigure kind={kind.slice(8)}/>
  if(kind==='motion') return <StudyFigure kind={kind}/>
  if(kind==='function') return <StudyFigure kind={kind}/>
  if(kind==='motionSet') return <><p>Read the dotted line at 2 s across all five graphs. This is when the particle reverses direction.</p>{motion.map(([name,low,high,fn,caption])=><Plot key={name} time spec={[name,[0,5,low,high],[fn],caption]}/>)}</>
  if(diagrams[kind])return <Plot spec={diagrams[kind]}/>
  return <Geometry kind={kind}/>
}
