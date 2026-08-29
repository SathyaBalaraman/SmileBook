import { createContext,useContext,useState,type ReactNode } from 'react';
import { DEMO_AUTH } from '../config/demo';import { storage } from '../storage/localStorage';
type AuthValue={authenticated:boolean;login:(email:string,password:string)=>boolean;logout:()=>void};
const Auth=createContext<AuthValue>({authenticated:false,login:()=>false,logout:()=>{}});
export function AuthProvider({children}:{children:ReactNode}){const [authenticated,setAuth]=useState(()=>storage.get('auth',false));const login=(e:string,p:string)=>{const ok=e===DEMO_AUTH.email&&p===DEMO_AUTH.password;if(ok){setAuth(true);storage.set('auth',true)}return ok};const logout=()=>{setAuth(false);storage.remove('auth')};return <Auth.Provider value={{authenticated,login,logout}}>{children}</Auth.Provider>};
export const useAuth=()=>useContext(Auth);
