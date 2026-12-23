// The label describes this attempt only. The shared progress table records
// topic completion, never a verified grade or whole-subject mastery.
export function checkpointResult(score,total) {
  if (!Number.isInteger(total) || total < 1 || !Number.isInteger(score) || score < 0 || score > total) {
    throw new RangeError('Invalid checkpoint score')
  }
  const passed = 3*score >= 2*total
  const label = score===total ? 'Mastered' : passed ? 'Passed' : 'Review'
  return {passed,label,summary:score+' of '+total+' correct · '+label}
}

export function checkpointKey(id,{subject,curriculum,level,topic}) {
  return 'rif:v1:'+id+':practice:'+JSON.stringify({subject,curriculum,level,topic})
}

export function usableCheckpoint(rows) {
  return Array.isArray(rows) && rows.length===3 && rows.every(row =>
    typeof row?.question==='string' && row.question.trim() && typeof row.correct==='string'
    && Object.hasOwn(row.options || {},row.correct) && Object.keys(row.options).length>=2
    && Object.values(row.options).every(v=>typeof v==='string' && v.trim()))
}
