import {useState} from 'react'
import './reactions.css'

export function Options({items,value,set}){
  return <div className={items.length===4?"chem-switch rx-four":"chem-switch"}>{items.map((label,i)=>
    <button type="button" key={label} aria-pressed={value===i} onClick={()=>set(i)}>{label}</button>)}</div>
}
export function Pick({name,items,value,set}){
  return <label>{name}<select value={value} onChange={e=>set(Number(e.target.value))}>
    {items.map((label,i)=><option key={label} value={i}>{label}</option>)}
  </select></label>
}
export function Slider({label,value,set,min=0,max,step=1}){
  return <label>{label}<input type="range" min={min} max={max} value={value} step={step}
    aria-valuetext={label} onChange={e=>set(e.target.valueAsNumber)}/></label>
}
export function Quiz({prompt,items,answer,reason}){
  const [choice,choose]=useState(-1)
  return <>
    <p className="rx-prompt">{prompt}</p>
    <Options items={items} value={choice} set={choose}/>
    <div role="status">{choice!==-1 && <>{choice===answer?'Correct. ':'Look again. '}{reason}</>}</div>
  </>
}
