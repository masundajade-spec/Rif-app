/* global process */
import {supabase} from '../src/supabase.js'
import {serveBook} from '../server/book.js'
export default function handler(req,res) {
  return serveBook(req,res,supabase,process.env.VERCEL_ENV==='preview')
}
