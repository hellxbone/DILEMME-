"use client";
import {useEffect,useRef,useState} from 'react';
import {appUrl} from './api-client';

// A single pass per question. Refreshing results does not restart the music.
export default function SuspenseJingle({questionKey,active,muted}:{questionKey:string,active:boolean,muted:boolean}){
 const audio=useRef<HTMLAudioElement|null>(null);
 const [blocked,setBlocked]=useState(false);
 useEffect(()=>{
  const track=audio.current;
  if(!track)return;
  let disposed=false,playing=false,finished=false;
  track.pause();track.currentTime=0;track.volume=1;
  if(!track.getAttribute('src'))track.src=appUrl()+'dilemme-suspense.mp3';
  setBlocked(false);
  if(!active||muted)return;
  const play=()=>{
   if(disposed||playing||finished||document.visibilityState==='hidden')return;
   playing=true;
   track.play().then(()=>{if(!disposed)setBlocked(false)}).catch(()=>{
    playing=false;if(!disposed)setBlocked(true);
   });
  };
  const ended=()=>{finished=true;playing=false;setBlocked(false)};
  const visibility=()=>{
   if(document.visibilityState==='hidden'){track.pause();playing=false}
   else play();
  };
  track.addEventListener('ended',ended);
  document.addEventListener('pointerdown',play);
  document.addEventListener('keydown',play);
  document.addEventListener('visibilitychange',visibility);
  play();
  return()=>{
   disposed=true;track.pause();track.currentTime=0;
   track.removeEventListener('ended',ended);
   document.removeEventListener('pointerdown',play);
   document.removeEventListener('keydown',play);
   document.removeEventListener('visibilitychange',visibility);
  };
 },[questionKey,active,muted]);
 return <><audio ref={audio} preload="none" aria-hidden="true"/>{blocked&&active&&!muted&&<button type="button" className="share jingle-start" onClick={()=>audio.current?.play().then(()=>setBlocked(false)).catch(()=>setBlocked(true))}>▶ Écouter le suspense</button>}</>;
}
