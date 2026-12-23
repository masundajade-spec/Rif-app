import { useState } from 'react'
import { letters } from './practice'
import { reviewPlan, reviewLesson } from './studyReview'

function choice(q, letter) {
  return q['option_'+letter.toLowerCase()]
}

function Retry({ rows }) {
  const [answers, setAnswers] = useState({})
  const [shown, setShown] = useState(false)
  const score = rows.filter(({q}) => answers[q.id] === q.correct_answer).length
  return <details className="review-retry">
    <summary>Try again · {rows.length} {rows.length === 1 ? 'question' : 'questions'}</summary>
    <p>This retry is for practice. Your first result stays the same.</p>
    {rows.map(({q,index,steps}) => <fieldset key={q.id}>
      <legend>{index+1}. {q.question}</legend>
      {letters.map(l => <label key={l}>
        <input type="radio" name={'retry-'+q.id} checked={answers[q.id]===l} disabled={shown}
          onChange={() => setAnswers({...answers,[q.id]:l})} />
        {l}. {choice(q,l)}
      </label>)}
      {shown && <p>{answers[q.id]===q.correct_answer ? 'Correct.' : 'Correct answer · '+choice(q,q.correct_answer)} {steps}</p>}
    </fieldset>)}
    {shown && <p role="status">Retry · {score} of {rows.length} correct</p>}
    <button className="practice-action" disabled={Object.keys(answers).length < rows.length}
      onClick={() => {
        if (shown) setAnswers({})
        setShown(!shown)
      }}>{shown ? 'Practise again' : 'Mark retry'}</button>
  </details>
}

export default function Review({test, questions, answers, openLesson}) {
  const {details,retry,focus,strengths,unmatched} = reviewPlan(test, questions, answers)
  return <>
    <section className="study-next">
      <h2>{!retry.length ? 'Every answer correct' : 'What to study next'}</h2>
      {!retry.length && <p>Try another paper or explain one solution without looking at your notes.</p>}
      {focus.map(({topic, missed, skipped, right}) => <div key={topic}>
        <strong>{topic}</strong>
        <p>{[missed && missed+' incorrect', skipped && skipped+' skipped', right && right+' correct'].filter(Boolean).join(' · ')}</p>
        <button className="practice-link" onClick={() => openLesson(reviewLesson(test,topic))}
          aria-label={'Open notes for '+topic}>Open notes ›</button>
      </div>)}
      {unmatched>0 && <div>
        <p>{unmatched} {unmatched===1?'question has':'questions have'} no confirmed topic link. Review the answers below.</p>
        <button className="practice-link" onClick={() => openLesson(reviewLesson(test))}>Browse {test.subject} topics ›</button>
      </div>}
      {strengths.length>0 && <p>Answered correctly · {strengths.map(row => row.topic).join(', ')}</p>}
    </section>
    {retry.length>0 && <Retry rows={retry}/>}
    <h2>Review your answers</h2>
    {details.map(({q,index,topic,outcome,steps}) => <article key={q.id}>
      <strong>{index+1}. {q.question}</strong>
      {topic && <p>{topic}</p>}
      <p>{outcome==='skipped' ? 'Skipped' : 'Your answer · '+choice(q,answers[q.id])}</p>
      <b>{outcome==='right' ? 'Correct' : 'Correct answer · '+choice(q,q.correct_answer)}</b>
      {steps && <p className="worked-step">{steps}</p>}
    </article>)}
  </>
}
