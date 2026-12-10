'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const themes={minimal:'Minimal Studio',glass:'Liquid Glass',arcade:'Neo Arcade'};
const body=document.body,themeTrigger=$('#themeTrigger'),themeMenu=$('#themeMenu'),themeLabel=$('#themeLabel');
function applyTheme(theme){if(!themes[theme])return;body.dataset.theme=theme;themeLabel.textContent=themes[theme];$$('[data-set-theme]').forEach(button=>button.setAttribute('aria-current',String(button.dataset.setTheme===theme)));try{localStorage.setItem('portfolio-v2-theme',theme)}catch{}}
try{applyTheme(localStorage.getItem('portfolio-v2-theme')||'glass')}catch{applyTheme('glass')}
function closeThemes(){themeMenu.hidden=true;themeTrigger.setAttribute('aria-expanded','false')}
themeTrigger.addEventListener('click',()=>{const willOpen=themeMenu.hidden;themeMenu.hidden=!willOpen;themeTrigger.setAttribute('aria-expanded',String(willOpen))});
$$('[data-set-theme]').forEach(button=>button.addEventListener('click',()=>{applyTheme(button.dataset.setTheme);closeThemes();themeTrigger.focus()}));
document.addEventListener('click',event=>{if(!event.target.closest('.theme-picker'))closeThemes()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeThemes()});
const menuToggle=$('#menuToggle'),nav=$('#nav');menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});$$('.nav a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
const skills=[['HTML','frontend','◇'],['CSS','frontend','◈'],['JavaScript','frontend','✳'],['React','frontend','⚛'],['Next.js','frontend','▲'],['Node.js','backend','⬡'],['MongoDB','backend','◉'],['SQL','backend','▤'],['PL/SQL','backend','▥'],['PHP','backend','⌁'],['Python','languages','⌘'],['Java','languages','☕'],['C','languages','{ }'],['C++','languages','++'],['Linux','languages','>_']];
const skillGrid=$('#skillGrid');function renderSkills(filter='all'){skillGrid.replaceChildren();for(const [name,category,symbol] of skills){if(filter!=='all'&&category!==filter)continue;const card=document.createElement('div');card.className='skill-card';const icon=document.createElement('span');icon.className='skill-symbol';icon.textContent=symbol;const title=document.createElement('strong');title.textContent=name;const sub=document.createElement('small');sub.textContent='FOUNDATIONS';card.append(icon,title,sub);skillGrid.append(card)}}renderSkills();$$('[data-skill-filter]').forEach(button=>button.addEventListener('click',()=>{$$('[data-skill-filter]').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});button.classList.add('active');button.setAttribute('aria-pressed','true');renderSkills(button.dataset.skillFilter)}));
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}},{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el))}else{$$('.reveal').forEach(el=>el.classList.add('visible'))}
const words=['code','interfaces','interactions','ideas'];let wordIndex=0;if(!reduceMotion){setInterval(()=>{wordIndex=(wordIndex+1)%words.length;$('#rotatingWord').textContent=words[wordIndex]},2300)}
const photo=$('#profilePhoto');if(photo){photo.addEventListener('error',()=>{console.error('Portrait failed to load: check assets/profile.jpg');});}
const finePointer=matchMedia('(pointer:fine)').matches;if(finePointer&&!reduceMotion){const dot=$('.cursor-dot'),ring=$('.cursor-ring');let x=0,y=0,rx=0,ry=0,hasMoved=false;document.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse')return;x=event.clientX;y=event.clientY;hasMoved=true;body.classList.add('cursor-enabled');dot.style.opacity='1';ring.style.opacity='1';dot.style.left=x+'px';dot.style.top=y+'px'},{passive:true});function tick(){if(hasMoved){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px'}requestAnimationFrame(tick)}tick();document.addEventListener('pointerover',event=>{if(event.target.closest('a,button,.tilt'))ring.classList.add('hover')});document.addEventListener('pointerout',event=>{if(event.target.closest('a,button,.tilt'))ring.classList.remove('hover')});document.addEventListener('pointerleave',()=>{dot.style.opacity='0';ring.style.opacity='0'});
$$('.magnetic').forEach(element=>{element.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse')return;const r=element.getBoundingClientRect();const dx=(event.clientX-r.left-r.width/2)*.12,dy=(event.clientY-r.top-r.height/2)*.12;element.style.transform=`translate(${dx}px,${dy}px)`});element.addEventListener('pointerleave',()=>{element.style.transform=''})});$$('.tilt').forEach(element=>{element.addEventListener('pointermove',event=>{if(event.pointerType!=='mouse')return;const r=element.getBoundingClientRect(),dx=(event.clientX-r.left)/r.width-.5,dy=(event.clientY-r.top)/r.height-.5;element.style.transform=`perspective(900px) rotateX(${-dy*7}deg) rotateY(${dx*7}deg)`});element.addEventListener('pointerleave',()=>{element.style.transform=''})})}
$('#year').textContent=new Date().getFullYear();


// Interactive droplets around the portrait. Drag to reposition; tap or press Enter to pop.
(() => {
  const area = document.getElementById('playground');
  const drops = [...area.querySelectorAll('.droplet')];
  const count = document.getElementById('burstCount');
  let popped = 0;
  function updateCount(){ count.textContent = `${popped} / ${drops.length} popped`; }
  function burst(drop){ if(drop.classList.contains('popped')) return; drop.classList.add('popped'); drop.tabIndex = -1; popped++; updateCount(); }
  drops.forEach(drop => {
    let startX = 0, startY = 0, moved = false;
    drop.addEventListener('pointerdown', e => {
      if(e.button !== 0) return;
      startX=e.clientX;startY=e.clientY;moved=false;
      drop.setPointerCapture(e.pointerId);
      drop.classList.add('dragging');
    });
    drop.addEventListener('pointermove', e => {
      if(!drop.hasPointerCapture(e.pointerId)) return;
      if(Math.hypot(e.clientX-startX,e.clientY-startY)>7) moved=true;
      if(!moved) return;
      const rect=area.getBoundingClientRect();
      const x=Math.max(0,Math.min(rect.width-drop.offsetWidth,e.clientX-rect.left-drop.offsetWidth/2));
      const y=Math.max(0,Math.min(rect.height-drop.offsetHeight,e.clientY-rect.top-drop.offsetHeight/2));
      drop.style.left=x+'px';drop.style.top=y+'px';
    });
    drop.addEventListener('pointerup', e => {drop.classList.remove('dragging');if(!moved)burst(drop);});
    drop.addEventListener('pointercancel',()=>drop.classList.remove('dragging'));
    drop.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();burst(drop)}});
  });
  document.getElementById('resetDrops').addEventListener('click',()=>{
    drops.forEach(drop=>{drop.classList.remove('popped','dragging');drop.style.left='';drop.style.top='';drop.tabIndex=0;});
    popped=0;updateCount();
  });
})();
