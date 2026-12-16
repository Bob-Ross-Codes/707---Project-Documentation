(() => {
  'use strict';
  const section=document.querySelector('#head-coupled-perspective');
  const model=window.P707Perspective;
  if(!section||!model)return;
  const viewport=document.querySelector('#perspective-viewport'),canvas=document.querySelector('#perspective-canvas');
  const context=canvas.getContext('2d');
  if(!context)return;
  const demo=document.querySelector('#perspective-demo'),photos=document.querySelector('#perspective-photos');
  const views=[...section.querySelectorAll('[data-perspective-view]')];
  const camera=document.querySelector('#perspective-camera'),centre=document.querySelector('#perspective-centre');
  const status=document.querySelector('#perspective-status'),video=document.querySelector('#perspective-video');
  const photoButtons=[...section.querySelectorAll('[data-perspective-photo]')];
  const photo=document.querySelector('#perspective-photo'),photoLink=document.querySelector('#perspective-photo-link'),photoCaption=document.querySelector('#perspective-photo-caption');
  const photoData={
    '4000':{src:'assets/images/installation-4000-bce.png',width:1362,height:876,alt:'A visitor exploring the projected 4000 BCE woodland environment in the real installation.',caption:'4000 BCE / A visitor exploring the projected environment.'},
    '1130':{src:'assets/images/interest-point-1130.png',width:977,height:771,alt:'A visitor at an Interest Point in the projected 1130 town environment.',caption:'1130 / Reading an Interest Point in the early town.'},
    '1620':{src:'assets/images/interest-point-1620.png',width:846,height:847,alt:'A visitor reading an information panel in the projected 1620 streetscape.',caption:'1620 / Adaptive information in the city streets.'}
  };
  const mouseMessage='Mouse control. Move across the window to change your viewpoint.';
  let visible=true,view='demo',frame=0,lastFrame=0,width=1,height=1,geometry;
  let pointer={x:0,y:0,distance:2.8},target={...pointer},eye={...pointer};
  let stream=null,tracker=null,requestId=0,starting=false,origin=null,lastFaceAt=0,lastVideoTime=-1,lastDetect=0;
  const setStatus=text=>{if(status.textContent!==text)status.textContent=text};
  function polygon(points,fill){
    context.beginPath();
    points.forEach((point,i)=>{const p=model.project(point,eye,width,height);if(i)context.lineTo(p.x,p.y);else context.moveTo(p.x,p.y)});
    context.closePath();context.fillStyle=fill;context.fill();context.strokeStyle='#243b5a50';context.lineWidth=1;context.stroke();
  }
  function draw(){
    context.fillStyle='#172c46';context.fillRect(0,0,width,height);
    geometry.room.forEach(face=>polygon(face.points,face.fill));
    context.lineWidth=.8;context.strokeStyle='#6d879985';
    geometry.grid.forEach(line=>{
      const a=model.project(line[0],eye,width,height),b=model.project(line[1],eye,width,height);
      context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);context.stroke();
    });
    geometry.objects.forEach(face=>polygon(face.points,face.fill));
    // The physical screen boundary stays still while the room moves behind it.
    context.strokeStyle='#f3f1e7';context.lineWidth=3;context.strokeRect(12,12,width-24,height-24);
  }
  function resize(){
    const bounds=viewport.getBoundingClientRect();
    if(!bounds.width||!bounds.height)return;
    width=bounds.width;height=bounds.height;
    const ratio=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    context.setTransform(ratio,0,0,ratio,0,0);geometry=model.scene(width/height);draw();
  }
  function stopCamera(message=mouseMessage){
    requestId++;starting=false;
    if(stream)stream.getTracks().forEach(track=>track.stop());
    stream=null;video.pause();video.srcObject=null;
    if(tracker)tracker.close();tracker=null;origin=null;lastFaceAt=0;lastVideoTime=-1;lastDetect=0;
    camera.textContent='Enable webcam';camera.setAttribute('aria-pressed','false');
    target={...pointer};setStatus(message);wake();
  }
  function trackHead(now){
    if(!tracker||!stream||video.readyState<2||now-lastDetect<80||video.currentTime===lastVideoTime)return;
    lastDetect=now;lastVideoTime=video.currentTime;
    try{
      const landmarks=tracker.detectForVideo(video,now).faceLandmarks[0];
      if(landmarks){
        const left=landmarks[33],right=landmarks[263];
        const face={x:(left.x+right.x)/2,y:(left.y+right.y)/2,span:Math.hypot(left.x-right.x,left.y-right.y)};
        if(!origin)origin=face;
        target=model.faceView(face,origin);lastFaceAt=now;
        setStatus('Head tracking is on. Move sideways, up or down; lean closer to the window.');
      }else if(now-lastFaceAt>1200){
        target={...pointer};setStatus('No face found. Mouse control is available while the camera looks for your face.');
      }
    }catch{stopCamera('Tracking stopped. You can continue with mouse or touch control.')}
  }
  function animate(now){
    frame=0;
    if(!visible||view!=='demo'||document.hidden)return;
    trackHead(now);
    const blend=1-Math.exp(-Math.min((now-(lastFrame||now-16))/1000,.1)*12);lastFrame=now;
    let moving=false;
    for(const key of ['x','y','distance']){
      eye[key]+=(target[key]-eye[key])*blend;
      if(Math.abs(target[key]-eye[key])>.0005)moving=true;
    }
    draw();
    if(moving||stream)wake();
  }
  function wake(){if(!frame&&visible&&view==='demo'&&!document.hidden)frame=requestAnimationFrame(animate)}
  function movePointer(event){
    const bounds=viewport.getBoundingClientRect();
    pointer=model.pointerView((event.clientX-bounds.left)/bounds.width*2-1,1-(event.clientY-bounds.top)/bounds.height*2);
    if(!stream||performance.now()-lastFaceAt>1200)target={...pointer};
    wake();
  }
  viewport.addEventListener('pointermove',event=>{if(event.pointerType==='mouse'||event.buttons)movePointer(event)});
  viewport.addEventListener('pointerdown',event=>{viewport.setPointerCapture(event.pointerId);movePointer(event)});
  viewport.addEventListener('pointerleave',()=>{pointer={x:0,y:0,distance:2.8};if(!stream){target={...pointer};wake()}});
  function recenter(){origin=null;pointer={x:0,y:0,distance:2.8};target={...pointer};if(stream)setStatus('Look at the camera to centre your view.');wake()}
  centre.addEventListener('click',recenter);
  viewport.addEventListener('keydown',event=>{
    const directions={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]};
    if(event.key==='Home'){event.preventDefault();recenter();return}
    const direction=directions[event.key];if(!direction)return;
    event.preventDefault();
    if(stream||starting)stopCamera();
    pointer={x:Math.max(-1.15,Math.min(1.15,pointer.x+direction[0])),y:Math.max(-.7,Math.min(.7,pointer.y+direction[1])),distance:2.8};
    target={...pointer};wake();
  });
  function timeout(promise){
    let timer;
    return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Tracking download timed out')),20000)})]).finally(()=>clearTimeout(timer));
  }
  async function loadTracker(token){
    const base='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
    const {FaceLandmarker,FilesetResolver}=await import(`${base}/vision_bundle.mjs`);
    if(token!==requestId)return null;
    const files=await FilesetResolver.forVisionTasks(`${base}/wasm`);
    if(token!==requestId)return null;
    const instance=await FaceLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',delegate:'CPU'},runningMode:'VIDEO',numFaces:1,minFaceDetectionConfidence:.6,minTrackingConfidence:.6});
    if(token!==requestId){instance.close();return null}
    return instance;
  }
  camera.addEventListener('click',async()=>{
    if(stream||starting){stopCamera();return}
    if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){setStatus('Webcam needs HTTPS or localhost. Mouse and touch control are ready.');return}
    const token=++requestId;starting=true;camera.textContent='Cancel webcam';camera.setAttribute('aria-pressed','true');setStatus('Waiting for camera permission…');
    try{
      const incoming=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});
      if(token!==requestId){incoming.getTracks().forEach(track=>track.stop());return}
      stream=incoming;video.srcObject=stream;await video.play();
      if(token!==requestId)return;
      setStatus('Loading head tracking. Mouse control is still available…');
      const loaded=await timeout(loadTracker(token));
      if(token!==requestId)return;
      if(!loaded)throw new Error('Tracker unavailable');
      tracker=loaded;
      starting=false;camera.textContent='Stop webcam';origin=null;lastVideoTime=-1;
      stream.getVideoTracks().forEach(track=>track.addEventListener('ended',()=>stopCamera('Camera disconnected. Mouse control is ready.'),{once:true}));
      setStatus('Look towards your camera to centre the view.');wake();
    }catch(error){
      if(token!==requestId)return;
      const message=error.name==='NotAllowedError'?'Camera access was declined. Mouse and touch control are ready.':error.name==='NotFoundError'?'No camera detected. Mouse and touch control are ready.':'Webcam tracking could not start. Mouse and touch control are ready.';
      stopCamera(message);
    }
  });
  views.forEach(button=>{
    button.disabled=false;
    button.addEventListener('click',()=>{
      view=button.dataset.perspectiveView;
      views.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      demo.hidden=view!=='demo';photos.hidden=view!=='photos';
      if(view==='photos'){stopCamera();if(frame)cancelAnimationFrame(frame);frame=0}
      else{resize();lastFrame=0;wake()}
    });
  });
  photoButtons.forEach(button=>button.addEventListener('click',()=>{
    const data=photoData[button.dataset.perspectivePhoto];
    photo.src=data.src;photo.alt=data.alt;photo.width=data.width;photo.height=data.height;photoLink.href=data.src;photoCaption.textContent=data.caption;
    photoButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  }));
  camera.disabled=false;centre.disabled=false;
  new ResizeObserver(resize).observe(viewport);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(!visible){if(stream||starting)stopCamera();if(frame)cancelAnimationFrame(frame);frame=0}
    else{lastFrame=0;resize();wake()}
  }).observe(section);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){stopCamera();if(frame)cancelAnimationFrame(frame);frame=0}
    else{lastFrame=0;wake()}
  });
  window.addEventListener('pagehide',()=>{stopCamera();if(frame)cancelAnimationFrame(frame);frame=0});
  resize();wake();
})();
