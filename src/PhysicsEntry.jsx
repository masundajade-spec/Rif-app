import {useState} from 'react'

const entries = {
  '5054': ['O-Level','697324','A*–E'],
  '0625': ['IGCSE','697209','A*–G'],
  '0972': ['IGCSE (9–1)','697240','9–1'],
}

export default function PhysicsEntry(){
  const [code,setCode]=useState('5054')
  const [extended,setExtended]=useState(false)
  const [name,id,grades]=entries[code]
  return <details className="rp-details physics-entry">
    <summary>Is 5054 my syllabus?</summary>
    <p>Check the four digits on your exam entry. Ask your centre if you are unsure which papers you will sit.</p>
    <label>Compare Physics codes
      <select value={code} onChange={e=>setCode(e.target.value)}>
        {['5054','0625','0972'].map(k=><option key={k} value={k}>{k} · {entries[k][0]}</option>)}
      </select>
    </label>
    <p aria-live="polite">{name} · {code} · Grades {grades}</p>
    {code==='5054'?<p>This RIF book follows 5054. Everyone takes Paper 1 and Paper 2, plus either Paper 3 (Practical Test) or Paper 4 (Alternative to Practical).</p>:<>
      <label>Exam route
        <select value={extended?'extended':'core'} onChange={e=>setExtended(e.target.value==='extended')}>
          <option value="core">Core</option><option value="extended">Extended</option>
        </select>
      </label>
      <p aria-live="polite">{extended?'Study Core and Supplement for Papers 2 and 4. Include calculations with the Hubble constant.':'Study Core for Papers 1 and 3. Practise interpreting observations such as the random motion of visible particles.'} Add Paper 5 (Practical Test) or Paper 6 (Alternative to Practical).</p>
      <p>0625 and 0972 share IGCSE content and use different grading scales. The 5054 book below does not cover the full IGCSE course. This comparison leaves your progress unchanged.</p>
    </>}
    <a href={'https://www.cambridgeinternational.org/Images/'+id+'-2026-2028-syllabus.pdf'} target="_blank" rel="noreferrer">Open Cambridge {code} syllabus · 2026–2028 (PDF) ↗</a>
  </details>
}
