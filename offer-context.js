(function(){
 const page=document.querySelector('.kd-offer-card');
 const modal=document.querySelector('#modal');
 const callback=document.querySelector('#callback');
 if(!page||!modal||!callback)return;
 const en=document.documentElement.lang==='en';
 const emailLinks=Array.from(document.querySelectorAll('#modal a[href^="mailto:"],#callback a[href^="mailto:"]'));
 const originalEmails=emailLinks.map(link=>link.getAttribute('href'));
 const note=modal.querySelector('.contact-note'), originalNote=note?.textContent;
 let current=null;
 function reset(){
   current=null;
   emailLinks.forEach((link,i)=>link.setAttribute('href',originalEmails[i]));
   if(note)note.textContent=originalNote;
 }
 function fromCard(card){
   const label=card.querySelector('h3')?.textContent.trim();
   const benefit=card.querySelector('.kd-offer-gold')?.textContent.trim();
   const until=card.querySelector('.kd-offer-date')?.textContent.trim();
   const scope=card.querySelector('p')?.textContent.trim();
   if(!label||!benefit||!until||!scope)return null;
   return {label,benefit,until,scope};
 }
 function activate(card){
   reset();
   current=fromCard(card); if(!current)return;
   const o=current;
   modal.querySelector('#mt').textContent=(en?'Discuss offer: ':'Обсудить акцию: ')+o.label;
   modal.querySelector('#md').textContent=o.scope;
   modal.querySelector('#modalPrice').textContent=o.benefit+' · '+o.until+(en?' (Moscow time)':' (МСК)');
   const subject=(en?'New Year offer: ':'Новогодняя акция: ')+o.label+' — '+o.benefit;
   const body=(en?'Hello! I am interested in the offer: ':'Добрый день! Интересует акция: ')+o.label+' — '+o.benefit+'. '+o.until+(en?' (Moscow time).':' (МСК).');
   emailLinks.forEach((link,i)=>link.setAttribute('href',originalEmails[i]+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)));
   if(note)note.textContent=originalNote+(en?' Please mention the selected offer in Telegram.':' В Telegram укажите выбранную акцию.');
 }
 document.querySelectorAll('.kd-offer-action').forEach(button=>{
   button.addEventListener('click',()=>{if(!button.disabled&&!button.hidden)activate(button.closest('.kd-offer-card'));});
 });
 document.querySelectorAll('[data-contact],[data-callback]').forEach(button=>button.addEventListener('click',reset));
 document.querySelector('#fromBrief')?.addEventListener('click',()=>{
   if(!current)return;
   const hint=callback.querySelector('#callbackServiceHint');
   if(hint){
     hint.hidden=false;
     hint.textContent=(en?'Selected offer: ':'Выбранная акция: ')+current.label+' — '+current.benefit+'. '+current.until+(en?' (Moscow time). Please indicate it when completing the external form; it is not passed automatically.':' (МСК). При заполнении внешней формы укажите эту акцию самостоятельно: она не передаётся автоматически.');
   }
 });
})();
