import {chapters} from './chapters.js'
import {physicsChapters} from './physics/index.js'
import {atomicStructure} from './chemistry/atomicStructure.js'
import {stoichiometry} from './chemistry/stoichiometry.js'
import {electrochemistry} from './chemistry/electrochemistry.js'
import {acids} from './chemistry/acids.js'
import {environment} from './chemistry/environment.js'
import {metals} from './chemistry/metals.js'
import {periodicTable} from './chemistry/periodicTable.js'
import {chemicalReactions} from './chemistry/chemicalReactions.js'
import {energetics} from './chemistry/energetics.js'
import {isBook,isPhysics,isChemistry} from '../src/bookIndex.js'
// Select the entitlement from the server's catalogue, never a client-supplied subject.
const byTitle = new Map()
for(const [book,matches] of [[chapters,isBook],[physicsChapters,isPhysics],[[atomicStructure,stoichiometry,electrochemistry,energetics,chemicalReactions,acids,periodicTable,metals,environment],isChemistry]]){
  for(const text of book){
    const title=text.split('|',1)[0]
    if(byTitle.has(title)) throw new Error('Ambiguous book chapter')
    byTitle.set(title,{text,matches})
  }
}
export async function serveBook(req,res,client,preview=false) {
  res.setHeader('Cache-Control','private, no-store')
  const fail=status=>res.status(status).json({error:'unavailable'})
  if(req.method!=='POST') return fail(405)
  const token=/^Bearer (\S+)$/i.exec(req.headers.authorization||'')?.[1]
  if(!token) return fail(401)
  const entry=byTitle.get(req.body?.chapter)
  if(!entry) return fail(404)
  try {
    const {data,error}=await client.auth.getUser(token)
    if(error||!data?.user?.id||data.user.is_anonymous) return fail(401)
    const rights=await client.rpc('rif_guide_info').setHeader('Authorization','Bearer '+token)
    // Only legacy preview pilots lack this RPC. Explicit denials always win.
    if(rights.error) {
      if(!preview || rights.error.code!=='PGRST202') return fail(503)
    } else if(!rights.data?.some(row=>entry.matches(row) && row.full_access===true)) return fail(403)
    return res.status(200).json({text:entry.text})
  } catch {return fail(503)}
}
