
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
  get('send').textContent=bug?'Send bug report':'Send feedback';
  get('fallback').href=legacyReceiver+'?kind='+kind.value+'&surface=guide&version=7.1.0';
}
kind.value=new URLSearchParams(location.search).get('kind')==='bug'?'bug':'feedback';
display();
form.onchange=e=>{if(e.target.name==='kind'){display();history.replaceState(null,'','?kind='+kind.value)}};
function count(){get('counter').textContent=msg.value.length.toLocaleString('en-US')+' / 6,000'}
msg.oninput=count;
addEventListener('beforeunload',ev=>{if(busy||msg.value.trim()||get('contact').value){ev.preventDefault();ev.returnValue=true}});
form.onsubmit=async e=>{
  e.preventDefault();
  if(busy)return;
  const text=msg.value.trim(),out=get('result'), email=get('contact');
  get('fallback').hidden=true;
  if(text.length<3||text.length>6000){out.textContent='Write between 3 and 6,000 characters.';msg.focus();return}
  if(email.value&&!email.validity.valid){out.textContent='Check your email address or leave it blank.';email.focus();return}
  if(/(?:sk-[A-Za-z0-9_-]{12,}|AIza[\w-]{20,}|ghp_|github_pat_|Bearer\s+\S{8,}|[a-z]:[\\/]Users[\\/])/i.test(text)){out.textContent='Remove keys and personal paths first.';msg.focus();return}
  const body=new URLSearchParams({kind:kind.value,message:text,contact:email.value.trim(),website:get('website').value,surface:'setup-guide',version:'7.1.0'});
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000);
  busy=true;form.querySelector('fieldset').disabled=true;get('send').textContent='Sending…';out.textContent='';
  try {
    const r=await fetch(legacyReceiver,{method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',signal:abort.signal});
    if(!r.ok)throw Error();
    const reply=await r.json();
    if(reply.ok!==true||typeof reply.id!=='string'||!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(reply.id))throw Error();
    msg.value='';email.value='';count();out.textContent='Received. Thank you! Reference: '+reply.id;
  }catch{
    out.textContent='No receipt came back. Your message is still here and may already have arrived. Wait before trying again.';
    get('fallback').hidden=false;
  }finally{clearTimeout(timer);busy=false;form.querySelector('fieldset').disabled=false;display();out.focus()}
};
