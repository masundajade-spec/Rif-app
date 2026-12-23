import { useState } from 'react'

export default function IntegralExample() {
  const [bound,setBound] = useState(2)
  const [answer,setAnswer] = useState('')
  const x = 36 + 78*bound
  const y = 174 - 15*bound*bound
  return <section className="integral-example">
    <small>Worked example · Definite integrals</small>
    <h2>How much area is under the curve?</h2>
    <p>For y = 3x², the curve stays on or above the x-axis. The shaded area from 0 to the upper limit equals the definite integral.</p>
    <svg viewBox="0 0 304 205" role="img" aria-label={'Graph of y equals three x squared, shaded from zero to '+bound+'. Area '+bound**3+' square units.'}>
      <path d="M36 39H270M36 114H270M36 159H270" stroke="var(--rule)" strokeDasharray="4 4"/>
      <path d={'M36 174 Q'+(36+39*bound)+' 174 '+x+' '+y+' V174Z'} fill="var(--metal)" opacity=".32"/>
      <path d="M36 16V174H290" fill="none" stroke="currentColor"/>
      <path d="M36 174Q153 174 270 39" stroke="var(--metal)" strokeWidth="2.7" fill="none"/>
      <path d={'M'+x+' 174V'+y} stroke="var(--metal)" strokeWidth="2" strokeDasharray="4 3"/>
      <circle cx={x} cy={y} r="4" fill="var(--metal)"/>
      <g fill="currentColor" fontSize="13" textAnchor="middle">
        <text x="36" y="12">y</text><text x="294" y="178">x</text>
        <text x="19" y="43">27</text><text x="19" y="118">12</text><text x="19" y="163">3</text>
        {[0,1,2,3].map(n => <text key={n} x={36+78*n} y="194">{n}</text>)}
        <text x="182" y="53" fontSize="16" fill="var(--metal)">y = 3x²</text>
      </g>
    </svg>
    <div role="group" aria-label="Choose the upper limit">
      {[1,2,3].map(n=><button key={n} aria-pressed={bound===n} onClick={()=>setBound(n)}>0 to {n}</button>)}
    </div>
    <p>1. Find an antiderivative. Raise the power from 2 to 3 and divide by 3. This gives x³, which differentiates back to 3x².</p>
    <p>2. Subtract the value at the lower limit from the value at the upper limit. The constant cancels.</p>
    <strong aria-live="polite">Area = {bound}³ − 0³ = {bound**3} square {bound===1?'unit':'units'}</strong>
    <p>Now try a different interval. What is the area under the same curve from 1 to 2?</p>
    <div role="group" aria-label="Choose an area in square units">
      {['1','7','8'].map(n=><button key={n} aria-pressed={answer===n} onClick={()=>setAnswer(n)}>{n}</button>)}
    </div>
    {answer && <p role="status">{answer==='7'?'Correct. Subtract the two areas, 2³ − 1³ = 8 − 1 = 7 square units.':answer==='8'?'8 counts the area from 0. Remove the part between 0 and 1, then try again.':'That is the width of the interval. Evaluate x³ at each endpoint before subtracting.'}</p>}
  </section>
}
