// Worked diagrams for lessons and post-submission review. Coordinates use the same scales
// as the question, with straight segments for constant acceleration.
export default function WorkedGraph({kind}) {
  const plots = {
    height: {
      x:'Time (s)',y:'Height (m)',xMax:4,yMax:10,curve:t=>1+8*t-2*t*t,
      points:[[1,7],[2,9],[3,7]],guide:7,
      caption:'The ball reaches 9 m at 2 s. It stays at or above 7 m from 1 s to 3 s.'
    },
    garden: {
      x:'Length (m)',y:'Area (m²)',xMax:18,yMax:90,curve:x=>x*(18-x),
      points:[[6,72],[9,81],[12,72]],guide:72,
      caption:'Lengths of 6 m and 12 m give the same area. The square with side 9 m encloses the greatest area.'
    },
    motion: {
      x:'Time (s)', y:'Speed (m/s)',xMax:6,yMax:9,curve:t=>3+t,shade:true,
      points:[[0,3],[6,9]],caption:'The shaded area represents distance. The dashed line separates steady motion at the starting speed from the extra distance gained by accelerating.'
    },
    cyclist: {
      x:'Time (s)',y:'Speed (m/s)',xMax:4,yMax:10,curve:t=>2+2*t,shade:true,
      points:[[0,2],[4,10]],
      caption:'Distance is the shaded area. The rectangle gives 2 × 4 = 8 m and the triangle gives ½ × 4 × 8 = 16 m.'
    },
    trolley: {
      x:'Time (s)',y:'Speed (m/s)',xMax:4,yMax:12,curve:t=>3*t,shade:true,
      points:[[4,12]],
      caption:'The triangle under the speed graph has area ½ × 4 × 12 = 24. The trolley travels 24 m.'
    },
  }
  const plot=plots[kind]
  if(!plot) return null
  const {x,y,xMax,yMax,curve,points,guide,shade,caption}=plot
  const X=a=>36+240*a/xMax
  const Y=b=>158-120*b/yMax
  const line=Array.from({length:81},(_,i)=>{
    const a=xMax*i/80
    return X(a)+','+Y(curve(a))
  }).join(' ')
  return <figure className="worked-graph">
    <svg viewBox="0 0 304 208" role="img" aria-label={y+' against '+x+'. '+caption}>
      <g fill="currentColor" fontSize="13">
        <text x="12" y="17">{y}</text>
        <text x="156" y="201" textAnchor="middle">{x}</text>
        <text x="28" y="175" textAnchor="end">0</text>
        <path stroke="currentColor" fill="none" d="M36 28V158H288"/>
        {shade && <polygon points={'36,158 '+line+' 276,158'} fill="var(--metal)" opacity=".2"/>}
        {guide && <line x1="36" x2="276" y1={Y(guide)} y2={Y(guide)} stroke="currentColor" strokeDasharray="4 3"/>}
        {kind==='motion' && <path d="M36 118H276" stroke="currentColor" strokeDasharray="4 3"/>}
        {kind==='cyclist' && <path d="M36 134H276" stroke="currentColor" strokeDasharray="4 3"/>}
        <polyline points={line} fill="none" stroke="var(--metal)" strokeWidth="2.5"/>
        {points.map(([a,b],i)=><g key={a}>
          <path d={'M36 '+Y(b)+'H'+X(a)+'V158'} fill="none" stroke="currentColor" strokeDasharray="3 4" opacity=".5"/>
          <circle cx={X(a)} cy={Y(b)} r="4" fill="var(--metal)"/>
          {a!==0 && <text x={X(a)} y="175" textAnchor="middle">{a}</text>}
          {points.findIndex(pair=>pair[1]===b)===i && <text x="28" y={Y(b)+4} textAnchor="end">{b}</text>}
        </g>)}
        {!points.some(([a])=>a===xMax) && <text x="276" y="175" textAnchor="middle">{xMax}</text>}
      </g>
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>
}
