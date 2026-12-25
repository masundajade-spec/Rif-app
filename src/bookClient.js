import {chemistryOrder,isChemistryChapter, isPhysics, isChapter, physicsOrder, parseChapter, titles} from './bookIndex.js'
import {readSetting,saveSetting} from './readingState.js'
export async function openChapter(client,lesson) {
  if(!isChapter(lesson)) return
  let text
  if(isChemistryChapter(lesson) && lesson.topic===chemistryOrder[0]) {
    text=(await import('./chemistry.js')).chemistry
  } else if(isPhysics(lesson) && lesson.topic===physicsOrder[0]) {
    const {physics}=await import('./physics.js')
    text=physics
  } else if(lesson.topic===titles[0]) text=(await import('./firstChapter.js')).firstChapter
  else {
    const {data}=await client.auth.getSession()
    const token=data?.session?.access_token
    if(!token) throw new Error('Sign in again to read the textbook.')
    const res=await fetch('/api/book',{method:'POST',redirect:'error',headers:{
      'Content-Type':'application/json',Authorization:'Bearer '+token
    },body:JSON.stringify({chapter:lesson.topic})})
    if(res.status===403) throw new Error('This chapter needs active book access. '+(isChemistryChapter(lesson)?chemistryOrder[0]:isPhysics(lesson)?physicsOrder[0]:titles[0])+' is free.')
    if(!res.ok) throw new Error('Could not open this chapter. Please reconnect and retry.')
    text=(await res.json()).text
  }
  const chapter=parseChapter(text)
  if(chapter.title!==lesson.topic) throw new Error('Chapter unavailable.')
  return chapter
}
const key=id=>'rif:v1:'+id+':4037-progress'
export const localProgress=id=>readSetting(key(id))||{}
export function setLocal(id,topic,status) {
  saveSetting(key(id),{...localProgress(id),[topic]:status})
}
export function withLocal(rows,id){
  return rows.concat(Object.entries(localProgress(id)).map(([topic_id,status])=>({topic_id,status,syllabus_topics:{subject:'Additional Mathematics'}})))
}
