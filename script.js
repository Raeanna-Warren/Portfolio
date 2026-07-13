const root = document.documentElement;
const toggle = document.querySelector('[data-theme-toggle]');
const header = document.querySelector('[data-header]');
const dialog = document.querySelector('[data-dialog]');
const backToTop = document.querySelector('[data-back-to-top]');

function setTheme(theme){
  const next = theme === 'light' ? 'light' : 'dark';
  root.dataset.theme = next;
  root.style.colorScheme = next;
  try{ localStorage.setItem('rw-theme', next); }catch(_){}
  toggle?.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
const savedTheme = (() => { try { return localStorage.getItem('rw-theme'); } catch (_) { return null; } })();
const systemTheme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
setTheme(savedTheme || root.dataset.theme || systemTheme);
toggle?.addEventListener('click',()=>setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

function syncScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  root.style.setProperty('--progress', max > 0 ? scrollY/max : 0);
  header?.classList.toggle('scrolled',scrollY>20);
  backToTop?.classList.toggle('is-visible', scrollY > 300);
}
addEventListener('scroll',syncScroll,{passive:true});syncScroll();
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const projects = {
  jaia:{
    kicker:'Community platform · 2026',
    title:'Jamaica Artificial Intelligence Association',
    summary:'A modern digital hub that helps people learn about JAIA, discover events and AI projects, connect with Jamaica’s growing technology community, and explore an open-source example of modern web development.',
    meta:[['Role','Web Developer'],['Focus','Platform Development'],['Status','Active development']],
    contribution:['Redesigned and enhanced responsive website pages.','Improved navigation, layout consistency, and user experience.','Built interfaces that support events, projects, committees, and community connection.','Created reusable components and contributed to an open-source codebase.'],
    stack:['React','TypeScript','Tailwind CSS','Vite'],
    images:['assets/jaia-home.png','assets/jaia-projects.png','assets/jaia-login.png']
  },
  learnwidmi:{
    kicker:'Education technology · 2026',
    title:'LearnWidMi',
    summary:'An accessible learning platform aligned with Jamaica’s PEP curriculum, designed to make lessons, revision, and progress tracking more engaging for primary-school students.',
    meta:[['Role','Project Manager & Back-End Developer'],['Focus','Educational Technology'],['Audience','PEP Students']],
    contribution:['Contributed to project planning and team coordination throughout the development lifecycle.','Developed back-end functionality using Supabase to support core platform features.','Implemented database integration for efficient data management and application functionality.','Performed testing and debugging to improve system reliability, functionality, and the overall user experience.'],
    stack:['React','Supabase','OpenRouter','ElevenLabs'],
    images:['assets/learnwidmi-harbour.png','assets/learnwidmi-syllabus.png','assets/learnwidmi-lesson.png']
  },
  department:{
    kicker:'Academic planning · 2026',
    title:'UWI Computing Department Roadmap',
    summary:'An interactive academic roadmap that helps computing students understand course pathways, prerequisites, programme requirements, and semester planning.',
    meta:[['Role','Project Manager'],['Focus','Academic Planning & Student Success'],['Audience','Computing Students']],
    contribution:['Originated the concept for the UWI Computing Department Roadmap to improve academic planning for computing students.','Led project planning, coordination, and overall project management throughout the development lifecycle.','Led the preparation and organization of the project’s technical documentation.','Coordinated team collaboration to ensure project milestones, requirements, and deliverables were successfully achieved.','Oversaw testing, quality assurance, and project refinement to support the delivery of a user-friendly academic planning platform.'],
    stack:['React','JavaScript','Tailwind CSS','Node.js'],
    images:['assets/department-home.png','assets/department-roadmap.png','assets/department-planner.png'],
    links:[{label:'Live Demo',url:'https://computingroadmap.vercel.app/'}]
  },
  belissima:{
    kicker:'Beauty technology · 2026',
    title:'Belissima',
    summary:'A beauty-services discovery platform for Jamaica featuring provider search, AI-assisted recommendations, user accounts, notifications, and a polished customer experience.',
    meta:[['Role','Project Manager & Developer'],['Focus','AI-Powered Beauty Discovery'],['Audience','Beauty Service Seekers']],
    contribution:['Contributed to project planning and team coordination throughout the development process.','Contributed to responsive front-end design and development.','Implemented user interface components and enhanced the overall user experience.','Contributed to the integration of the AI-powered recommendation feature.','Contributed to technical documentation and system design.','Performed testing, debugging, and quality assurance to improve application reliability and performance.'],
    stack:['HTML5','CSS3','JavaScript','Node.js','MySQL','Google Maps API','Groq AI API'],
    images:['assets/belissima-home.png','assets/belissima-allura.png','assets/belissima-account.png'],
    links:[{label:'Live Demo',url:'https://alexc1704.github.io/BelissimaMarketing/demo.html#account'}]
  }
};

function openProject(id){
  const p=projects[id]; if(!p||!dialog)return;
  dialog.querySelector('[data-dialog-kicker]').textContent=p.kicker;
  dialog.querySelector('[data-dialog-title]').textContent=p.title;
  dialog.querySelector('[data-dialog-summary]').textContent=p.summary;
  dialog.querySelector('[data-dialog-meta]').innerHTML=p.meta.map(([a,b])=>`<div><small>${a}</small><strong>${b}</strong></div>`).join('');
  dialog.querySelector('[data-dialog-gallery]').innerHTML=p.images.map((src,i)=>`<img src="${src}" alt="${p.title} project screen ${i+1}">`).join('');
  dialog.querySelector('[data-dialog-contribution]').innerHTML=p.contribution.map(x=>`<li>${x}</li>`).join('');
  dialog.querySelector('[data-dialog-stack]').innerHTML=p.stack.map(x=>`<span>${x}</span>`).join('');
  const links = dialog.querySelector('[data-dialog-links]');
  links.innerHTML = (p.links || []).map(link => `<a href="${link.url}" target="_blank" rel="noreferrer">${link.label} <span>↗</span></a>`).join('');
  links.hidden = !(p.links && p.links.length);
  dialog.showModal(); document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-project]').forEach(el=>{
  el.addEventListener('click',e=>{if(e.target.closest('a'))return;openProject(el.dataset.project)});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(el.dataset.project)}});
});
function closeDialog(){dialog?.close();document.body.style.overflow=''}
document.querySelector('[data-dialog-close]')?.addEventListener('click',closeDialog);
dialog?.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog?.open)closeDialog()});

// Cursor ambience and active navigation
const glow = document.querySelector('.cursor-glow');
if (glow && matchMedia('(pointer:fine)').matches) {
  addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const navObserver = new IntersectionObserver((entries) => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
}, { rootMargin: '-35% 0px -50% 0px', threshold: [0, .25, .5, .75] });
sections.forEach(section => navObserver.observe(section));

// Slight perspective response on the hero visual
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroVisual.addEventListener('pointermove', (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    heroVisual.style.transform = `perspective(1000px) rotateX(${y * -2.5}deg) rotateY(${x * 3.5}deg)`;
  });
  heroVisual.addEventListener('pointerleave', () => { heroVisual.style.transform = ''; });
}
