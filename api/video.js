import {database,currentUser,result} from '../server/access.js'

export default function handler(req,res) {return serveVideo(req,res,database)}
export async function serveVideo(req,res,dbFactory) {
  res.setHeader('Cache-Control','private, no-store')
  const fail=status=>res.status(status).json({ok:false})
  if (req.method!=='POST') return fail(405)
  try {
    const db=dbFactory()
    const user=await currentUser(req,db)
    if(!user) return fail(401)
    const {action,id,status}=req.body||{}
    const admin=user.app_metadata?.rif_admin===true
    if ((action==='queue'||action==='review') && !admin) return fail(403)
    if (action==='submissionReady') {
      await result(db.from('rif_settings').select('singleton').single())
      return res.json({ok:true})
    }
    if (action==='list'||action==='queue') {
      const items=await result(db.from('teacher_videos')
        .select('id,teacher_id,title,description,subject,curriculum,level,is_free,video_url,price,views,teacher_profiles(full_name,subject,school,is_verified)')
        .eq('status',action==='queue'?'pending':'approved').order('created_at',{ascending:false}))
      return res.json({items:items.map(row=> action==='list'&&row.is_free!==true?{...row,video_url:null}:row)})
    }
    if (!Number.isSafeInteger(id)||id<1) return fail(400)
    const row=await result(db.from('teacher_videos').select('id,status,is_free,teacher_id').eq('id',id).maybeSingle())
    if(!row) return fail(404)
    if(action==='review' && ['approved','rejected'].includes(status)){
      if (status==='approved') {
        const teacher=await result(db.from('teacher_profiles').select('is_verified').eq('id',row.teacher_id).single())
        if (!teacher.is_verified) return fail(403)
        if (!row.is_free) {
          const asset=await result(db.from('rif_assets').select('video_id').eq('video_id',id).maybeSingle())
          if (!asset) return fail(409)
        }
      }
      await result(db.from('teacher_videos').update({status}).eq('id',id).eq('status','pending').select('id').single())
      return res.json({ok:true})
    }
    if(action!=='watch'||row.status!=='approved'||row.is_free!==false) return fail(403)
    const entitled=await result(db.from('rif_orders').select('id').eq('learner',user.id)
      .eq('kind','video').eq('video_id',id).eq('state','paid').limit(1).maybeSingle())
    if(!entitled) return fail(403)
    const asset=await result(db.from('rif_assets').select('object_path').eq('video_id',id).single())
    const {signedUrl}=await result(db.storage.from('rif-premium').createSignedUrl(asset.object_path,120))
    return res.json({url:signedUrl})
  } catch {return fail(503)}
}
