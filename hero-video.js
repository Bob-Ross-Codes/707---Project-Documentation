(() => {
  const video=document.querySelector('#hero-video');
  const toggle=document.querySelector('#hero-video-toggle');
  if(!video||!toggle)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true,userPaused=motion.matches;
  video.muted=true;
  toggle.hidden=false;
  function label(){toggle.textContent=video.paused?'Play background video':'Pause background video'}
  function sync(){
    if(userPaused||!visible||document.hidden){video.pause();label();return}
    video.play().then(label).catch(label);
  }
  toggle.addEventListener('click',()=>{
    userPaused=!video.paused;
    sync();
  });
  video.addEventListener('play',label);
  video.addEventListener('pause',label);
  video.addEventListener('error',()=>{toggle.hidden=true});
  motion.addEventListener('change',()=>{userPaused=motion.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(video);
  window.addEventListener('pagehide',()=>video.pause());
  window.addEventListener('pageshow',sync);
  sync();
})();
