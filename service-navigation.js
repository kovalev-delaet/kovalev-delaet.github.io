(()=>{const toggle=document.querySelector('[data-services-toggle]'),menu=document.getElementById('service-menu');if(!toggle||!menu)return;const header=toggle.closest('header'),desktop=matchMedia('(min-width:681px) and (hover:hover) and (pointer:fine)');let timer=0;function place(){if(!desktop.matches)return;const t=toggle.getBoundingClientRect(),h=header.getBoundingClientRect(),w=menu.offsetWidth||320;const left=Math.max(12,Math.min(t.left+(t.width-w)/2,innerWidth-w-12));menu.style.setProperty('--service-menu-left',(left-h.left)+'px')}function cancel(){clearTimeout(timer)}function set(open,focus=false){cancel();menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(open)place();if(focus)toggle.focus()}function leave(){cancel();if(desktop.matches)timer=setTimeout(()=>{if(!toggle.matches(':hover')&&!menu.matches(':hover'))set(false)},220)}toggle.addEventListener('pointerenter',e=>{if(desktop.matches&&e.pointerType==='mouse')set(true)});toggle.addEventListener('pointerleave',leave);menu.addEventListener('pointerenter',cancel);menu.addEventListener('pointerleave',leave);toggle.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();set(desktop.matches&&e.detail>0?true:menu.hidden)});toggle.addEventListener('keydown',e=>{if(e.key===' '||e.key==='ArrowDown'){e.preventDefault();set(true);menu.querySelector('a')?.focus()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();set(false,true)}});document.addEventListener('click',e=>{if(!menu.hidden&&!toggle.contains(e.target)&&!menu.contains(e.target))set(false)});document.addEventListener('focusin',e=>{if(!menu.hidden&&!toggle.contains(e.target)&&!menu.contains(e.target))set(false)});menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});window.addEventListener('resize',()=>{if(!menu.hidden)place()});desktop.addEventListener('change',()=>set(false));})();


/* Site analytics — optional consent, limited events, no session recording. */
(() => {
  const ID=115576479, KEY='kd_analytics_consent_v1', SWITCH='disableYaCounter'+ID;
  let choice=null, started=false;
  window[SWITCH]=true;
  try { choice=localStorage.getItem(KEY); } catch (_) {}
  if(choice!=='yes' && choice!=='no') choice=null;
  const notice=document.getElementById('privacyNotice');
  const accept=document.getElementById('privacyRemember');
  const decline=document.getElementById('privacyDismiss');
  const settings=document.getElementById('privacyOpen');
  const description=document.getElementById('privacyText');
  const title=document.getElementById('privacyTitle');
  const more=notice?.querySelector('.privacy-actions a');
  if(!notice || !accept || !decline || !settings || !description || !title || !more) return;
  const english=document.documentElement.lang==='en';
  function renderSettings(showSettings){
    notice.classList.toggle('privacy-compact',!showSettings);
    title.hidden=!showSettings;
    decline.hidden=!showSettings;
    if(showSettings){
      title.textContent=english?'Privacy settings':'Настройки конфиденциальности';
      more.textContent=english?'Learn more':'Подробнее';
      description.replaceChildren(english
        ? 'Yandex Metrica measures visits and contact clicks with your permission. No session recording or form contents. You can change your choice at any time. '
        : 'Яндекс Метрика с вашего согласия учитывает посещения и переходы по контактам. Без записи сессий и полей форм. Выбор можно изменить в любое время. ',more);
      accept.textContent=english?'Allow analytics':'Разрешить аналитику';
      decline.textContent=english?'Without analytics':'Без аналитики';
    }else{
      more.textContent='cookie';
      description.replaceChildren(english?'We use ':'Мы используем ',more,english
        ? ' for website analytics. By clicking OK, you allow analytics.'
        : ' для аналитики сайта. Нажимая «ОК», вы разрешаете аналитику.');
      accept.textContent=english?'OK':'ОК';
    }
  }
  renderSettings(false);
  notice.hidden=choice!==null;
  function enable(){
    if(started || choice!=='yes') return;
    started=true; window[SWITCH]=false;
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      k=e.createElement(t); a=e.getElementsByTagName(t)[0];
      k.async=1; k.src=r; a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+ID,'ym');
    let ref='';
    try { if(document.referrer) ref=new URL(document.referrer).origin; } catch (_) {}
    window.ym(ID,'init',{ssr:true,clickmap:false,trackLinks:false,webvisor:false,
      accurateTrackBounce:true,disableYtm:true,sendTitle:false,
      referrer:ref,url:location.origin+location.pathname});
  }
  function remember(v){
    choice=v;
    try{localStorage.setItem(KEY,v)}catch(_){}
    notice.hidden=true;
    if(v==='yes') enable();
    else {
      window[SWITCH]=true;
      // Disable future collection immediately and start a fresh page without the tag.
      if(started) {
        try {
          for(const item of document.cookie.split(';')){
            const name=item.split('=')[0].trim();
            if(/^_ym_/.test(name)){
              document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax';
              document.cookie=name+'=; Max-Age=0; Path=/; Domain=.kovalev-delaet.ru; SameSite=Lax';
            }
          }
        } catch(_){}
        location.reload();
      }
    }
  }
  accept.onclick=()=>remember('yes');
  decline.onclick=()=>remember('no');
  settings.onclick=()=>{renderSettings(true);notice.hidden=false;accept.focus()};
  window.addEventListener('storage',e=>{
    if(e.key===KEY && e.newValue!==choice) location.reload();
  });
  document.addEventListener('click',e=>{
    if(choice!=='yes' || !started || typeof window.ym!=='function')return;
    const link=e.target instanceof Element?e.target.closest('a[href]'):null;
    if(!link)return;
    const href=link.getAttribute('href')||'';
    let goal=null;
    if(/^tel:/i.test(href)) goal='kd_phone_click';
    else {
      try {
        const u=new URL(href,location.href);
        if(u.hostname==='t.me' && /^\/(?:Lewii2008|KovalevDelaet_Assistant_bot)(?:\/|$)/i.test(u.pathname))goal='kd_telegram_click';
        else if(u.hostname==='forms.yandex.ru' && /^\/u\/6b161be1ba5f02f2df2dd9c3\/?$/.test(u.pathname))goal='kd_form_open';
      }catch(_){}
    }
    if(goal)window.ym(ID,'reachGoal',goal);
  },true);
  enable();
})();

/* Shared contact CTA: keep address visible, make the email action explicit. */
(()=>{const english=document.documentElement.lang==='en';document.querySelectorAll('dialog a.modal-contact-action[href="mailto:kdelaetbiz@gmail.com"]').forEach(link=>{const label=link.querySelector('span');if(!label)return;label.textContent=(english?'Email us: ':'Написать: ')+'kdelaetbiz@gmail.com';link.setAttribute('aria-label',(english?'Email us at ':'Написать на ')+'kdelaetbiz@gmail.com');});})();