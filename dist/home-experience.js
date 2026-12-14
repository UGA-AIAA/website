/* Small, first-party enhancements; no animation library or continuous render loop. */
if(typeof document!=='undefined'){
 const home=document.querySelector('.aerospace-masthead');
 if(home){
  const sections=[['coverage','Coverage'],['find-a-team','Teams & projects'],['home-pictures','In pictures']];
  const gallery=document.querySelector('.flight-slideshow');if(gallery)gallery.id='home-pictures';
  const rail=document.createElement('nav');rail.className='home-chapters';rail.setAttribute('aria-label','Explore the homepage');
  sections.forEach(([id,label],i)=>{const a=document.createElement('a');a.href='#'+id;a.innerHTML='<span>0'+(i+1)+'</span>'+label;rail.append(a)});
  home.after(rail);
  const line=document.createElement('div');line.className='home-reading-progress';line.setAttribute('aria-hidden','true');document.body.append(line);
  const links=[...rail.querySelectorAll('a')];let queued=false;
  function update(){queued=false;const max=document.documentElement.scrollHeight-innerHeight;line.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,max)))+')';let active=-1;sections.forEach(([id],i)=>{if(document.getElementById(id)?.getBoundingClientRect().top<210)active=i});links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});update();
 }
 document.querySelectorAll('.instagram-story .social-embed').forEach(box=>{
  const frame=box.querySelector('iframe');if(!frame)return;
  function fit(){const available=box.clientWidth;if(!available)return;const width=Math.max(326,available),scale=Math.min(1,available/width),height=Math.ceil(width*1.25+420);frame.style.width=width+'px';frame.style.height=height+'px';frame.style.transform='scale('+scale+')';box.style.height=Math.ceil(height*scale)+'px'}
  if('ResizeObserver'in window)new ResizeObserver(fit).observe(box);else addEventListener('resize',fit,{passive:true});frame.addEventListener('load',fit);fit();
 });
}
