(()=>{'use strict';
 const main=document.querySelector('main.svc-content,main.docs-content');
 if(!main||!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const selectors=[
  '.svc-hero .crumb','.svc-hero .eyebrow','.svc-hero h1','.svc-hero .lead','.svc-hero .svc-price','.svc-hero .note','.svc-hero .svc-actions','.svc-hero .pay-promise','.svc-hero .visual',
  '.docs-hero .crumb','.docs-hero .eyebrow','.docs-hero h1','.docs-hero .docs-lead',
  '.section-title','.tile','.scenario','.faq details','.related a','.docs-note','.docs-file'
 ];
 const elements=[...main.querySelectorAll(selectors.join(','))].filter(el=>!el.closest('#contact'));
 if(!elements.length)return;
 let ob;
 const reveal=(el,immediate=false)=>{if(!el.classList.contains('kd-motion-pending'))return;el.classList.remove('kd-motion-pending');if(!immediate)el.classList.add('kd-motion-entered');ob?.unobserve(el)};
 try{
  ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)reveal(e.target)}),{threshold:0,rootMargin:'0px 0px -3% 0px'});
  const groups=new Map();
  for(const el of elements){
   const group=el.closest('.svc-hero,.docs-hero,.grid,.svc-proof,.svc-steps,.faq,.related,.docs-grid,.docs-presentation')||el.parentElement;
   const i=groups.get(group)||0;groups.set(group,i+1);
   el.style.setProperty('--kd-motion-delay',Math.min(i*65,260)+'ms');
   if(el.matches('.visual'))el.classList.add('kd-motion-visual');
   el.classList.add('kd-motion-pending');ob.observe(el);
  }
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   const cards=main.querySelectorAll('.tile,.scenario,.faq details,.related a,.visual,.pay-promise,.docs-file');
   for(const card of cards)card.addEventListener('pointermove',e=>{const box=card.getBoundingClientRect();if(!box.width||!box.height)return;card.style.setProperty('--kd-mx',((e.clientX-box.left)/box.width*100)+'%');card.style.setProperty('--kd-my',((e.clientY-box.top)/box.height*100)+'%')},{passive:true});
  }
  document.addEventListener('focusin',e=>{const el=e.target.closest('.kd-motion-pending');if(el)reveal(el,true)});
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  reduced.addEventListener?.('change',e=>{if(e.matches){for(const el of elements)reveal(el,true);ob.disconnect()}});
  window.addEventListener('pageshow',e=>{if(e.persisted){for(const el of elements)reveal(el,true);ob.disconnect()}});
 }catch(e){ob?.disconnect();for(const el of elements)el.classList.remove('kd-motion-pending')}
})();
