import {chapters} from './chapters.js'
import {isBook} from '../src/bookIndex.js'
const byTitle = new Map(chapters.map(text=>[text.split('|',1)[0],text]))
export async function serveBook(req,res,client,preview=false) {
  res.setHeader('Cache-Control','private, no-store')
  const fail=status=>res.status(status).json({error:'unavailable'})
  if(req.method!=='POST') return fail(405)
  const token=/^Bearer (\S+)$/i.exec(req.headers.authorization||'')?.[1]
  if(!token) return fail(401)
  const text=byTitle.get(req.body?.chapter)
  if(!text) return fail(404)
  try {
    const {data,error}=await client.auth.getUser(token)
    if(error||!data?.user?.id||data.user.is_anonymous) return fail(401)
    const rights=await client.rpc('rif_guide_info').setHeader('Authorization','Bearer '+token)
    // Only legacy preview pilots lack this RPC. Explicit denials always win.
    if(rights.error) {
      if(!preview || rights.error.code!=='PGRST202') return fail(503)
    } else if(!rights.data?.some(row=>isBook(row) && row.full_access===true)) return fail(403)
    return res.status(200).json({text})
  } catch {return fail(503)}
}
