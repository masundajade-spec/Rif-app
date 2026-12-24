import Calculator from './Calculator'
import StudyFigure from './StudyFigure'
import Notation from './Notation'
import WorkedGraph from './WorkedGraph'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { TimedSurface } from './TimedSurface'
import { gradePaper, sittingPaper, numberFrom, readSitting, remaining, sittingKey } from './writtenPapers'
import { reviewLesson } from './studyReview'
import './writtenPractice.css'

// A practice sitting lasts in this tab only. Its local results never
// enter the supervised score history or the server's test_attempts table.
const empty = () => ({answers:{},flags:{},steps:{},notes:{},index:0,stage:'intro'})
const clock = seconds => Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
export default function WrittenPractice({paper:base,user,back,openLesson}) {
  const [state, setState] = useState(()=>readSitting(user.id,base) || empty())
  const paper=sittingPaper(base,state.version)
  const {answers,flags,steps,notes,index,stage,deadline} = state
  const [seconds, setSeconds] = useState(()=>deadline ? remaining(deadline) : paper.duration_minutes*60)
  const [storageFailed,setStorageFailed] = useState(false)
  const [restart,setRestart] = useState(false)
  const top = useRef(null)
  const running = stage === 'work' || stage === 'check'
  const q = paper.questions[index]
  const total = paper.questions.length*2
  const valid = value => numberFrom(value)!==null
  const invalid = value => !!value?.trim() && !valid(value)
  const fields = [...Object.values(steps),...Object.values(answers)]
  const completed = fields.filter(valid).length
  const parts = (i) => [steps[2*i],answers[2*i],steps[2*i+1],answers[2*i+1]]
  const flagged = Object.values(flags).filter(Boolean).length
  const key = sittingKey(user.id,paper)
  const update = patch => {
    const expired = running && !remaining(deadline)
    setState(s => {
      if (s.stage==='work' || s.stage==='check') {
        if(expired) return {...s,stage:'marked',expired:true}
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
    setState({...empty(),version:stage==='marked'?(state.version||0)+1:0, stage:'work', deadline:Date.now()+1000*duration})
  }

  return <div className="written">
    <header ref={top} tabIndex={-1}>
      <small>{paper.curriculum} · {paper.level} · RIF practice</small>
      <h1>{stage==='marked' ? 'Your results' : stage==='check' ? 'Check your answers' : paper.subject}</h1>
    </header>
    {storageFailed && <p role="alert">This browser can’t save the sitting. Stay on this page until you finish.</p>}
    {stage==='intro' && <>
      <div className="paper-facts"><b>{paper.duration_minutes} minutes</b><b>{paper.questions.length} questions</b><b>{total*2} marks</b></div>
      <h2>Before you begin</h2>
      <p>This independent RIF paper covers selected syllabus topics. It is shorter than a full mock.</p>
      <ol>
        <li>{paper.calculator?"Calculator allowed. Open it inside a question.":"No calculator for this practice."} Each part has two marks, one for a key step and one for the final answer.</li>
        <li>Enter a number or fraction such as −3/2 without units. Use the optional workspace to try ideas. Only the labelled answers earn marks.</li>
        <li>Work independently. Copying and printing questions are restricted. If you switch tabs, the timer keeps running.</li>
      </ol>
      <p>Reopen the same paper in this tab to continue. Your practice score stays out of your test average.</p>
      <button className="practice-action" onClick={start}>Start written practice</button>
    </>}
    {running && <TimedSurface active>
      <div className="practice-clock"><span>{completed}/{total*2} entries</span><b role="timer">{clock(seconds)} left</b></div>
      {stage==='work' ? <>
        <div className="paper-head">
          <h2>Question {index+1} of {paper.questions.length}</h2>
          <button className="practice-link" aria-pressed={!!flags[index]} onClick={()=>update({flags:{...flags,[index]:!flags[index]}})}>{flags[index]?'Flagged ✓':'Flag'}</button>
        </div>
        <p className="paper-stem"><Notation>{q.stem}</Notation></p>
        {q.figure && <StudyFigure kind={q.figure}/>}
        {paper.calculator && <Calculator/>}
        <Workspace key={index} value={notes[index] || ''} onChange={value=>update({notes:{...notes,[index]:value}})}/>
        {q.parts.map((p,j)=>{
          const id=2*index+j
          return <section className="paper-part" key={id}>
            <h3><b>({j?'b':'a'})</b> <Notation>{p.prompt}</Notation> <small>[2]</small></h3>
            <Entry label={'Step · '+p.step} value={steps[id]} onChange={v=>update({steps:{...steps,[id]:v}})}/>
            <Entry label="Final answer" value={answers[id]} onChange={v=>update({answers:{...answers,[id]:v}})}/>
          </section>
        })}
        <div className="paper-head">
          <button className="practice-link" disabled={!index} onClick={()=>update({index:index-1})}>Previous</button>
          {index+1<paper.questions.length && <button className="practice-action" onClick={()=>update({index:index+1})}>Next question ›</button>}
        </div>
        <button className="practice-link paper-review" onClick={()=>update({stage:'check'})}>Review all answers</button>
      </> : <>
        <p>{total*2-completed} unfinished · {flagged} flagged. Tap a question to edit it.</p>
        <p>Each row shows your step → final answer.</p>
        {paper.questions.map((item,i)=><button className="paper-row" key={i} onClick={()=>update({index:i,stage:'work'})}>
          <strong>Q{i+1}{flags[i]?' · Flagged':''}</strong>
          <span>{['a','b'].map((letter,j)=>{
            const format=v=>invalid(v)?'Invalid':v?.trim() || 'Blank'
            const pair=parts(i).slice(2*j,2*j+2)
            return <span className="paper-pair" key={letter}>({letter}) {pair.map(format).join(' → ')}</span>
          })}</span>
        </button>)}
        {fields.some(invalid) && <p role="alert">Correct invalid entries or leave them blank. At time expiry they receive no marks.</p>}
        <p>Submitting ends the sitting. Blank entries receive no marks.</p>
        <button className="practice-action" disabled={fields.some(invalid)} onClick={()=>update({stage:'marked'})}>Submit paper</button>
      </>}
    </TimedSurface>}
    {stage==='marked' && <>
      {state.expired && <p role="status">Time is up. Your last answers have been marked.</p>}
      <MarkScheme paper={paper} state={state} openLesson={openLesson}/>
      {restart ? <div><p>Two questions will change. Starting again replaces this practice result in this tab.</p>
        <button className="practice-action" onClick={start}>Start a new sitting</button>
        <button className="practice-link" onClick={()=>setRestart(false)}>Keep result</button>
      </div> : <button className="practice-action" onClick={()=>setRestart(true)}>Try paper again</button>}
    </>}
    <button className="practice-link paper-back" onClick={back}>{running?'Back to tests · Clock continues':'Back to tests'}</button>
  </div>
}

function Entry({label,value,onChange}) {
  const bad=!!value?.trim() && numberFrom(value)===null
  return <label className="paper-entry-field">
    <span><Notation>{label}</Notation> <small>[1]</small></span>
    <input className="course-search" type="text" maxLength={32} autoComplete="off" spellCheck={false}
      value={value || ''} placeholder="Number or fraction" aria-invalid={bad}
      onChange={e=>onChange(e.target.value)} />
    {bad && <small>Enter a number or fraction with a non-zero denominator.</small>}
  </label>
}

function Workspace({value,onChange}) {
  const field=useRef(null)
  function insert(symbol) {
    const el=field.current
    const pos=el.selectionStart+symbol.length
    if(value.length-el.selectionEnd+pos>el.maxLength) return
    onChange(value.slice(0,el.selectionStart)+symbol+value.slice(el.selectionEnd))
    el.focus()
    requestAnimationFrame(()=>el.setSelectionRange(pos,pos))
  }
  return <details className="paper-space">
    <summary>Working space {value?'· In use':'· Optional'}</summary>
    <p>Only you see this working. Enter your step and final answer below for marks.</p>
    <textarea ref={field} aria-label="Your working" value={value} rows={4} spellCheck={false}
      placeholder="Work through this question here" maxLength={2000} onChange={e=>onChange(e.target.value)}/>
    <div>{['²','³','√','×','÷','π','θ','±'].map(symbol=>
      <button key={symbol} onClick={()=>insert(symbol)}>{symbol}</button>)}</div>
  </details>
}

function MarkScheme({paper,state,openLesson}) {
  const {finals,working,score,review}=gradePaper(paper,state)
  const total=finals.length
  return <>
    <section className="study-next">
      <h2>Practice score · {score}/{total*2}</h2>
      <p>Key steps · {working.filter(Boolean).length}/{total}</p>
      <p>Final answers · {finals.filter(Boolean).length}/{total}</p>
      <p>{review.length ? 'Revisit the steps below and try the questions again.' : 'Every step and answer was correct. Well done!'}</p>
    </section>
    {review.length>0 && <details className="review-retry"><summary>Topics to revisit · {review.length}</summary>
      {review.map(q=><div key={q.topic}><button className="practice-link" onClick={()=>openLesson(reviewLesson(paper,q.topic))}>{q.topic} ›</button></div>)}
    </details>}
    {paper.questions.map((q,i)=><section className="mark-question" key={i}>
      <h2>{i+1}. {q.topic}</h2>
      <p><Notation>{q.stem}</Notation></p>
      {q.figure && <StudyFigure kind={q.figure}/>}
      {q.graph && <WorkedGraph kind={q.graph}/>}
      {state.notes[i] && <details className="paper-space"><summary>Your working</summary><p style={{whiteSpace:'pre-wrap'}}>{state.notes[i]}</p></details>}
      {q.parts.map((p,j)=>{
        const id=i*2+j
        return <div key={id}>
          <strong>({j?'b':'a'}) <Notation>{p.prompt}</Notation> · {Number(working[id])+Number(finals[id])}/2</strong>
          <p><Notation>{p.step}</Notation></p>
          <Feedback name="Step" ok={working[id]} answer={state.steps[id]} expected={p.intermediate}/>
          <Feedback name="Final" ok={finals[id]} answer={state.answers[id]} expected={p.answerText ?? p.answer}/>
          <p className="worked-step"><Notation>{p.method}</Notation></p>
        </div>
      })}
    </section>)}
  </>
}
function Feedback({name,ok,answer,expected}) {
  return <p><b>{name} · {ok?'1/1':'0/1'}</b> · {answer?.trim() || 'Blank'}{!ok && ' · Correct answer '+expected}</p>
}
