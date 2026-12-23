import {useState} from 'react'
import {openVideo} from './videoClient'
export function VideoAccess({video,review=false}) {
  const [state,change]=useState({})
  async function play() {
    change({busy:true})
    try {change(await openVideo(video.id))}
    catch(e){change({message:e.message})}
  }
  return <div className="rif-access">
    {review ? <a style={{color:'var(--metal)'}} href={/^https:\/\//i.test(video.video_url)?video.video_url:undefined}
      target="_blank" rel="noopener noreferrer">Review submitted source</a> : <>
      {state.url && <video src={state.url} controls playsInline preload="metadata"/>}
      <button disabled={state.busy} onClick={play}>{state.busy?'Checking access…':state.url?'Refresh playback link':'Open purchased lesson'}</button>
      <small>New purchases are closed during the pilot.</small>
      {state.message && <p role="status">{state.message}</p>}
    </>}
  </div>
}
