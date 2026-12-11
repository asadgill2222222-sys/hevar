const menu=document.querySelector('#menu'), toggle=document.querySelector('.toggle');
toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true')});
menu.querySelector('.dismiss').onclick=()=>menu.close();
menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus()});
menu.addEventListener('click',e=>{if(e.target===menu && e.clientY>menu.getBoundingClientRect().bottom)menu.close()});
menu.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return;
 const items=menu.querySelectorAll('button,a'),first=items[0],last=items[items.length-1];
 if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus()}
 if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus()}
});
const float=document.querySelector('.float'),hero=document.querySelector('.hero'),primary=document.querySelector('.closing .primary');
function update(){const c=primary.getBoundingClientRect();float.inert=float.hidden=hero.getBoundingClientRect().bottom>0 || (c.bottom>0 && c.top<innerHeight)}
addEventListener('scroll',update,{passive:true});
new IntersectionObserver(update).observe(hero);
new IntersectionObserver(update).observe(primary);
const tabs=document.querySelector('.tabs');
if(tabs){
 tabs.hidden=false;
 const buttons=[...tabs.children];
 function select(index){buttons.forEach((button,i)=>{let active=i===index;button.tabIndex=active?0:-1;button.setAttribute('aria-selected',active);const panel=document.getElementById(button.getAttribute('aria-controls'));panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);panel.hidden=!active})}
 buttons.forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{const next={ArrowRight:1-i,ArrowLeft:1-i,Home:0,End:1}[e.key];if(next!==undefined){e.preventDefault();select(next);buttons[next].focus()}}});select(0)
}

// The timeline reaches its midpoint as each portrait passes the centre of the viewport.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const steps = [...document.querySelectorAll('.journey .step')];
let frame = 0;
function drawProgress() {
  frame = 0;
  for (const step of steps) {
    const bounds = step.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (innerHeight / 2 - bounds.top) / bounds.height));
    step.style.setProperty('--progress', String(progress));
  }
}
function requestProgress() {
  if (steps.length && motion.matches && !frame) frame = requestAnimationFrame(drawProgress);
}
addEventListener('scroll', requestProgress, {passive:true});
addEventListener('resize', requestProgress);
motion.addEventListener('change', requestProgress);
requestProgress();
