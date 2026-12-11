// All motion lives here (GSAP + ScrollTrigger + Draggable)
window.addEventListener('load',()=>{
  if(!window.gsap)return;
  gsap.registerPlugin(ScrollTrigger,Draggable);
  const $=s=>document.querySelector(s);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ===== WASTE BIN: drag, click, or toggle waste into the bin ===== */
  const pieces=[...document.querySelectorAll('.waste')],total=pieces.length,inside=new Set(),drags=[];
  const bin=$('#bin'),lid=$('#lid'),toggle=$('#toggle');
  const ui=()=>{
    $('#count').textContent=inside.size+' / '+total;
    $('#barfill').style.width=inside.size/total*100+'%';
    $('#binlabel').textContent=inside.size===total?'Waste in. Value out.':inside.size?inside.size+' in, keep going':'Drag the waste into the bin';
    toggle.textContent=inside.size===total?'Bring it back':'Toss everything in';
    toggle.setAttribute('aria-pressed',inside.size===total);
  };
  const grow=()=>{
    gsap.to('.bin .seed',{opacity:1,scale:1,duration:1.1,ease:'elastic.out(1,.5)'});
    gsap.to(bin,{boxShadow:'0 0 70px rgba(155,209,79,.85)',duration:.8});
  };
  function absorb(el,delay=0){
    if(inside.has(el))return; inside.add(el);
    const d=drags.find(x=>x.target===el); d&&d.disable();
    const b=bin.getBoundingClientRect(),r=el.getBoundingClientRect();
    gsap.to(el,{x:'+='+(b.left+b.width/2-r.left-r.width/2),y:'+='+(b.top+b.height/2-r.top-r.height/2),rotation:'+=220',scale:.2,opacity:0,duration:.75,delay,ease:'power3.in',
      onComplete:()=>{gsap.fromTo(bin,{scale:1.1},{scale:1,duration:.6,ease:'elastic.out(1,.4)'});ui();if(inside.size===total)grow();}});
    gsap.fromTo(lid,{rotation:0},{rotation:-26,duration:.22,delay:Math.max(0,delay+.4),yoyo:true,repeat:1});
  }
  function reset(){
    inside.clear();
    pieces.forEach((el,i)=>gsap.to(el,{x:0,y:0,rotation:0,scale:1,opacity:1,duration:1.2,delay:i*.07,ease:'elastic.out(1,.6)'}));
    drags.forEach(d=>d.enable());
    gsap.to('.bin .seed',{opacity:0,scale:0,duration:.4});
    gsap.to(bin,{boxShadow:'0 20px 50px rgba(8,40,20,.25)',duration:.5});
    ui();
  }
  pieces.forEach(el=>{
    drags.push(Draggable.create(el,{type:'x,y',bounds:'#panel',zIndexBoost:true,
      onPress(){gsap.to(el,{scale:1.15,duration:.2})},
      onDrag(){gsap.to(lid,{rotation:this.hitTest(bin,'20%')?-24:0,duration:.2})},
      onRelease(){gsap.to(lid,{rotation:0,duration:.25});gsap.to(el,{scale:1,duration:.2});if(this.hitTest(bin,'20%'))absorb(el)},
      onClick(){absorb(el)}
    })[0]);
  });
  toggle.addEventListener('click',()=>{
    if(inside.size===total)reset();
    else pieces.filter(p=>!inside.has(p)).forEach((p,i)=>absorb(p,i*.13));
  });
  ui();
  if(calm)return;

  /* ===== intro + floating ===== */
  gsap.from('.hero-text > *',{y:50,opacity:0,duration:1.1,stagger:.14,ease:'power4.out',delay:.15});
  gsap.from('.hc,.bin-wrap',{y:80,opacity:0,duration:1.1,stagger:.15,ease:'power4.out',delay:.7});
  gsap.from('.waste',{scale:0,rotation:()=>gsap.utils.random(-120,120),duration:1.2,stagger:.08,ease:'back.out(1.6)',delay:.3});
  gsap.to('.waste .wi',{y:'+=14',rotation:'+=6',duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut',stagger:.2});
  gsap.to(bin,{y:-6,duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut'});
  gsap.to('.drift',{y:'+=34',rotation:'+=28',duration:4.5,yoyo:true,repeat:-1,ease:'sine.inOut',stagger:.7});

  /* ===== hanging cards: swing from their rope ===== */
  gsap.utils.toArray('.hang').forEach((el,i)=>{
    const r=parseFloat(getComputedStyle(el).getPropertyValue('--rope'))||140;
    gsap.set(el,{transformOrigin:'50% '+(-r)+'px'});
    gsap.fromTo(el,{rotation:-2.2},{rotation:2.2,duration:2.6+i*.35,yoyo:true,repeat:-1,ease:'sine.inOut'});
  });

  /* ===== slide-ins ===== */
  gsap.utils.toArray('[data-anim]').forEach(el=>{
    const d=el.dataset.anim;
    gsap.from(el,{x:d==='left'?-120:d==='right'?120:0,y:d==='up'?70:0,opacity:0,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 88%'}});
  });
  gsap.to('.steps .line',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.steps',start:'top 70%',end:'bottom 60%',scrub:true}});
  document.querySelectorAll('[data-count]').forEach(el=>{
    const o={v:0},end=+el.dataset.count;
    ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString()})});
  });
});
