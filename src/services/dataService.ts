import { seed } from '../data/seed';
import { LocalRepository } from '../repositories/localRepository';
import type { DataMap } from '../types';
const repos=Object.fromEntries(Object.entries(seed).map(([key,value])=>[key,new LocalRepository(key,value)])) as {[K in keyof DataMap]:LocalRepository<DataMap[K]>};
export const dataService={
 load():DataMap{return Object.fromEntries((Object.keys(repos) as (keyof DataMap)[]).map(k=>[k,repos[k].get()])) as unknown as DataMap},
 save<K extends keyof DataMap>(key:K,value:DataMap[K]){return repos[key].save(value)},
 reset(){(Object.keys(repos) as (keyof DataMap)[]).forEach(k=>repos[k].reset());return this.load()}
};
