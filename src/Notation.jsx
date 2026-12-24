import './figures.css'

// Recognise only small, well-defined expressions. Keep ordinary prose, dates,
// units and unsupported maths intact. No evaluation or HTML from chapter text.
const root = /√(?:\((?:[^()\n]|\([^()\n]{1,24}\)){1,48}\)|\d+|[a-zA-Z])/
const power = /(?<=[\w)])\^(?:\([^()\n]{1,24}\)|\{[^{}\n]{1,24}\}|[+-]?\d+|[a-zA-Z]\b)|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ]+/
const sub = /[₀₁₂₃₄₅₆₇₈₉ₙₐᵣ₊]+/
const explicit = /\\frac\{[^{}\n]{1,44}\}\{[^{}\n]{1,44}\}|\\sqrt\{[^{}\n]{1,44}\}/
const top = /(?:√\([^()\n]{1,20}\)|\d*√\d+|\d*π|[δd]²?[A-Za-z]|\d+|[a-zA-Z][²³]?|\((?:√\d+|[xy]|\d+|ln [a-z])(?: [−+] (?:\d+|[xy]|√\d+))?\))/
const bottom = /(?:√(?:\([^()\n]{1,20}\)|\d+)|π|\d+|[δd][A-Za-z]²?|[a-zA-Z][²³]?|\((?:√\d+|\d+|\d*[a-z]|ln [a-z])(?: [−+] (?:\d+|[xy]|√\d+))?\))/
const fraction = new RegExp('(?<![\\w./])'+top.source+'\\/'+bottom.source+'(?![\\w/^(²³]|\\.\\d)','u')
const wholeFraction = new RegExp('^'+fraction.source+'$','u')
const nucleus = /([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([₋₀₁₂₃₄₅₆₇₈₉]+)([A-Z][a-z]?|e)\b(\*)?/u
const token = new RegExp([nucleus,/ν̅ₑ/,explicit,fraction,root,power,sub].map(r=>r.source).join('|'),'gu')
const plain=s=>s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ₀₁₂₃₄₅₆₇₈₉ₙₐᵣ₊]/gu,c=>
  '0123456789−+nxy0123456789nar+'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ₀₁₂₃₄₅₆₇₈₉ₙₐᵣ₊'.indexOf(c)])
const units = /^(?:m|s|h|g|N|J|W|km|cm|kg)\/(?:m|s|h|g|kg)[²³]?$/
function piecesOf(text, nested=false) {
  const pieces=[]
  let pos=0
  for(const match of text.matchAll(token)) {
    const s=match[0], i=match.index
    const stack=s.startsWith('\\frac') || wholeFraction.test(s)
    const isRoot=s.startsWith('√') || s.startsWith('\\sqrt')
    if(stack && (units.test(s)||nested))continue
    // Keep a minus sign attached to the value at a line break.
    const sign=(stack||isRoot) && /[−±-]/.test(text[i-1])?text[i-1]:''
    pieces.push(text.slice(pos,i-sign.length))
    pos=i+s.length
    const isotope=nucleus.exec(s)
    if(s==='ν̅ₑ'){
      pieces.push(<span className="rif-antineutrino" role="math" aria-label="electron antineutrino" key={i}>
        <span>ν</span><sub>e</sub>
      </span>)
    } else if(isotope){
      const mass=plain(isotope[1]), charge=plain(isotope[2]).replace('₋','−')
      pieces.push(<span className="rif-isotope" role="math" aria-label={isotope[3]+', mass number '+mass+', charge number '+charge+(isotope[4]?', excited state':'')} key={i}>
        <span><span>{mass}</span><span>{charge}</span></span>{isotope[3]}
        {isotope[4] && <sup>∗</sup>}
      </span>)
    } else if(stack) {
      const [a,b]=s.startsWith('\\frac')?s.slice(6,-1).split('}{'):s.split('/')
      pieces.push(<span className="rif-number" key={i}>{sign}<span className="rif-frac" role="math" aria-label={a+' divided by '+b}>
        <span>{piecesOf(a,true)}</span><span>{piecesOf(b,true)}</span></span></span>)
    } else if(isRoot) {
      const body=s.startsWith('√')?s.slice(1):s.slice(6,-1)
      pieces.push(<span key={i} className="rif-number">{sign}<span className="rif-root">√<span>{nested?body:piecesOf(body,true)}</span></span></span>)
    } else if(sub.test(s)) pieces.push(<sub className="rif-index" key={i}>{plain(s)}</sub>)
    else pieces.push(<sup className="rif-index" key={i}>{plain(s.replace(/^\^/,'').replace(/^\{(.+)\}$/,'$1'))}</sup>)
  }
  return [...pieces,text.slice(pos)]
}

export default function Notation({children}) {
  if(typeof children!=='string')return children
  // Let a formula wrap between ratios, keeping a trig function with its angle.
  return piecesOf(children.replace(/\b(sin|cos|tan|sec|cosec|cot)([²³]?) (?=θ|[xy]\b|−?\d+°)/gu,'$1$2\u00a0'))
}
