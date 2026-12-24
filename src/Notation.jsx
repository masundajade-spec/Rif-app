import './figures.css'

// Only convert recognised notation, preserving punctuation and prose.
// No HTML, TeX interpreter or external font downloads.
const token = /\\frac\{[^{}\n]{1,32}\}\{[^{}\n]{1,32}\}|\\sqrt\{[^{}\n]{1,32}\}|√(?:\([^()\n]{1,32}\)|\d+|[a-zA-Z])|(?<=[\w)])\^(?:\([^()\n]{1,24}\)|\{[^{}\n]{1,24}\}|[+-]?\d+|[a-zA-Z]\b)|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ]+|[₀₁₂₃₄₅₆₇₈₉]+|(?<![\w./])(?:\d+\/\(√\d+ [−+] \d+\)|\d+\/\d+)(?![\w/]|\.\d)/gu
const plain=s=>s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ₀₁₂₃₄₅₆₇₈₉]/gu,c=>
  '0123456789−+nxy0123456789'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ₀₁₂₃₄₅₆₇₈₉'.indexOf(c)])

export default function Notation({children}) {
  if(typeof children!=='string') return children
  const pieces=[]
  let pos=0
  for(const match of children.matchAll(token)) {
    const s=match[0], i=match.index
    pieces.push(children.slice(pos,i))
    pos=i+s.length
    if (s.startsWith('√') || s.startsWith('\\sqrt')) {
      const body=s.startsWith('√')?s.slice(1):s.slice(6,-1)
      pieces.push(<span key={i} className="rif-root">√<span>{body}</span></span>)
    } else if(s.startsWith('\\frac') || (/^\d/.test(s) && s.includes('/'))) {
      const [a,b]=s.startsWith('\\frac')?s.slice(6,-1).split('}{'):s.split('/')
      pieces.push(<span key={i} className="rif-frac" role="math" aria-label={a+' divided by '+b}>
        <span>{a}</span><span>{b}</span></span>)
    } else if (/^[₀-₉]/.test(s)) pieces.push(<sub className="rif-index" key={i}>{plain(s)}</sub>)
    else pieces.push(<sup className="rif-index" key={i}>{plain(s.replace(/^\^/,'').replace(/^\{(.+)\}$/,'$1'))}</sup>)
  }
  return [...pieces,children.slice(pos)]
}
