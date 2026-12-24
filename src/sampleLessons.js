import { illustrated, illustratedLessons } from './illustratedLessons.js'
// Original starter material. These examples never consume model credits.
const maths = {
  notes: `## Number and number sense
A fraction, a decimal and a percentage can name the same quantity. Start by asking what counts as the whole. Three of five equal parts is 3/5. Divide 3 by 5 to get 0.6. Multiply by 100 to get 60%.
## Comparing quantities
A class has 24 learners. Eighteen walk to school. Divide both parts of 18/24 by 6 to get 3/4. As a decimal this is 0.75, so 75% walk. The other 6 learners represent 25%. Check that the two shares add up to 100%.
## Working backwards
A book costs $12 after a 20% discount. The price paid is 80% of the original. Divide $12 by 0.8 to recover $15. Check by taking $3 off $15.
## Try it
Which is larger, 7/10 or 68%? Write both out of 100. Seven tenths is 70%, two percentage points higher. When comparing percentages, check whether they describe the same whole.`,
  cards:[['Write 3/5 as a percentage.','60%. Divide 3 by 5, then multiply by 100.'],['What fraction of a price remains after a 20% discount?','80%, or 4/5.'],['Why divide by 0.8 to reverse that discount?','The amount paid is 0.8 times the original price.']],
  quiz:[['What fraction equals 75%?','3/4','1/4','2/3','3/5'],['What is 20% of $15?','$3','$12','$5','$1.50'],['A price falls by 25% to $9. What was it before?','$12','$11.25','$6.75','$10']]
}
const french = {
  notes:`## Bonjour !
Use bonjour to greet someone during the day. Salut is informal and suits a friend. In the evening, say bonsoir. When you leave, au revoir works in both formal and informal conversations.
## Introduce yourself
Je m’appelle Tariro means “My name is Tariro.” Use Comment tu t’appelles ? with someone your age. When addressing a teacher or a group, use Comment vous appelez-vous ?
## At the classroom door
“Bonjour, Madame. Je m’appelle Tariro.” “Bonjour, Tariro. Comment allez-vous ?” “Très bien, merci. Et vous ?”
## Try it
Greet a new friend and ask their name. One possible answer is “Salut ! Je m’appelle Tino. Comment tu t’appelles ?” Say it again with your own name. Then practise a polite version with vous.`,
  cards:[['How do you greet a teacher during the day?','Bonjour, Madame or Bonjour, Monsieur.'],['Introduce yourself by name.','Je m’appelle …'],['How do you say goodbye?','Au revoir.']],
  quiz:[['Which greeting is informal?','Salut','Merci','Au revoir','Très bien'],['What does Je m’appelle mean?','My name is','I am well','Goodbye','Thank you'],['Which is a polite way to ask how someone is?','Comment allez-vous ?','Et toi ?','Salut !','Au revoir !']]
}
export function starter({subject,curriculum,level,topic}) {
  if (level!=='O-Level') return
  const lesson = illustrated({subject,curriculum,level,topic}) || (subject==='French' && topic==='Greetings and Introductions' ? french
    : subject==='Mathematics' && ((curriculum==='ZIMSEC' && topic==='Number and Number Sense') ||
      (curriculum==='Cambridge' && topic==='Number')) ? maths : null)
  if (!lesson) return
  return {notes:lesson.notes,flashcards:lesson.cards.map(([front,back])=>({front,back})),
    checkpoint_quiz:lesson.quiz.map(([question,...answers],i)=>{
      const choices=answers.slice(i+1).concat(answers.slice(0,i+1))
      return {question, options:Object.fromEntries(choices.map((c,j)=>['ABCD'[j],c])), correct:'ABCD'[choices.indexOf(answers[0])]}
    })}
}
export function sampleDeck(curriculum,level,subject) {
  const topic=illustratedLessons.find(x=>x.subject===subject && x.curriculum===curriculum)?.topic || (subject==='French'?'Greetings and Introductions':
    curriculum==='ZIMSEC'?'Number and Number Sense':'Number')
  const lesson=starter({subject,curriculum,level,topic})
  return lesson?.flashcards.map((card,i)=>({...card,subject,curriculum,level,topic,id:'sample-'+subject+i}))||[]
}
