import { storage } from '../storage/localStorage';
export class LocalRepository<T>{constructor(private key:string,private initial:T){} get(){return storage.get(this.key,this.initial)} save(value:T){storage.set(this.key,value);return value} reset(){return this.save(this.initial)}}
