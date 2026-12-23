import process from 'node:process'
import {createClient} from '@supabase/supabase-js'

export function database() {
  return createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SECRET_KEY,
    {auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
}
export async function currentUser(req,db) {
  const token=/^Bearer ([^\s]+)$/i.exec(req.headers.authorization||'')?.[1]
  if (!token) return null
  const {data,error}=await db.auth.getUser(token)
  return error||!data?.user?.id||data.user.is_anonymous?null:data.user
}
export async function result(query) {
  const {data,error}=await query
  if(error) throw new Error('Database unavailable')
  return data
}
