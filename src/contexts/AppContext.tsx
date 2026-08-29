import { createContext,useContext,useEffect,useMemo,useState,type ReactNode } from 'react';
import { dataService } from '../services/dataService';
import { storage } from '../storage/localStorage';
import type { DataMap } from '../types';
type Ctx={data:DataMap;save:<K extends keyof DataMap>(key:K,value:DataMap[K])=>void;reset:()=>void;favorites:string[];toggleFavorite:(src:string)=>void;toast:string;notify:(s:string)=>void};
const AppCtx=createContext<Ctx|null>(null);
export function AppProvider({children}:{children:ReactNode}){const [data,setData]=useState(()=>dataService.load());const [favorites,setFavorites]=useState<string[]>(()=>storage.get('favorites',[]));const [toast,setToast]=useState('');
 const save=<K extends keyof DataMap>(key:K,value:DataMap[K])=>{dataService.save(key,value);setData(d=>({...d,[key]:value}))};
 const reset=()=>{storage.clear();setData(dataService.reset());setFavorites([]);notify('Demo data restored')};
 const toggleFavorite=(src:string)=>setFavorites(f=>{const next=f.includes(src)?f.filter(x=>x!==src):[...f,src];storage.set('favorites',next);return next});
 const notify=(s:string)=>{setToast(s);window.setTimeout(()=>setToast(''),2600)};
 return <AppCtx.Provider value={useMemo(()=>({data,save,reset,favorites,toggleFavorite,toast,notify}),[data,favorites,toast])}>{children}{toast&&<div className="toast" role="status">{toast}</div>}</AppCtx.Provider>}
export const useApp=()=>{const c=useContext(AppCtx);if(!c)throw new Error('AppProvider missing');return c};
