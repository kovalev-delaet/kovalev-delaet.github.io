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

/* Floating contact shortcuts, first-party site only. No external traffic until visitor activates a link. */
(() => {
  const clean=location.pathname.replace(/index\.html$/i,'');
  if(!/^(?:\/|\/en\.html|\/(?:en\/)?(?:analytics|crm|developments|digital-business|documents|mobile-apps|offers|presentations|sales|system|web)\/|\/(?:en\/)?developments\/(?:beauty-studio|clinic-app|pdf-moment)\/)$/.test(clean)||document.getElementById('kd-contact-widget'))return;
  const en=document.documentElement.lang==='en';
  const labels=en?{contact:'Contact us',call:'Call us',tg:'Telegram',wa:'WhatsApp'}:{contact:'\u0421\u0432\u044f\u0437\u0430\u0442\u044c\u0441\u044f',call:'\u041f\u043e\u0437\u0432\u043e\u043d\u0438\u0442\u044c',tg:'Telegram',wa:'WhatsApp'};
  const svg=(path,fill=false)=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" '+(fill?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"')+'>'+path+'</svg>';
  const call=svg('<path d="M7.1 3.2c-.7-.5-2.8-.1-3.5.8-1.6 2 0 7.6 4.1 11.7s9.7 5.7 11.7 4.1c.9-.7 1.3-2.8.8-3.5l-4.1-3.1a1.2 1.2 0 0 0-1.6.1l-1.6 1.6a16.6 16.6 0 0 1-3.8-3.8l1.6-1.6a1.2 1.2 0 0 0 .1-1.6z"/>');
  const tg=svg('<path d="M21.3 3.2 2.7 10.4c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 11-6.9c.5-.3.9-.1.5.3L10 15l-.3 4.9c.5 0 .8-.2 1-.4l2.3-2.2 4.8 3.6c.9.5 1.5.2 1.7-.9l3.2-15.1c.3-1.3-.5-2-1.4-1.7Z"/>',true);
  const wa=svg('<path d="M20.5 11.8a8.6 8.6 0 0 1-12.8 7.5L3 20.6l1.2-4.5a8.6 8.6 0 1 1 16.3-4.3Z"/><path d="M8.2 7.7c-.3-.7-.6-.7-.9-.7h-.5c-.6 0-1.2.9-1.2 2 0 1.8 2 4 2.3 4.3.3.3 2.6 3.5 6.1 3.5 1.1 0 2.1-.7 2.3-1.4.2-.7.2-1-.2-1.2l-2.1-1.1c-.4-.2-.6-.1-.8.2l-.8.9c-.2.2-.4.2-.7.1a8.1 8.1 0 0 1-3.4-3c-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.5 0-.8z" fill="currentColor" stroke="none"/>');
  const close=svg('<path d="m6 6 12 12M18 6 6 18"/>');
  const root=document.createElement('div');root.id='kd-contact-widget';
  const sheet=document.createElement('style');sheet.textContent=`
#kd-contact-widget{position:fixed;right:max(15px,env(safe-area-inset-right));bottom:calc(max(15px,env(safe-area-inset-bottom)) + var(--kd-offset,0px));z-index:39;display:flex;flex-direction:column;align-items:center;gap:8px;isolation:isolate}
#kd-contact-widget button,#kd-contact-widget a{display:grid;place-items:center;box-sizing:border-box;width:50px;height:50px;min-width:50px;padding:0;border:1px solid #e6bd77;border-radius:50%;background:#141517;color:#edc783;cursor:pointer;text-decoration:none;box-shadow:0 6px 20px #0005;transition:transform .2s ease,background .2s ease,color .2s ease;outline-offset:3px}
#kd-contact-widget button{width:56px;height:56px;background:linear-gradient(145deg,#ffe5a7,#b88b45);color:#171410;border:1px solid #f3d394;box-shadow:0 8px 26px #0007}
#kd-contact-widget svg{width:25px;height:25px;display:block}
#kd-contact-widget button:hover,#kd-contact-widget a:hover{transform:translateY(-2px);background:#f3d394;color:#171410}
#kd-contact-widget :focus-visible{outline:2px solid #fff}
#kd-contact-widget .kd-contact-options{display:flex;flex-direction:column;align-items:center;gap:8px;padding:5px;border-radius:32px;background:#131416ec;border:1px solid #cfa86b66;box-shadow:0 8px 28px #0005;animation:kd-contact-in .22s ease both}
#kd-contact-widget .kd-contact-options[hidden]{display:none!important}
#kd-contact-widget .kd-tg{color:#62c5fa}#kd-contact-widget .kd-wa{color:#47da86}#kd-contact-widget a:hover{color:#171410}
@keyframes kd-contact-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@media (max-width:680px){#kd-contact-widget{right:max(10px,env(safe-area-inset-right));gap:7px}#kd-contact-widget button{width:52px;height:52px}#kd-contact-widget .kd-contact-options{gap:7px}#kd-contact-widget a{width:46px;height:46px;min-width:46px}body:has(#kd-contact-widget){padding-bottom:72px}}
@media (prefers-reduced-motion:reduce){#kd-contact-widget *,#kd-contact-widget *::before{animation:none!important;transition:none!important}}
body:has(dialog[open]) #kd-contact-widget,body:has(#kd-welcome:not([hidden])) #kd-contact-widget{visibility:hidden}
`.replace(/\n/g,'');
  document.head.append(sheet);
  const panel=document.createElement('div');panel.className='kd-contact-options';panel.id='kd-contact-options';panel.hidden=true;
  const add=(url,label,icon,cls)=>{const a=document.createElement('a');a.href=url;a.title=label;a.setAttribute('aria-label',label);a.className=cls||'';a.innerHTML=icon;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}panel.append(a)};
  add('tel:+79254303550',labels.call,call,'kd-call');
  add('https://t.me/Lewii2008',labels.tg,tg,'kd-tg');
  add('https://wa.me/79254303550',labels.wa,wa,'kd-wa');
  const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',labels.contact);button.title=labels.contact;button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',panel.id);button.innerHTML=call;
  root.append(panel,button);document.body.append(root);
  function open(v,restore=false){panel.hidden=!v;button.setAttribute('aria-expanded',String(v));button.innerHTML=v?close:call;if(restore)button.focus()}
  button.addEventListener('click',()=>{const v=panel.hidden;open(v);if(v)panel.querySelector('a').focus()});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();open(false,true)}});
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))open(false)});
  document.addEventListener('focusin',e=>{if(!root.contains(e.target)){open(false);const isInput=e.target.matches('input:not([type=button]),textarea,select,[contenteditable=true]');root.style.visibility=isInput?'hidden':''}});
  document.addEventListener('focusout',()=>requestAnimationFrame(()=>{if(!document.activeElement?.matches('input:not([type=button]),textarea,select,[contenteditable=true]'))root.style.visibility=''}));
  panel.addEventListener('click',()=>open(false,true));
  const notice=document.getElementById('privacyNotice');
  function place(){let offset=0;if(notice&&!notice.hidden){const r=notice.getBoundingClientRect();const w=root.getBoundingClientRect();if(r.height&&w.left<r.right&&w.right>r.left)offset=Math.max(0,innerHeight-r.top-15+10)}root.style.setProperty('--kd-offset',offset+'px')}
  if(notice){new ResizeObserver(place).observe(notice);new MutationObserver(place).observe(notice,{attributes:true,attributeFilter:['hidden','class','style']})}
  addEventListener('resize',place);place();
})();
