/* Small, first-party enhancements; no animation library or continuous render loop. */
if(typeof document!=='undefined'){
 document.querySelectorAll('[data-argos-view]').forEach(stage=>{
  const button=stage.querySelector('[data-argos-rotate]'),canvas=stage.querySelector('.capstone-cad-stage'),poster=canvas.querySelector('img');let viewer=null,capable=false;
  try{const gl=document.createElement('canvas').getContext('webgl2');capable=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext();}catch{}
  button.hidden=!capable;
  button.addEventListener('click',async()=>{
   if(viewer){viewer.remove();viewer=null;poster.hidden=false;button.textContent='Rotate in 3D';return;}
   button.disabled=true;
   try{await import('/assets/vendor/model-viewer.min.js');viewer=document.createElement('model-viewer');viewer.setAttribute('src','/assets/models/argos.glb');viewer.setAttribute('camera-controls','');viewer.setAttribute('touch-action','pan-y');viewer.setAttribute('alt','ARGOS gyroscope CAD assembly');viewer.setAttribute('interaction-prompt','none');viewer.addEventListener('load',()=>{poster.hidden=true;button.textContent='View CAD image';button.disabled=false;},{once:true});viewer.addEventListener('error',()=>{viewer?.remove();viewer=null;poster.hidden=false;button.textContent='Rotate in 3D';button.disabled=false;},{once:true});canvas.append(viewer);}catch{viewer?.remove();viewer=null;poster.hidden=false;button.disabled=false;}
  });
 });
 document.querySelectorAll('.instagram-story .social-embed').forEach(box=>{
  const frame=box.querySelector('iframe');if(!frame)return;
  function fit(){const available=box.clientWidth;if(!available)return;const scale=Math.min(1,available/504);frame.style.transform='scale('+scale+')';box.style.height=Math.ceil(900*scale)+'px'}
  if('ResizeObserver'in window)new ResizeObserver(fit).observe(box);else addEventListener('resize',fit,{passive:true});frame.addEventListener('load',fit);fit();
 });
}
