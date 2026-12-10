'use strict';
const A=window.Arcade;
const stage=document.querySelector('#stage'), view=document.querySelector('#view'), modal=document.querySelector('#modal');
const settings={grade:'10',subject:'Science',count:3,difficulty:'Medium'};
const paths={
  mute:'M1 6h3l4-4v12l-4-4H1z M10 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2z',
  sound:'M1 6h3l4-4v12l-4-4H1z M10 5h2v6h-2z M13 3h2v2h-2z M15 5h1v6h-1z M13 11h2v2h-2z',
  help:'M4 1h8v2h2v2h1v6h-1v2h-2v2H4v-2H2v-2H1V5h1V3h2z M5 4v2h2V5h2v2H7v3h2V9h2V4z M7 11v2h2v-2z',
  swords:'M1 1h3l7 7 2-2 2 2-2 2 3 3-2 2-3-3-2 2-2-2 2-2-7-7z M12 1h3v3l-4 4-2-2z M5 9l2 2-1 1 2 2-2 2-2-2-2 2-2-2 2-2-1-1 2-2 1 1z',
  join:'M1 5h3V3h4v2h2v4H8v2H4V9H2v4h8v2H1z M11 1h3v2h2v4h-2v2h-3V7h2V3h-2z M11 11h3v2h2v2h-4v-2h-1z',
  star:'M7 0h2v4h2v2h4v2h-4v2H9v4H7v-4H5V8H1V6h4V4h2z',
  castle:'M1 1h2v2h2V1h2v5H6v3h4V6H9V1h2v2h2V1h2v5h-1v7h2v2H0v-2h2V6H1z M7 11v2h2v-2z',
  trophy:'M4 1h8v2h4v4h-2v2h-3v2H9v2h3v2H4v-2h3v-2H5V9H2V7H0V3h4z M2 5v2h2V5z M12 5v2h2V5z',
  copy:'M5 1h9v11h-2V3H5z M2 4h9v11H2z M4 6v7h5V6z'
};
function icon(name){
 if(name==='avatar')return '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges"><path fill="#7f68a0" d="M4 0h8v2h2v4h1v8h-2v2H3v-2H1V6h1V2h2z"/><path fill="#bf9edd" d="M4 2h7v2H4zM2 5h3v2H2z"/><path fill="#f9c39f" d="M4 7h8v5h-2v2H6v-2H4z"/><path fill="#453449" d="M5 8h2v2H5zm5 0h2v2h-2z"/><path fill="#d3b6e1" d="M2 13h3v2H2zm9 0h3v2h-3z"/></svg>';
 return '<svg class="icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill-rule="evenodd" d="'+paths[name]+'"/></svg>';
}
function esc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const button=(label,action,alt=false,symbol='',small=true)=>'<button type="button" class="pixel-btn '+(alt?'alt ':'')+(small?'compact':'')+'" data-action="'+action+'">'+(symbol?icon(symbol):'')+label+'</button>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const dust=document.querySelector('.dust');
for(let i=0;i<24;i++){const el=document.createElement('i');el.style.cssText='left:'+((i*37+4)%100)+'%;top:'+((i*13+12)%95)+'%;--delay:-'+(i%7)+'s;--time:'+(2+i%4)+'s';dust.append(el);}
let lastTicket='',screen='',roomCode=null,role='host',sound=!!A.load('pixelduel.sound'),audioContext,gateKey='',lastDraw='',pending=false,toastTimer;
const playerKey='pixelduel.player';
function sessionGet(key){try{return sessionStorage.getItem(key)}catch{return null}}
function sessionSet(key,val){try{if(val===null)sessionStorage.removeItem(key);else sessionStorage.setItem(key,val)}catch{}}
const reloading=performance.getEntriesByType('navigation')[0]?.type==='reload';
const player=(reloading&&sessionGet(playerKey))||crypto.getRandomValues(new Uint32Array(2)).join('-');
sessionSet(playerKey,player);
function ping(type='click'){
 if(!sound)return;
 try{
  audioContext??=new (window.AudioContext||window.webkitAudioContext)();
  if(audioContext.state==='suspended')audioContext.resume();
  const tones=type==='start'?[261,392,523]:type==='correct'?[440,660]:type==='wrong'?[196,147]:[392];
  tones.forEach((hz,i)=>{const t=audioContext.currentTime+i*.085;const o=audioContext.createOscillator(),g=audioContext.createGain();o.type='triangle';o.frequency.value=hz;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.105);o.connect(g);g.connect(audioContext.destination);o.start(t);o.stop(t+.11);});
 }catch{}
}
function syncSound(){const btn=document.querySelector('#sound');btn.innerHTML=icon(sound?'sound':'mute')+'<span class="tool-label">Sound '+(sound?'on':'off')+'</span>';btn.setAttribute('aria-label','Sound '+(sound?'on':'off'));btn.setAttribute('aria-pressed',sound);}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.textContent='',2600);}
function layout(name,html,status,keys=[]){
 const moved=screen!==name;screen=name;document.querySelector('#playerTag').textContent=roomCode&&role==='guest'?'PLAYER 02':'PLAYER 01';view.innerHTML=html;stage.classList.toggle('inside',name!=='home');
 document.querySelector('#status').textContent=status;
 document.querySelector('#shortcuts').innerHTML=keys.map(([key,label])=>'<span><kbd>'+key+'</kbd>'+label+'</span>').join('');
 if(moved){stage.focus({preventScroll:true});window.scrollTo(0,0);}
}
function home(){
 roomCode=null;sessionSet('pixelduel.active',null);lastDraw='';gateKey='';
 layout('home','<div class="home-hero"><div class="eyebrow">'+icon('star')+' 1V1 QUIZ ARCADE '+icon('star')+'</div><h1><img src="art/title.svg" alt="Pixel Duel"></h1><p class="tagline">Outsmart your rival.</p><div class="hero-actions">'+button('Create game','create',false,'swords',false)+button('Join game','join',true,'join',false)+'</div></div><aside class="world-plaque">'+icon('castle')+'<div><small>ARENA</small><strong>Sunset Citadel</strong></div></aside>','ARCADE READY',[['C','Create'],['J','Join'],['M','Sound']]);
}
function cabinet(which,title,body,back=true){
 return '<div class="scene"><div class="cabinet '+which+'"><h1 class="marquee">'+title+'</h1><div class="crt">'+body+'</div></div>'+(back?'<button class="back-btn" data-action="home">Back to title</button>':'')+'</div>';
}
function segments(key,items){return '<div class="segments">'+items.map(v=>'<button type="button" data-setting="'+key+'" data-value="'+v+'" aria-pressed="'+(settings[key]===v)+'">'+v+'</button>').join('')+'</div>'}
function field(name,body){return '<fieldset class="field"><legend>'+name+'</legend>'+body+'</fieldset>';}
function create(){
 layout('create',cabinet('create-cabinet','Duel setup','<h2 class="screen-title">Create game</h2><form id="settings" class="settings"><div class="twin"><label class="field"><span class="fieldname">Class</span><select name="grade">'+['9','10'].map(x=>'<option '+(settings.grade===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label class="field"><span class="fieldname">Subject</span><select name="subject">'+A.subjects.map(x=>'<option '+(settings.subject===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label></div>'+field('Questions',segments('count',[3,4,5]))+field('Difficulty',segments('difficulty',A.modes))+'<button class="pixel-btn compact" type="submit">'+icon('swords')+'Create room</button></form>'),'CONFIGURING DUEL');
}
function join(){
 layout('join',cabinet('join-cabinet','Link terminal','<h2 class="screen-title">Join game</h2><p>Enter your rival’s room code.</p><form id="joinForm"><label class="field" for="code"><span class="fieldname">Room code</span><input class="code-input" id="code" name="code" minlength="6" maxlength="6" placeholder="······" autocomplete="off" autocapitalize="characters" spellcheck="false" required></label><div class="form-error" id="error" role="alert"></div><button class="pixel-btn alt compact" type="submit">'+icon('join')+'Join room</button></form>'),'LINK TERMINAL');
}
function inRoom(code,as){roomCode=code;role=as;sessionSet('pixelduel.active',JSON.stringify([code,as]));lastDraw='';drawRoom();}
function description(s){return 'Class '+s.grade+' · '+s.subject+' · '+s.difficulty+' · '+s.count+' questions';}
function lobby(room){
 const portable=room.portable, paired=!!room.guest;
 let action=role==='host'?(paired?button('Start duel','begin',false,'swords'):button(portable?'Start challenge':'Play arcade rival','bot',false,'swords')):'<p class="small">Connected. Waiting for the host to start…</p>';
 let note=portable?'This code loads the same quiz. Play against the arcade rival and compare scores with your friend.':paired?'Both players connected.': 'Another tab can join live. A friend on another device can use this code to play the same quiz.';
 layout('lobby',cabinet('','Duel lobby','<h2 class="screen-title">'+(portable?'Challenge loaded':paired?'Rival ready':'Room ready')+'</h2><div class="room-info">'+description(room.settings)+'</div><div class="field"><span class="fieldname">Room code</span><div class="room-code">'+room.code+'</div></div><button class="text-button" data-action="copy">Copy code</button><p class="small">'+note+'</p>'+action),'ROOM '+room.code);
}
function scores(room){
 let host=0,guest=0;room.history.forEach(h=>{if(h.winner==='host'||h.winner==='tie')host++;if(h.winner==='guest'||h.winner==='tie')guest++;});
 return role==='host'?[host,guest]:[guest,host];
}
function rivalName(r){return r.guest==='cpu'?'Arcade rival':'Rival';}
function gate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const el=document.createElement('div');el.className='gate';el.setAttribute('aria-hidden','true');el.innerHTML='<div class="gate-leaf"></div><div class="gate-leaf"></div>';stage.append(el);setTimeout(()=>el.remove(),1400);ping('start');
}
function battle(room){
 const reviewing=room.phase==='review',question=room.questions[room.index],answer=room.answers[role],s=scores(room),last=room.history[room.index];
 const note=reviewing?(last.winner==='tie'?'Dead heat. One point each.':last.winner===role?'Your point!':last.winner?rivalName(room)+' takes the point.':'No point this round.')+' '+question.explanation:answer?'Answer locked. Waiting for your rival…':'Choose your answer before time runs out.';
 const ticketId=room.code+'-'+room.index;
 const boardClass=lastTicket===ticketId?'board':'board new-ticket';lastTicket=ticketId;
 const choices=question.options.map((v,i)=>{
  let cls=answer?.choice===i?' selected':'';
  if(reviewing&&i===question.correct) cls+=' correct';
  else if(reviewing&&i===answer?.choice)cls+=' wrong';
  return '<button class="answer'+cls+'" data-choice="'+i+'" '+(reviewing||answer?'disabled':'')+'><span class="key">'+'ABCD'[i]+'</span><span>'+esc(v)+'</span></button>';
 }).join('');
 layout('battle','<div class="battle"><div class="battle-hud"><span>You '+s[0]+'</span><span class="timer" id="clock" role="timer"></span><span>'+rivalName(room)+' '+s[1]+'</span></div><section class="'+boardClass+'"><div class="paper question-paper"><div class="ticket-label">'+esc(room.settings.subject)+' · Round '+(room.index+1)+' / '+room.settings.count+'</div><h1>'+esc(question.text)+'</h1></div><div class="answer-grid">'+choices+'</div><p class="round-state" aria-live="polite">'+esc(note)+'</p>'+(reviewing?button(room.index+1===room.settings.count?'See results':'Next question','next'):'')+'</section></div>',reviewing?'ROUND COMPLETE':'DUEL IN PROGRESS',reviewing?[]:[['1–4','Answer']]);
 clock(room);
 if(room.index===0&&!reviewing&&gateKey!==room.code&&Date.now()<room.start){gateKey=room.code;gate();}
 if(reviewing)ping(last.winner===role?'correct':'wrong');
}
function clock(room){const clockEl=document.querySelector('#clock');if(clockEl)clockEl.textContent=room.phase==='review'?'FINISH':Math.max(0,Math.ceil((room.deadline-Math.max(Date.now(),room.start))/1000))+'s';}
function finish(room){
 const [mine,theirs]=scores(room);const outcome=room.forfeit?(room.forfeit===role?'Duel forfeited':'Rival left'):mine>theirs?'Victory!':mine===theirs?'Draw game':'Rival wins';
 const recordKey='pixelduel.record';const records=A.load(recordKey)||{};
 const result={outcome,score:mine+' – '+theirs,subject:room.settings.subject};
 const entry=room.code+'.'+role;
 if(!records[entry]){records[entry]=result;A.save(recordKey,records);}
 const reviews=room.history.map((r,i)=>{const q=room.questions[i];return '<article><strong>'+esc(q.text)+'</strong><span>Your choice · '+esc(q.options[r[role]]??'Time expired')+'</span><span>Correct · '+esc(q.options[q.correct])+'</span></article>';}).join('');
 layout('result','<div class="panel"><div class="fieldname">DUEL RESULT</div><h1 class="card-title">'+outcome+'</h1><div class="end-score">'+mine+' – '+theirs+'</div><p>You vs '+rivalName(room)+'</p>'+(reviews?'<details><summary>Review answers</summary><div class="review">'+reviews+'</div></details>':'')+button('New game','again')+'<button class="text-button" data-action="home">Back to title</button></div>','DUEL COMPLETE');
}
function drawRoom(){
 if(!roomCode)return;const room=A.read(roomCode);if(!room){home();return;}
 const signature=JSON.stringify([room.code,room.phase,room.index,room.guest,room.answers,room.forfeit]);
 if(signature===lastDraw){if(screen==='battle')clock(room);return;}lastDraw=signature;
 if(room.phase==='lobby')lobby(room);else if(room.phase==='done')finish(room);else battle(room);
}
async function actRoom(fn){
 if(!roomCode||pending)return;
 const code=roomCode;pending=true;
 try{await A.change(code,r=>r&&fn(r));}finally{pending=false;if(roomCode===code)drawRoom();}
}
async function choose(index){
 const now=Date.now();const expected=A.read(roomCode)?.index;
 await actRoom(r=>{if(r.phase!=='round'||r.index!==expected||r.answers[role]||now<r.start)return;
 if(now<r.deadline){r.answers[role]={choice:index,time:now};ping();}
 A.settle(r,now);return r;});
}
function dialog(title,body,actions=button('Got it','close',true)){
 document.querySelector('#modalContent').innerHTML='<h2 id="dialog-title" class="card-title">'+title+'</h2>'+body+'<div class="modal-actions">'+actions+'</div>';
 modal.setAttribute('aria-labelledby','dialog-title');if(!modal.open)modal.showModal();
}
async function leave(){
 modal.close();await actRoom(r=>{
 if(r.phase==='done')return;
 if(r.phase==='lobby'&&role==='guest'){r.guest=null;return r;}
 r.forfeit=role;r.phase='done';return r;
 });home();
}
function goHome(){
 if(roomCode&&A.read(roomCode)?.phase!=='done'){
  dialog('Leave the room?','<p>'+(screen==='lobby'?'Leave this lobby and return to the title screen?':'Leaving now ends this duel.')+'</p>',button('Stay','close',true)+button('Leave room','leave'));return;
 }
 home();
}
async function action(name){
 if(name!=='sound')ping();
 switch(name){
  case 'create':create();break;
  case 'join':join();break;
  case 'sound':sound=!sound;A.save('pixelduel.sound',sound);syncSound();ping();break;
  case 'home':goHome();break;
  case 'again':home();create();break;
  case 'close':modal.close();break;
  case 'leave':await leave();break;
  case 'help':dialog('How to play','<ol><li>Create a room and pick your class, subject, question count and difficulty.</li><li>Share the code. Two tabs in this browser can duel live. On separate devices, the code loads the same challenge against an arcade rival.</li><li>Choose an answer before the timer expires. The fastest correct answer earns one point. The highest score wins.</li></ol>');break;
  case 'record':{
   const records=Object.values(A.load('pixelduel.record')||{});
   dialog('Player record',records.length?'<div class="review">'+records.slice(-12).reverse().map(r=>'<article><strong>'+esc(r.outcome)+' · '+esc(r.score)+'</strong><span>'+esc(r.subject)+'</span></article>').join('')+'</div>':'<p>Finish your first duel to record a score here.</p>');break;
  }
  case 'copy':
   try{await navigator.clipboard.writeText(roomCode);toast('Room code copied');}catch{dialog('Room code','<div class="room-code">'+roomCode+'</div><p>Select the code to copy it.</p>');}break;
  case 'bot':case 'begin':
   await actRoom(r=>{if(r.phase!=='lobby'||role!=='host')return;if(!r.guest){if(name!=='bot')return;r.guest='cpu';}return A.startRound(r,true);});break;
  case 'next':{
   const expected=A.read(roomCode)?.index;
   await actRoom(r=>{if(r.phase!=='review'||r.index!==expected)return;if(r.index+1===r.settings.count){r.phase='done';return r;}r.index++;return A.startRound(r);});break;
  }
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el||el.disabled)return;
 if(el.dataset.action){action(el.dataset.action);return;}
 if(el.dataset.choice!==undefined){choose(Number(el.dataset.choice));return;}
 if(el.dataset.setting){
  const key=el.dataset.setting;settings[key]=key==='count'?Number(el.dataset.value):el.dataset.value;
  el.parentNode.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===el));ping();
 }
});
view.addEventListener('change',e=>{if(e.target.tagName==='SELECT')settings[e.target.name]=e.target.value;});
view.addEventListener('input',e=>{if(e.target.id==='code'){e.target.value=e.target.value.toUpperCase().replace(/\s/g,'');document.querySelector('#error').textContent='';}});
let submitting=false;
view.addEventListener('submit',async e=>{
 e.preventDefault();if(submitting)return;submitting=true;
 try{
  if(e.target.id==='settings'){const code=A.makeCode(settings);await A.change(code,()=>A.newRoom(code,player));inRoom(code,'host');ping('start');return;}
  const code=document.querySelector('#code').value.trim().toUpperCase(),el=document.querySelector('#error');
  if(!A.decode(code)){el.textContent='Code not recognized. Check all six characters.';return;}
  let who=null;
  await A.change(code,r=>{
    if(!r){who='host';return A.newRoom(code,player,true);}
    if(r.phase==='done'){el.textContent='This duel has ended. Ask for a new room code.';return;}
    if(r.host===player){who='host';return;}
    if(r.guest===player){who='guest';return;}
    if(r.guest||r.phase!=='lobby'){el.textContent='This room is full. Try a new code.';return;}
    who='guest';r.guest=player;return r;
  });
  if(who){inRoom(code,who);ping('start');}
 }catch{const el=document.querySelector('#error');if(el)el.textContent='Could not open the room. Please retry.';else toast('Could not open the room. Please retry.');}
 finally{submitting=false;}
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
document.addEventListener('keydown',e=>{
 if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||modal.open||e.target.matches('input,select,textarea'))return;
 const k=e.key.toLowerCase();if(k==='m')action('sound');else if(screen==='home'&&k==='c')action('create');else if(screen==='home'&&k==='j')action('join');else if(screen==='battle'&&/^[1-4]$/.test(k))choose(Number(k)-1);
});
async function tick(){
 if(!roomCode)return;
 const r=A.read(roomCode);if(!r)return;
 const now=Date.now();
 if(r.phase==='round'&&(now>=r.deadline||(r.guest==='cpu'&&!r.answers.guest&&now>=r.bot.time)))await actRoom(f=>A.settle(f)?f:null);
 else drawRoom();
}
window.addEventListener('storage',e=>{if(e.key==='pixelduel.room.'+roomCode)drawRoom();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
setInterval(tick,240);syncSound();
const restored=JSON.parse(sessionGet('pixelduel.active')||'null');
if(restored&&A.read(restored[0])?.[restored[1]]===player)inRoom(...restored);else home();
