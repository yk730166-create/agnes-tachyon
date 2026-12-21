
(() => {
  const get = id => document.getElementById(id);
  const read = key => {try {return localStorage.getItem(key)} catch {return null}};
  const write = (key,value) => {try {localStorage.setItem(key,value)} catch {}};
  const dance=get('dance'),motion=get('motion'),power=get('power'),sound=get('sound');
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  const core='agnes-setup-core-online-v1', effects='agnes-setup-effects-v1';
  const song=new Audio(), voice=get('voice'), qs=get('questions');
  let video=get('sprite'),back=get('back'),clip='',next='',revision=0,visible=true;
  let awake=read(core)!=='offline', stopped=pref.matches||read(effects)==='off', music=false, alternate=false;
  let dancing=false;
  song.volume=.3;
  function buttons(){
    power.textContent=awake?'Rest':'Wake up';
    power.setAttribute('aria-pressed',String(awake));
    dance.textContent=dancing?'Stop':'Dance';
    motion.textContent=stopped?'Play':'Pause';
  }
  function run(){
    buttons();
    if(stopped||document.hidden||!visible||next){video.pause();song.pause();return}
    const ticket=revision;
    video.play().catch(e=>{if(ticket===revision&&e.name!=='AbortError'){stopped=true;buttons()}});
    if(dancing){
      song.muted=!music;
      song.play().catch(e=>{if(ticket===revision&&e.name!=='AbortError')rest()});
    }
  }
  function show(name){
    const ticket=++revision;
    song.pause();video.pause();back.pause();
    next=name; dancing=name==='emote1'||name==='emote3';
    buttons();
    const incoming=back;
    incoming.onloadeddata=()=>{
      if(ticket!==revision)return;
      next='';clip=name;
      video.hidden=true;incoming.hidden=false;
      back=video;video=incoming;
      video.loop=dancing||clip==='idle'||clip==='sleep';
      video.playbackRate=clip==='emote1'?0.58:clip==='emote3'?0.68:0.72;
      video.onended=()=>{if(ticket===revision&&!video.loop)rest()};
      if(dancing)song.src='guide_media/agnes/'+clip+'.ogg';
      get('caption').textContent='Agnes · '+({idle:'Awake',intro:'Hello',click:'Surprised',sleep:'At rest',emote1:'Dancing',emote3:'Dancing',emote2:'All done'})[name];
      run();
    };
    incoming.onerror=()=>{
      if(ticket!==revision)return;
      next='';dancing=false;get('caption').textContent='Clip unavailable';buttons();
    };
    incoming.preload="auto";
    incoming.src='guide_media/agnes/'+name+'.webm';
  }
  function rest(){show(awake?'idle':'sleep')}
  function wake(){awake=true;write(core,'online')}
  power.onclick=()=>{awake=!awake;write(core,awake?'online':'offline');show(awake&&!stopped?'intro':awake?'idle':'sleep')};
  motion.onclick=()=>{stopped=!stopped;write(effects,stopped?'off':'on');run()};
  pref.onchange=()=>{if(pref.matches){stopped=true;run()}};
  get('stage').onclick=()=>{if(!dancing){wake();show(stopped?'idle':'click')}};
  dance.onclick=()=>{
    if(dancing){rest();return}
    wake();stopped=false;voice.pause();alternate=!alternate;show(alternate?'emote1':'emote3');
  };
  sound.onclick=()=>{
    music=!music;song.muted=!music;
    if(music)voice.pause();
    sound.textContent=music?'Sound on':'Sound off';sound.setAttribute('aria-pressed',String(music));
  };
  song.onended=song.onerror=()=>{if(dancing&&!next)rest()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.pause();run()});
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(get('stage'));
  voice.onplay=()=>{if(dancing)rest()};
  qs.onchange=()=>{
    get('answer').textContent=qs.selectedOptions[0].dataset.line;
    voice.src='guide_media/agnes/voice/'+qs.value+'.ogg';
  };
  qs.onchange();rest();
  const checks=[...document.querySelectorAll('.steps input')], progress='agnes-guide-steps-7';
  function mark(user){
    const n=checks.filter(c=>c.checked).length;
    get('meter').value=n;
    get('count').textContent=n===3?'All three done. See you on the desktop!':n+' of 3 complete';
    if(user){write(progress,checks.map(c=>Number(c.checked)).join(''));if(n===3&&!stopped&&dance.textContent!=='Stop')show('emote2')}
  }
  checks.forEach((c,i)=>{c.checked=(read(progress)||'')[i]==='1';c.onchange=()=>mark(true)});
  mark(false);
  get('find').oninput=e=>{
    let count=0;
    for(const row of document.querySelectorAll('#fixes details')){
      row.hidden=!row.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase());
      if(!row.hidden)count++;
    }
    get('empty').hidden=!!count;
  };
})();
