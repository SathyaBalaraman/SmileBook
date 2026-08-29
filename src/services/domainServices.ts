import { dataService } from './dataService';import type { DataMap } from '../types';
const domain=<K extends keyof DataMap>(key:K)=>({list:()=>dataService.load()[key],save:(value:DataMap[K])=>dataService.save(key,value)});
export const storyService=domain('stories');export const portfolioService=domain('portfolio');export const filmService=domain('films');export const pricingService=domain('pricing');export const testimonialService=domain('testimonials');export const enquiryService=domain('enquiries');export const settingsService=domain('settings');export const musicService=domain('music');
