// Scope corrections to the exact duplicates in the pilot edition. Leave
// updated database items and previously saved marks alone.
const replacements = {
  77:['What are the Great Zimbabwe ruins?',
    'A researcher finds a stone wall at Great Zimbabwe. Which source would give direct evidence of its construction?',
    'C','A modern poem','A recent travel advert','The arrangement of stones in the wall','An unrelated map'],
  78:['What is intangible heritage?',
    'Which action best keeps a traditional dance alive in a community?',
    'B','Storing costumes in a locked cabinet','Experienced dancers teaching younger learners','Replacing the dance with a photograph','Recording only the venue name'],
  79:['Which UNESCO site is in Zimbabwe?',
    'Which visitor policy best protects a fragile heritage site while allowing tourism?',
    'D','Unrestricted climbing','Selling stone fragments','Removing signs','Marked paths with visitor limits'],
  80:['What is oral tradition?',
    'Two elders recall different dates for a ceremony. What should a historian do first?',
    'A','Compare both accounts with other evidence','Discard both accounts','Use only the shorter account','Choose the date mentioned last'],
  81:['What is the Shona word for spirit medium?',
    'What should a student do before recording a community member explaining a tradition?',
    'C','Upload a trial recording','Assume that a public meeting implies permission','Explain the purpose and ask for consent','Record first and explain later'],
}
export function varyHeritage(rows){
  const seen=new Set()
  return rows.map(row=>{
    const edit=replacements[row.id]
    const repeated=seen.has(row.question)
    seen.add(row.question)
    if(!repeated || !edit || edit[0]!==row.question) return row
    const [,question,correct_answer,option_a,option_b,option_c,option_d]=edit
    return {...row,question,correct_answer,option_a,option_b,option_c,option_d}
  })
}
