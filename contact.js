
const legacyReceiver='https://script.google.com/macros/s/AKfycbx_GQp8ksRpW5EaDfavv-XgbrJEBPSC9C9AsTI9rRcfDlyHkCbdT6vbrlTlq9KZM_6saw/exec';
const form=document.querySelector('#letter'), msg=form.elements.message,kind=form.elements.kind;
const get=id=>document.getElementById(id);
let busy=false;
function display(){
  const bug=kind.value==='bug';
  document.title=bug?'Report a bug · MRA':'Share feedback · MRA';
  get('heading').textContent=bug?'What broke?':'Your idea.';
  get('help').textContent=bug?'Tell me what you clicked, what you expected and what happened instead. The app version helps too.':'What would you change about life with Miku, Rin and Agnes? A small detail is worth sending.';
  get('subject').textContent=bug?'What happened?':'Your message';
  msg.placeholder=bug?'I was trying to…':'It would help if…';
  get('send').textContent=bug?'Copy bug report':'Copy feedback';
  get('result').textContent='';
  get('editor').disabled=false;
  get('direct').href=get('next').href=legacyReceiver+'?kind='+kind.value+'&surface=guide&version=7.1.0';
}
kind.value=new URLSearchParams(location.search).get('kind')==='bug'?'bug':'feedback';
display();
form.onchange=e=>{if(e.target.name==='kind'){display();history.replaceState(null,'','?kind='+kind.value)}};
function count(){get('counter').textContent=msg.value.length.toLocaleString('en-US')+' / 6,000'}
msg.oninput=()=>{count();get('result').textContent=''};
addEventListener('beforeunload',ev=>{if(busy||msg.value.trim()){ev.preventDefault();ev.returnValue=true}});
form.onsubmit=async e=>{
  e.preventDefault();
  if(busy)return;
  const text=msg.value.trim(),out=get('result');
  if(text.length<3||text.length>6000){out.textContent='Write between 3 and 6,000 characters.';msg.focus();return}
  if(/(?:sk-[A-Za-z0-9_-]{12,}|AIza[\w-]{20,}|ghp_|github_pat_|Bearer\s+\S{8,}|[a-z]:[\\/]Users[\\/])/i.test(text)){out.textContent='Remove keys and personal paths first.';msg.focus();return}
  busy=true;
  try{
    await navigator.clipboard.writeText(text);
    out.textContent='Copied. Open the form, paste your message and press Send there. Nothing has been sent yet.';
  }catch{
    msg.focus();msg.select();
    out.textContent='Copy the selected text, then open the form, paste and send.';
  }finally{busy=false}
};
