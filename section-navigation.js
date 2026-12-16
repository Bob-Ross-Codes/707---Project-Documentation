(() => {
  'use strict';
  const indicator=document.querySelector('#section-indicator');
  const number=document.querySelector('#current-section-number');
  const name=document.querySelector('#current-section-name');
  const sections=[...document.querySelectorAll('main > section[id]')];
  if(!indicator||!sections.length)return;

  const labels={
    top:['P707','Front page'],
    contents:['INDEX','Contents'],
    introduction:['01','Introduction'],
    why:['02','Motivation'],
    about:['03','About the project'],
    problem:['04','Problem definition'],
    requirements:['05','Requirements'],
    design:['06','System design'],
    results:['07','Results'],
    showcase:['08','Showcase'],
    video:['09','Demo video']
  };
  let currentId='',pendingFrame=0;
  // Keep the square mounted so CSS can animate it when chapter 01 is reached.
  indicator.hidden=false;
  indicator.setAttribute('aria-hidden','true');
  function update(){
    pendingFrame=0;
    // Follow the reading position, including chapters taller than the viewport.
    const readingLine=Math.min(window.innerHeight*.3,240);
    let active=sections[0];
    for(const section of sections){
      if(section.getBoundingClientRect().top>readingLine)break;
      active=section;
    }
    if(active.id===currentId)return;
    currentId=active.id;
    const visible=currentId!=='top'&&currentId!=='contents';
    indicator.classList.toggle('is-visible',visible);
    indicator.setAttribute('aria-hidden',String(!visible));
    if(!visible)return;
    const [chapter,title]=labels[currentId]||['',active.id.replaceAll('-',' ')];
    number.textContent=chapter;
    name.textContent=title;
    indicator.dataset.section=currentId;
    indicator.setAttribute('aria-label',`Current section: ${title}`);
  }
  function scheduleUpdate(){
    if(!pendingFrame)pendingFrame=requestAnimationFrame(update);
  }
  window.addEventListener('scroll',scheduleUpdate,{passive:true});
  window.addEventListener('resize',scheduleUpdate);
  window.addEventListener('hashchange',scheduleUpdate);
  window.addEventListener('pageshow',scheduleUpdate);
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(scheduleUpdate);
    sections.forEach(section=>observer.observe(section));
  }
  document.fonts?.ready.then(scheduleUpdate);
  update();
})();
