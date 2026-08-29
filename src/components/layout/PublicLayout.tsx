import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Outlet,useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MusicPlayer } from '../music/MusicPlayer';

export function PublicLayout(){
 const location=useLocation();

 useEffect(()=>{
  // Client-side routing preserves the previous document scroll position.
  // A tall homepage could therefore leave a shorter destination below its content.
  window.scrollTo({top:0,left:0,behavior:'auto'});
 },[location.pathname]);

 return <>
  <Header/>
  <main>
   <motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.28}}>
    <Outlet/>
   </motion.div>
  </main>
  <Footer/>
  <MusicPlayer/>
 </>;
}
