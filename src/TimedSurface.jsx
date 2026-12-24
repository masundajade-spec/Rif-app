import { useLayoutEffect, useRef, useState } from 'react'

// These browser controls discourage casual copying. They cannot detect OS
// screenshots or establish that a learner has used another app.
export function TimedSurface({active,children}) {
  const [covered,setCovered]=useState(false)
  const button=useRef(null)
  useLayoutEffect(()=>{
    if(!active) return
    const hide=()=>setCovered(true)
    const change=()=>{ if(document.hidden) hide() }
    change()
    document.addEventListener('visibilitychange',change)
    window.addEventListener('pagehide',hide)
    return ()=>{
      document.removeEventListener('visibilitychange',change)
      window.removeEventListener('pagehide',hide)
    }
  },[active])
  useLayoutEffect(()=>{if(covered) button.current?.focus()},[covered])
  if(!active) return children
  const restrict=e=>{
    if (!e.target.closest('input,textarea')) e.preventDefault()
  }
  return <>
    {covered && <div className="study-next">
      <p>Your questions were hidden when you left this screen. The clock is still running.</p>
      <button className="practice-link" ref={button} onClick={()=>setCovered(false)}>Return to questions</button>
    </div>}
    <div hidden={covered} className="timed-surface" onCopy={restrict} onContextMenu={restrict} onDragStart={restrict}>
      {children}
    </div>
  </>
}
