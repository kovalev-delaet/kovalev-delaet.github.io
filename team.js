// Static markup keeps the approved team and navigation accessible even before JS loads.
// On valid configuration, restore the original menu and let the existing renderer apply visibility.
(()=>{const cfg=window.KD_TEAM_CONFIG;if(!cfg||!Array.isArray(cfg.members))return;const nav=document.getElementById('site-nav'),template=document.getElementById('kd-nav-details');if(!nav||!template)return;const fallback=document.getElementById('kd-team');if(fallback)fallback.remove();nav.querySelector('a[href="#kd-team"]')?.remove();nav.append(template.content.cloneNode(true));template.remove();})();
(()=>{const cfg=window.KD_TEAM_CONFIG;const contact=document.getElementById('contact');if(!cfg?.enabled||!contact||document.getElementById('kd-team'))return;const members=(cfg.members||[]).filter(m=>m.enabled===true);if(!members.length)return;const lang=document.documentElement.lang.toLowerCase().startsWith('en')?'en':'ru',en=lang==='en',solo=members.length===1&&members[0].id==='oleg';function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}const sec=el('section');sec.id='kd-team';sec.setAttribute('aria-labelledby','kd-team-title');const wrap=el('div','wrap');const h=el('h2','kd-heading');h.id='kd-team-title';h.append(document.createTextNode(solo?(en?'Project ':'Руководитель '):(en?'Our ':'Наша ')),el('span','',solo?(en?'Director':'проекта'):(en?'team':'команда')));const grid=el('div','kd-grid');grid.dataset.count=String(members.length);wrap.append(el('div','kd-eyebrow',en?'PEOPLE & EXPERTISE':'ЛЮДИ И ЭКСПЕРТИЗА'),h,el('p','kd-intro',solo?(en?'Commercial experience and digital solutions for business.':'Коммерческий опыт и цифровые решения для бизнеса.'):(en?'Expertise and practical solutions for your business.':'Экспертиза и практические решения для вашего бизнеса.')),grid);for(const m of members){const t=m[lang];if(!t)continue;const card=el('article','kd-person');const portrait=el('div','kd-portrait');const img=el('img');img.src=m.image;img.alt=t.name;img.width=500;img.height=500;img.loading='lazy';portrait.append(img);card.append(portrait,el('h3','',t.name),el('p','kd-role',t.role));if(t.metrics?.length){const metrics=el('div','kd-metrics');for(const pair of t.metrics){const item=el('div','kd-metric');item.append(el('strong','',pair[0]),el('span','',pair[1]));metrics.append(item)}card.append(metrics)}card.append(el('p','kd-desc',t.description));if(t.skills?.length){const block=el('div','kd-expertise');block.append(el('h4','',en?'Key expertise':'Ключевые компетенции'));const ul=el('ul','kd-skills');for(const skill of t.skills)ul.append(el('li','',skill));block.append(ul);card.append(block)}if(t.education)card.append(el('p','kd-education',t.education));grid.append(card)}sec.append(wrap);contact.before(sec);(function enhanceTeamNav(document,en,solo){
 const nav=document.getElementById('site-nav');
 if(!nav)return;
 const contactLink=nav.querySelector('a[href="#contact"]');
 const details=nav.querySelector(en?'a[href="en-requisites.html"]':'a[href="requisites.html"]');
 if(!contactLink||!details||nav.querySelector('a[href="#kd-team"]'))return;
 const link=document.createElement('a');
 link.href='#kd-team';
 const label=solo?(en?'Director':'Руководитель'):(en?'Team':'Команда');
 link.setAttribute('aria-label',label);
 link.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
 const span=document.createElement('span');
 span.textContent=label;
 if(solo&&!en){span.style.fontSize='.85em';span.style.whiteSpace='normal';span.style.overflowWrap='anywhere'}
 link.append(span);
 nav.insertBefore(link,nav.querySelector('[data-documents-nav]')||contactLink);
 details.remove();
})(document,en,solo);})();