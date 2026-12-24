import Notation from './Notation'
import { TimedSurface } from './TimedSurface'
import WrittenPractice from './WrittenPractice'
import { papers, readSitting } from './writtenPapers'
import { prepareQuestions } from './studyReview'
import Review from './Review'
import { useState, useEffect, useLayoutEffect, useRef, useEffectEvent } from 'react'
import { supabase } from './supabase'
import { allRows } from './homeStudy'
import { letters, practiceList, findPractice, quickQuestions, validQuestions, grade } from './practice'
import { CourseFilters } from './CourseFilters'
import { PageTitle } from './StudyPages'
import './practice.css'

function option(q, letter) {
  return letter ? q['option_' + letter.toLowerCase()] : 'Unanswered'
}

function read(q) {
  const message = new SpeechSynthesisUtterance([q.question, ...letters.map(l => l + '. ' + option(q,l))].join('. '))
  message.rate = 0.9
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(message)
}

function summary(test) {
  return test.curriculum + ' · ' + test.level + ' · ' + test.count + (test.count === 1 ? ' question · ' : ' questions · ') +
    (test.items ? 'Quick practice' : test.duration_minutes + ' min')
}

function ReviewNotes({children, close}) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  },[])
  return <dialog className="review-notes" aria-label="Study notes" ref={dialog}
    onCancel={e => {e.preventDefault();close()}}>
    <button onClick={close}>‹ Back to results</button>
    <div>{children}</div>
  </dialog>
}

export default function TestView({ user, reviewId, course, renderNotes }) {
  const [reading, openLesson] = useState(null)
  const [board, setBoard] = useState(course?.curriculum || '')
  const [level, setLevel] = useState(course?.level || '')
  const [subject, setSubject] = useState(course?.subject || '')
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('')
  const [tests, setTests] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  const [opening, setOpening] = useState(false)
  const [notice, setNotice] = useState('')
  const [session, setSession] = useState(null)
  const page = useRef(null)
  const scroll = useRef(0)

  async function open(test) {
    scroll.current = page.current.closest('main').scrollTop
    setOpening(test.id)
    setNotice('')
    try {
      const rows = test.items ? quickQuestions(test) : await allRows(() =>
        supabase.from('questions').select('*',{count:'exact'}).eq('test_id', test.id).order('id'))
      if (!validQuestions(rows)) {
        setNotice('We couldn’t load the complete test. Please try again.')
        return
      }
      setSession({test:{...test,count:rows.length}, questions:prepareQuestions(test,rows)})
    } catch {
      setNotice('Unable to open this test. Check your connection.')
    } finally {
      setOpening(false)
    }
  }
  const openReview = useEffectEvent(open)
  useEffect(() => {
    let current = true
    async function load() {
      const rows = await allRows(() => supabase.from('tests')
        .select('id,title,subject,curriculum,level,duration_minutes,questions(count)',{count:'exact'}).order('id')).catch(() => null)
      if (!current) return
      const list = practiceList(rows || [])
      setTests(list)
      setFailed(!rows)
      if (rows && reviewId != null) {
        const match = list.find(t => t.id === reviewId)
        if (match) openReview(match)
        else setNotice('This test is unavailable. Choose another test.')
      }
    }
    load()
    return () => { current = false }
  }, [reviewId, attempt])
  useLayoutEffect(() => {
    page.current.closest('main').scrollTop = session ? 0 : scroll.current
  },[session])

  const results = kind==='written' ? [] : findPractice(tests || [], { board, level, subject, query, kind })
  const written = kind==='quick' ? [] : findPractice(papers, { board, level, subject, query, kind:'timed' })
  const matches = [...results,...written].sort((a,b)=>a.subject.localeCompare(b.subject)
    || a.curriculum.localeCompare(b.curriculum) || b.level.localeCompare(a.level)
    || Number(!!b.questions?.[0]?.parts)-Number(!!a.questions?.[0]?.parts))
  return <div className="study-page practice-page" ref={page}>
    {reading && <ReviewNotes close={() => openLesson(null)}>{renderNotes(reading)}</ReviewNotes>}
    {session?.paper ? <WrittenPractice paper={session.paper} user={user} back={() => setSession(null)} openLesson={openLesson} />
      : session ? <Attempt openLesson={openLesson} {...session} user={user} back={() => setSession(null)} /> : <>
      <PageTitle>Practice tests</PageTitle>
      <input type="search" className="course-search" placeholder="Search subjects or tests" aria-label="Search subjects or tests"
        value={subject || query} onChange={e => {setSubject(''); setQuery(e.target.value)}} />
      <CourseFilters allowAll board={board} level={level} onBoard={setBoard} onLevel={setLevel}/>
      <div className="practice-types">
        {['','quick','timed','written'].map((value,i) => <button key={value} aria-pressed={kind===value}
          onClick={() => setKind(value)}>{['All tests','Quick','Timed','Written'][i]}</button>)}
      </div>
      {failed && kind!=='written' && <p role="alert">Short timed tests could not load. <button className="practice-link" onClick={() => {
        setTests(null); setFailed(false); retry(n=>n+1)
      }}>Try again</button></p>}
      <div className="practice-summary">
        <span role="status">{!tests && kind!=='written' ? 'Loading tests…' :
          matches.length + (kind==='written' ? (matches.length===1?' written paper':' written papers') : (matches.length===1?' test':' tests'))}</span>
        {(board || level || subject || query || kind) && <button className="practice-link" onClick={() => {
          setBoard(''); setLevel(''); setSubject(''); setQuery(''); setKind('')
        }}>Clear filters</button>}
      </div>
      {notice && <p className="practice-clock" role="alert">{notice}</p>}
      {tests && !written.length && !results.length && <p>We don’t have a matching set here yet. Try a different subject or test type.</p>}
      {matches.map(test => {
        if (test.questions?.[0]?.parts) {
          const saved=readSitting(user.id,test)
          const action=saved?.stage==='marked' ? 'Review paper' : saved ? 'Resume paper' : 'Open paper'
          return <article key={test.id} className="paper-entry">
            <small>{test.curriculum} · {test.level} · Written</small>
            <h2>{test.title}</h2>
            <p>{test.questions.length} questions · {test.questions.length*4} marks · {test.duration_minutes} min</p>
            <p>{test.calculator?"Calculator allowed":"No calculator"}</p>
            <button className="practice-link" disabled={opening!==false} onClick={()=>{
              scroll.current=page.current.closest('main').scrollTop
              setSession({paper:test})
            }}>{action} <span aria-hidden="true">›</span></button>
          </article>
        }
        return <article key={test.id}>
        <h2>{test.title}</h2>
        <p>{summary(test)}</p>
        <button className="practice-link" disabled={opening !== false} onClick={() => open(test)}>
          {opening === test.id ? 'Opening…' : test.items ? 'Try quick practice' : 'View instructions'} <span aria-hidden="true">›</span>
        </button>
      </article>
      })}
    </>}
  </div>
}

function Attempt({test, questions, user, back, openLesson}) {
  const quick = Boolean(test.items)
  const [stage, setStage] = useState('instructions')
  const [answers, setAnswers] = useState({})
  const [time, setTime] = useState(0)
  const [warning, setWarning] = useState('')
  const [reason, setReason] = useState('')
  const [saved, setSaved] = useState('')
  const violations = useRef(0)
  const submitted = useRef(false)
  const top = useRef(null)
  const deadline = useRef(0)
  const score = grade(questions,answers)
  const answered = Object.keys(answers).length

  useLayoutEffect(() => {
    top.current.closest('main').scrollTop = 0
    top.current.focus({preventScroll:true})
  },[stage])

  async function finish(message) {
    if (submitted.current) return
    submitted.current = true
    setReason(message)
    setStage('results')
    if (quick) return
    setSaved('Saving score…')
    try {
      const {error} = await supabase.from('test_attempts').insert({
        test_id:test.id, user_id:user.id, score, total_marks:questions.length,
        completed_at:new Date().toISOString(), violations:violations.current
      })
      setSaved(error ? 'Score could not be saved.' : 'Score saved.')
    } catch {
      setSaved('Could not confirm whether the score was saved.')
    }
  }

  // The timer and visibility listeners must grade the latest answers.
  const autoFinish = useEffectEvent(finish)
  useEffect(() => {
    if (stage !== 'test') return
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
      setTime(seconds)
      if (!seconds) autoFinish('Time is up. Your answers were submitted.')
    }
    const visibility = () => {
      tick()
      if (!document.hidden || submitted.current) return
      violations.current++
      setWarning('You left the test. Warning ' + violations.current + ' of 3.')
      if (violations.current >= 3) autoFinish('Submitted after three interruptions.')
    }
    const block = event => { event.preventDefault(); setWarning('Copying and the context menu are disabled during a timed test.') }
    const timer = quick ? null : setInterval(tick, 500)
    if (!quick) {
      document.addEventListener('visibilitychange',visibility)
      document.addEventListener('copy',block)
      document.addEventListener('contextmenu',block)
    }
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange',visibility)
      document.removeEventListener('copy',block)
      document.removeEventListener('contextmenu',block)
      window.speechSynthesis?.cancel()
    }
  },[stage, quick])

  return <>
    <header ref={top} tabIndex={-1}>
      <PageTitle>{stage === 'results' ? 'Your results' : test.title}</PageTitle>
      <p>{summary(test)}</p>
    </header>
    {stage === 'instructions' && <>
      {quick ? <p>Try four questions at your own pace. This is a short revision exercise. Your score is shown here only and won’t affect your test average.</p>
        : <p>Choose one answer for each question. The clock starts when you begin. Switching tabs or hiding the app three times submits your answers automatically. Copying and the context menu are disabled.</p>}
      <button className="practice-action" onClick={() => {
        if (!quick) {
          setTime(test.duration_minutes * 60)
          deadline.current = Date.now() + test.duration_minutes * 60000
        }
        setStage('test')
      }}>{quick ? 'Begin practice' : 'Begin test'}</button>
      <button className="practice-link" onClick={back}>Back to tests</button>
    </>}
    {stage === 'test' && <TimedSurface active={!quick}>
      <div className="practice-clock">{answered} of {questions.length} answered
        {!quick && <b>{Math.floor(time/60)}:{String(time%60).padStart(2,'0')} left</b>}
        {warning && <span role="alert">{warning}</span>}
      </div>
      {questions.map((q,i) => <fieldset key={q.id}>
        <legend>{i+1}. <Notation>{q.question}</Notation></legend>
        {window.speechSynthesis && <button className="practice-link" onClick={() => read(q)}>Read aloud</button>}
        {letters.map(l => <label key={l}>
          <input type="radio" name={'question-'+q.id} checked={answers[q.id]===l}
            onChange={() => setAnswers({...answers,[q.id]:l})} />
          {l}. <Notation>{option(q,l)}</Notation>
        </label>)}
      </fieldset>)}
      <button className="practice-action" onClick={() => finish('')}>{quick ? 'Check answers' : 'Submit test'}</button>
    </TimedSurface>}
    {stage === 'results' && <>
      <h2>{score} / {questions.length} · {Math.round(100*score/questions.length)}%</h2>
      <p role="status">{reason} {quick ? 'Practice only. This score isn’t saved.' : saved}</p>
      <Review test={test} questions={questions} answers={answers} openLesson={openLesson}/>
      <button className="practice-link" onClick={back}>Back to tests</button>
    </>}
  </>
}
