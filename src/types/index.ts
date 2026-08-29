export interface BaseEntity { id:string; createdAt:string; updatedAt:string; published:boolean; featured?:boolean; order?:number }
export interface Story extends BaseEntity { slug:string; title:string; coupleNames:string; date:string; venue:string; city:string; category:string; excerpt:string; description:string; coverImage:string; galleryImages:string[]; filmUrl?:string; testimonial?:string }
export interface PortfolioAlbum extends BaseEntity { slug:string; title:string; category:string; location:string; description:string; coverImage:string; images:string[] }
export interface Film extends BaseEntity { title:string; couple:string; location:string; duration:string; poster:string; provider:'youtube'|'vimeo'; videoUrl:string; category:string }
export interface PricingPackage extends BaseEntity { name:string; startingPrice:number; description:string; features:string[]; addons:string[]; displayPrice:boolean }
export interface Testimonial extends BaseEntity { coupleName:string; location:string; testimonial:string; rating:number; image:string }
export interface TeamMember extends BaseEntity { name:string; role:string; bio:string; image:string }
export interface Award extends BaseEntity { name:string; year:string; link:string }
export interface SocialPost extends BaseEntity { image:string; caption:string; link:string }
export type LeadStatus='New'|'Contacted'|'Follow-Up'|'Qualified'|'Booked'|'Not Interested'|'Closed';
export interface Enquiry extends BaseEntity { partner1:string; partner2:string; phone:string; email:string; date:string; city:string; venue:string; events:string; services:string[]; budget:string; source:string; message:string; status:LeadStatus; notes?:string; followUpDate?:string }
export interface MusicSettings { enabled:boolean; title:string; artist:string; audioPath:string; coverImage:string; defaultVolume:number; updatedAt:string }
export interface SiteSettings { studioName:string; phone:string; whatsapp:string; email:string; address:string; instagram:string; facebook:string; youtube:string; vimeo:string; footerText:string; workingHours:string; heroHeading:string; heroSubtitle:string; heroVideo:string; heroMobileVideo:string; pricingTeaser:string; finalCta:string; siteTitle:string; seoDescription:string }
export interface DataMap { stories:Story[]; portfolio:PortfolioAlbum[]; films:Film[]; pricing:PricingPackage[]; testimonials:Testimonial[]; team:TeamMember[]; awards:Award[]; social:SocialPost[]; enquiries:Enquiry[]; music:MusicSettings; settings:SiteSettings }
