const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
function closeNav(){nav.classList.remove('open');toggle.classList.remove('active');toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.classList.toggle('active',open);toggle.setAttribute('aria-expanded',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeNav()});
document.getElementById('year').textContent=new Date().getFullYear();
if('IntersectionObserver'in window){const items=document.querySelectorAll('.cards article,.features>div,.steps>div,.details p,.contact-box');items.forEach(x=>{x.style.opacity='0';x.style.transform='translateY(16px)';x.style.transition='opacity .5s ease,transform .5s ease'});const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='none';ob.unobserve(e.target)}}),{threshold:.12});items.forEach(x=>ob.observe(x))}