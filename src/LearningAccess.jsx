import {setLocal,localProgress} from './bookClient.js'
import Notation from './Notation.jsx'
import { checkpointResult, checkpointKey, usableCheckpoint } from './checkpoint'
import { useState } from 'react'
import { supabase } from './supabase'
import { starter } from './sampleLessons'
import { requestStudyContent } from './studyContent'
import { saveSetting, readSetting } from './readingState'
import { cents, splitLesson, usd, schoolCents } from './subscriptions'
import './learningAccess.css'

export function LessonPractice({user, row, lesson, book}) {
  const [task,setTask]=useState(null)
  const [at,setAt]=useState(0)
  const [reveal,setReveal]=useState(false)
  const [answers,setAnswers]=useState([])
  const key=checkpointKey(user.id,lesson)
  const [saved,save]=useState(()=>readSetting(key))
  const [message,notify]=useState('')
  async function open(feature) {
    setTask({busy:true})
    notify('')
    setAt(0)
    setAnswers([])
    setReveal(false)
    try {
      let items=book?.[feature] ?? starter(lesson)?.[feature]
      if(!items) {
        const cards=feature==='flashcards'
        const field=cards?'cards':'questions'
        const {data}=await supabase.from(cards?'flashcards_ai_cache':'checkpoint_quiz_cache')
          .select(field).eq('curriculum',lesson.curriculum).eq('level',lesson.level)
          .eq('subject',lesson.subject).eq(cards?'topic':'topic_name',lesson.topic).maybeSingle()
        items=data?.[field]
      }
      items=items ?? await requestStudyContent(supabase,feature,
        lesson.curriculum,lesson.level,lesson.subject,lesson.topic)
      if (!Array.isArray(items)|| !items.length || (feature==='checkpoint_quiz' && !usableCheckpoint(items))) throw new Error('No practice is available yet.')
      setTask({feature,items})
    } catch(e) {notify(e.message);setTask(null)}
  }
  const item=task?.items?.[at]
  async function finish() {
    const score=answers.filter((a,i)=>task.items[i].correct===a).length
    const {summary,passed:done}=checkpointResult(score,answers.length)
    saveSetting(key,summary)
    save(summary)
    setTask(null)
    if (row?.local) {
      if(done || localProgress(user.id)[row.id]!=='done') setLocal(user.id,row.id,done?'done':'in_progress')
      notify('Progress saved on this device.')
      return
    }
    if (!row?.id) { notify('Saved on this device only. Reopen the topic to sync another attempt.'); return }
    // A partial score never downgrades a previously completed topic.
    const {error}=await supabase.from('student_progress').upsert({
      topic_id:row.id,user_id:user.id,status:done?'done':'in_progress',updated_at:new Date().toISOString()
    },{onConflict:'user_id,topic_id',ignoreDuplicates:!done})
    notify(error?'Could not sync progress. Retry the checkpoint when connected.':
      done?'Topic complete. Well done!':'Review the answers, then try again when you’re ready.')
  }
  return <section className="rif-access">
    <h3>Practise this chapter</h3>
    {saved && <p>Last checkpoint on this device · {saved}</p>}
    {message && <p role="status">{message}</p>}
    {!task && <div className="rif-actions">
      <button onClick={()=>open('flashcards')}>Review flashcards</button>
      <button onClick={()=>open('checkpoint_quiz')}>Take checkpoint</button>
    </div>}
    {task?.busy && <p role="status">Preparing practice…</p>}
    {item && <>
      <small>{at+1} of {task.items.length}</small>
      {task.feature==='flashcards'?<>
        <p><Notation>{reveal?item.back:item.front}</Notation></p>
        <button onClick={()=>setReveal(!reveal)}>{reveal?'Show question':'Show answer'}</button>
        {at+1<task.items.length && <button onClick={()=>{setAt(at+1);setReveal(false)}}>Next card</button>}
      </>:<>
        <small>2/3 passes · 3/3 masters this checkpoint</small>
        <p><Notation>{item.question}</Notation></p>
        {Object.entries(item.options).map(([letter,text])=><button className="rif-answer" key={letter}
          disabled={!!answers[at]} aria-pressed={answers[at]===letter}
          onClick={()=>setAnswers([...answers,letter])}>{letter}. <Notation>{text}</Notation></button>)}
        {answers[at] && <>
          <p role="status"><Notation>{answers[at]===item.correct?'Correct!':'The answer is '+item.correct+'. '+item.options[item.correct]}</Notation></p>
          {at+1<task.items.length?<button onClick={()=>setAt(at+1)}>Next question</button>:<button onClick={finish}>Save result</button>}
        </>}
      </>}
      <button onClick={()=>setTask(null)}>Close practice</button>
    </>}
  </section>
}

export function TeacherTerms({price,paid=false}) {
  let example
  try { if(paid && cents(price)>0) example=cents(price) } catch { /* validation on submit */ }
  const gross=example||200
  const {payout,commission}=splitLesson(gross)
  return <section className="rif-access">
    <h3>Publish for free</h3>
    <p>There’s no posting fee. Lessons go through review. You keep 85% of each paid sale and RIF takes 15% once. Free views cost nothing.</p>
    <p aria-live="polite"><strong>{example?'Your price':'Example'} · {usd(gross)}</strong> — You earn {usd(payout)}. RIF receives {usd(commission)}.</p>
    <small>Full refunds reverse both shares. Sales are closed during the pilot. Teacher Pro is optional and planned for later.</small>
  </section>
}
export function PartnerPlans(){
  const [seats,setSeats]=useState('200')
  return <section className="rif-access">
    <h3>School access</h3>
    <p>One school can fund a group of students. Try our proposed rate of {usd(schoolCents)} per learner each month for one curriculum.</p>
    <label>Funded seats <input type="number" min="1" max="10000" value={seats} onChange={e=>setSeats(e.target.value)}/></label>
    <p aria-live="polite">{Number.isInteger(+seats)&&+seats>=1&&+seats<=10000?usd(+seats*schoolCents)+' per month':'Enter 1 to 10,000 learners.'}</p>
    <h3>Sponsored opportunities</h3>
    <p>Proposed monthly placements for approved education partners. Reach and enquiries depend on student interest.</p>
    {['School listing · $25','Featured open day · $50','Admissions campaign with reporting · $100'].map(x=><p key={x}>{x}</p>)}
    <small>Clearly labelled. No adverts in lessons or chat. Bookings are closed during the pilot.</small>
  </section>
}
