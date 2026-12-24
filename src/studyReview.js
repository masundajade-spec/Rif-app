import { varyHeritage } from './heritagePractice.js'
import { questionTopics } from './questionTopics.js'
import { mathsSteps, revisedQuestion } from './mathsReview.js'

function courseMap(test) {
  return questionTopics[test.curriculum+' '+test.level]?.[test.subject] || {}
}

const quickMaths = {
  'Additional Mathematics': {
    '7':'Substitute 3 for x. Twice 3 is 6, then add 1 to get 7.',
    '3':'The inverse undoes squaring. The domain x ≥ 0 selects the non-negative square root of 9.',
    '2':'The factors are (x − 2)(x − 5). The roots are 2 and 5. Choose the smaller one.',
    '−1':'The square (x − 3)² cannot be negative. At x = 3 the square is zero, so the minimum is 0 − 1.',
  },
  'Pure Mathematics': {
    '6':'Add the first three terms, 1 + 2 + 3.',
    '4':'Differentiate y = x² to get 2x. Substitute x = 2 to find the gradient.',
    '−2':'At the x-intercept y = 0. Solve 3x + 6 = 0 to get x = −2.',
    '8':'Pick 2x from one of four factors and 1 from the remaining three. That gives 4 × 2x = 8x.',
  },
  'Further Mathematics': {
    '−1':'By definition the imaginary unit satisfies i² = −1.',
    '5':'Use the distance from the origin. √(3² + 4²) = √25 = 5.',
    '−2':'Subtract the diagonal products, 1 × 4 − 2 × 3 = −2.',
    '0':'A square matrix is invertible exactly when its determinant is non-zero. A singular matrix has no inverse.',
  },
}

// These items have a worked example but no corresponding syllabus entry.
function extraMathsItem(test, id) {
  return (test.subject==='Additional Mathematics' && test.curriculum==='ZIMSEC' && test.level==='O-Level' && id===276)
    || (test.subject==='Mathematics' && test.curriculum==='Cambridge' && test.level==='A-Level' && [451,140,141].includes(id))
}

export function prepareQuestions(test, rows) {
  if (!test.items && test.subject==='Heritage Studies' && test.curriculum==='ZIMSEC' && test.level==='O-Level') return varyHeritage(rows)
  if (test.items || test.subject !== 'Mathematics' && test.subject !== 'Additional Mathematics') return rows
  const known = Object.values(courseMap(test)).flat()
  return rows.map(row => known.includes(row.id) || extraMathsItem(test,row.id) ? revisedQuestion(row) : row)
}

export function reviewPlan(test, rows, answers) {
  const map = Object.entries(courseMap(test))
  const topics = new Map()
  const details = rows.map((q,index) => {
    const answer = q['option_'+q.correct_answer.toLowerCase()]
    const id = test.items ? answer : q.id
    const topic = map.find(([,ids]) => ids.includes(id))?.[0]
    const outcome = !answers[q.id] ? 'skipped' : answers[q.id] === q.correct_answer ? 'right' : 'missed'
    if (topic) {
      const group = topics.get(topic) || {topic, right:0, missed:0, skipped:0}
      group[outcome]++
      topics.set(topic,group)
    }
    const steps = test.items ? quickMaths[test.subject]?.[answer] :
      test.subject.endsWith('Mathematics') && (topic || extraMathsItem(test,q.id)) ? mathsSteps[q.id] : undefined
    return {q, index, topic, outcome, steps}
  })
  const ranked = [...topics.values()].sort((a,b) =>
    b.missed - a.missed || b.skipped - a.skipped || a.right - b.right)
  const retry = details.filter(row => row.outcome !== 'right')
  return {
    details, retry,
    focus:ranked.filter(t => t.missed || t.skipped),
    strengths:ranked.filter(t => !t.missed && !t.skipped),
    unmatched:retry.filter(row => !row.topic).length
  }
}

export function reviewLesson(test,topic) {
  return {filter:test.curriculum, level:test.level, subject:test.subject,
    step:topic ? 'notes' : 'topics', topic:topic || null, y:0}
}
