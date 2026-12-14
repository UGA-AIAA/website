/* Small, readable enhancements to an otherwise static presentation. */
(()=>{
 const groups=[...document.querySelectorAll('.nav-group')];
 groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)groups.filter(x=>x!==g).forEach(x=>x.open=false)}));
 document.addEventListener('click',e=>{if(!e.target.closest('#navigation'))groups.forEach(g=>g.open=false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=groups.find(g=>g.open&&g.contains(document.activeElement));groups.forEach(g=>g.open=false);if(active)active.querySelector('summary').focus();}});
 const track=document.querySelector('.events-introduction .photo-filmstrip');
 if(track){
  const controls=document.createElement('div');controls.className='filmstrip-controls';controls.innerHTML='<button type="button" data-prev>Previous</button><button type="button" data-pause aria-pressed="false">Pause photos</button><button type="button" data-next>Next</button>';
  track.after(controls);
  const originals=[...track.children];
  const copies=originals.map(card=>{const copy=card.cloneNode(true);copy.classList.add('event-photo-copy');copy.setAttribute('aria-hidden','true');copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));copy.querySelectorAll('a').forEach((link,i)=>{link.tabIndex=-1;link.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();card.querySelectorAll('a')[i].click();});});track.append(copy);return copy;});
  let paused=false,hover=false,focused=false,visible=false,lightbox=false,frame=0,lastTime=0,loopWidth=0,position=track.scrollLeft;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const off=()=>reduced.matches||document.documentElement.classList.contains('no-motion');
  const pause=controls.querySelector('[data-pause]');
  function measure(){loopWidth=copies[0].offsetLeft-originals[0].offsetLeft;position=track.scrollLeft;}
  function playing(){return visible&&!paused&&!hover&&!focused&&!lightbox&&!document.hidden&&!off();}
  function tick(time){frame=0;if(!playing())return;if(lastTime&&loopWidth){position=(position+Math.min(time-lastTime,64)*.035)%loopWidth;track.scrollLeft=position;}lastTime=time;frame=requestAnimationFrame(tick);}
  function arm(){cancelAnimationFrame(frame);frame=0;lastTime=0;position=track.scrollLeft;if(playing())frame=requestAnimationFrame(tick);}
  function setPaused(next){paused=next;pause.textContent=paused?'Play photos':'Pause photos';pause.setAttribute('aria-pressed',String(paused));arm();}
  function advance(dir){
   setPaused(true);
   const distance=originals[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(track).columnGap)||0);
   const limit=off()?track.scrollWidth-track.clientWidth:loopWidth;
   let x=track.scrollLeft+dir*distance;
   if(x>=limit)x=0;if(x<0)x=Math.max(0,limit-distance);
   track.scrollTo({left:x,behavior:off()?'instant':'smooth'});
  }
  controls.querySelector('[data-prev]').onclick=()=>advance(-1);
  controls.querySelector('[data-next]').onclick=()=>advance(1);
  pause.onclick=()=>setPaused(!paused);
  document.addEventListener('uga-photo-open',e=>{if(track.contains(e.detail.trigger)){lightbox=true;arm();}});
  document.addEventListener('uga-photo-close',e=>{if(track.contains(e.detail.trigger)){lightbox=false;arm();}});
  track.addEventListener('mouseenter',()=>{hover=true;arm()});
  track.addEventListener('mouseleave',()=>{hover=false;arm()});
  track.addEventListener('focusin',()=>{focused=true;arm()});
  track.addEventListener('focusout',e=>{focused=track.contains(e.relatedTarget);arm()});
  track.addEventListener('pointerdown',()=>setPaused(true));
  track.addEventListener('wheel',()=>setPaused(true),{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;arm();},{threshold:.15}).observe(track);
  else visible=true;
  reduced.addEventListener('change',()=>{measure();arm()});
  document.addEventListener('visibilitychange',arm);
  new MutationObserver(()=>{measure();arm()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new ResizeObserver(()=>{measure();arm()}).observe(track);
  measure();arm();
 }
})();
