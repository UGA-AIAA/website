/* Small, readable enhancements to an otherwise static presentation. */
(()=>{
 const groups=[...document.querySelectorAll('.nav-group')];
 groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)groups.filter(x=>x!==g).forEach(x=>x.open=false)}));
 document.addEventListener('click',e=>{if(!e.target.closest('#navigation'))groups.forEach(g=>g.open=false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=groups.find(g=>g.open&&g.contains(document.activeElement));groups.forEach(g=>g.open=false);if(active)active.querySelector('summary').focus();}});
 const track=document.querySelector('.events-introduction .photo-filmstrip');
 if(track){
  const controls=document.createElement('div');controls.className='filmstrip-controls';controls.innerHTML='<button type="button" data-prev>Previous</button><button type="button" data-pause aria-pressed="false">Pause photos</button><button type="button" data-next>Next</button>';
  track.after(controls);let paused=false,hover=false,focused=false,visible=false,lightbox=false,timer;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const off=()=>reduced.matches||document.documentElement.classList.contains('no-motion');
  function advance(dir){
   const distance=(track.querySelector('figure')?.getBoundingClientRect().width||350)+20;
   const max=track.scrollWidth-track.clientWidth;
   let x=track.scrollLeft+dir*distance;
   if(x>max-5)x=0;if(x<0)x=max;
   track.scrollTo({left:x,behavior:off()?'instant':'smooth'});
  }
  function arm(){clearTimeout(timer);if(visible&&!paused&&!hover&&!focused&&!lightbox&&!document.hidden&&!off())timer=setTimeout(()=>{advance(1);arm()},5500);}
  const pause=controls.querySelector('[data-pause]');
  function setPaused(next){paused=next;pause.textContent=paused?'Play photos':'Pause photos';pause.setAttribute('aria-pressed',String(paused));arm();}
  controls.querySelector('[data-prev]').onclick=()=>{advance(-1);arm()};
  controls.querySelector('[data-next]').onclick=()=>{advance(1);arm()};
  pause.onclick=()=>setPaused(!paused);
  document.addEventListener('uga-photo-open',e=>{if(track.contains(e.detail.trigger)){lightbox=true;arm();}});
  document.addEventListener('uga-photo-close',e=>{if(track.contains(e.detail.trigger)){lightbox=false;arm();}});
  track.addEventListener('mouseenter',()=>{hover=true;arm()});
  track.addEventListener('mouseleave',()=>{hover=false;arm()});
  track.addEventListener('focusin',()=>{focused=true;arm()});
  track.addEventListener('focusout',e=>{focused=track.contains(e.relatedTarget);arm()});
  track.addEventListener('pointerdown',()=>setPaused(true));
  if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;arm()},{threshold:.15}).observe(track);
  reduced.addEventListener('change',arm);
  document.addEventListener('visibilitychange',arm);
  new MutationObserver(arm).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 }
})();
