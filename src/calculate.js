// A small expression parser for the practice keypad. No dynamic code evaluation.
export function calculate(input,degrees=true) {
  if (!input || input.length>100) return null
  const tokens=input.match(/\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+|sin|cos|tan|log|ln|[π√()+−×÷^*/-]/g)
  if(!tokens || tokens.join('')!==input) return null
  let pos=0
  const peek=()=>tokens[pos]
  const take=()=>tokens[pos++]
  function atom() {
    const t=take()
    if(t==='π')return Math.PI
    if(['(','√','log','ln','sin','cos','tan'].includes(t)){
      if(t!=='(' && take()!=='(') return NaN
      const x=expression()
      if(take()!==')')return NaN
      const a=degrees?x*Math.PI/180:x
      switch(t){
        case '(':return x
        case '√':return Math.sqrt(x)
        case 'log':return Math.log10(x)
        case 'ln':return Math.log(x)
        case 'tan':return Math.abs(Math.cos(a))<1e-14 ? NaN : Math.tan(a)
        case 'sin':return Math.sin(a)
        case 'cos':return Math.cos(a)
      }
    }
    return Number(t)
  }
  function power(){
    if(peek()==='−'||peek()==='-'){take();return -power()}
    const n=atom()
    if(peek()!=='^')return n
    take()
    const exponent=power()
    return Number.isFinite(n)&&Number.isFinite(exponent)?n**exponent:NaN
  }
  function product(){
    let x=power()
    while(['*','×','/','÷'].includes(peek())){
      const op=take(),y=power()
      x=op==='*'||op==='×'?x*y:y===0?NaN:x/y
    }
    return x
  }
  function expression(){
    let x=product()
    while(['+','−','-'].includes(peek()))x+=take()==='+'?product():-product()
    return x
  }
  const result=expression()
  return pos===tokens.length&&Number.isFinite(result)?Number(result.toPrecision(12)):null
}
