(() => {
  const trigger=document.querySelector('#secret-word-button'),dialog=document.querySelector('#word-game');
  const model=window.P707WordGameModel;
  if(!trigger||!dialog||!model)return;
  const board=document.querySelector('#word-board'),keyboard=document.querySelector('#word-keyboard'),message=document.querySelector('#word-message');
  let round=model.createRound(),input='';
  const rows=[],tiles=[],keys=[];
  const meanings={correct:'correct spot',present:'elsewhere in the word',absent:'not in the word'};
  const rank={absent:1,present:2,correct:3};
  for(let i=0;i<6;i++){
    const row=document.createElement('div');row.className='word-row';row.setAttribute('role','group');rows.push(row);
    const cells=[];
    for(let j=0;j<5;j++){const cell=document.createElement('span');cell.className='word-tile';cell.setAttribute('aria-hidden','true');row.append(cell);cells.push(cell)}
    tiles.push(cells);board.append(row);
  }
  for(const [index,letters] of ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].entries()){
    const row=document.createElement('div');row.className=`word-key-row word-key-row-${index+1}`;
    const values=index===2?['Enter',...letters,'Backspace']:[...letters];
    values.forEach(key=>{
      const button=document.createElement('button');button.type='button';button.dataset.wordKey=key;
      button.textContent=key==='Backspace'?'⌫':key==='Enter'?'Enter':key;
      button.setAttribute('aria-label',key==='Backspace'?'Delete letter':key==='Enter'?'Submit guess':key);
      button.addEventListener('click',()=>playKey(key));keys.push(button);row.append(button);
    });
    keyboard.append(row);
  }
  function render(){
    const keyStates={};
    rows.forEach((row,i)=>{
      const result=round.guesses[i],word=result?.guess||(i===round.guesses.length?input:'');
      tiles[i].forEach((tile,j)=>{
        tile.textContent=word[j]||'';tile.className='word-tile'+(result?' word-'+result.marks[j]:word[j]?' word-filled':'');
      });
      if(result){
        row.setAttribute('aria-label',`Guess ${i+1}: ${word}. ${[...word].map((letter,j)=>`${letter}: ${meanings[result.marks[j]]}`).join('; ')}.`);
        [...word].forEach((letter,j)=>{if((rank[result.marks[j]]||0)>(rank[keyStates[letter]]||0))keyStates[letter]=result.marks[j]});
      }else row.setAttribute('aria-label',word?`Current guess: ${word}`:`Guess ${i+1}: empty`);
    });
    keys.forEach(button=>{
      const key=button.dataset.wordKey,state=keyStates[key];
      button.dataset.wordState=state||'';button.disabled=round.ended;
      button.setAttribute('aria-label',key==='Backspace'?'Delete letter':key==='Enter'?'Submit guess':state?`${key}: ${meanings[state]}`:key);
    });
  }
  function playKey(key){
    if(round.ended)return;
    if(key==='Backspace')input=input.slice(0,-1);
    else if(key==='Enter'){
      const result=round.submit(input);
      if(result.error){message.textContent=result.error;board.focus({preventScroll:true});return}
      input='';
      if(result.won)message.textContent=`You found ${round.answer} in ${round.guesses.length} ${round.guesses.length===1?'guess':'guesses'}!`;
      else if(result.ended)message.textContent=`The word was ${round.answer}. Try a new word!`;
      else{
        const correct=result.marks.filter(mark=>mark==='correct').length,present=result.marks.filter(mark=>mark==='present').length;
        message.textContent=`${correct} in the correct spot, ${present} elsewhere. ${result.remaining} ${result.remaining===1?'guess':'guesses'} left.`;
      }
    }else if(/^[A-Z]$/.test(key)&&input.length<5)input+=key;
    render();board.focus({preventScroll:true});
  }
  trigger.disabled=false;
  trigger.addEventListener('click',()=>{dialog.showModal();document.body.classList.add('word-game-open');board.focus({preventScroll:true})});
  document.querySelector('#word-game-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>document.body.classList.remove('word-game-open'));
  document.querySelector('#word-game-new').addEventListener('click',()=>{round=model.createRound(round.answer);input='';message.textContent='New word. Six guesses. Good luck!';render();board.focus({preventScroll:true})});
  dialog.addEventListener('keydown',event=>{
    if(!dialog.open||event.ctrlKey||event.metaKey||event.altKey)return;
    if(event.key==='Enter'&&event.target.closest('button')&&!event.target.closest('[data-word-key]'))return;
    const key=event.key.length===1?event.key.toUpperCase():event.key;
    if(/^[A-Z]$/.test(key)||key==='Enter'||key==='Backspace'){event.preventDefault();playKey(key)}
  });
  render();
})();
