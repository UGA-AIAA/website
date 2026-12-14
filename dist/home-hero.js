function homeHero(){return `<section class="hero aerospace-masthead action-masthead" aria-label="Aerospace at Georgia"><div class="action-photo-stage"><video class="hero-launch-video" muted playsinline preload="metadata" poster="/assets/photos/launch-poster.jpg" width="720" height="1280" aria-label="Rocket ignition and initial ascent, original uncropped launch footage"><source src="/assets/video/rocket-initial-launch.mp4" type="video/mp4"></video></div><div class="action-hero-copy"><p class="eyebrow">AIAA · UNIVERSITY OF GEORGIA</p><h1>Aerospace<br>at Georgia.</h1><p class="action-intro">We design, build and test rockets and aircraft at UGA.</p><div class="hero-actions">${button('/programs/','Find your team')}${button('/join/','Join AIAA','outline')}</div></div><div class="action-scene-caption"><span>Ignition & initial ascent</span><button class="launch-replay" type="button">Play launch <span aria-hidden="true">↗</span></button></div></section>`;}
if(typeof document!=='undefined'){
 const video=document.querySelector('.hero-launch-video'),replay=document.querySelector('.launch-replay');
 if(video&&replay){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  async function play(){try{await video.play();replay.textContent='Replay launch ↗'}catch{replay.textContent='Play launch ↗'}}
  replay.addEventListener('click',()=>{video.currentTime=0;play()});
  video.addEventListener('ended',()=>{replay.textContent='Replay launch ↗'});
  if(!reduced.matches)play();
  reduced.addEventListener('change',()=>{if(reduced.matches)video.pause()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
  if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{if(!e.isIntersecting)video.pause()}).observe(video);
 }
}
