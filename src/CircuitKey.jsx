import {useState} from 'react'

const resistor='M-41 0H-23M23 0H41M-23 -8H23V8H-23Z'
const diode='M-41 0H41M-10 -11L8 0L-10 11ZM8 -12V12'
const meter='M-41 0H-15M15 0H41M-15 0A15 15 0 1 1 15 0A15 15 0 1 1 -15 0'
const supply='M-41 0H-20M20 0H41M-20 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M20 0a3 3 0 1 0 -6 0a3 3 0 1 0 6 0'
const symbols=[
  ['Cell','M-41 0H-4M-4 -18V18M4 -8V8M4 0H41'],
  ['Battery','M-41 0H-12M-12 -18V18M-4 -8V8M4 -18V18M12 -8V8M12 0H41'],
  ['Supply',supply],['DC supply',supply+'M-21 -11h8m-4 -4v8M13 -11h8'],
  ['AC supply',supply+'M-8 0C-4 -10 4 10 8 0'],['Switch','M-41 0H-16M-16 -14L16 0H41'],
  ['Fixed resistor',resistor],['Variable resistor',resistor+'M-15 18L15 -18l-8 3m8 -3 -2 8'],
  ['Thermistor',resistor+'M-24 18H-12L13 -18'],
  ['LDR',resistor+'M-28 -23l10 10v-6m0 6h-6M-14 -23l10 10v-6m0 6h-6'],
  ['Lamp',meter+'M-10 -10L10 10M10 -10L-10 10'],['Heater',resistor+'M-12 -8V8M0 -8V8M12 -8V8'],
  ['Diode',diode],['LED',diode+'M11 -7l12 -12v6m0 -6h-6M23 -4l12 -12v6m0 -6h-6'],
  ['Ammeter',meter,'A'],['Voltmeter',meter,'V'],['Motor',meter+'M-8 9H8','M'],
  ['Generator','M-41 0H-14M14 0H41M-14 -14H14V14H-14Z','G'],
  ['Junction','M-41 0H41M0 0V-20M-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M-1 0h2'],
  ['Earth','M0 -20V4M-16 4H16M-11 10H11M-5 16H5'],
  ['Fuse',resistor+'M-24 0H24'],['Potential divider',resistor+'M-39 -23H0V-10l-4 -6m4 6 4 -6'],
  ['Relay coil','M0 -22V-6M0 6V22M-15 -6H15V6H-15Z'],
  ['Magnetising coil','M-41 0H-28'+('a7 7 0 0 1 14 0').repeat(4)+'H41'],
  ['Transformer','M-35 -16H-9'+('a4 4 0 0 1 0 8').repeat(4)+'H-35M0 -16V16M35 -16H9'+('a4 4 0 0 0 0 8').repeat(4)+'H35'],
  ['Oscilloscope',meter+'M-10 4L3 -3V4L10 0']
]
export default function CircuitKey(){
  const [hide,setHide]=useState(false)
  return <details className="am-index">
    <summary>Circuit symbols · {symbols.length}</summary>
    <button onClick={()=>setHide(!hide)}>{hide?'Show names':'Hide names and practise'}</button>
    <div className="physics-symbols">
      {symbols.map(([name,path,letter],i)=><div key={name}>
        <svg role="img" aria-label={hide?'Symbol '+(i+1):name} viewBox="-50 -28 100 56">
          <path d={path} fill="none" stroke="currentColor" strokeWidth="1.65"/>
          {letter&&<text textAnchor="middle" y="5" fill="currentColor">{letter}</text>}
        </svg>
        {hide?i+1:name}
      </div>)}
    </div>
  </details>
}
