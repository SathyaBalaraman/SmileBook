import { createContext,useContext,useEffect,useRef,useState,type ReactNode } from 'react';import { useApp } from './AppContext';import { storage } from '../storage/localStorage';
type MusicCtx={playing:boolean;toggle:()=>void;volume:number;setVolume:(n:number)=>void;current:number;duration:number};
const Music=createContext<MusicCtx|null>(null);
export function MusicProvider({children}:{children:ReactNode}){const {data}=useApp();const audio=useRef<HTMLAudioElement|null>(null);const [playing,setPlaying]=useState(false);const [volume,setVol]=useState(()=>storage.get('music_volume',data.music.defaultVolume));const [current,setCurrent]=useState(0);const [duration,setDuration]=useState(0);
 if(!audio.current)audio.current=new Audio();
 useEffect(()=>{const a=audio.current!;if(a.src!==new URL(data.music.audioPath||'/media/music/missing.mp3',location.origin).href){a.src=data.music.audioPath||'';setPlaying(false)}a.volume=volume;const time=()=>{setCurrent(a.currentTime);setDuration(a.duration||0)};a.addEventListener('timeupdate',time);a.addEventListener('loadedmetadata',time);a.addEventListener('ended',()=>setPlaying(false));return()=>a.removeEventListener('timeupdate',time)},[data.music.audioPath]);
 const toggle=()=>{const a=audio.current!;if(!data.music.audioPath)return;if(a.paused)a.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));else{a.pause();setPlaying(false)}};const setVolume=(n:number)=>{setVol(n);audio.current!.volume=n;storage.set('music_volume',n)};
 return <Music.Provider value={{playing,toggle,volume,setVolume,current,duration}}>{children}</Music.Provider>}
export const useMusic=()=>{const c=useContext(Music);if(!c)throw new Error('MusicProvider missing');return c};
