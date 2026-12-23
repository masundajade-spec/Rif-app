import {boards,cents,passes,priceFor,schoolCents,weekly} from '../src/subscriptions.js'
import {result} from './access.js'

const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
function requireValue(value) {
  if(!value) throw new RangeError('Unavailable product or payment')
}
export async function quote(db,user,body) {
  const {kind,id}=body
  requireValue(['book','week','board','both','video','school'].includes(kind))
  requireValue(Object.keys(body).every(k=>['kind','id','learner'].includes(k)))
  const order={payer:user,learner:user,kind,currency:'USD'}
  if(kind==='school') {
    requireValue(uuid.test(id)&&!body.learner)
    const school=await result(db.from('rif_schools').select('id,seats,curriculum').eq('id',id).eq('payer',user).single())
    return {...order,learner:null,school_id:school.id,curriculum:school.curriculum,seats:school.seats,
      amount_cents:schoolCents*school.seats}
  }
  if(body.learner && body.learner!==user) {
    requireValue(uuid.test(body.learner))
    requireValue(await result(db.from('parent_children').select('id').eq('parent_id',user).eq('child_id',body.learner).maybeSingle()))
    order.learner=body.learner
  }
  if(kind==='both') return {...order,amount_cents:passes.at(-1).cents}
  if(kind==='board') {
    requireValue(boards.includes(id))
    return {...order,curriculum:id,amount_cents:passes.find(p=>p.name===id).cents}
  }
  requireValue(Number.isSafeInteger(id)&&id>0)
  if(kind==='video') {
    const video=await result(db.from('teacher_videos').select('teacher_id,price').eq('id',id)
      .eq('status','approved').eq('is_free',false).single())
    requireValue(video && cents(video.price)>0)
    requireValue(await result(db.from('rif_assets').select('video_id').eq('video_id',id).maybeSingle()))
    requireValue(await result(db.from('teacher_profiles').select('id').eq('id',video.teacher_id).eq('is_verified',true).maybeSingle()))
    return {...order,teacher_id:video.teacher_id,video_id:id,amount_cents:cents(video.price)}
  }
  const {curriculum,level,subject}=await result(db.from('syllabus_topics').select('curriculum,level,subject').eq('id',id).single())
  const title=await result(db.from('rif_titles').select('depth').eq('curriculum',curriculum).eq('level',level).eq('subject',subject).single())
  const book=priceFor({curriculum,level},title.depth)
  if(kind==='week') requireValue(curriculum==='ZIMSEC'&&level==='O-Level'&&book.depth==='foundation')
  return {...order,curriculum,level,subject,amount_cents:kind==='week'?weekly.cents:book.cents}
}
export function providerURL(input,poll=false) {
  const url=new URL(input)
  requireValue(url.origin==='https://www.paynow.co.zw'&&!url.username&&!url.password)
  if(poll) requireValue(/^\/interface\/checkpayment\/?$/i.test(url.pathname)&&url.searchParams.has('guid'))
  return url.href
}
export async function reconcile(db,order,gateway,fetchStatus=fetch) {
  const response=await fetchStatus(providerURL(order.poll_url,true),{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(9000)})
  requireValue(response.ok)
  const raw=await response.text()
  // The SDK verifies Paynow's signature. A browser redirect or webhook body
  // alone never authorises access. Use the merchant's stored URL only.
  const status=gateway.parseStatusUpdate(raw)
  const currency=new URLSearchParams(raw).get('currency')
  requireValue(order.currency==='USD' && (currency===null||currency==='USD'))
  requireValue(status.reference===order.id && cents(status.amount)===order.amount_cents &&
    status.paynowReference?.trim() && (!order.provider_ref||status.paynowReference===order.provider_ref))
  const state=new Map([['paid','paid'],['refunded','refunded'],['cancelled','cancelled']])
    .get(status.status.toLowerCase())
  if(!state) return 'pending'
  return result(db.rpc('rif_settle',{p_id:order.id,p_ref:status.paynowReference,
    p_cents:order.amount_cents,p_currency:order.currency,p_state:state}))
}
export function validId(id){return typeof id==='string'&&uuid.test(id)}
