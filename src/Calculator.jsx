import {useState} from 'react'
import {calculate} from './calculate'
const keys=['sin(','cos(','tan(','√(','^','log(','ln(','π','(',')','7','8','9','÷','⌫','4','5','6','×','Clear','1','2','3','−','0','.','+','=']
export default function Calculator(){
  const [degrees,setDegrees]=useState(true)
  const [input,setInput]=useState('')
  const [result,setResult]=useState('')
  function press(k){
    if(k==='='){
      const n=calculate(input,degrees)
      setResult(n===null?'Check expression':String(n))
      return
    }
    const base=result && result!=='Check expression' && '+−×÷^'.includes(k)?result:
      (result && result!=='Check expression' && k!=='⌫'?'':input)
    setResult('')
    setInput(k==='Clear'?'':k==='⌫'?base.replace(/(sin\(|cos\(|tan\(|log\(|ln\(|√\(|.)$/,''):(base+k).slice(0,100))
  }
  return <details className="paper-space rif-calculator">
    <summary>Calculator · {degrees?'DEG':'RAD'}</summary>
    <output aria-live="polite">{input || '0'}{result && ' = '+result}</output>
    <div>{keys.map(k=><button key={k} aria-label={k==='⌫'?'Erase':undefined} onClick={()=>press(k)}>{k}</button>)}</div>
    <button onClick={()=>{setDegrees(!degrees);setResult('')}}>Switch to {degrees?'radians':'degrees'}</button>
  </details>
}
