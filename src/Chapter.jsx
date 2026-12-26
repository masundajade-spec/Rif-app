import {useRef,useState} from 'react'
import {titles,physicsOrder,chemistryOrder,chemistryDrafts} from './bookIndex.js'
import Notation from './Notation'
import BookDiagram from './BookDiagram'
import './chapter.css'

function Equation({line}){
  // Each operator stays with the following term if the equation needs two lines.
  const [,description,formula]=line.split(' | ')
  return <div className="am-equation" role="math" aria-label={description}>
    {formula.split(/ (?=[+→⇌] )/).map((term,i)=>
      <span key={i} aria-hidden="true"><Notation>{term}</Notation></span>)}
  </div>
}

function Question({line,challenge}) {
  const [prompt,answer]=line.slice(1).split(' › ')
  return <div className="am-question">{!challenge && <small>Try it</small>}<p><Notation>{prompt}</Notation></p>
    <details><summary>Show working</summary>{answer.split(" ¶ ").map((step,j)=><p key={j}><Notation>{step}</Notation></p>)}</details></div>
}
export default function Chapter({book,openTopic,reader}) {
  const [brief,setBrief]=useState(false)
  const scroll=useRef([0,0])
  const heads=useRef([])
  const physics=physicsOrder.includes(book.title)
  const chemistry=chemistryOrder.includes(book.title)
  const order=chemistry ? chemistryOrder : physics ? physicsOrder : titles
  const index=order.indexOf(book.title)
  const contents=useRef(null)
  const change=next=>{
    if(next===brief)return
    const el=reader.current
    scroll.current[Number(brief)]=el.scrollTop
    setBrief(next)
    requestAnimationFrame(()=>{el.scrollTop=scroll.current[Number(next)]})
  }
  function jump(i) {
    change(false)
    requestAnimationFrame(()=>{
      const heading=heads.current[i]
      heading?.focus({preventScroll:true})
      heading?.scrollIntoView({block:'start'})
    })
  }
  return <article className={chemistry?'am am-chemistry':'am'}>
    <small>RIF · {chemistry?'Chemistry 5070 · Unit '+(index+1)+' of '+order.length:physics?'Physics 5054 · Unit '+(index+1)+' of '+order.length:'Chapter '+(index+1)+' of '+titles.length} <span>{book.ref==='Algebra toolkit'?book.ref:'Syllabus '+book.ref}</span></small>
    <div className="am-tabs">
      <button aria-pressed={!brief} onClick={()=>change(false)}>Textbook</button>
      <button aria-pressed={brief} onClick={()=>change(true)}>Revision notes</button>
    </div>
    <div hidden={!brief} className="am-recap">
      {book.sections.slice(1,-1).map(({name,recap},i)=><section key={name}>
        <h3><button onClick={()=>jump(i+1)} aria-label={recap.title+' · Revisit section '+(i+1)}>
          {recap.title} <span aria-hidden="true" />
        </button></h3>
        <p><Notation>{recap.text}</Notation></p>
      </section>)}
      <h2>Quick recall</h2>
      {book.flashcards.map(c=><details key={c.front}><summary><Notation>{c.front}</Notation></summary>
        <p><Notation>{c.back}</Notation></p></details>)}
      <button onClick={()=>change(false)}>Return to my page</button>
    </div>
    <div hidden={brief}>
      {book.sections.map(({name,ref,blocks},i)=><section key={i}>
        {ref && <small className="am-reference">Syllabus {ref}</small>}
        {i>0 && <h2 tabIndex={-1} ref={el=>{heads.current[i]=el}}>{i===book.sections.length-1 && <small>Chapter challenge</small>}{name}</h2>}
        {blocks.map((line,k)=>line.startsWith('@')?<BookDiagram key={k} kind={line.slice(1)}/>:
          line.startsWith(':: | ')?<Equation key={k} line={line}/>:
          line.startsWith('=')?<h3 key={k}>{line.slice(1)}</h3>:
          line.startsWith('>')?<h3 key={k}><small>Worked example</small>{line.slice(1)}</h3>:
          line.startsWith('?')?<Question key={k} line={line} challenge={i===book.sections.length-1}/>:<p key={k}><Notation>{line}</Notation></p>)}
        {(physics || chemistry) && i>0 && <button className="am-contents-link" onClick={()=>{
          contents.current.open=true
          contents.current.querySelector('summary').focus({preventScroll:true})
          contents.current.scrollIntoView({block:'start'})
        }}>↑ Contents</button>}
        {i===0 && <details ref={contents} className="am-index"><summary>In this chapter · {book.sections.length-2} sections + challenge</summary>
          {book.sections.slice(1).map(({name,ref},j)=><button key={name} onClick={()=>jump(j+1)}>
            {ref ? <small>Syllabus {ref}</small> : j===book.sections.length-2 ? <small>Chapter challenge</small> : (j+1)+'. '}{name}
          </button>)}</details>}
      </section>)}
    </div>
    <footer>{!brief && <button onClick={()=>change(true)}>Review key ideas</button>}
    {(!chemistry || chemistryDrafts.includes(order[index+1])) && index>=0 && order[index+1] && <button onClick={()=>openTopic(order[index+1])}>Next · {order[index+1]} ›</button>}</footer>
  </article>
}
