const components = {
  "player": {
    "category": "VISITOR INPUT",
    "title": "The visitor",
    "summary": "The body becomes the input.",
    "description": "The visitor moves through the physical play area. Kinect tracking supplies the player position used to interact with interest-point and time-travel colliders in the Unity environment.",
    "connections": "Technical setup · PlayerStats",
    "script": "stats"
  },
  "setup": {
    "category": "TRACKING & SETUP",
    "title": "Technical setup",
    "summary": "The bridge between the room and the world.",
    "description": "The technical setup prefab brings together Kinect input, the tracked player body, colliders and interaction logic. It provides the spatial setup for both interest-point interactions and movement between historical scenes.",
    "connections": "Visitor · Interest-point collider · Time-travel collider",
    "script": "trigger"
  },
  "interest": {
    "category": "SPATIAL INPUT",
    "title": "Interest point",
    "summary": "A place to stop and discover.",
    "description": "Entering an interest-point collider connects the visitor to its information. The system observes entry, time spent inside, and exit. Each historical scene has three interest points, giving nine individual states across the experience.",
    "connections": "Technical setup · Categorize User Point · PlayZoneTrigger",
    "script": "categorize"
  },
  "movement": {
    "category": "SPATIAL INPUT",
    "title": "Time-travel collider",
    "summary": "A step into another period.",
    "description": "Forward and backward collider zones let the visitor move between historical environments through body position. These spatial triggers call the scene-switching logic rather than requiring a handheld controller.",
    "connections": "Technical setup · Sceneswitcher",
    "script": "scene"
  },
  "stats": {
    "category": "CLASSIFICATION",
    "title": "PlayerStats",
    "summary": "The system's shared visitor state.",
    "description": "Maintains the shared score and Hare/Turtle classification, clamps points to configurable limits, and manages scene-specific scores. First forward visits halve the previous score; revisits restore the stored value.",
    "connections": "Visitor input · SaveData",
    "script": "stats"
  },
  "categorize": {
    "category": "BEHAVIOUR & POINTS",
    "title": "CategorizeUserPoint",
    "summary": "Turning interaction into a score.",
    "description": "Maintains an independent state for each IP in each historical scene. It handles dwell timers, first-entry and completion bonuses, early-exit penalties, and cooldown-controlled revisit bonuses.",
    "connections": "Interest-point collider · SaveData",
    "script": "categorize"
  },
  "save": {
    "category": "DATA & PERSISTENCE",
    "title": "SaveData",
    "summary": "Keeping a record of the visit.",
    "description": "Collects scene scores and IP records for JSON persistence. Records include point and scene identifiers, interaction flags, time spent, score changes and skipped-IP penalties. PlayerStats and CategorizeUserPoint supply the data.",
    "connections": "Playerstats · Categorize User Point",
    "script": "save"
  },
  "trigger": {
    "category": "EVENTS & TIMING",
    "title": "PlayZoneTrigger",
    "summary": "Knowing when an interaction happens.",
    "description": "Detects when the designated player collider enters, remains inside, or exits a zone. Inspector-assigned UnityEvents support first-time events, continuous stay events, and a duration event after a configurable amount of time.",
    "connections": "Interest-point collider · Zone receiver",
    "script": "trigger"
  },
  "receiver": {
    "category": "INFORMATION DISPLAY",
    "title": "ZoneReceiver",
    "summary": "Showing information in the right place.",
    "description": "Uses the ZoneType enum to identify the left, middle, right or custom zone. It enables or disables its attached information GameObject in response to that zone.",
    "connections": "PlayZoneTrigger",
    "script": "receiver"
  },
  "scene": {
    "category": "SCENE NAVIGATION",
    "title": "SceneSwitcher",
    "summary": "Moving through Copenhagen’s history.",
    "description": "Validates the next or previous scene build index against the allowed range, then performs the transition. Left and right wall colliders provide the spatial input.",
    "connections": "Time-travel collider · NumberCounter",
    "script": "scene"
  },
  "year": {
    "category": "TEMPORAL FEEDBACK",
    "title": "NumberCounter",
    "summary": "Animating the historical year.",
    "description": "Detects the active scene, assigns its target year and animates the counter towards it. Scene flags prevent repeated triggers, and an optional CanvasGroup fade introduces the display during a transition.",
    "connections": "Scene changes",
    "script": "year"
  }
};

const canvas = document.querySelector('.system-canvas');
const svg = document.querySelector('.connections');
const nodes = [...document.querySelectorAll('[data-component]')];
const nodeById = Object.fromEntries(nodes.map(node => [node.dataset.component, node]));
const edges = [
  ['player', 'setup', 'bottom', 'top'],
  ['player', 'stats', 'right', 'left'],
  ['setup', 'interest', 'right', 'left'],
  ['setup', 'movement', 'bottom', 'left'],
  ['interest', 'categorize', 'right', 'left'],
  ['interest', 'trigger', 'bottom', 'left'],
  ['stats', 'save', 'right', 'left'],
  ['categorize', 'save', 'top', 'bottom'],
  ['trigger', 'receiver', 'right', 'left'],
  ['movement', 'scene', 'right', 'left'],
  ['scene', 'year', 'right', 'left']
];
const paths = edges.map(([from,to]) => {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('class', 'connection');
  path.dataset.from = from;
  path.dataset.to = to;
  svg.append(path);
  return path;
});

let activeId = 'stats';
function showComponent(id) {
  const component = components[id];
  if (!component) return;
  activeId = id;
  document.querySelector('#detail-category').textContent = component.category;
  document.querySelector('#detail-title').textContent = component.title;
  document.querySelector('#detail-summary').textContent = component.summary;
  document.querySelector('#detail-description').textContent = component.description;
  document.querySelector('#detail-links').textContent = component.connections;
  document.querySelector('.detail-content').scrollTop = 0;
  const connected = new Set(edges.filter(([from,to]) => from === id || to === id).flatMap(([from,to]) => [from,to]));
  nodes.forEach(node => {
    const selected = node.dataset.component === id;
    node.classList.toggle('is-active', selected);
    node.classList.toggle('is-connected', connected.has(node.dataset.component));
    node.setAttribute('aria-pressed', String(selected));
  });
  paths.forEach(path => path.classList.toggle('is-related', path.dataset.from === id || path.dataset.to === id));
}
nodes.forEach(node => {
  node.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') showComponent(node.dataset.component); });
  node.addEventListener('focus', () => showComponent(node.dataset.component));
  node.addEventListener('click', () => showComponent(node.dataset.component));
});

function pointAt(node, side, bounds) {
  const rect = (side === 'bottom' ? node.closest('.diagram-component') || node : node).getBoundingClientRect();
  const x = rect.left - bounds.left;
  const y = rect.top - bounds.top;
  if (side === 'top') return {x:x+rect.width/2,y:y-6};
  if (side === 'bottom') return {x:x+rect.width/2,y:y+rect.height+6};
  if (side === 'left') return {x:x-6,y:y+rect.height/2};
  return {x:x+rect.width+6,y:y+rect.height/2};
}
function drawConnections() {
  const bounds = canvas.getBoundingClientRect();
  const mobile = bounds.width < 600;
  svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
  edges.forEach(([from,to,fromSide,toSide], index) => {
    // On small screens the input nodes become a vertical column.
    if (mobile && from === 'setup' && to === 'interest') { fromSide='bottom'; toSide='top'; }
    if (mobile && from === 'setup' && to === 'movement') { fromSide='left'; toSide='left'; }
    const a=pointAt(nodeById[from],fromSide,bounds), b=pointAt(nodeById[to],toSide,bounds);
    let d;
    if (fromSide === 'left' && toSide === 'left') {
      const lane = 5;
      d=`M ${a.x} ${a.y} H ${lane} V ${b.y} H ${b.x}`;
    } else if (fromSide === 'bottom' && toSide === 'top') {
      const y=(a.y+b.y)/2;
      d=`M ${a.x} ${a.y} V ${y} H ${b.x} V ${b.y}`;
    } else if (fromSide === 'top' && toSide === 'bottom') {
      d=`M ${a.x} ${a.y} V ${b.y}`;
    } else if (fromSide === 'bottom') {
      const y = mobile ? b.y : a.y+Math.max(14,(b.y-a.y)*.65);
      d=`M ${a.x} ${a.y} V ${y} H ${b.x-12} V ${b.y} H ${b.x}`;
    } else {
      const x=(a.x+b.x)/2;
      d=`M ${a.x} ${a.y} H ${x} V ${b.y} H ${b.x}`;
    }
    paths[index].setAttribute('d', d);
  });
}
const observer = new ResizeObserver(() => requestAnimationFrame(drawConnections));
observer.observe(canvas);
document.fonts.ready.then(drawConnections);
showComponent(activeId);

const scriptReader=document.querySelector('#script-reader');
const scriptClose=document.querySelector('#script-reader-close');
const scriptDetails=window.P707ScriptDetails||{};
const relatedContext={
  player:'The visitor is an input to the system. PlayerStats is the related script that maintains their score and profile.',
  setup:'The technical setup is a prefab grouping Kinect input, the player body and colliders. PlayZoneTrigger is the related script that turns zone interactions into events.',
  interest:'The Interest Point collider is a spatial input. CategorizeUserPoint manages its scene-specific state and scoring.',
  movement:'The time-travel colliders are spatial inputs. SceneSwitcher handles the navigation they trigger.'
};
function renderScript(componentId){
  const component=components[componentId];
  const detail=scriptDetails[component?.script];
  if(!detail)return;
  document.querySelector('#script-reader-context').textContent=`${component.title} / ${relatedContext[componentId]?'Related script':'Implementation'}`;
  document.querySelector('#script-reader-title').textContent=detail.title;
  document.querySelector('#script-reader-summary').textContent=detail.summary;
  const content=document.querySelector('#script-reader-sections');
  content.replaceChildren();
  if(relatedContext[componentId]){
    const note=document.createElement('p');note.className='script-context-note';note.textContent=relatedContext[componentId];content.append(note);
  }
  for(const entry of detail.sections){
    const section=document.createElement('section');
    const heading=document.createElement('h3');heading.textContent=entry.title;section.append(heading);
    if(entry.text){const paragraph=document.createElement('p');paragraph.textContent=entry.text;section.append(paragraph)}
    if(entry.fields){
      const list=document.createElement('dl');list.className='script-field-list';
      for(const [field,description]of entry.fields){
        const row=document.createElement('div'),term=document.createElement('dt'),meaning=document.createElement('dd'),code=document.createElement('code');
        code.textContent=field;term.append(code);meaning.textContent=description;row.append(term,meaning);list.append(row);
      }
      section.append(list);
    }
    for(const snippet of entry.snippets||[]){
      const figure=document.createElement('figure'),frame=document.createElement('div'),image=document.createElement('img'),caption=document.createElement('figcaption'),label=document.createElement('span'),link=document.createElement('a');
      figure.className='script-snippet';frame.className='script-snippet-frame';
      frame.tabIndex=0;frame.setAttribute('role','region');frame.setAttribute('aria-label',`${snippet.caption}. Scroll horizontally if needed.`);
      image.src=snippet.src;image.alt=snippet.alt;image.width=snippet.width;image.height=snippet.height;image.loading='lazy';image.decoding='async';image.style.minWidth=`${snippet.width}px`;
      frame.append(image);label.textContent=snippet.caption;
      link.href=snippet.src;link.target='_blank';link.rel='noopener';link.textContent='View full size';link.setAttribute('aria-label',`View ${snippet.caption} at full size (opens in a new tab)`);
      caption.append(label,link);figure.append(frame,caption);section.append(figure);
    }
    content.append(section);
  }
  scriptReader.scrollTop=0;
  if(!scriptReader.open)scriptReader.showModal();
  document.body.classList.add('script-reader-open');
}
document.querySelectorAll('[data-script-component]').forEach(button=>{
  const id=button.dataset.scriptComponent;
  const detail=scriptDetails[components[id]?.script];
  if(!detail)return;
  button.disabled=false;
  button.setAttribute('aria-label',`Read about ${detail.title} for ${components[id].title}`);
  button.addEventListener('focus',()=>showComponent(id));
  button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')showComponent(id)});
  button.addEventListener('click',()=>{showComponent(id);renderScript(id)});
});
scriptClose.addEventListener('click',()=>scriptReader.close());
scriptReader.addEventListener('close',()=>document.body.classList.remove('script-reader-open'));
