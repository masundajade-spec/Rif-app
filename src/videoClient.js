import {supabase} from './supabase'
import {cents} from './subscriptions'

async function video(action,fields={}) {
  const {data}=await supabase.auth.getSession()
  const token=data?.session?.access_token
  if (!token) throw new Error('Please sign in again.')
  const response=await fetch('/api/video',{method:'POST',redirect:'error',
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({action,...fields})})
  if (!response.ok) throw new Error(response.status===403?'This lesson requires access. New purchases are closed during the pilot.':'Video service unavailable. Please try again later.')
  return response.json()
}
export async function videoList(review=false) {
  try { return (await video(review?'queue':'list')).items }
  catch {
    if (review) return null
    // Legacy pilot while the server-side video service is not configured.
    const {data}=await supabase.from('teacher_videos')
      .select('id,title,subject,curriculum,level,description,teacher_id,views,price,is_free,video_url,teacher_profiles(full_name,subject,school,is_verified)')
      .eq('status','approved').eq('is_free',true).order('created_at',{ascending:false})
    return data
  }
}
export async function reviewVideo(id,status) {
  try {return (await video('review',{id,status})).ok} catch {return false}
}
export async function submitVideo(teacher_id,form) {
  if (!/^https:\/\/[^\s]+$/i.test(form.video_url)) throw new Error('Use an HTTPS video link.')
  if (!form.is_free) {
    const ready=await video('submissionReady').catch(()=>null)
    if (!ready?.ok) throw new Error('Private submissions are unavailable until the video service is configured. Your form has been kept.')
  }
  const {error}=await supabase.from('teacher_videos').insert({...form,teacher_id,
    price:form.is_free?0:cents(form.price)/100,status:'pending'})
  if (error) throw new Error('Could not submit this lesson. Check your profile and try again.')
}
export const openVideo=id=>video('watch',{id})
