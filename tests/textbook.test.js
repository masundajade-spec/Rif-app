import {test} from 'node:test'
import assert from 'node:assert/strict'
import {titles,parseChapter,bookRows,course,isChapter} from '../src/bookIndex.js'
import {chapters} from '../server/chapters.js'
import {firstChapter} from '../src/firstChapter.js'
import {serveBook} from '../server/book.js'
import {usableCheckpoint} from '../src/checkpoint.js'

const all=[firstChapter,...chapters].map(parseChapter)
test('4037 draft covers all strands and preserves the original chapter ids',()=>{
  assert.deepEqual(all.map(x=>x.title),titles)
  assert.deepEqual(all.map(x=>x.ref),['1.1–1.8','Algebra toolkit','2.1–2.5','3.1–3.3','4.1–4.5','5.1','6.1–6.3','7.1–7.4','8.1–8.4','9.1','10.1–10.6','11.1–11.3','12.1–12.5','13.1–13.4','14.1–14.9','14.10–14.13','14.14–14.15'])
  const a={...course,topic_name:'Functions',id:18}
  const b={...a,curriculum:'ZIMSEC',id:21}
  assert.deepEqual(bookRows([b]),[b])
  const rows=bookRows([a,b])
  assert.equal(rows.length,18)
  assert.equal(rows[0].id,18)
  assert.equal(bookRows(rows).length,18)
  assert.equal(isChapter({...b,topic:'Functions'}),false)
})
test('every section has a reader, every practice has worked feedback and all checkpoints have distinct choices',()=>{
  const seen=new Set()
  for(const c of all) {
    const blocks=c.sections.flatMap(s=>s.blocks)
    assert.ok(blocks.filter(x=>x.startsWith('>')).length>=3)
    assert.ok(c.sections.slice(1,-1).every(s=>s.blocks.some(l=>!/^[@?!>]/.test(l))))
    assert.ok(c.sections.at(-1).blocks[0].startsWith('?'))
    assert.ok(c.flashcards.length>=3)
    assert.ok(usableCheckpoint(c.checkpoint_quiz))
    for(const question of blocks.filter(x=>x.startsWith('?'))) {
      const parts=question.split(' › ')
      assert.equal(parts.length,2)
      assert.ok(parts[1].length>25)
      assert.ok(!seen.has(parts[0]))
      seen.add(parts[0])
    }
    for(const q of c.checkpoint_quiz) {
      assert.equal(new Set(Object.values(q.options)).size,4)
      assert.ok(!seen.has(q.question))
      seen.add(q.question)
    }
  }
  assert.equal(seen.size,150)
})
test('all 51 checkpoint keys stay attached after option rotation',()=>{
  const keys=[
    ['[2, 11]','4','−√x'],['1/4','3√5','(√3 + 1)/2'],['x = −4','0','−3 < x < 3'],
    ['−7','x − 3','2'],['2','−3 ≤ x ≤ 1','ln 3'],['(3, 4)','3','0'],
    ['5','y = −3','−1'],['3','1/4','1000'],['7','0','External contact'],
    ['2π/3','6','9'],['90°','2','2'],['1','30','10'],['15','29','9'],
    ['10','(4, −1)','(4, 6)'],['−3 sin(3x)','−1/2','Local minimum'],
    ['2x³ + C','sin(2x)/2 + C','9'],['10','Distance against time','It increases']
  ]
  all.forEach((c,i)=>assert.deepEqual(c.checkpoint_quiz.map(q=>q.options[q.correct]),keys[i],c.title))
})
test('63 sections each have a distinct revision note separate from the lesson',()=>{
  const sections=all.flatMap(c=>c.sections.slice(1,-1))
  assert.equal(sections.length,63)
  assert.equal(new Set(sections.map(s=>s.recap.text)).size,sections.length)
  for(const {recap,blocks} of sections){
    assert.ok(recap.title && recap.text)
    assert.ok(!blocks.includes(recap.text))
    assert.ok(!blocks.some(line=>line.startsWith('~')))
    assert.doesNotMatch(recap.text,/[¶›]/)
  }
})
test('private chapters require a session, honour denied access and fail closed on service errors',async()=>{
  async function trial(rights,preview=true,token='Bearer session',chapter=titles[1]){
    const result={setHeader(){},status(code){this.code=code;return this},json(body){return [this.code,body.text]}}
    const client={auth:{getUser:()=>({data:{user:{id:'learner'}}})},rpc:()=>({setHeader:(key,value)=>{
      assert.equal(key,'Authorization')
      assert.equal(value,token)
      return rights
    }})}
    return serveBook({method:'POST',headers:{authorization:token},body:{chapter}},result,client,preview)
  }
  const missing={error:{code:'PGRST202'}}
  assert.deepEqual(await trial(missing,false),[503,undefined])
  assert.deepEqual(await trial(missing),[200,chapters[0]])
  assert.deepEqual(await trial({error:{code:'offline'}}),[503,undefined])
  assert.deepEqual(await trial({data:[{...course,full_access:false}]}),[403,undefined])
  assert.deepEqual(await trial({data:[{...course,full_access:true}]},false),[200,chapters[0]])
  assert.deepEqual(await trial(missing,true,''),[401,undefined])
  assert.deepEqual(await trial(missing,true,'Bearer session','__proto__'),[404,undefined])
})
