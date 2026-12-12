const flightParts=[
 ['Nosecone','structures','The front of the airframe.',-90,'M130 79 Q130 45 150 14 Q170 45 170 79Z',14,52,47],
 ['Canards','canards','Forward control surfaces on the Church design.',-70,'M129 66L112 55V79L129 74M171 66L188 55V79L171 74',66,13,68],
 ['Payload','payload','Houses the flight experiment.',-55,'M130 79H170V115H130Z M141 89H159V106H141Z'],
 ['Parachute','recovery','Slows the vehicle for recovery.',-20,'M130 115H170V149H130Z M137 133Q150 115 163 133L150 140Z'],
 ['Avionics bay','embedded','Records flight data and manages onboard electronics.',19,'M130 149H170V184H130Z M137 160H163 M137 172H163'],
 ['Airbrakes','airbrakes','Add drag to control coast altitude.',55,'M130 184H170V218H130Z M130 198L111 182L130 188 M170 198L189 182L170 188'],
 ['Motor','propulsion','Produces thrust during ascent.',90,'M130 218H170V262L194 283H170V290H130V283H106L130 262Z M143 229H157V274H143Z']
];
// The homepage uses authentic team photography instead of a decorative launch illustration.
function launchFinish(){return '';}
function flightRocket(primary=false){
 const id=primary?'vehicle-anatomy':'rocket-explorer';
 return `<section class="section flight-explorer" id="${id}" aria-labelledby="${id}-title"><div class="flight-sticky"><div class="flight-intro"><p class="eyebrow">VEHICLE ANATOMY</p><h2 id="${id}-title">Inside an IREC rocket</h2><p>Scroll to separate the assemblies. Select a component to jump to its subteam.</p>${primary?'':'<a class="text-link" href="/teams/irec/">IREC teams and research</a>'}</div><div class="flight-graphic"><svg viewBox="0 -88 300 480" aria-label="Selectable rocket component schematic"><path class="flight-axis" d="M150 -78V381"/>${flightParts.map(([name,slug,desc,offset,d,y,h,labelY],i)=>`<g class="flight-part" data-piece="${i}" style="--separation:${offset}px"><a href="/teams/irec/#team-${slug}" aria-label="${name} — ${slug} team"><rect class="flight-hit" x="102" y="${y??(i===2?81:i===3?116:i===4?150:i===5?185:219)}" width="96" height="${h??(i===6?71:32)}"/><path class="flight-shell" d="${d}"/><path class="flight-leader" d="M${i%2?'173':'127'} ${labelY??[61,70,97,132,166,202,256][i]}h${i%2?'21':'-21'}"/><text x="${i%2?'198':'102'}" y="${(labelY??[61,70,97,132,166,202,256][i])+3}" text-anchor="${i%2?'start':'end'}">${name}</text></a></g>`).join('')}</svg><small>Concept schematic · arrangement varies by vehicle</small></div><ol class="flight-directory">${flightParts.map(([name,slug,desc],i)=>`<li><a data-piece-link="${i}" href="/teams/irec/#team-${slug}"><span class="flight-index">0${i+1}</span><span><strong>${name}</strong><small>${desc}</small></span><span aria-hidden="true">↗</span></a></li>`).join('')}</ol></div></section>`;
}
if(typeof document!=='undefined'){
 const media=matchMedia('(prefers-reduced-motion: reduce)'), noMotion=()=>media.matches||document.documentElement.classList.contains('no-motion');
 const propArt=document.querySelector('.propulsion-study');
 if(propArt&&'IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>propArt.classList.toggle('propulsion-in-view',entry.isIntersecting),{threshold:.2}).observe(propArt);
 }
 document.querySelectorAll('.homepage-sponsors').forEach(section=>{
  const ribbon=section.querySelector('.sponsor-ribbon'),button=section.querySelector('.ribbon-toggle');
  let visible=false,paused=false;
  function sync(){ribbon.classList.toggle('ribbon-playing',visible&&!paused&&!noMotion()&&!document.hidden);button.hidden=noMotion();button.textContent=paused?'Play sponsor logos':'Pause sponsor logos';button.setAttribute('aria-pressed',String(paused))}
  if(!ribbon||!button)return;
  button.onclick=()=>{paused=!paused;sync()};
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(ribbon);
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);sync();
 });
 document.querySelectorAll('.flight-explorer').forEach(section=>{
  const pieces=[...section.querySelectorAll('.flight-part')];let visible=false,frame=0;
  function update(){
   frame=0;
   const rail=section.getBoundingClientRect(),pin=section.querySelector('.flight-sticky'),top=parseFloat(getComputedStyle(pin).top)||0;
   const padding=parseFloat(getComputedStyle(section).paddingTop)||0;
   const travel=Math.max(1,rail.height-pin.offsetHeight-padding*2);
   const raw=Math.max(0,Math.min(1,(top-rail.top-padding)/travel));
   const t=Math.max(0,Math.min(1,(raw-.08)/.76));
   const p=noMotion()?1:t*t*(3-2*t);
   section.style.setProperty('--flight-progress',p.toFixed(3));
  }
  function queue(){if(visible&&!frame)frame=requestAnimationFrame(update)}
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;queue()}).observe(section);
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});media.addEventListener('change',queue);
  new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  section.querySelectorAll('[data-piece-link]').forEach(el=>{
   const g=pieces[Number(el.dataset.pieceLink)],link=g.querySelector('a');
   function highlight(on){g.classList.toggle('highlighted',on);el.classList.toggle('highlighted',on)}
   for(const target of [el,link]){
    for(const event of ['mouseenter','focus'])target.addEventListener(event,()=>highlight(true));
    for(const event of ['mouseleave','blur'])target.addEventListener(event,()=>highlight(false));
   }
  });
 });
 document.querySelectorAll('.flight-slideshow').forEach(gallery=>{
  const slides=[...gallery.querySelectorAll('figure')],bar=gallery.querySelector('.flight-slide-controls'),pause=bar.querySelector('[data-pause]'),status=bar.querySelector('output');let i=0,timer,visible=false,hover=false,focused=false,paused=false,lightbox=false;
  function arm(){clearTimeout(timer);if(visible&&!hover&&!focused&&!paused&&!lightbox&&!noMotion()&&!document.hidden)timer=setTimeout(()=>show(i+1),3000)}
  function show(n,manual=false){i=(n+slides.length)%slides.length;slides.forEach((s,j)=>s.hidden=j!==i);status.value=`${i+1} / ${slides.length}`;if(manual){const sr=bar.querySelector('.flight-manual-status');if(sr)sr.textContent=`Photo ${i+1} of ${slides.length}`;}arm()}
  bar.hidden=false;show(0);
  bar.querySelector('[data-prev]').onclick=()=>show(i-1,true);bar.querySelector('[data-next]').onclick=()=>show(i+1,true);
  pause.onclick=()=>{paused=!paused;pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-pressed',String(paused));arm()};
  document.addEventListener('uga-photo-open',e=>{if(gallery.contains(e.detail.trigger)){lightbox=true;arm();}});
  document.addEventListener('uga-photo-close',e=>{if(gallery.contains(e.detail.trigger)){lightbox=false;arm();}});
  gallery.addEventListener('mouseenter',()=>{hover=true;arm()});gallery.addEventListener('mouseleave',()=>{hover=false;arm()});
  gallery.addEventListener('focusin',()=>{focused=true;arm()});gallery.addEventListener('focusout',e=>{focused=gallery.contains(e.relatedTarget);arm()});
  function motion(){pause.disabled=noMotion();pause.textContent=noMotion()?'Playback off':paused?'Play':'Pause';arm()}
  media.addEventListener('change',motion);new MutationObserver(motion).observe(document.documentElement,{attributes:true,attributeFilter:['class']});motion();
  document.addEventListener('visibilitychange',arm);new IntersectionObserver(es=>{visible=es[0].isIntersecting;arm()},{threshold:.2}).observe(gallery);
 });
}
