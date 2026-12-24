import {useRef,useState} from 'react'
import {titles} from './bookIndex.js'
import Notation from './Notation'
import BookDiagram from './BookDiagram'
import './chapter.css'
function Question({line}) {
  const [prompt,answer]=line.slice(1).split(' › ')
  return <div className="am-question"><small>Try it</small><p><Notation>{prompt}</Notation></p>
    <details><summary>Show working</summary><p><Notation>{answer}</Notation></p></details></div>
}
export default function Chapter({book,openTopic,reader}) {
  const [brief,setBrief]=useState(false)
  const scroll=useRef([0,0])
  const heads=useRef([])
  const index=titles.indexOf(book.title)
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
  return <article className="am">
    <small>RIF · Chapter {index+1} of {titles.length} · {book.ref}</small>
    <div className="am-tabs">
      <button aria-pressed={!brief} onClick={()=>change(false)}>Textbook</button>
      <button aria-pressed={brief} onClick={()=>change(true)}>Revision notes</button>
    </div>
    <div hidden={!brief}>
      <h2>Section recap</h2>
      {book.sections.slice(1,-1).map(({name,blocks},i)=><section key={name}>
        <h3>{name}</h3>
        <p><Notation>{blocks.find(line=>!/^[@?!>]/.test(line))}</Notation></p>
        <button onClick={()=>jump(i+1)}>Revisit section {i+1} ›</button>
      </section>)}
      <h2>Recall check</h2>
      {book.flashcards.map(c=><section key={c.front}><h3>{c.front}</h3><p><Notation>{c.back}</Notation></p></section>)}
      <button onClick={()=>change(false)}>Return to my page</button>
    </div>
    <div hidden={brief}>
      {book.sections.map(({name,blocks},i)=><section key={i}>
        {i>0 && <h2 tabIndex={-1} ref={el=>{heads.current[i]=el}}>{i===book.sections.length-1 && <small>Chapter challenge</small>}{name}</h2>}
        {blocks.map((line,k)=>line.startsWith('@')?<BookDiagram key={k} kind={line.slice(1)}/>:
          line.startsWith('>')?<h3 key={k}><small>Worked example</small>{line.slice(1)}</h3>:
          line.startsWith('?')?<Question key={k} line={line}/>:<p key={k}><Notation>{line}</Notation></p>)}
        {i===0 && <details className="am-index"><summary>In this chapter · {book.sections.length-1} sections</summary>
          {book.sections.slice(1).map(({name},j)=><button key={name} onClick={()=>jump(j+1)}>{j+1}. {name}</button>)}</details>}
      </section>)}
    </div>
    <footer><button onClick={()=>change(!brief)}>{brief?'Read the chapter':'Review key ideas'}</button>
    {titles[index+1] && <button onClick={()=>openTopic(titles[index+1])}>Next · {titles[index+1]} ›</button>}</footer>
  </article>
}
