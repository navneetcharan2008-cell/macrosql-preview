// Sliders (arrows, drag, swipe), course filter. Shared by every page.
(function(){
var calm=matchMedia('(prefers-reduced-motion:reduce)');
document.querySelectorAll('.rail').forEach(function(r){
 var pad=document.createElement('div'),raf=0,late=0,target=null;pad.className='paddles';
 pad.innerHTML=['Previous','Next'].map(function(n,i){return '<button type="button" aria-label="'+n+'"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+(i?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'"/></svg></button>'}).join('');
 r.after(pad);var b=pad.children;
 function max(){return r.scrollWidth-r.clientWidth}
 function stops(){var k=[].filter.call(r.children,function(c){return !c.hidden}),x=k.length?k[0].offsetLeft:0;return k.map(function(c){return Math.min(c.offsetLeft-x,max())})}
 function sync(){var m=max(),x=target===null?r.scrollLeft:target;pad.hidden=m<4;b[0].disabled=x<4;b[1].disabled=x>m-4;r.classList.toggle('slides',m>=4);if(r.dataset.focus!==undefined){if(m>=4)r.tabIndex=0;else r.removeAttribute('tabindex')}}
 function stop(){cancelAnimationFrame(raf);clearTimeout(late);target=null;r.style.scrollSnapType=''}
 function glide(to){cancelAnimationFrame(raf);clearTimeout(late);to=Math.max(0,Math.min(max(),to));target=to;sync();
  var from=r.scrollLeft,t0=null;if(calm.matches||Math.abs(to-from)<1){r.scrollLeft=to;stop();sync();return}
  r.style.scrollSnapType='none';var ms=Math.min(900,420+Math.abs(to-from)*.45);
  late=setTimeout(function(){r.scrollLeft=to;stop();sync()},ms+400); // lands even if the browser pauses animation
  raf=requestAnimationFrame(function f(t){if(t0===null)t0=t;var p=Math.min(1,(t-t0)/ms);r.scrollLeft=from+(to-from)*(1-Math.pow(1-p,4));if(p<1)raf=requestAnimationFrame(f);else{stop();sync()}})}
 function near(x){return stops().reduce(function(a,s){return Math.abs(s-x)<Math.abs(a-x)?s:a},0)}
 function step(d){var x=target===null?r.scrollLeft:target,s=stops(),card=s[1]-s[0]||r.clientWidth,n=Math.max(1,Math.floor(r.clientWidth/card)-1);glide(near(x+d*n*card)===x?x+d*card:near(x+d*n*card))}
 b[0].onclick=function(){step(-1)};b[1].onclick=function(){step(1)};
 r.addEventListener('wheel',stop,{passive:true});r.addEventListener('touchstart',stop,{passive:true});
 r.addEventListener('scroll',function(){if(target===null)sync()},{passive:true});
 // drag with a mouse
 var down=null,moved=false;
 r.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType!=='mouse'||e.button||max()<4)return;stop();down={x:e.clientX,s:r.scrollLeft,l:e.clientX,t:e.timeStamp,v:0}});
 addEventListener('pointermove',function(e){if(!down)return;var d=e.clientX-down.x;if(!moved&&Math.abs(d)<7)return;moved=true;r.classList.add('drag');r.style.scrollSnapType='none';
  var dt=e.timeStamp-down.t;if(dt>0){down.v=.7*(e.clientX-down.l)/dt+.3*down.v;down.l=e.clientX;down.t=e.timeStamp}r.scrollLeft=down.s-d});
 function up(){if(!down)return;var v=down.v;down=null;r.classList.remove('drag');if(moved)glide(near(r.scrollLeft-v*260))}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 r.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 r.addEventListener('dragstart',function(e){e.preventDefault()});
 r.reset=function(){stop();r.scrollLeft=0;sync()};
 new ResizeObserver(sync).observe(r);sync();
});
// filter pills with a sliding highlight
document.querySelectorAll('.seg').forEach(function(s){
 var rail=document.getElementById(s.dataset.for),bs=s.querySelectorAll('button');
 function mark(){var a=s.querySelector('[aria-pressed=true]');s.style.setProperty('--x',a.offsetLeft+'px');s.style.setProperty('--w',a.offsetWidth+'px')}
 function pick(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});mark();
  [].forEach.call(rail.children,function(c){c.hidden=k!=='all'&&c.dataset.k!==k});rail.reset();
  if(!calm.matches)rail.animate([{opacity:0,transform:'translateX(28px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'})}
 s.addEventListener('click',function(e){var b=e.target.closest('button');if(b)pick(b.dataset.k)});
 // a link to a card that is filtered out shows every card first
 document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]'),c=a&&a.hash.length>1&&document.getElementById(a.hash.slice(1));if(c&&c.hidden&&c.parentNode===rail)pick('all')},true);
 new ResizeObserver(mark).observe(s);mark();
});
})();
