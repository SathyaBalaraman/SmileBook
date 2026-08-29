import type { DataMap } from '../types';
const now='2026-01-01T10:00:00.000Z';
const base={createdAt:now,updatedAt:now,published:true};
const hero='/media/images/hero-wedding.png', bride='/media/images/bride-portrait.png', goa='/media/images/goa-blue-hour.png', filmPoster='/media/posters/jasmine-film.png';
export const seed:DataMap={
 stories:[
  {...base,id:'s1',slug:'aarav-meera',title:'The Light Between Us',coupleNames:'Aarav & Meera',date:'2026-02-14',venue:'The Leela Palace',city:'Chennai',category:'Wedding',excerpt:'A celebration held in honeyed light, jasmine and happy tears.',description:'Some days arrive softly and stay forever. Aarav and Meera’s celebration unfolded through quiet glances, family rituals and a courtyard washed in evening gold.',coverImage:hero,galleryImages:[hero,bride,filmPoster,goa],featured:true},
  {...base,id:'s2',slug:'arjun-nila',title:'Salt, Wind & Forever',coupleNames:'Arjun & Nila',date:'2026-01-22',venue:'InterContinental',city:'Mahabalipuram',category:'Destination',excerpt:'An intimate coast-side promise with the sea as witness.',description:'A story shaped by salt air and unhurried moments.',coverImage:goa,galleryImages:[goa,hero,filmPoster],featured:true},
  {...base,id:'s3',slug:'karthik-ananya',title:'A Quiet Kind of Joy',coupleNames:'Karthik & Ananya',date:'2025-12-18',venue:'ECR House',city:'Chennai',category:'Traditional',excerpt:'Ruby silk, old songs and a room full of history.',description:'A traditional ceremony photographed with a modern editorial eye.',coverImage:bride,galleryImages:[bride,filmPoster,hero],featured:true},
  {...base,id:'s4',slug:'rahul-diya',title:'After The Blue Hour',coupleNames:'Rahul & Diya',date:'2025-11-09',venue:'Alila Diwa',city:'Goa',category:'Reception',excerpt:'A windswept evening at the edge of the Arabian Sea.',description:'Their reception began as the day faded into blue.',coverImage:filmPoster,galleryImages:[filmPoster,goa,bride],featured:false}
 ],
 portfolio:[
  {...base,id:'p1',slug:'timeless-weddings',title:'Timeless Weddings',category:'Weddings',location:'South India',description:'Ritual, texture and all the beautiful in-between.',coverImage:hero,images:[hero,bride,filmPoster,goa],featured:true},
  {...base,id:'p2',slug:'coastal-vows',title:'Coastal Vows',category:'Destinations',location:'Goa & Mahabalipuram',description:'Stories shaped by wind, water and open skies.',coverImage:goa,images:[goa,hero,filmPoster],featured:true},
  {...base,id:'p3',slug:'portraits-in-silk',title:'Portraits in Silk',category:'Portraits',location:'Chennai',description:'Quiet portraits with a painterly sense of light.',coverImage:bride,images:[bride,hero,filmPoster],featured:true},
  {...base,id:'p4',slug:'evening-celebrations',title:'Evening Celebrations',category:'Celebrations',location:'India',description:'Candlelight, music and unguarded joy.',coverImage:filmPoster,images:[filmPoster,goa,hero],featured:false}
 ],
 films:[
  {...base,id:'f1',title:'A Thousand Little Moments',couple:'Aarav & Meera',location:'Chennai',duration:'06:42',poster:filmPoster,provider:'youtube',videoUrl:'https://www.youtube.com/watch?v=ScMzIvxBSi4',category:'Wedding Films',featured:true},
  {...base,id:'f2',title:'To The Edge of Evening',couple:'Rahul & Diya',location:'Goa',duration:'03:18',poster:goa,provider:'vimeo',videoUrl:'https://vimeo.com/76979871',category:'Destination',featured:true},
  {...base,id:'f3',title:'The First Look',couple:'Karthik & Ananya',location:'ECR',duration:'01:12',poster:bride,provider:'youtube',videoUrl:'https://www.youtube.com/watch?v=ScMzIvxBSi4',category:'Teasers',featured:false}
 ],
 pricing:[
  {...base,id:'pr1',name:'Essential',startingPrice:75000,description:'For intimate celebrations, thoughtfully documented.',features:['8 hours of photography','Two photographers','Curated digital gallery'],addons:['Fine-art album'],displayPrice:true},
  {...base,id:'pr2',name:'Signature',startingPrice:125000,description:'Our complete photography experience.',features:['Full-day photography','Candid + traditional team','Premium album','Private gallery'],addons:['Drone coverage','Same-day edit'],displayPrice:true,featured:true},
  {...base,id:'pr3',name:'Editorial',startingPrice:175000,description:'Photography and cinema with a fashion-led sensibility.',features:['Photography & cinematography','Creative direction','Highlight film','Premium album'],addons:['Pre-wedding session'],displayPrice:true},
  {...base,id:'pr4',name:'Destination',startingPrice:250000,description:'For stories that take us somewhere beautiful.',features:['Multi-day coverage','Photography & films','Travel planning','Online gallery'],addons:['Rehearsal dinner'],displayPrice:true}
 ],
 testimonials:[{...base,id:'t1',coupleName:'Arjun & Nila',location:'Mahabalipuram',testimonial:'They never asked us to perform for the camera. They simply found the beauty that was already there.',rating:5,image:goa,featured:true}],
 team:[{...base,id:'tm1',name:'Dev Raman',role:'Founder & Visual Director',bio:'A patient observer drawn to honest emotion, architecture and the poetry of natural light.',image:bride,featured:true},{...base,id:'tm2',name:'Maya Krishnan',role:'Lead Filmmaker',bio:'Maya makes films that feel like memory—textured, musical and deeply personal.',image:filmPoster}],
 awards:[{...base,id:'a1',name:'VOGUE WEDDINGS',year:'2025',link:'#',featured:true},{...base,id:'a2',name:'BRIDES INDIA',year:'2025',link:'#',featured:true},{...base,id:'a3',name:'THE WED BOOK',year:'2024',link:'#'}],
 social:[hero,bride,goa,filmPoster,bride,hero].map((image,i)=>({...base,id:`so${i}`,image,caption:'A frame from the Smilebook journal.',link:'#',order:i})),
 enquiries:[{...base,id:'e1',partner1:'Rhea',partner2:'Aditya',phone:'+91 98765 43210',email:'rhea@example.com',date:'2026-11-18',city:'Chennai',venue:'ITC Grand Chola',events:'3',services:['Photography','Cinematography'],budget:'₹2–3 lakh',source:'Instagram',message:'We love the quiet editorial style.',status:'New'}],
 music:{enabled:false,title:'Your Story',artist:'Smilebook Sessions',audioPath:'',coverImage:filmPoster,defaultVolume:.45,updatedAt:now},
 settings:{studioName:'SMILEBOOK',phone:'+91 98765 43210',whatsapp:'+91 98765 43210',email:'hello@smilebook.studio',address:'Chennai, Tamil Nadu, India',instagram:'https://instagram.com',facebook:'https://facebook.com',youtube:'https://youtube.com',vimeo:'https://vimeo.com',footerText:'Photography & Films for stories that stay with you.',workingHours:'Monday–Saturday, 10:00–18:00',heroHeading:'Stories That Stay With You.',heroSubtitle:'Honest photographs and cinematic films, created for the moments you’ll want to return to.',heroVideo:'',heroMobileVideo:'',pricingTeaser:'75000',finalCta:'Your story deserves to be remembered beautifully.',siteTitle:'Smilebook — Photography & Films',seoDescription:'Editorial wedding photography and cinematic films in Chennai and destinations worldwide.'}
};
