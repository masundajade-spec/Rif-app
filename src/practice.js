import { revisionSets } from './revisionSets.js'
import { keyOf } from './homeStudy.js'
import { matchesSubject } from './subjectSearch.js'

export const letters = ['A','B','C','D']
export const quickSets = revisionSets.flatMap(({subject,level,boards,items}) =>
  boards.map(curriculum => ({
    subject, level, curriculum, items, count: Object.keys(items).length,
    title: subject, id: 'quick-' + keyOf({subject,level,curriculum})
  }))
)

function shuffled(values) {
  const copy = [...values]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

export function quickQuestions(set) {
  return shuffled(Object.entries(set.items)).map(([answer, question], id) => {
    const options = shuffled(Object.keys(set.items))
    return { id, question, marks: 1, correct_answer: letters[options.indexOf(answer)],
      option_a:options[0], option_b:options[1], option_c:options[2], option_d:options[3] }
  })
}

export function practiceList(rows) {
  const timed = rows.filter(row => row.questions?.[0]?.count > 0 && row.duration_minutes > 0)
    .map(row => ({...row, count: row.questions[0].count}))
  return timed.concat(quickSets).sort((a,b) => a.subject.localeCompare(b.subject)
    || a.curriculum.localeCompare(b.curriculum) || b.level.localeCompare(a.level)
    || a.title.localeCompare(b.title))
}

export function findPractice(list, {board, level, subject, query, kind}) {
  return list.filter(item => (!board || board === item.curriculum) && (!level || level === item.level)
    && (!subject || subject === item.subject) && (!kind || kind === (item.items ? 'quick' : 'timed'))
    && matchesSubject(item.subject + ' ' + item.title, query))
}

export function validQuestions(rows) {
  return rows?.length > 0 && rows.every(row => row.question?.trim() && letters.includes(row.correct_answer)
    && letters.every(letter => row['option_'+letter.toLowerCase()]?.trim()))
}

export function grade(rows, answers) {
  return rows.reduce((score, row) => score + Number(answers[row.id] === row.correct_answer), 0)
}
