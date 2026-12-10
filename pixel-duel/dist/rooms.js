/* A code carries the match settings and seed. Live tabs share their round state locally. */
window.Arcade = (() => {
  const subjects = ['Science','Maths','Geography','Civics','History','Economics'];
  const modes = ['Easy','Medium','Hard'];
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const roomKey = code => 'pixelduel.room.' + code;
  const memory = new Map();
  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)) ?? memory.get(key); }
    catch { return memory.get(key); }
  }
  function save(key,value) {
    memory.set(key,value);
    try { localStorage.setItem(key,JSON.stringify(value)); } catch { /* Private sessions can play in memory. */ }
  }
  function checksum(digits) {
    return alphabet[[...digits].reduce((total,c,i) => total+(i*2+1)*alphabet.indexOf(c),7)%32];
  }
  function makeCode(s) {
    const settings = (((Number(s.grade)-9)*6 + subjects.indexOf(s.subject))*3 + modes.indexOf(s.difficulty))*3 + (s.count-3);
    let code;
    do {
      const seed = crypto.getRandomValues(new Uint32Array(1))[0]%290000;
      let n = seed*108+settings;
      let digits = '';
      for (let i=0;i<5;i++) { digits=alphabet[n%32]+digits; n=Math.floor(n/32); }
      code=digits+checksum(digits);
    } while (load(roomKey(code)));
    return code;
  }
  function decode(code) {
    if(code.length!==6 || [...code].some(c=>!alphabet.includes(c)) || checksum(code.slice(0,5))!==code[5]) return null;
    const n=[...code.slice(0,5)].reduce((acc,c)=>acc*32+alphabet.indexOf(c),0);
    if(n>=290000*108)return null;
    let bits=n%108;
    const count=3+bits%3; bits=Math.floor(bits/3);
    const difficulty=modes[bits%3]; bits=Math.floor(bits/3);
    return {count,difficulty,grade:String(9+Math.floor(bits/6)),subject:subjects[bits%6],seed:Math.floor(n/108)};
  }
  function random(seed) {
    let value=seed>>>0;
    return () => { value=(Math.imul(value,1664525)+1013904223)>>>0; return value/4294967296; };
  }
  function newRoom(code,host,portable=false) {
    const s=decode(code);
    return {code,settings:s,host,guest:null,portable,phase:'lobby',index:0,history:[],created:Date.now(),questions:window.getQuestions(s.grade,s.subject,s.difficulty,s.count,random(s.seed))};
  }
  function read(code){return load(roomKey(code));}
  async function change(code,update){
    const run=()=>{const room=read(code);const next=update(room);if(next)save(roomKey(code),next);return next||room;};
    return navigator.locks? navigator.locks.request(roomKey(code),run):run();
  }
  function startRound(room,gate=false){
    const now=Date.now();
    room.phase='round';room.answers={};room.start=now+(gate?1400:0);
    room.deadline=room.start+({Easy:40,Medium:30,Hard:20}[room.settings.difficulty])*1000;
    if(room.guest==='cpu'){
      const rng=random(room.settings.seed+room.index*17071);
      const question=room.questions[room.index];
      const hits=rng()<({Easy:.50,Medium:.65,Hard:.78}[room.settings.difficulty]);
      room.bot={choice:hits?question.correct:(question.correct+1+Math.floor(rng()*3))%4,time:room.start+Math.round(3700+rng()*9000)};
    }
    return room;
  }
  function settle(room,now=Date.now()){
    if(room.phase!=='round')return false;
    let changed=false;
    if(room.guest==='cpu'&&!room.answers.guest&&now>=room.bot.time){
      room.answers.guest={choice:room.bot.choice,time:room.bot.time};changed=true;
    }
    if(now>=room.deadline || (room.answers.host && room.answers.guest)){
      const right=room.questions[room.index].correct;
      const h=room.answers.host,g=room.answers.guest;
      const hc=h?.choice===right,gc=g?.choice===right;
      let winner=null;
      if(hc&&gc)winner=h.time===g.time?'tie':h.time<g.time?'host':'guest';
      else if(hc)winner='host';else if(gc)winner='guest';
      room.history.push({winner,host:h?.choice??null,guest:g?.choice??null});
      room.phase='review';changed=true;
    }
    return changed;
  }
  return {subjects,modes,makeCode,decode,newRoom,read,change,startRound,settle,load,save};
})();
