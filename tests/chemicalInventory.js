import assert from 'node:assert/strict'

// Independent check for the limited notation used in displayed chemical equations.
export function inventory(side){
  const totals={charge:0}
  for(const term of side.split(' + ')){
    const match=/^(\d*)([A-Za-z₀-₉]+)(²⁺|²⁻|³⁺|⁴⁺|[⁺⁻]?)(?:\(s\)|\(l\)|\(g\)|\(aq\))?$/.exec(term)
    assert.ok(match,term)
    const count=Number(match[1]||1)
    totals.charge+=count*({ '²⁺':2,'²⁻':-2,'³⁺':3,'⁴⁺':4,'⁺':1,'⁻':-1,'':0 }[match[3]])
    if(match[2]==='e'){
      assert.equal(match[3],'⁻')
      continue
    }
    const atoms=[...match[2].matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)]
    assert.equal(atoms.map(m=>m[0]).join(''),match[2])
    for(const [,element,sub] of atoms){
      const n=sub?Number([...sub].map(digit=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(digit)).join('')):1
      totals[element]=(totals[element]||0)+n*count
    }
  }
  return totals
}
