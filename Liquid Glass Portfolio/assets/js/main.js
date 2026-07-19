/* ---- Cursor-tracked specular sheen on every glass surface ---- */
document.querySelectorAll('.glass').forEach(el=>{
  el.addEventListener('mousemove', e=>{
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left)/r.width*100)+'%');
    el.style.setProperty('--my', ((e.clientY - r.top)/r.height*100)+'%');
  });
});

/* ---- Mobile nav toggle ---- */
const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');
navToggle.addEventListener('click', ()=> navList.classList.toggle('show-menu'));
document.querySelectorAll('.nav__link').forEach(l=>{
  l.addEventListener('click', ()=> navList.classList.remove('show-menu'));
});

/* ---- Sliding liquid nav indicator ---- */
const links = document.querySelectorAll('.nav__link');
const indicator = document.getElementById('nav-indicator');
function moveIndicator(el){
  if(window.innerWidth <= 768) return;
  indicator.style.width = el.offsetWidth + 'px';
  indicator.style.left = el.offsetLeft + 'px';
}
window.addEventListener('load', ()=> moveIndicator(document.querySelector('.nav__link.active-link')));
window.addEventListener('resize', ()=> moveIndicator(document.querySelector('.nav__link.active-link')));
links.forEach(link=>{
  link.addEventListener('mouseenter', ()=> moveIndicator(link));
});
document.querySelector('.nav__list').addEventListener('mouseleave', ()=>{
  moveIndicator(document.querySelector('.nav__link.active-link'));
});

/* ---- Scroll-driven active link + reveal animations ---- */
const sections = document.querySelectorAll('main section[id]');
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:.15});
revealEls.forEach(el=> revealObserver.observe(el));

const skillFills = document.querySelectorAll('.skill-fill');
const ringProgress = document.getElementById('ring-progress');
let skillsAnimated = false;
const skillsObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting && !skillsAnimated){
      skillsAnimated = true;
      skillFills.forEach(f=> f.style.width = f.dataset.width + '%');
      const circumference = 2 * Math.PI * 64;
      ringProgress.style.strokeDashoffset = circumference - (0.84 * circumference);
    }
  });
}, {threshold:.4});
const skillsSection = document.getElementById('skills');
if(skillsSection) skillsObserver.observe(skillsSection);

const navObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(l=> l.classList.remove('active-link'));
      const active = document.querySelector('.nav__link[href="#'+entry.target.id+'"]');
      if(active){
        active.classList.add('active-link');
        moveIndicator(active);
      }
    }
  });
}, {threshold:.4, rootMargin:'-80px 0px -50% 0px'});
sections.forEach(s=> navObserver.observe(s));
