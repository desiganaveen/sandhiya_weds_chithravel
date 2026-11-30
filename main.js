(()=>{const W=window.WEDDING,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
$$('[data-b]').forEach(e=>e.textContent=get(W,e.dataset.b)||'');
/* photos */
[['bphoto',W.bride,'#a3122b'],['gphoto',W.groom,'#f7ead0']].forEach(([id,p,c])=>{const el=$('#'+id);
 el.innerHTML=p.photo?`<img src="${p.photo}" alt="${p.en}" loading="lazy">`:`<svg viewBox="0 0 190 240"><circle cx="95" cy="88" r="38" fill="#b57a4d"/><path d="M20 240q0-84 75-84t75 84z" fill="${c}"/><path d="M62 150q33 30 66 0" fill="none" stroke="#c9a227" stroke-width="5"/></svg>`});
/* events + countdown */
const cd=t=>{const d=Math.max(0,new Date(t)-Date.now()),n=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60];
 return['Days','Hrs','Min','Sec'].map((l,i)=>`<span><b>${String(n[i]).padStart(2,'0')}</b>${l}</span>`).join('')};
$('#evlist').innerHTML=W.events.map((e,i)=>`<article class="ev frame reveal"><svg class="fl"><use href="#flower"/></svg><h3>${e.name}</h3><p>${e.dateLabel}</p><p>${e.time}</p><p>${e.venue}</p><div class="cdn" data-t="${e.date}"></div></article>`).join('');
const tick=()=>{$('#maincd').innerHTML=cd(W.dateISO);$$('.cdn').forEach(c=>c.innerHTML=cd(c.dataset.t))};tick();setInterval(tick,1000);
/* venue */
const vs=[W.venue,W.reception];
const showV=i=>{const v=vs[i],q=encodeURIComponent(v.mapQuery);$('#vname').textContent=v.en;$('#vta').textContent=v.ta;$('#vwhen').textContent=v.when;$('#vinfo').textContent=v.info;
 $('#map').src=v.mapEmbed||`https://maps.google.com/maps?q=${q}&output=embed`;$('#dir').href=v.directionsUrl||`https://www.google.com/maps/dir/?api=1&destination=${q}`;$$('.tab').forEach((t,k)=>t.classList.toggle('on',k===i))};
$$('.tab').forEach((t,i)=>t.onclick=()=>showV(i));showV(0);
$('#fam').innerHTML=W.families.map(f=>`<article class="fam reveal"><h3 class="ta">${f.title}</h3>${f.lines.map(l=>`<p>${l}</p>`).join('')}<p class="tel">${f.tel.map(t=>`<a href="tel:${t.replace(/\s/g,'')}">☎ ${t}</a>`).join('  ')}</p></article>`).join('');
/* gallery */
const cols=[['#f4d58d','#c9763a'],['#f8c9d4','#a3122b'],['#ffe9a8','#d49a1c'],['#e8d4f2','#7a3a8a'],['#cfe8c8','#4f8a3a']],caps=['திருமண நாள் காத்திருக்கிறது','Together, always','Our story','Blessings','Forever begins'];
const items=W.gallery.length?W.gallery.map(s=>({src:s})):cols.map((c,i)=>({ph:c,cap:caps[i]}));
$('#slides').innerHTML=items.map((it,i)=>it.src?`<div class="slide"><img src="${it.src}" loading="${i?'lazy':'eager'}" alt="Wedding photo ${i+1}"></div>`:`<div class="slide"><div class="ph" style="background:linear-gradient(135deg,${it.ph[0]},${it.ph[1]})"><div><svg><use href="#flower"/></svg><p class="ta">${it.cap}</p></div></div></div>`).join('');
$('#dots').innerHTML=items.map(()=>'<i></i>').join('');
const sl=$$('.slide'),dt=$$('#dots i');let cur=0,timer;
const go=n=>{cur=(n+sl.length)%sl.length;sl.forEach((s,i)=>s.classList.toggle('on',i===cur));dt.forEach((d,i)=>d.classList.toggle('on',i===cur))};
const auto=()=>{clearInterval(timer);timer=setInterval(()=>go(cur+1),4200)};go(0);auto();
$('.next').onclick=()=>{go(cur+1);auto()};$('.prev').onclick=()=>{go(cur-1);auto()};dt.forEach((d,i)=>d.onclick=()=>{go(i);auto()});
let sx=0;const sw=$('.slider');sw.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});sw.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){go(cur+(d<0?1:-1));auto()}});
const lb=$('#lb'),open=()=>{const im=$('img',sl[cur]);if(im){$('img',lb).src=im.src;lb.classList.add('on');lb.requestFullscreen&&lb.requestFullscreen().catch(()=>{})}else if(sw.requestFullscreen)sw.requestFullscreen().catch(()=>{})};
sl.forEach(s=>s.onclick=open);$('.fs').onclick=open;
const close=()=>{lb.classList.remove('on');document.fullscreenElement&&document.exitFullscreen()};$('button',lb).onclick=close;lb.onclick=e=>e.target===lb&&close();
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.15});$$('.reveal').forEach(e=>io.observe(e));
/* golden particles */
function sparks(id){const c=$(id),x=c.getContext('2d');let w,h,P=[];const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
 for(let i=0;i<55;i++)P.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.4+.6,v:Math.random()*.6+.2,a:Math.random()*6});
 (function f(){x.clearRect(0,0,w,h);P.forEach(p=>{p.y-=p.v;p.a+=.03;p.x+=Math.sin(p.a)*.4;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}
  x.beginPath();x.fillStyle=`rgba(241,217,138,${.4+Math.sin(p.a*2)*.4})`;x.shadowBlur=8;x.shadowColor='#f1d98a';x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()}
sparks('#sparks');sparks('#sparks2');
/* music */
let on=false,ac,drone,au=new Audio(W.music),useFile=true;au.loop=true;au.volume=.5;au.onerror=()=>useFile=false;
const synth=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const g=ac.createGain();g.gain.value=.0001;g.gain.linearRampToValueAtTime(.09,ac.currentTime+3);g.connect(ac.destination);
 [146.8,220.2,293.6,146.8*2.003].forEach((f,i)=>{const o=ac.createOscillator(),l=ac.createGain();o.type=i%2?'sine':'triangle';o.frequency.value=f;l.gain.value=.25;o.connect(l).connect(g);o.start();const m=ac.createOscillator(),mg=ac.createGain();m.frequency.value=.15+i*.07;mg.gain.value=.12;m.connect(mg).connect(l.gain);m.start()});return g};
const lbl=()=>$('#mute span').textContent=on?'Music on':'Music off';
const play=async()=>{on=true;try{if(useFile){await au.play()}else throw 0}catch{useFile=false;drone=drone||synth();ac.resume()}lbl()};
const stop=()=>{on=false;au.pause();ac&&ac.suspend();lbl()};
$('#mute').onclick=()=>on?stop():play();
/* enter */
$('#enter').onclick=()=>{$('#intro').classList.add('out');document.body.classList.remove('locked');play();setTimeout(()=>$('#intro').remove(),1400)};
})();
