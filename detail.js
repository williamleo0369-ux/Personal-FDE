document.documentElement.classList.add("active-js");
const toggle=document.getElementById('language');
const msg=document.querySelector('.copy-msg');
let lang=new URL(location.href).searchParams.get('lang');
if(!['en','zh'].includes(lang)){
 lang='zh';
 try{if(localStorage.getItem('william-fde-preview-language')==='en')lang='en'}catch{}
}
function translate(){
 const en=lang==='en';
 document.documentElement.lang=en?'en':'zh-CN';
 document.querySelectorAll('[data-en]').forEach(n=>n.textContent=n.dataset[lang]);
 document.querySelectorAll('[data-route],.wordmark').forEach(n=>{
  const url=new URL(n.dataset.route||'./',location.href);
  url.searchParams.set('lang',lang);
  n.href=url;
 });
 document.title=document.querySelector('.case-cover .eyebrow').textContent+' · William Lee';
 toggle.textContent=en?'中文':'EN';
 toggle.setAttribute('aria-label',en?'切换为中文':'Switch to English');
 document.querySelector('.wordmark').setAttribute('aria-label',en?'William Lee home':'William Lee 首页');
 msg.hidden=true;
}
toggle.onclick=()=>{
 const chapter=[...document.querySelectorAll('.chapter')].find(n=>n.getBoundingClientRect().bottom>110);
 const y=chapter?.getBoundingClientRect().top;
 lang=lang==='zh'?'en':'zh';
 const url=new URL(location.href);url.searchParams.set('lang',lang);
 history.replaceState(null,'',url);
 try{localStorage.setItem('william-fde-preview-language',lang)}catch{}
 translate();
 if(chapter && y<110)window.scrollBy({top:chapter.getBoundingClientRect().top-y,behavior:'instant'});
};
let timer;
document.getElementById('copy-link').onclick=async()=>{
 const url=new URL(location.href);url.searchParams.set('lang',lang);
 clearTimeout(timer);msg.hidden=false;
 try{
  await navigator.clipboard.writeText(url.href);
  msg.textContent=lang==='en'?'Link copied · Access settings unchanged':'链接已复制，访问权限不变';
  timer=setTimeout(()=>msg.hidden=true,2400);
 }catch{
  msg.textContent=lang==='en'?'Select and copy the link':'请长按复制链接';
  const input=document.createElement('input');input.readOnly=true;input.value=url.href;msg.append(input);input.focus();input.select();
  input.onblur=()=>{msg.hidden=true};
 }
};
translate();
