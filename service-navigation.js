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
  const maxIcon='<img src="data:image/png;base64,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" width="25" height="25" alt="" aria-hidden="true">';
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
#kd-contact-widget .kd-max img{width:25px;height:25px;object-fit:contain;display:block}
@media (max-height:520px){#kd-contact-widget{align-items:flex-end}#kd-contact-widget .kd-contact-options{flex-direction:row;max-width:calc(100vw - 28px);gap:5px}}
@media (prefers-reduced-motion:reduce){#kd-contact-widget *,#kd-contact-widget *::before{animation:none!important;transition:none!important}}
body:has(dialog[open]) #kd-contact-widget,body:has(#kd-welcome:not([hidden])) #kd-contact-widget{visibility:hidden}
`.replace(/\n/g,'');
  document.head.append(sheet);
  const panel=document.createElement('div');panel.className='kd-contact-options';panel.id='kd-contact-options';panel.hidden=true;
  const add=(url,label,icon,cls)=>{const a=document.createElement('a');a.href=url;a.title=label;a.setAttribute('aria-label',label);a.className=cls||'';a.innerHTML=icon;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}panel.append(a)};
  add('tel:+79254303550',labels.call,call,'kd-call');
  add('https://t.me/Lewii2008',labels.tg,tg,'kd-tg');
  add('https://wa.me/79254303550',labels.wa,wa,'kd-wa');
  add('https://max.ru/u/f9LHodD0cOLjRnz8AHZk-ezawutPIr8iwdxvCRpQ3TyhmuLSXQU18Dp98q8','MAX',maxIcon,'kd-max');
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
