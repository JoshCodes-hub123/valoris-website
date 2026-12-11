// Smooth scrolling + scroll progress + glass shine
window.addEventListener('load',()=>{
  if(window.Lenis&&window.gsap){
    const lenis=new Lenis({lerp:.09});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
      const t=document.querySelector(a.getAttribute('href'));
      if(t){e.preventDefault();lenis.scrollTo(t,{offset:-70})}
    }));
  }
  const bar=document.getElementById('progress');
  addEventListener('scroll',()=>{
    const h=document.documentElement;
    bar.style.transform='scaleX('+h.scrollTop/(h.scrollHeight-h.clientHeight)+')';
  },{passive:true});
  document.querySelectorAll('.glass').forEach(g=>g.addEventListener('pointermove',e=>{
    const r=g.getBoundingClientRect();
    g.style.setProperty('--mx',(e.clientX-r.left)+'px');
    g.style.setProperty('--my',(e.clientY-r.top)+'px');
  }));
});
