(() => {
 const art=document.getElementById('ironova-model');
 if(!art||typeof window.__startHero2!=='function')return;
 let paused=false;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 try{
  window.__startHero2(art);
  const setPaused=value=>{paused=value;window.dispatchEvent(new CustomEvent('intro-video-active',{detail:paused}));};
  const freezeWhenReady=()=>{
   const freeze=()=>{const canvas=art.querySelector('canvas');if(!canvas||canvas.style.opacity!=='1')return false;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(motion.matches)setPaused(true);}));return true;};
   if(freeze())return;
   const observer=new MutationObserver(()=>{if(freeze())observer.disconnect();});
   observer.observe(art,{subtree:true,attributes:true,attributeFilter:['style'],childList:true});
  };
  if(motion.matches)freezeWhenReady();
  motion.addEventListener('change',()=>{if(motion.matches)freezeWhenReady();else setPaused(false);});
 }catch(error){console.error('Ironova scene:',error);}
})();