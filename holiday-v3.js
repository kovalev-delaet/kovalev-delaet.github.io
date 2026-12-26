(function(){
 'use strict';
 const root=document.documentElement;
 const stamp=now=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const part=t=>parts.find(p=>p.type===t)?.value;return part('year')+'-'+part('month')+'-'+part('day');};
 const active=now=>{const d=stamp(now);return d>='2026-12-26'&&d<='2027-01-31';};
 let shown=false, stage=null,modified=[];
 const addCap=(el,cls='')=>{
   if(!el)return;
   if(getComputedStyle(el).position==='static'){el.classList.add('kd-snow-relative');modified.push(el);}
   const span=document.createElement('span');span.className='kd-snowcap '+cls;span.setAttribute('aria-hidden','true');el.append(span);
 };
 function decorate(){
   if(shown)return;shown=true;root.classList.add('kd-holiday');
   const header=document.querySelector('header');
   addCap(header,'kd-snowline-top');addCap(header,'kd-snowline-bottom');
   const nav=document.querySelector('#site-nav');addCap(nav);
   document.querySelectorAll('header .header-contact,main .hero-project-action,main .svc-actions>.btn.ghost,main .diagnostic-cta>.btn.ghost,main .kd-offer-action,main .kd-offer-card,main .pay-promise,main .scenario,main .visual,main .service,main .tile,main .docs-card,main .cta,main .docs-presentation').forEach(el=>addCap(el));
   const hero=document.querySelector('#home.hero');
   if(hero){
     stage=document.createElement('div');stage.className='kd-holiday-stage';stage.setAttribute('aria-hidden','true');
     const image=(klass,src,w,h)=>{const img=document.createElement('img');img.className=klass;img.src=src;img.alt='';img.width=w;img.height=h;img.decoding='async';img.draggable=false;return img;};
     stage.append(image('kd-holiday-tree','/assets/holiday-v3/christmas-tree.webp',720,1080),image('kd-holiday-ornaments','/assets/holiday-v3/ornaments.svg',220,270));hero.append(stage);
   }
   document.querySelectorAll('.kd-offer-hero-visual').forEach(img=>{
     img.dataset.holidayOriginal=img.getAttribute('src');img.dataset.holidayOriginalWidth=img.getAttribute('width')||'';img.dataset.holidayOriginalHeight=img.getAttribute('height')||'';
     img.src='/assets/holiday-v3/christmas-offers.webp';img.width=1200;img.height=600;
   });
 }
 function clear(){
   if(!shown)return;shown=false;root.classList.remove('kd-holiday');
   document.querySelectorAll('.kd-snowcap').forEach(el=>el.remove());
   modified.forEach(el=>el.classList.remove('kd-snow-relative'));modified=[];
   if(stage){stage.remove();stage=null;}
   document.querySelectorAll('[data-holiday-original]').forEach(img=>{
      img.src=img.dataset.holidayOriginal;img.setAttribute('width',img.dataset.holidayOriginalWidth);img.setAttribute('height',img.dataset.holidayOriginalHeight);
      delete img.dataset.holidayOriginal;delete img.dataset.holidayOriginalWidth;delete img.dataset.holidayOriginalHeight;
   });
 }
 function update(){
   const now=new Date(),yes=active(now),past=stamp(now)>'2027-01-31';
   if(yes)decorate();else clear();
   root.classList.toggle('kd-holiday-done',past);
   if(past&&document.querySelector('.kd-offer-hero-visual')){
     const en=root.lang==='en';
     const section=document.querySelector('.svc-hero');
     const h1=section?.querySelector('h1'),eyebrow=section?.querySelector('.eyebrow');
     const desc=section?.querySelector('.hero-grid p');
     if(h1)h1.textContent=en?'Special offers':'Акции';
     if(eyebrow)eyebrow.textContent=en?'SPECIAL OFFERS':'СПЕЦИАЛЬНЫЕ ПРЕДЛОЖЕНИЯ';
     if(desc)desc.textContent=en?'The previous offers have ended. Check back for new special offers.':'Предыдущие предложения завершены. Следите за новыми акциями.';
     const title=document.querySelector('.kd-offer-grid')?.previousElementSibling?.querySelector('h2');
     if(title)title.textContent=en?'Previous offers':'Завершённые предложения';
   }
 }
 update();setInterval(update,60000);
})();
