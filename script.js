const phone='5588981703931';
const message='Olá, Afonso! Conheci seu trabalho pelo Instagram e quero conversar sobre como podemos levar minha marca para o próximo nível.';
document.querySelectorAll('[data-wa]').forEach(el=>el.addEventListener('click',()=>window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank')));
document.getElementById('year').textContent=new Date().getFullYear();
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
