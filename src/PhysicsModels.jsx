import CircuitKey from './CircuitKey'
import {useState} from 'react'
const gold='var(--metal)'
const ink='currentColor'
const dot=(x,y,key,r=3)=><circle key={key} cx={x} cy={y} r={r} fill={gold}/>
const seq=n=>Array.from({length:n},(_,i)=>i)
const curve=(fn,n=80)=>seq(n+1).map(i=>fn(i/n).join(',')).join(' ')
function Arrow({x,y,to,down}){
  const angle=Math.atan2(down-y,to-x)*180/Math.PI
  return <g><path d={'M'+x+' '+y+'L'+to+' '+down}/><path transform={'translate('+to+' '+down+')rotate('+angle+')'} d="M-8 -4L0 0L-8 4"/></g>
}
function Figure({title,caption,children,controls,height=200}){
  return <figure className="am-figure">
    <strong>{title}</strong>
    <svg viewBox={'0 0 320 '+height} role="img" aria-label={caption}>
      <g textAnchor="middle" stroke={gold} strokeWidth="2" strokeLinejoin="round">{children}</g>
    </svg>
    {controls}<figcaption>{caption}</figcaption>
  </figure>
}
function Slider({name,value,set,min,max,step,unit,children}){
  return <><label>{name} · {value} {unit}
    <input type="range" aria-label={name} value={value} min={min} max={max} step={step} onChange={e=>set(+e.target.value)}/>
  </label><output aria-live="polite">{children}</output></>
}
function Gas(){
  const [v,set]=useState(40)
  const x=v=>44+3*v, y=p=>164-0.45*p
  return <Figure title="Compress a fixed gas sample" caption="The curve is for one temperature. Halving the volume doubles the pressure. Compare the product at different points."
    controls={<Slider name="Volume" value={v} set={set} min={20} max={80} step={5} unit="cm³">Pressure · {+(6000/v).toFixed(1)} kPa</Slider>}>
    <text x="95" y="16">Pressure (kPa)</text><text x="170" y="197">Volume (cm³)</text>
    <path d="M44 24V164H298" strokeWidth="1" stroke={ink}/>
    {[100,200,300].map(p=><g key={p}><path d={'M44 '+y(p)+'H290'} opacity=".25"/><text x="23" y={y(p)+4}>{p}</text></g>)}
    {[20,40,60,80].map(i=><text key={i} x={x(i)} y="180">{i}</text>)}
    <polyline points={curve(t=>[x(20+t*60),y(6000/(20+t*60))])}/>
    <path d={'M44 '+y(6000/v)+'H'+x(v)+'V164'} stroke={ink} strokeDasharray="4 4" strokeWidth="1.3"/>
    {dot(x(v),y(6000/v),v,4)}
  </Figure>
}
function Optics(){
  const [i,set]=useState(30)
  const a=i*Math.PI/180, b=1.50*Math.sin(a), inside=b>1
  const r=inside?0:Math.asin(b)
  return <Figure title="From glass into air" caption="The dashed normal is perpendicular to the surface. Watch the transmitted ray as the incident angle increases past 41.8°. Arrow lengths are illustrative."
    controls={<Slider name="Incidence in glass" unit="°" min={0} max={75} step={1} value={i} set={set}>{inside?'Total internal reflection':'Refraction in air · '+(r*180/Math.PI).toFixed(1)+'°'}</Slider>}>
    <rect x="8" y="100" width="304" height="98" fill={gold} stroke="none" opacity=".1"/>
    <path d="M8 100H312M160 5V195" strokeWidth="1" stroke={ink} strokeDasharray="5 3"/>
    <text x="36" y="26">Air</text><text x="36" y="182">Glass</text>
    <Arrow x={160-88*Math.sin(a)} y={100+88*Math.cos(a)} to={160} down={100}/>
    <g opacity={inside?1:.48}><Arrow x={160} y={100} to={160+88*Math.sin(a)} down={100+88*Math.cos(a)}/></g>
    {!inside&&<Arrow x={160} y={100} to={160+88*Math.sin(r)} down={100-88*Math.cos(r)}/>}
  </Figure>
}
function Lens({virtual}){
  // Physical coordinates in centimetres. Use the same horizontal and vertical scale.
  const scale=virtual?18:10, origin=virtual?160:110, mid=108
  const object=virtual?-3:-9, image=virtual?-6:18
  const x=v=>origin+scale*v, y=v=>mid-scale*v
  const end=virtual?6.6:image
  return <Figure title={virtual?'Inside the focal length':'Between F and 2F'}
    caption={virtual?'The dotted extensions meet on the left, above the axis. This image is upright and virtual.':'The rays meet on the right, below the axis. The image is inverted and twice as tall as the object.'}>
    <path d="M6 108H314" stroke={ink} strokeWidth="1"/>
    {[6,-6].map(v=><g key={v}>{dot(x(v),mid,v)}<text x={x(v)} y={v>0&&!virtual?138:128}>F</text></g>)}
    <path d={'M'+origin+' 18V192m-6 -8 6 8 6 -8M'+(origin-6)+' 26l6 -8 6 8'} stroke={ink}/>
    <Arrow x={x(object)} y={mid} to={x(object)} down={y(2)}/>
    <g stroke={ink} strokeWidth="1.5"><Arrow x={x(image)} y={mid} to={x(image)} down={y(virtual?4:-4)}/></g>
    <path d={'M'+x(object)+' '+y(2)+'H'+origin+'L'+x(end)+' '+y(2-end/3)+'M'+x(object)+' '+y(2)+'L'+x(end)+' '+y(2*end/object)} strokeWidth="1.5"/>
    {virtual&&<path d={'M'+origin+' '+y(2)+'L'+x(-6)+' '+y(4)+'L'+x(object)+' '+y(2)} strokeDasharray="4 3" strokeWidth="1.3"/>}
    <text x={x(object)} y={y(2)-(virtual?33:11)}>Object</text>
    <text x={virtual?48:284} y={virtual?24:171}>Image</text>
  </Figure>
}
function Circuit(){
  const [parallel,set]=useState(false)
  return <Figure title="One supply, two resistors" caption={parallel?'Both paths start and end at the same junctions. Each resistor receives 12 V.':'There is one path. The current passes through both resistors and the voltage drops add to 12 V.'}
    controls={<><div className="am-tabs">{['Series','Parallel'].map((s,i)=><button key={s} aria-pressed={parallel===!!i} onClick={()=>set(!!i)}>{s}</button>)}</div>
      <output aria-live="polite">{parallel?'2 Ω total · 6 A from supply':'9 Ω total · 1.33 A from supply'}</output></>}>
    <path d="M36 152V42H154M167 42H284V152M154 24V60M167 32V52"/>
    <text x="118" y="27">+</text><text x="206" y="27">12 V</text>
    {parallel?<>{[94,152].map((v,i)=><g key={v}>
      <path d={'M36 '+v+'H128h64H284'}/><rect x="128" y={v-10} width="64" height="20" fill="var(--paper)"/>
      <text x="160" y={v+5}>{i?3:6} Ω</text><text x="240" y={v-10}>{i?4:2} A</text>
      </g>)}{dot(36,94,1)}{dot(284,94,2)}</>:<>
      <path d="M36 152H71M133 152H187M249 152H284"/>
      {[102,218].map((x,i)=><g key={x}><rect x={x-31} y="142" width="62" height="20"/>
        <text x={x} y="157">{i?3:6} Ω</text><text x={x} y="131">{i?4:8} V</text></g>)}</>}
  </Figure>
}
function Decay(){
  const [t,set]=useState(3)
  const y=t=>160-128*2**(-t/3)
  return <Figure title="Follow four half-lives" caption="The curve shows the expected rate after subtracting background. Each three-hour step halves the remaining rate."
    controls={<Slider name="Elapsed time" min={0} max={12} step={1} unit="h" value={t} set={set}>Corrected rate · {+(160*2**(-t/3)).toFixed(1)} counts/min</Slider>}>
    <text x="96" y="16">Counts per minute</text><text x="164" y="196">Time (h)</text>
    <path d="M42 24V160H304" stroke={ink} strokeWidth="1"/>
    {[0,3,6,9,12].map(v=><g key={v}><text x={42+21*v} y="177">{v}</text>
      {v<12&&<text x="22" y={y(v)+4}>{160*2**(-v/3)}</text>}
      <path d={'M42 '+y(v)+'H'+(42+21*v)+'V160'} opacity=".4" strokeDasharray="4 3"/></g>)}
    <polyline points={curve(u=>[42+252*u,y(12*u)])}/>{dot(42+21*t,y(t),0,5)}
  </Figure>
}
function Trace({scope}){
  return <Figure title={scope?'Read the timebase':'One revolution of the coil'} caption={scope?'Each square represents 5 ms horizontally and 2 V vertically. The centre line is zero volts.':'Start with the coil plane perpendicular to the field. The peaks occur a quarter and three quarters of a turn later.'}>
    <g strokeWidth="1" opacity=".32">{seq(11).map(i=><path key={i} d={'M'+(40+i*25)+' 22V172'}/>)}
    {seq(7).map(i=><path key={i} d={'M40 '+(22+i*25)+'H290'}/>)}</g>
    <path d="M40 22V172M40 97H290" strokeWidth="1.3" stroke={ink}/>
    <polyline points={curve(t=>[40+250*t,97-50*Math.sin(Math.PI*t*(scope?5:2))],160)}/>
    <text x="23" y="102">0</text>
    <text x="92" y="15">{scope?'Voltage':'Induced e.m.f.'}</text>
    {scope?<text x="165" y="192">Time →</text>:['0','¼','½','¾','1 turn'].map((v,i)=><text key={i} x={40+i*62.5} y="192">{v}</text>)}
  </Figure>
}

export default function PhysicsModels({kind}){
  switch(kind){
    case 'symbols':return <CircuitKey/>
    case 'gas':return <Gas/>
    case 'refraction':return <Optics/>
    case 'real':case 'virtual':return <Lens virtual={kind==='virtual'}/>
    case 'circuit':return <Circuit/>
    case 'decay':return <Decay/>
    case 'generator':case 'scope':return <Trace scope={kind==='scope'}/>
    case 'states':return <Figure title="The same particles in three states" height={160} caption="Compare spacing and order. The circles keep their size while the gaps and arrangement change.">
      {['Solid','Liquid','Gas'].map((s,j)=><g key={s} transform={'translate('+(6+j*105)+' 8)'}>
        <rect width="96" height="111" strokeWidth="1" stroke={ink}/>
        {seq(16).map(i=>{
          const x=i%4,y=Math.floor(i/4)
          if(j===2)return dot(11+23*x+(i*7%11)-5,14+27*y+(i*3%13)-6,i,5)
          return dot(20+15*x+(j?(y%2)*7+i%4:0),98-15*y-(j?(i*2%5):0),i,5)
        })}
        <text x="48" y="136">{s}</text>
      </g>)}
    </Figure>
    case 'heating':return <Figure title="Heating pure water at standard pressure" caption="The flat regions represent melting and boiling. The sloping parts show warming within one state. Times are schematic.">
      <path d="M48 25V166H305" strokeWidth="1" stroke={ink}/>
      <text x="106" y="17">Temperature (°C)</text><text x="26" y="55">100</text><text x="32" y="136">0</text>
      <path d="M48 157L74 131H130L188 50H266L296 22" strokeWidth="2.5"/>
      <text x="103" y="118">Melting</text><text x="228" y="39">Boiling</text><text x="163" y="190">Time →</text>
      <path d="M48 131H74M48 50H188" strokeDasharray="4 4" opacity=".6"/>
    </Figure>
    case 'wave':return <Figure title="One snapshot of a rope" caption="Measure one wavelength horizontally from crest to crest. Measure amplitude vertically from the middle line to a crest.">
      <path stroke={ink} strokeDasharray="4 3" strokeWidth="1" d="M10 108H310M51 35V108M201 35V108"/>
      <polyline points={curve(t=>[14+300*t,108-54*Math.sin(4*Math.PI*t)])}/>
      <Arrow x={51.5} y={35} to={201.5} down={35}/><text x="126" y="22">Wavelength</text>
      <Arrow x={201.5} y={108} to={201.5} down={54}/><text x="263" y="75">Amplitude</text>
      <text x="126" y="185">Trough</text>
    </Figure>
    case 'eye':return <Figure height={240} title="Where the rays meet" caption="The vertical line at the right marks the retina. The three models focus on it, in front of it or beyond it. Near-object rays enter the last eye diverging.">
      {['Normal','Short sight','Long sight'].map((s,i)=>{
        const focus=[244,197,287][i],near=i===2
        return <g key={s} transform={'translate(0 '+(40+80*i)+')'}>
          <text x="47" y="5">{s}</text>
          <path d="M244 -34V34" strokeWidth="3" stroke={ink}/><ellipse cx="145" rx="8" ry="32" stroke={ink}/>
          {[-1,1].map(k=><g key={k}><path d={'M94 '+k*(near?10:22)+'L145 '+k*22+'L244 '+k*22*(focus-244)/(focus-145)}/>
            {near&&<path d={'M244 '+k*22*(focus-244)/(focus-145)+'L287 0'} strokeDasharray="4 3"/>}</g>)}
          {dot(focus,0,i)}
        </g>
      })}
    </Figure>
    case 'magnet':return <Figure title="Field around a bar magnet" caption="Outside the bar each field line goes from the north pole to the south pole. They are closer together near the poles.">
      <rect x="87" y="79" width="146" height="42" stroke={ink}/><path d="M160 79V121" stroke={ink}/>
      <text x="118" y="105">N</text><text x="201" y="105">S</text>
      {[1,-1].map(k=><g key={k} transform={'translate(0 100) scale(1 '+k+')'}>
        <path d="M93 21C79 68 241 68 227 21M87 10C-11 116 331 116 233 10"/>
        <path d="M155 51l8 5 -8 5M155 84.5l8 5 -8 5"/>
      </g>)}
      <Arrow x={87} y={100} to={10} down={100}/><Arrow x={310} y={100} to={233} down={100}/>
    </Figure>
    case 'iv':return <Figure title="Current against voltage" caption="Positive voltage shown. The fixed resistor has a constant slope. The filament’s curve flattens and the diode conducts strongly only after the bend.">
      <path d="M32 23V165H301" stroke={ink} strokeWidth="1"/>
      <text x="54" y="16">Current</text><text x="259" y="186">Voltage</text>
      <path d="M32 165L184 24M32 165Q65 63 294 60"/>
      <path d="M32 165H190Q238 165 256 25" strokeDasharray="5 3" stroke={ink}/>
      <text x="126" y="30">Resistor</text><text x="191" y="91">Filament</text><text x="273" y="126">Diode</text>
    </Figure>
    case 'scatter':return <Figure title="A close encounter" caption="Far from the positive nucleus a particle barely turns. A closer path bends away. A nearly head-on encounter can reverse the particle. Distances are exaggerated.">
      {dot(156,115,0,11)}<text x="156" y="150">Nucleus</text>
      <path d="M12 31H152Q195 31 299 24M12 73H107Q150 73 198 14M12 122H110Q129 124 122 141T60 182"/>
      <path d="M290 20l9 4 -8 5M189 17l9 -3 -2 9M67 175l-7 7 10 1"/>
      <text x="64" y="104">α →</text>
    </Figure>
    case 'emissions':return <Figure title="Deflection in an electric field" caption="The field points from the positive top plate to the negative lower plate. Beta minus curves upwards, alpha downwards and gamma continues straight.">
      <path d="M22 21H298M22 179H298" strokeWidth="4"/>
      {seq(6).map(i=><g key={i}><text x={40+i*47} y="14">+</text><text x={40+i*47} y="195">−</text></g>)}
      <path d="M20 100H231M20 100Q167 100 210 39M20 100Q145 100 231 139"/>
      <text x="251" y="44">β⁻</text><text x="251" y="104">γ</text><text x="251" y="148">α</text>
    </Figure>
    case 'orbit':return <Figure title="Which way does a planet accelerate?" caption="At the marked position the planet travels along a tangent. Gravity pulls towards the Sun, continually changing the direction of velocity.">
      <circle cx="124" cy="101" r="84" strokeWidth="1.3" strokeDasharray="5 4"/>
      {dot(124,101,0,12)}{dot(208,101,1,6)}<text x="124" y="131">Sun</text>
      <Arrow x={208} y={101} to={208} down={20}/><text x="257" y="46">Velocity</text>
      <Arrow x={208} y={101} to={142} down={101}/><text x="170" y="86">Gravity</text>
    </Figure>
    case 'planets':return <Figure height={246} title="From the Sun outwards" caption="Follow the numbered order down each column, starting on the left. Sizes and distances are schematic.">
      {['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'].map((name,i)=><g key={name} transform={'translate('+(i<4?28:183)+' '+(34+58*(i%4))+')'}>
        {dot(0,0,i,[5,9,10,6,21,17,13,13][i])}
        {i===5&&<ellipse rx="28" ry="7" transform="rotate(-20)" stroke={ink}/>}
        <text x="33" y="5" textAnchor="start">{i+1} · {name}</text>
      </g>)}
    </Figure>
    case 'stars':return <Figure height={285} title="Follow the branch for the star’s mass" caption="A Sun-like star sheds its outer layers and leaves a white dwarf. The massive-star path can end with a neutron star or black hole.">
      <text x="160" y="17">Cloud of gas and dust</text>
      <text x="160" y="51">Protostar</text><text x="160" y="85">Stable star</text>
      <path d="M160 22V36M160 56V70M160 90V104H77V118M160 104H243V118"/>
      {['Sun-like mass','High mass'].map((label,i)=><g key={i} transform={'translate('+(77+166*i)+' 135)'}>
        <text>{label}</text><text y="40">{i?'Red supergiant':'Red giant'}</text>
        <text y="80">{i?'Supernova':'Planetary nebula'}</text>
        <text y="120">{i?'Neutron star':'White dwarf'}</text>
        {i===1&&<text y="139">or black hole</text>}
        {[6,46,86].map(y=><Arrow key={y} x={0} y={y} to={0} down={y+17}/>)}
      </g>)}
    </Figure>
    case 'redshift':return <Figure title="Match the spectral lines" caption="Both lines shift by 10% towards longer wavelengths. The separation increases too. Compare the pattern against the same scale.">
      {['Laboratory','Distant galaxy'].map((s,i)=><g key={i} transform={'translate(0 '+(34+i*75)+')'}>
        <text x="99" y="-9">{s}</text><rect x="36" width="248" height="36" strokeWidth="1" stroke={ink}/>
        {(i?[550,660]:[500,600]).map(v=><path key={v} d={'M'+(36+.8*(v-400))+' 0v36'} strokeWidth="4"/>)}
      </g>)}
      {[400,500,600,700].map(v=><text key={v} x={36+.8*(v-400)} y="164">{v}</text>)}
      <text x="160" y="191">Wavelength (nm) →</text>
    </Figure>
    default:return null
  }
}
