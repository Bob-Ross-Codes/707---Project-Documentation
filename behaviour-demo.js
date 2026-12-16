(() => {
  'use strict';
  const section=document.querySelector('#behaviour-points');
  if(!section||!window.P707BehaviourModel)return;
  const {previewFor}=window.P707BehaviourModel;
  const slider=section.querySelector('#visitor-score');
  const number=section.querySelector('#visitor-score-value');
  const profile=section.querySelector('#visitor-profile');
  const wait=section.querySelector('#visitor-wait');
  const clock=section.querySelector('#ip-countdown');
  const progress=section.querySelector('#ip-wait-progress');
  const title=section.querySelector('#ip-preview-title');
  const explanation=section.querySelector('#ip-preview-description');
  const feedback=section.querySelector('#points-feedback');
  const enter=section.querySelector('#ip-enter');
  const reset=section.querySelector('#ip-reset');
  const progressText=section.querySelector('#ip-progress-text');
  let inside=false,startedAt=0,ticker=0;
  const write=(element,text)=>{if(element.textContent!==text)element.textContent=text};
  const scoreText=score=>score>0?`+${score}`:score<0?`−${Math.abs(score)}`:'0';
  const clockText=seconds=>{
    const total=Math.ceil(Math.max(0,seconds));
    return `${String(Math.floor(total/60)).padStart(2,'0')}:${String(total%60).padStart(2,'0')}`;
  };
  function render(){
    const elapsed=inside?(performance.now()-startedAt)/1000:0;
    const view=previewFor(slider.value,elapsed,inside);
    section.dataset.profile=view.profile;
    section.dataset.information=view.detailed?'detailed':'concise';
    write(number,scoreText(view.score));
    write(profile,view.profile==='hare'?'Hare':view.profile==='turtle'?'Turtle':'Boundary');
    write(wait,view.waitSeconds===null?'Choose a side':view.waitSeconds===0?'Immediate':`${view.waitSeconds} seconds`);
    slider.setAttribute('aria-valuetext',`${scoreText(view.score)} points, ${profile.textContent}${view.waitSeconds===null?'':`, detailed information ${view.waitSeconds===0?'immediately':`after ${view.waitSeconds} seconds`}`}`);
    write(clock,view.remaining===null?'—':clockText(view.remaining));
    clock.setAttribute('aria-label',view.remaining===null?'At the classification boundary':view.detailed?'Detailed information available':`${Math.ceil(view.remaining)} seconds until detailed information`);
    progress.value=view.progress;
    write(title,view.detailed?'Detailed information':view.profile==='boundary'?'Classification boundary':'Concise information');
    if(view.profile==='boundary'){
      write(explanation,'Zero is the boundary between the two profiles. Move the slider to a negative or positive score to explore the adaptation.');
      write(feedback,'Zero is shown as the classification boundary.');
      write(progressText,'Choose a Hare or Turtle score to preview the IP.');
    }else if(view.profile==='turtle'){
      write(explanation,'A Turtle sees the detailed version immediately. There is no waiting time to reveal the additional information.');
      write(feedback,'Positive score: Turtle. Detailed information is available immediately.');
      write(progressText,'No waiting time required.');
    }else if(view.detailed){
      write(explanation,'The wait is complete, so this IP now shows the detailed version. The selected score is still negative: the visitor remains classified as a Hare.');
      write(feedback,'Detailed information unlocked for this IP. Classification remains Hare.');
      write(progressText,`Required wait completed: ${view.waitSeconds} seconds.`);
    }else{
      write(explanation,'A Hare starts with the concise version. Remaining at this IP for the required time reveals the detailed version.');
      write(feedback,inside?'Waiting at the IP. You can still change the score and its required wait.':'Negative score: Hare. Enter the IP to start the wait.');
      write(progressText,inside?`${Math.floor(view.elapsed)} of ${view.waitSeconds} seconds spent at this IP.`:`Ready to enter. Required wait: ${view.waitSeconds} seconds.`);
    }
    write(enter,inside?'Leave interest point':'Enter interest point');
    enter.disabled=view.profile==='boundary'&&!inside;
    const shouldTick=inside&&view.profile==='hare'&&!view.detailed;
    if(shouldTick&&!ticker)ticker=setInterval(render,100);
    else if(!shouldTick&&ticker){clearInterval(ticker);ticker=0}
    return view;
  }
  function resetVisit(){inside=false;startedAt=0;render()}
  function changeScore(){
    render();
  }
  slider.addEventListener('input',changeScore);
  enter.addEventListener('click',()=>{
    if(inside)resetVisit();
    else{inside=true;startedAt=performance.now();render()}
  });
  reset.addEventListener('click',resetVisit);
  section.querySelectorAll('[data-score-preset]').forEach(button=>{
    button.addEventListener('click',()=>{slider.value=button.dataset.scorePreset;changeScore()});
  });
  window.addEventListener('pagehide',()=>{
    if(ticker){clearInterval(ticker);ticker=0}
    inside=false;startedAt=0;
  });
  window.addEventListener('pageshow',render);
  slider.disabled=false;reset.disabled=false;render();
})();
