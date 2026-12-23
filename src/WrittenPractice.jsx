import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { markAnswers, numberFrom, readSitting, remaining, sittingKey } from './writtenPapers'
import { reviewLesson } from './studyReview'
import './writtenPractice.css'

// A practice sitting lasts in this tab only. Its self-marked results never
// enter the supervised score history or the server's test_attempts table.
const empty = () => ({answers:{},flags:{},methods:{},index:0,stage:'intro'})
const clock = seconds => Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
export default function WrittenPractice({paper,user,back,openLesson}) {
  const [state, setState] = useState(()=>readSitting(user.id,paper) || empty())
  const {answers,flags,methods,index,stage,deadline} = state
  const [seconds, setSeconds] = useState(()=>deadline ? remaining(deadline) : paper.duration_minutes*60)
  const [storageFailed,setStorageFailed] = useState(false)
  const [restart,setRestart] = useState(false)
  const top = useRef(null)
  const running = stage === 'work' || stage === 'check'
  const q = paper.questions[index]
  const total = paper.questions.length*2
  const entered = i => !!answers[i]?.trim()
  const valid = i => entered(i) && numberFrom(answers[i]) !== null
  const invalid = Object.keys(answers).filter(i => entered(i) && !valid(i))
  const completed = Object.keys(answers).filter(valid).length
  const flagged = Object.values(flags).filter(Boolean).length
  const key = sittingKey(user.id,paper)
  const update = patch => {
    const now = Date.now()
    setState(s => {
      if (s.stage==='work' || s.stage==='check') {
        if(now>=s.deadline) return {...s,stage:'marked',expired:true}
      } else if (running) return s
      return {...s,...patch}
    })
  }
  useLayoutEffect(()=>{
    if(stage==='intro') return
    try {sessionStorage.setItem(key,JSON.stringify(state))}
    catch {queueMicrotask(()=>setStorageFailed(true))}
  },[state,key,stage])
  useLayoutEffect(()=>{
    top.current.closest('main').scrollTop = 0
    top.current.focus({preventScroll:true})
  },[stage,index])
  useEffect(()=>{
    if(!running) return
    const tick=()=>{
      const left=remaining(deadline)
      setSeconds(left)
      if(!left) setState(s=>s.stage==='marked' ? s : {...s,stage:'marked',expired:true})
    }
    tick()
    const timer=setInterval(tick,500)
    document.addEventListener('visibilitychange',tick)
    return ()=>{clearInterval(timer); document.removeEventListener('visibilitychange',tick)}
  },[deadline,running])
  function start() {
    const duration = paper.duration_minutes*60
    setSeconds(duration)
    setRestart(false)
    setState({...empty(), stage:'work', deadline:Date.now()+1000*duration})
  }

  return <div className="written">
    <header ref={top} tabIndex={-1}>
      <small>{paper.curriculum} · {paper.level} · RIF practice</small>
      <h1>{stage==='marked' ? 'Mark your paper' : stage==='check' ? 'Check your answers' : paper.subject}</h1>
    </header>
    {storageFailed && <p role="alert">This browser can’t save the sitting. Stay on this page until you finish.</p>}
    {stage==='intro' && <>
      <div className="paper-facts"><b>60 minutes</b><b>10 questions</b><b>40 marks</b></div>
      <h2>Before you begin</h2>
      <p>This independent RIF paper covers selected syllabus topics. It is shorter than a full mock.</p>
      <ol>
        <li>Use pen and paper. Work without a calculator and show every step.</li>
        <li>Answer both parts of every question. Enter a number or a fraction such as −3/2, without units.</li>
        <li>RIF checks your 20 answers. You check 20 method marks against worked solutions after submission.</li>
      </ol>
      <p>The clock keeps running if you leave. Reopen the same paper in this tab to continue. This practice score stays out of your test average.</p>
      <button className="practice-action" onClick={start}>Start written practice</button>
    </>}
    {running && <div className="practice-clock"><span>{completed} of {total} parts answered</span><b role="timer">{clock(seconds)} left</b></div>}
    {stage==='work' && <>
      <div className="paper-head">
        <h2>Question {index+1} of {paper.questions.length}</h2>
        <button className="practice-link" aria-pressed={!!flags[index]} onClick={()=>update({flags:{...flags,[index]:!flags[index]}})}>{flags[index]?'Flagged ✓':'Flag'}</button>
      </div>
      <p className="paper-stem">{q.stem}</p>
      {q.parts.map((p,j)=>{
        const id=2*index+j
        const bad=entered(id) && !valid(id)
        return <label className="paper-part" key={id}>
          <span><b>({j?'b':'a'})</b> {p.prompt} <small>[2]</small></span>
          <input className="course-search" type="text" maxLength={32} autoComplete="off" spellCheck={false}
            value={answers[id] || ''} placeholder="Number or fraction" aria-invalid={bad}
            onChange={e=>update({answers:{...answers,[id]:e.target.value}})} />
          {bad && <small>Enter a number or fraction with a non-zero denominator.</small>}
        </label>
      })}
      <div className="paper-head">
        <button className="practice-link" disabled={!index} onClick={()=>update({index:index-1})}>Previous</button>
        {index+1<paper.questions.length && <button className="practice-action" onClick={()=>update({index:index+1})}>Next question ›</button>}
      </div>
      <button className="practice-link" onClick={()=>update({stage:'check'})}>Review all answers</button>
    </>}
    {stage==='check' && <>
      <p>{total-completed} unfinished · {flagged} flagged. Choose any question to return to it.</p>
      {paper.questions.map((item,i)=><button className="paper-row" key={item.topic} onClick={()=>update({index:i,stage:'work'})}>
        <strong>Q{i+1}{flags[i]?' · Flagged':''}</strong>
        <span>{item.parts.map((_,j)=>valid(i*2+j)?answers[i*2+j]:entered(i*2+j)?'Invalid':'Blank').join('  ·  ')}</span>
      </button>)}
      {invalid.length>0 && <p role="alert">Correct invalid entries or leave them blank. At time expiry they receive no answer mark.</p>}
      <p>Submitting ends the sitting. Blank parts receive no marks.</p>
      <button className="practice-action" disabled={!!invalid.length} onClick={()=>update({stage:'marked'})}>Submit paper</button>
    </>}
    {stage==='marked' && <>
      {state.expired && <p role="status">Time is up. Your last answers have been marked.</p>}
      <MarkScheme paper={paper} answers={answers} methods={methods} openLesson={openLesson}
        setMethod={(id,value)=>update({methods:{...methods,[id]:value}})} />
      {restart ? <div><p>Starting again replaces this practice result in this tab.</p>
        <button className="practice-action" onClick={start}>Start a new sitting</button>
        <button className="practice-link" onClick={()=>setRestart(false)}>Keep result</button>
      </div> : <button className="practice-action" onClick={()=>setRestart(true)}>Try paper again</button>}
    </>}
    <button className="practice-link" onClick={back}>{running?'Back to tests · Clock continues':'Back to tests'}</button>
  </div>
}

function MarkScheme({paper, answers, methods, openLesson, setMethod}) {
  const marks=markAnswers(paper,answers)
  const score=marks.filter(Boolean).length
  const methodScore=Object.values(methods).filter(Boolean).length
  const pending=marks.filter((_,i)=>answers[i]?.trim() && methods[i]===undefined).length
  const review=paper.questions.filter((q,i)=>q.parts.some((_,j)=>!marks[2*i+j] || methods[2*i+j]===false))
  return <>
    <section className="study-next" aria-live="polite">
      <h2>{pending ? 'Check your working' : 'Self-assessed total · '+(score+methodScore)+'/40'}</h2>
      <p>Answers checked by RIF · {score}/20</p>
      <p>Method marks you awarded · {methodScore}/20</p>
      {pending>0 && <strong>{pending} method {pending===1?'mark':'marks'} left to check</strong>}
    </section>
    <p>Award one method mark if your written steps show the reasoning below or an equivalent valid approach. You can earn it even if the final answer was wrong. Give yourself zero for a guess.</p>
    {review.length>0 && <details className="review-retry"><summary>Topics to revisit · {review.length}</summary>
      {review.map(q=><div key={q.topic}><button className="practice-link" onClick={()=>openLesson(reviewLesson(paper,q.topic))}>{q.topic} ›</button></div>)}
    </details>}
    {paper.questions.map((q,i)=><section className="mark-question" key={q.topic}>
      <h2>{i+1}. {q.topic}</h2>
      <p>{q.stem}</p>
      {q.parts.map((p,j)=>{
        const id=i*2+j
        return <div key={id}>
          <strong>({j?'b':'a'}) {p.prompt}</strong>
          <p>{marks[id]?'Correct':'Your answer · '+(answers[id]?.trim() || 'Blank')} · Answer {p.answerText || p.answer}</p>
          <p className="worked-step">{p.method}</p>
          {answers[id]?.trim() && <div className="paper-buttons" role="group" aria-label={'Question '+(i+1)+(j?'b':'a')+' method mark'}>
            {[true,false].map(v=><button key={String(v)} aria-pressed={methods[id]===v}
              onClick={()=>setMethod(id,v)}>{v?'1 · Method shown':'0 · Missing'}</button>)}
          </div>}
        </div>
      })}
    </section>)}
    <div className="paper-facts" role="status">{pending ? pending+' method marks left to check' : 'Self-assessed total · '+(score+methodScore)+'/40'}</div>
  </>
}
