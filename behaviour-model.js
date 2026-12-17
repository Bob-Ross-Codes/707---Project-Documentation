(() => {
  'use strict';
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
  function modelFor(value){
    const parsed=Number(value);
    const score=Math.round(clamp(Number.isFinite(parsed)?parsed:0,-5,3)*100)/100;
    const profile=score<0?'hare':score>0?'turtle':'boundary';
    const waitSeconds=profile==='hare'?Math.round(15-5*score):profile==='turtle'?0:null;
    return {score,profile,waitSeconds};
  }
  function previewFor(value,elapsed=0,inside=false){
    const model=modelFor(value);
    const spent=inside?Math.max(0,Number(elapsed)||0):0;
    const remaining=model.waitSeconds===null?null:Math.max(0,model.waitSeconds-spent);
    const detailed=model.profile==='turtle'||(model.profile==='hare'&&inside&&remaining===0);
    const progress=model.profile==='turtle'?1:model.profile==='hare'?clamp(spent/model.waitSeconds,0,1):0;
    return {...model,elapsed:spent,remaining,detailed,progress};
  }
  window.P707BehaviourModel={modelFor,previewFor};
})();
