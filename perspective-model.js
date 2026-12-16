/* The window stays at z=0. The viewer is in front; the room is behind it. */
(() => {
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  function project([x,y,z],eye,width,height){
    const scale=eye.distance/(eye.distance+z);
    return {x:width/2+(eye.x+(x-eye.x)*scale)*height/2,y:height/2-(eye.y+(y-eye.y)*scale)*height/2};
  }
  function pointerView(x,y){return {x:clamp(x,-1,1)*1.15,y:clamp(y,-1,1)*.7,distance:2.8}}
  function faceView(face,origin){
    return {x:clamp((origin.x-face.x)*4,-1.15,1.15),y:clamp((origin.y-face.y)*3,-.7,.7),distance:clamp(2.8*origin.span/Math.max(.02,face.span),1.8,4.8)};
  }
  function scene(aspect){
    const a=aspect*1.04,back=7,room=[],objects=[],grid=[];
    const quad=(points,fill)=>({points,fill});
    room.push(quad([[-a,1,back],[a,1,back],[a,-1,back],[-a,-1,back]],'#a9bccb'));
    room.push(quad([[-a,1,0],[-a,1,back],[-a,-1,back],[-a,-1,0]],'#365572'));
    room.push(quad([[a,1,back],[a,1,0],[a,-1,0],[a,-1,back]],'#466984'));
    room.push(quad([[-a,1,0],[a,1,0],[a,1,back],[-a,1,back]],'#68849a'));
    room.push(quad([[-a,-1,0],[-a,-1,back],[a,-1,back],[a,-1,0]],'#d2d7d4'));
    room.push(quad([[-a*.55,.72,6.98],[a*.55,.72,6.98],[a*.55,-.7,6.98],[-a*.55,-.7,6.98]],'#243b5a'));
    for(let z=0;z<=7;z+=.7)grid.push([[-a,-.995,z],[a,-.995,z]]);
    for(let x=-a;x<=a;x+=.5)grid.push([[x,-.995,0],[x,-.995,7]]);
    function box(x,z,w,d,h){
      const l=x-w/2,r=x+w/2,f=z-d/2,b=z+d/2,top=-1+h;
      objects.push(quad([[l,top,f],[r,top,f],[r,-1,f],[l,-1,f]],'#f3f1e7'));
      objects.push(quad([[l,top,b],[l,top,f],[l,-1,f],[l,-1,b]],'#91a9ba'));
      objects.push(quad([[r,top,f],[r,top,b],[r,-1,b],[r,-1,f]],'#bdcbd3'));
      objects.push(quad([[l,top,b],[r,top,b],[r,top,f],[l,top,f]],'#faf8f0'));
    }
    box(-a*.54,1.9,.26,.38,1.65);
    box(a*.54,2.4,.26,.38,1.65);
    box(0,3.8,.85,.75,.47);
    const tip=[0,.47,3.8],base=[[0,-.52,3.32],[.48,-.52,3.8],[0,-.52,4.28],[-.48,-.52,3.8]];
    ['#6488a5','#afc6d6','#e4e9e4','#4c7190'].forEach((fill,i)=>objects.push(quad([tip,base[i],base[(i+1)%4]],fill)));
    objects.sort((a,b)=>b.points.reduce((n,p)=>n+p[2],0)/b.points.length-a.points.reduce((n,p)=>n+p[2],0)/a.points.length);
    return {room,grid,objects};
  }
  window.P707Perspective={project,pointerView,faceView,scene};
})();
