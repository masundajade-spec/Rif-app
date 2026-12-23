// Run from repository root with PGlite installed as a local test dependency.
import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
const db=new PGlite()
const read=path=>readFileSync(path,'utf8')
const base=read('tests/reservation.sql').split('-- MIGRATION')[0]
const [setup,checks]=read('tests/access.sql').split('-- MIGRATION')
try {
  await db.exec(base)
  await db.exec(read('supabase/migrations/20261222010000_rif_ai.sql'))
  await db.exec(setup)
  await db.exec(read('supabase/migrations/20261223010000_rif_access.sql'))
  await db.exec(checks)
  console.log('Access and settlement SQL checks passed')
} catch (e) {
  console.error(e.message,e.where)
  process.exitCode=1
} finally { await db.close() }
