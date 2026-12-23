import process from 'node:process'
import {Paynow} from 'paynow'
import {currentUser,database,result} from '../server/access.js'
import {providerURL,quote,reconcile,validId} from '../server/commerce.js'

// No live checkout mode. Only an isolated staging project with test credentials,
// a USD test integration and explicit tester IDs may initiate a test payment.
export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store')
  const fail=status=>res.status(status).json({error:status===503?'checkout_closed':'unavailable'})
  if(req.method!=='POST') return fail(405)
  const env=process.env
  if(env.VERCEL_ENV==='production'||env.NODE_ENV==='production'&&!env.VERCEL_ENV||
      env.RIF_PAYNOW_MODE!=='sandbox-usd'||!env.PAYNOW_TEST_ID||!env.PAYNOW_TEST_KEY||
      !env.RIF_TEST_ORIGIN||!env.RIF_TEST_USERS) return fail(503)
  try {
    const db=database()
    const settings=await result(db.from('rif_settings').select('sandbox').single())
    if(!settings.sandbox) return fail(503)
    const origin=new URL(env.RIF_TEST_ORIGIN)
    if(origin.protocol!=='https:'||origin.origin!==env.RIF_TEST_ORIGIN) return fail(503)
    const gateway=new Paynow(env.PAYNOW_TEST_ID,env.PAYNOW_TEST_KEY,'',origin.origin+'/')
    if(req.query?.notification) {
      const id=req.query.notification
      if(!validId(id)) return fail(400)
      const order=await result(db.from('rif_orders').select('*').eq('id',id).single())
      if(!order.poll_url) return fail(409)
      await reconcile(db,order,gateway)
      return res.json({ok:true})
    }
    const user=await currentUser(req,db)
    if(!user?.email||!env.RIF_TEST_USERS.split(',').includes(user.id)) return fail(403)
    if(req.body?.check) {
      if(!validId(req.body.check)) return fail(400)
      const order=await result(db.from('rif_orders').select('*').eq('id',req.body.check).eq('payer',user.id).single())
      return res.json({state:await reconcile(db,order,gateway)})
    }
    const product=await quote(db,user.id,req.body||{})
    const order=await result(db.from('rif_orders').insert(product).select('id').single())
    gateway.resultUrl=origin.origin+'/api/payment?notification='+order.id
    const payment=gateway.createPayment(order.id,user.email)
    payment.add('RIF '+product.kind,product.amount_cents/100)
    // Use the SDK for signing and verification. Keep network failures out of SDK logs.
    const init=await fetch('https://www.paynow.co.zw/interface/initiatetransaction',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
      body:new URLSearchParams(gateway.build(payment))
    })
    if(!init.ok) return fail(502)
    const reply=gateway.parse(await init.text())
    if(!reply.success) return fail(502)
    const poll_url=providerURL(reply.pollUrl,true)
    const redirect=providerURL(reply.redirectUrl)
    await result(db.from('rif_orders').update({poll_url}).eq('id',order.id).select('id').single())
    return res.json({id:order.id,redirect,amount:product.amount_cents,currency:product.currency})
  } catch(e) {return fail(e instanceof RangeError?400:502)}
}
