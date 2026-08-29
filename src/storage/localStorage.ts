import { STORAGE_PREFIX } from '../config/demo';
export const storage={
 get<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem(STORAGE_PREFIX+key);return raw?JSON.parse(raw):fallback}catch{return fallback}},
 set<T>(key:string,value:T){localStorage.setItem(STORAGE_PREFIX+key,JSON.stringify(value))},
 remove(key:string){localStorage.removeItem(STORAGE_PREFIX+key)},
 clear(){Object.keys(localStorage).filter(k=>k.startsWith(STORAGE_PREFIX)).forEach(k=>localStorage.removeItem(k))}
};
