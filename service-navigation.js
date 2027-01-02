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


/* Unified contact routing and movable contact control. */
(()=>{
 const en=document.documentElement.lang==='en', t=(ru,eng)=>en?eng:ru;
 const phone='+79254303550', tg='https://t.me/Lewii2008', bot='https://t.me/KovalevDelaet_Assistant_bot', wa='https://wa.me/79254303550', max='https://max.ru/u/f9LHodD0cOLjRnz8AHZk-ezawutPIr8iwdxvCRpQ3TyhmuLSXQU18Dp98q8', mail='mailto:kdelaetbiz@gmail.com';
 if(!document.querySelector('header')||document.getElementById('kd-unified-contact'))return;
 const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
 const icons={
 call:svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.3 4.2 2 2 0 0 1 4.3 2h3a2 2 0 0 1 2 1.7l.8 3.2a2 2 0 0 1-.5 2l-1.3 1.3a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2-.5l3.2.8a2 2 0 0 1 1.2 1.7z"/>'),
 tg:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#229ED9"/><path d="M5.2 11.6 18.4 6.5c.6-.2 1 .2.8.9l-2.2 10.3c-.1.7-.7.9-1.3.5l-3.4-2.5-1.7 1.7c-.2.2-.3.3-.7.3l.3-3.5 6.3-5.7c.3-.3-.1-.4-.4-.2l-7.8 4.9-3.3-1c-.7-.2-.7-.6.2-1.1z" fill="#fff"/></svg>',
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#25D366"/><g fill="none" stroke="#fff" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M18.8 11.7a6.9 6.9 0 0 1-10.2 6l-3.6 1 1-3.4a6.9 6.9 0 1 1 12.8-3.6z"/><path d="M9.3 8.4c-.5.2-1 1-.7 1.9.7 2.4 2.8 4.5 5.2 5.2.9.3 1.7-.2 1.9-.7l.3-1-2.1-1-.8.9c-1.3-.6-2.3-1.6-2.9-2.9l.9-.8-1-2.1z"/></g></svg>',
 max:"<img src=\"data:image/png;base64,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\" width=\"25\" height=\"25\" alt=\"\" aria-hidden=\"true\">",
 mail:svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
 chat:svg('<path d="M21 11a9 9 0 0 1-9 9H4l2-4a9 9 0 1 1 15-5z"/>')
 };
 const style=document.createElement('style');style.textContent=".kd-legacy-contact{display:none!important}#kd-unified-contact{box-sizing:border-box;width:min(92vw,400px);max-height:85dvh;overflow:auto;background:#18191c;color:#f5f2ec;border:1px solid #cfa86b;border-radius:22px;padding:24px;box-shadow:0 18px 70px #0009;font:16px/1.45 Arial,sans-serif}#kd-unified-contact::backdrop{background:#0009;backdrop-filter:blur(4px)}#kd-unified-contact h2{font-size:23px;margin:0 30px 18px 0;color:#f5f2ec}#kd-unified-contact button,#kd-unified-contact a{font:inherit;cursor:pointer}#kd-unified-contact .kd-close{position:absolute;right:16px;top:12px;background:none;border:0;color:#e4b46a;font-size:28px}#kd-unified-contact .kd-choice-list{display:grid;gap:10px}#kd-unified-contact .kd-choice-list>*{display:flex;align-items:center;gap:13px;width:100%;padding:12px 15px;min-height:48px;color:#edc783;background:transparent;border:1px solid #b68b4f;border-radius:12px;text-align:left;text-decoration:none}#kd-unified-contact svg{width:22px;height:22px;flex:none}#kd-unified-contact .kd-back{margin-top:14px;background:none;border:0;color:#edc783;padding:6px}#kd-contact-widget{position:fixed;right:max(15px,env(safe-area-inset-right));bottom:max(15px,env(safe-area-inset-bottom));z-index:39;display:flex;align-items:center;justify-content:center;isolation:isolate}#kd-contact-widget button,#kd-contact-widget a{display:grid;place-items:center;box-sizing:border-box;width:46px;height:46px;padding:0;border:1px solid #d5ad69;border-radius:50%;background:#19191b;color:#edc783;cursor:pointer;text-decoration:none;box-shadow:0 5px 18px #0006}#kd-contact-widget .kd-float-trigger{width:66px;height:66px;touch-action:none;user-select:none;background:linear-gradient(120deg,#ad7832,#ffe7a9 40%,#c18a3d 70%,#ffe4a3);background-size:230% 230%;color:#171410;border:1px solid #f6d69a;animation:kd-gold-shine 5s ease-in-out infinite;cursor:grab}#kd-contact-widget .kd-float-trigger:active{cursor:grabbing}#kd-contact-widget svg{width:24px;height:24px}#kd-contact-widget .kd-float-trigger svg{width:30px;height:30px}#kd-contact-widget .kd-contact-options{position:absolute;display:flex;gap:7px;flex-direction:column;background:#151517ed;border:1px solid #bd975b;border-radius:28px;padding:5px;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%)}#kd-contact-widget .kd-contact-options[hidden]{display:none!important}#kd-contact-widget.kd-panel-left .kd-contact-options{left:auto;right:0;transform:none}#kd-contact-widget:not(.kd-panel-left) .kd-contact-options{left:0;transform:none}#kd-contact-widget.kd-panel-below .kd-contact-options{top:calc(100% + 8px);bottom:auto}body:has(dialog[open]) #kd-contact-widget,body:has(#kd-welcome:not([hidden])) #kd-contact-widget{visibility:hidden}@keyframes kd-gold-shine{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}.kd-single-contact svg{width:20px;height:20px}.kd-product-preview.kd-harmonized-preview{display:grid!important;place-items:center!important;background:radial-gradient(ellipse at 75% 15%,#443321,#18191c 70%)!important}.kd-harmonized-preview>svg{width:56%;height:56%;max-width:90px;max-height:90px;color:#e4b46a;filter:drop-shadow(0 3px 8px #c28c4540)}@media(max-width:680px){#kd-contact-widget .kd-float-trigger{width:60px;height:60px}#kd-contact-widget{right:max(10px,env(safe-area-inset-right))}}@media(prefers-reduced-motion:reduce){#kd-contact-widget .kd-float-trigger{animation:none}}";style.textContent+="#kd-contact-widget::before,#kd-contact-widget::after{content:\"\";position:absolute;inset:0;border:1px solid #e8bc70;border-radius:50%;pointer-events:none;z-index:-1;opacity:0;animation:kd-contact-ripple 3.2s ease-out infinite}#kd-contact-widget::after{animation-delay:-1.6s}#kd-contact-widget:has(.kd-float-trigger[aria-expanded=true])::before,#kd-contact-widget:has(.kd-float-trigger[aria-expanded=true])::after{animation:none;opacity:0}@keyframes kd-contact-ripple{0%{transform:scale(1);opacity:.48;box-shadow:0 0 8px #e4b46a33}75%,100%{transform:scale(1.65);opacity:0;box-shadow:0 0 16px #e4b46a00}}#kd-contact-widget .kd-float-trigger{position:relative}#kd-unified-contact .kd-choice-list svg,#kd-contact-widget .kd-contact-options svg{display:block;flex:none}@media(prefers-reduced-motion:reduce){#kd-contact-widget::before,#kd-contact-widget::after{animation:none!important;opacity:0!important}}";document.head.append(style);
 const d=document.createElement('dialog');d.id='kd-unified-contact';d.setAttribute('aria-labelledby','kd-contact-title');
 document.body.append(d);
 let last=null;
 const names={call:t('Позвонить','Call'),tg:'Telegram',wa:'WhatsApp',max:'MAX',mail:t('Электронная почта','Email'),chat:t('Связаться','Contact us')};
 function show(view='main',trigger=null){
  if(trigger)last=trigger;
  const title={main:t('Связаться','Contact us'),phone:t('Телефон или мессенджер','Phone or messenger'),telegram:'Telegram'}[view];
  const options=view==='main'?[['call',null,'phone'],['tg',null,'telegram'],['wa',wa],['max',max],['mail',mail]]:view==='phone'?[['call','tel:'+phone],['tg',null,'telegram'],['wa',wa],['max',max]]:[['tg',bot,null,t('Получить консультацию у бота','Consult the bot')],['tg',tg,null,t('Написать напрямую','Message us directly')]];
  d.replaceChildren();
  const close=document.createElement('button');close.type='button';close.className='kd-close';close.textContent='×';close.setAttribute('aria-label',t('Закрыть','Close'));close.onclick=()=>d.close();
  const h=document.createElement('h2');h.id='kd-contact-title';h.textContent=title;
  d.append(close,h);
  const list=document.createElement('div');list.className='kd-choice-list';
  for(const [icon,url,next,label] of options){
   const el=document.createElement(url?'a':'button');if(url){el.href=url;if(url.startsWith('https:')){el.target='_blank';el.rel='noopener noreferrer'}}else{el.type='button';el.onclick=()=>show(next)}
   el.dataset.kdIcon=icon;el.innerHTML=icons[icon];const span=document.createElement('span');span.textContent=label||names[icon];el.append(span);list.append(el);
  }
  d.append(list);
  if(view!=='main'){const back=document.createElement('button');back.type='button';back.className='kd-back';back.textContent=t('Назад','Back');back.onclick=()=>show('main');d.append(back)}
  if(!d.open)d.showModal();
  close.focus();
 }
 d.addEventListener('close',()=>{last?.focus?.();last=null});
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 document.addEventListener('click',e=>{
  const link=e.target instanceof Element?e.target.closest('a[href]'):null;
  if(link&&!d.contains(link)&&link.id!=='serviceBriefSend'){
   const href=link.getAttribute('href')||'';
   if(/^https:\/\/t\.me\/(?:Lewii2008|KovalevDelaet_Assistant_bot)(?:[/?#]|$)/i.test(href)){e.preventDefault();e.stopImmediatePropagation();show('telegram',link);return}
   if(/^tel:/i.test(href)){e.preventDefault();e.stopImmediatePropagation();show('phone',link);return}
  }
  const el=e.target instanceof Element?e.target.closest('[data-contact],[data-callback],#fromBrief'):null;
  if(!el)return;e.preventDefault();e.stopImmediatePropagation();show(el.matches('[data-callback],#fromBrief')?'phone':'main',el);
 },true);
 const enhance=()=>{
  document.querySelectorAll('#contact .cta-actions').forEach(box=>{
   const b=document.createElement('button');b.type='button';b.className='btn ghost kd-single-contact';b.innerHTML=icons.chat;const s=document.createElement('span');s.textContent=names.chat;b.append(s);b.onclick=()=>show('main',b);box.replaceChildren(b);
  });
  document.querySelectorAll('dialog#modal').forEach(dialog=>{
   const old=[...dialog.querySelectorAll('.modal-contact-action,.contact-note')];
   if(!old.length)return;
   old.forEach(el=>el.classList.add('kd-legacy-contact'));
   const b=document.createElement('button');b.type='button';b.className='btn ghost kd-single-contact';b.innerHTML=icons.chat;const label=document.createElement('span');label.textContent=t('Выбрать способ связи','Choose contact method');b.append(label);
   b.onclick=()=>{dialog.close();show('main',b)};old[0].before(b);
  });
  document.querySelectorAll('.kd-product-preview--clinic,.kd-product-preview--pdf').forEach(el=>{
   const isPdf=el.classList.contains('kd-product-preview--pdf');
   el.classList.add('kd-harmonized-preview');el.removeAttribute('aria-label');el.setAttribute('aria-hidden','true');
   el.innerHTML=isPdf?svg('<path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h5"/>'):svg('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4M10 18h4M9 9h6M9 12h6"/>');
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance);else enhance();
 const root=document.createElement('div');root.id='kd-contact-widget';
 const panel=document.createElement('div');panel.className='kd-contact-options';panel.id='kd-contact-options';panel.hidden=true;
 for(const [key,url] of [['call',null],['tg',null],['wa',wa],['max',max]]){
  const el=document.createElement(url?'a':'button');if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer'}else{el.type='button';el.onclick=()=>{open(false);show(key==='tg'?'telegram':'phone',button)}}
  el.dataset.kdIcon=key;el.innerHTML=icons[key];el.setAttribute('aria-label',names[key]);el.title=names[key];panel.append(el);
 }
 const button=document.createElement('button');button.type='button';button.className='kd-float-trigger';button.setAttribute('aria-label',names.chat);button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',panel.id);button.innerHTML=icons.call;
 root.append(panel,button);document.body.append(root);
 function open(v){panel.hidden=!v;button.setAttribute('aria-expanded',String(v))}
 const key='kd-contact-position-v2';let pos=null,drag=null,suppress=false;
 const clamp=(v,min,max)=>Math.max(min,Math.min(v,Math.max(min,max)));
 function place(){
  const size=button.getBoundingClientRect().width, gap=10;
  if(pos){pos.x=clamp(pos.x,gap,innerWidth-size-gap);pos.y=clamp(pos.y,gap,innerHeight-size-gap);root.style.left=pos.x+'px';root.style.top=pos.y+'px';root.style.right='auto';root.style.bottom='auto';}
  const r=button.getBoundingClientRect();root.classList.toggle('kd-panel-below',r.top<innerHeight-r.bottom);
  root.classList.toggle('kd-panel-left',r.right>innerWidth/2);
 }
 try{const p=JSON.parse(localStorage.getItem(key));if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))pos=p}catch(_){}
 place();addEventListener('resize',place);
 button.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;const r=button.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false};suppress=false;button.setPointerCapture(e.pointerId)});
 button.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<6)return;drag.moved=true;suppress=true;open(false);pos={x:drag.left+dx,y:drag.top+dy};place()});
 function end(e){if(!drag||drag.id!==e.pointerId)return;if(drag.moved){try{localStorage.setItem(key,JSON.stringify(pos))}catch(_){}}drag=null}
 button.addEventListener('pointerup',end);button.addEventListener('pointercancel',end);button.addEventListener('lostpointercapture',end);
 button.addEventListener('click',e=>{if(suppress&&e.detail!==0){suppress=false;e.preventDefault();return}suppress=false;open(panel.hidden);place()});
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))open(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false);button.focus()}});
})();

/* Optical sizing: brand marks remain legible on mobile. */
(()=>{const s=document.createElement('style');s.textContent='#kd-contact-widget .kd-contact-options [data-kd-icon="tg"] svg,#kd-contact-widget .kd-contact-options [data-kd-icon="wa"] svg{width:34px!important;height:34px!important}#kd-unified-contact [data-kd-icon="tg"] svg,#kd-unified-contact [data-kd-icon="wa"] svg{width:30px!important;height:30px!important}';document.head.append(s)})();
