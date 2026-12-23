// Integer USD cents. Shared by the browser and server. Never accept a quoted
// amount, board adjustment, teacher payout or beneficiary from a payment reply.
export const tiers = [
  {id:'foundation',name:'Foundation',cents:199},
  {id:'standard',name:'Intermediate',cents:299},
  {id:'advanced',name:'Advanced',cents:349},
  {id:'full',name:'Comprehensive',cents:399},
]
export const boards = ['ZIMSEC','Cambridge']
export const passes = [...boards.map(name => ({name,covers:[name],cents:599})),
  {name:'Both curricula',covers:boards,cents:699}]
export const tutorCents = 199
export const schoolCents = 100
export const weekly = { cents:75, days:7 }
export const usd = cents => '$' + (cents / 100).toFixed(2)
export function cents(value) {
  const s = String(value)
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(s)) throw new RangeError('Invalid amount')
  return Math.round(Number(s)*100)
}
export function splitLesson(gross) {
  if (!Number.isSafeInteger(gross) || gross<0 || gross>999999999) throw new RangeError('Invalid amount')
  const commission = Math.round(gross*15/100)
  return {commission, payout:gross-commission}
}
export function earningsSummary(rows) {
  const students = new Set()
  let commission=0,payout=0,unreconciled=0
  for (const row of rows) {
    if (row.reversed_at) continue
    try {
      const gross = cents(row.amount)
      const fee = row.rif_commission == null ? splitLesson(gross).commission : cents(row.rif_commission)
      const paid = cents(row.teacher_payout)
      if (paid+fee!==gross) throw new Error()
      commission+=fee
      payout+=paid
      if (row.student_id) students.add(row.student_id)
    } catch { unreconciled++ }
  }
  return {commission,payout,students:students.size,unreconciled}
}
export const books = boards.flatMap(board => tiers.map(t => ({
  ...t,id:board+'-'+t.id,board,depth:t.id,
  cents:Math.min(399,t.cents+(board==='Cambridge'?50:0))
})))
// Provisional examples only. A title must be explicitly approved in the
// service catalogue before the server can issue a test order.
export function priceFor(guide, depth) {
  const id=depth
  const book=books.find(b=>b.board===guide.curriculum && b.depth===id)
  if (!book) throw new RangeError('Unlisted book')
  return book
}
export function compareMonthly(counts,tutor=false) {
  const selected=Object.entries(counts).map(([id,n])=>{
    const book=books.find(b=>b.id===id)
    if (!book || !Number.isInteger(n) || n<0 || n>144) throw new RangeError('Invalid selection')
    return {...book,n}
  }).filter(b=>b.n)
  if (!selected.length) return null
  const singles=selected.reduce((sum,b)=>sum+b.cents*b.n,0)
  const best=passes.find(p=>selected.every(b=>p.covers.includes(b.board)))
  const pass=best.cents<=singles?best:null
  const base=pass?.cents??singles
  return {pass,base,singles,saving:singles-base,total:base+(tutor?tutorCents:0)}
}
