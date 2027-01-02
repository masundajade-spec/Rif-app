export const titles = [
  "Functions",
  "Indices and Surds",
  "Quadratic Functions",
  "Factors and Polynomials",
  "Equations and Inequalities",
  "Simultaneous Equations",
  "Logarithms",
  "Straight-line Graphs",
  "Coordinate Geometry of the Circle",
  "Circular Measure",
  "Trigonometry",
  "Permutations and Combinations",
  "Series",
  "Vectors in Two Dimensions",
  "Differentiation",
  "Integration",
  "Kinematics"
]
export const course = {subject:'Additional Mathematics',curriculum:'Cambridge',level:'O-Level'}
export const isBook = row => row?.subject===course.subject && row.curriculum===course.curriculum && row.level===course.level
export const physicsOrder = ['General Physics','Thermal Physics','Properties of Waves','Electricity and Magnetism','Atomic Physics','Space Physics']
export const isPhysics = row => row?.subject==='Physics' && row.curriculum==='Cambridge' && row.level==='O-Level'
// Keep the existing topic keys for progress. The Library can show a planned
// unit without inventing a database id or sending a request for paid content.
export const chemistryOrder = [
  'States of Matter','Atomic Structure','Stoichiometry','Electrochemistry',
  'Chemical Energetics','Chemical Reactions','Acids Bases and Salts','The Periodic Table',
  'Metals','Chemistry of the Environment','Organic Chemistry','Experimental Techniques'
]
export const isChemistry = row => row?.subject==='Chemistry' && row.curriculum==='Cambridge' && row.level==='O-Level'
export const chemistryDescriptions = {
  'Atomic Structure':'2.1–2.7 · Atoms, elements, compounds and bonding',
  Stoichiometry:'3.1–3.3 · Formulae, relative masses and the mole',
  Electrochemistry:'4.1–4.2 · Electrolysis and fuel cells',
  'Chemical Energetics':'5.1 · Energy changes, reaction pathways and bond energies',
  'Chemical Reactions':'6.1–6.4 · Changes, rates, equilibrium and redox',
  'Acids Bases and Salts':'7.1–7.3 · Acids, bases, oxides and salt preparation',
  'The Periodic Table':'8.1–8.5 · Groups, periods, reactivity and electron arrangements',
  Metals:'9.1–9.6 · Properties, alloys, reactivity, corrosion and extraction',
  'Chemistry of the Environment':'10.1–10.3 · Water, fertilisers, air quality and climate'
}
export const chemistryDrafts = [chemistryOrder[0],...Object.keys(chemistryDescriptions)]
export const isChemistryChapter = row => isChemistry(row) && chemistryDrafts.includes(row.topic)
export function chemistryOutline(rows) {
  const byName=new Map(rows.map(row=>[row.topic_name,row]))
  const units=chemistryOrder.map(topic_name=>byName.get(topic_name) || {topic_name,planned:true})
  return units.concat(rows.filter(row=>!chemistryOrder.includes(row.topic_name)))
}
export const isChapter = row => isChemistryChapter(row) || (isBook(row) && titles.includes(row.topic)) ||
  (isPhysics(row) && physicsOrder.includes(row.topic))

// The original 5070 catalogue omits Unit 10. This key is for device progress only.
export const environmentId='book5070-environment'
export function deckTopics(course,rows) {
  if(isBook(course)) return titles
  const topics=isChemistry(course)
    ? bookRows(rows.map(row=>({...course,...row}))).sort((a,b)=>a.topic_order-b.topic_order)
    : rows
  return [...new Set(topics.map(row=>row.topic_name))]
}

// Reuse real ids, even after the additional chapters receive database rows.
export function bookRows(rows) {
  // Keep existing IDs and progress.
  const ordered=rows.map(row=>{
    const order=isPhysics(row) ? physicsOrder : isChemistry(row) ? chemistryOrder : []
    const index=order.indexOf(row.topic_name)
    return index<0 ? row : {...row,topic_order:index+1}
  })
  const topic_name=chemistryOrder[9]
  if(rows.some(isChemistry) && !rows.some(row=>isChemistry(row) && row.topic_name===topic_name)){
    ordered.push({subject:'Chemistry',curriculum:'Cambridge',level:'O-Level',
      topic_name,topic_order:10,id:environmentId,local:true})
  }
  if (!rows.some(isBook)) return ordered
  const names = new Set(rows.filter(isBook).map(row=>row.topic_name))
  const mapped = ordered.map(row=>{
    if (!isBook(row)) return row
    const index=titles.indexOf(row.topic_name)
    return index<0 ? row : {...row,topic_order:index+1}
  })
  titles.forEach((topic_name,i)=>{
    if(!names.has(topic_name)) mapped.push({...course,topic_name,id:'book4037-'+topic_name,topic_order:i+1,local:true})
  })
  return mapped
}
export function parseChapter(text) {
  const [header,...lines]=text.split('\n')
  const [title,ref]=header.split('|')
  const flashcards=[],checkpoint_quiz=[],sections=[]
  for(const line of lines) {
    if(line.startsWith('~')) {
      const [title,text]=line.slice(1).split(' › ')
      sections.at(-1).recap={title,text}
    } else if(line.startsWith('!')) {
      const [front,back]=line.slice(1).split(' › ')
      flashcards.push({front,back})
    } else if(line.startsWith('%')) {
      const [question,...choices]=line.slice(1).split(' › ')
      // Vary the answer position across Chemistry prompts, keeping it stable
      // when the same checkpoint is opened from Notes or the Library.
      const i=chemistryOrder.includes(title) ? question.length%choices.length :
        (Math.max(0,titles.indexOf(title),physicsOrder.indexOf(title))+checkpoint_quiz.length+1)%4
      const correct='ABCD'[i]
      choices.splice(i,0,choices.shift())
      checkpoint_quiz.push({question,correct,options:Object.fromEntries(choices.map((s,j)=>['ABCD'[j],s]))})
    } else if(line.startsWith('##')) {
      const heading=line.slice(2)
      const numbered=/^(\d+(?:\.\d+)+(?:–\d+(?:\.\d+)+)?) · (.+)$/.exec(heading)
      sections.push(numbered
        ? {ref:numbered[1],name:numbered[2],blocks:[]}
        : {name:heading,blocks:[]})
    } else {
      if(!sections.length) sections.push({name:'',blocks:[]})
      sections.at(-1).blocks.push(line)
    }
  }
  return {title,ref,flashcards,checkpoint_quiz,sections}
}
