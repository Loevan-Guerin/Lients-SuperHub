/* LIENTS SUPER HUB : événements de fête.
   Pour ajouter une fête plus tard : ajouter une ligne dans EV (dates de début et de fin). */
(function(){
const EV=[{id:'noel',from:[12,1],to:[1,5],snow:22,man:true}];

/* Neige posée sur les boutons : dessus lisse et arrondi, dessous ondulé */
const CAP='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 10C2 5.5 7 3 14 2.5C24 1.5 30 .8 40 1.6C50 2.4 56 .9 66 1.4C76 1.9 82 3.2 86 2.6C93 2.2 98 5.5 100 10C98 11 95 11 92 10C88 9 87 12 82 12C77 12 76 9 70 9C64 9 63 11 57 11C51 11 50 8.5 44 8.5C38 8.5 37 11.5 31 11.5C25 11.5 24 9 18 9.5C13 10 10 11 6 10.5C3 10 1 10.5 0 10Z" fill="#fff"/></svg>')+'")';
/* petites icônes : un petit monticule bosselé dont le dessus épouse le coin arrondi du bouton */
const CAP2='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 12" preserveAspectRatio="none"><path d="M0 9.5C1 6.2 4 4 8 3.2C11 2.6 12.5 1.2 16 1.2C19 1.2 20 2.6 23 2.4C27 2.2 28 1 32 1.5C36 2 40 4.6 42 9.5C41 10.8 39.5 10.6 38 9.6C36.5 8.6 35.5 9.4 33.5 8.4C31 7.2 30 8.4 27.5 8C25 7.6 24 8.8 21.5 8.4C19 8 18 7.2 15.5 7.8C13 8.4 12 9.6 9.5 9.8C7 10 6 8.9 4 9.8C2.5 10.4 1 10.6 0 9.5Z" fill="#fff"/></svg>')+'")';

const CSS=`
body.evt-noel .it::before{content:"";position:absolute;left:8px;right:8px;top:-6.5px;height:12px;background:${CAP} center/100% 100% no-repeat;pointer-events:none;z-index:3;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}
body.evt-noel .soc .it::before{left:8px;right:8px;top:-5px;height:12px;background-image:${CAP2}}
.music.evt-man{padding-top:34px}
.sm{position:absolute;right:24px;top:-34px;width:70px;height:42px;pointer-events:none;z-index:4;overflow:visible}
.sm-up,.sm-head,.sm-ar,.sm-al,.sm-fc,.sm-pile,.sm-ch{transform-box:view-box}
.sm-up{transform-origin:80px 38px;animation:smu 11s infinite}
.sm-head{transform-origin:80px 23px;animation:smh 11s infinite}
.sm-ar{transform-origin:88px 31px;animation:sma 11s infinite}
.sm-al{transform-origin:72px 31px;animation:smal 11s infinite}
.sm-fc{transform-origin:75px 18px;opacity:0;animation:smc 11s infinite}
.sm-pile{transform-origin:62px 60px;opacity:0;animation:smp 11s infinite}
.sm-ch{opacity:0;animation:smx 11s infinite}
.sm-nose{animation:smn 11s infinite}
.sm-eyes{animation:sme 11s infinite}
.sm-smile{animation:sms 11s infinite}
.sm-sad{opacity:0;animation:smd 11s infinite}
@keyframes smu{0%,40%{opacity:1;transform:rotate(0)}48%{transform:rotate(-14deg)}50%{transform:rotate(-12.5deg)}52%{transform:rotate(-15deg)}54%{transform:rotate(-12.5deg)}56%{transform:rotate(-15deg)}58%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64.5%{opacity:1;transform:translate(-9px,5px) rotate(-62deg)}65%,91.9%{opacity:0;transform:translate(-9px,5px) rotate(-62deg)}92%{opacity:1;transform:scale(.25)}96%{transform:scale(1.06)}98%,100%{opacity:1;transform:none}}
@keyframes smp{0%,64.9%{opacity:0;transform:scale(.3)}65%{opacity:1;transform:scale(1.3,.55)}67%{transform:scale(.94,1.1)}69%,86%{opacity:1;transform:scale(1)}90%{opacity:1;transform:scale(.5)}91%,100%{opacity:0;transform:scale(.2)}}
@keyframes smx{0%,64.9%{opacity:0;transform:translate(0,0)}65%{opacity:1;transform:translate(0,0)}71%{opacity:1;transform:translate(var(--x),var(--y))}75%,100%{opacity:0;transform:translate(var(--x),8px)}}
@keyframes smh{0%,27%{transform:rotate(0)}34%,84%{transform:rotate(-16deg)}92%,100%{transform:rotate(0)}}
@keyframes sma{0%,12%{transform:rotate(0)}18%,21%,24%{transform:rotate(-148deg)}19.5%,22.5%{transform:rotate(-140deg)}28%,100%{transform:rotate(0)}}
@keyframes smal{0%,38%{transform:rotate(0)}46%,58%,66%{transform:rotate(-34deg)}48%{transform:rotate(-28deg)}50%{transform:rotate(-37deg)}52%{transform:rotate(-27deg)}54%{transform:rotate(-38deg)}56%{transform:rotate(-30deg)}84%{transform:rotate(-20deg)}92%,100%{transform:rotate(0)}}
@keyframes smc{0%,21.9%{opacity:0;transform:none}22%{opacity:1;transform:translate(0,0) rotate(0);animation-timing-function:cubic-bezier(.4,0,1,1)}25%{transform:translate(-11px,17px) rotate(-75deg)}27.5%{transform:translate(-19px,41px) rotate(-105deg)}29%{transform:translate(-21px,35px) rotate(-125deg)}31%,94.9%{opacity:1;transform:translate(-22px,41px) rotate(-110deg)}95%,100%{opacity:0;transform:none}}
@keyframes smn{0%,21.9%{opacity:1}22%,94.9%{opacity:0}95%,100%{opacity:1}}
@keyframes sme{0%,28%{transform:none}34%,84%{transform:translateY(1.3px)}92%,100%{transform:none}}
@keyframes sms{0%,26%{opacity:1}30%,88%{opacity:0}92%,100%{opacity:1}}
@keyframes smd{0%,26%{opacity:0}30%,88%{opacity:1}92%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.sm *{animation:none!important}.sm-fc,.sm-pile,.sm-ch{opacity:0}}
`;

/* Bonhomme de neige : la grosse boule du bas ne bouge jamais ; le haut se penche, se brise en tas, puis se reforme */
const SM='<svg class="sm" viewBox="0 0 110 66" aria-hidden="true">'
+'<ellipse cx="80" cy="61" rx="24" ry="4" fill="#fff"/>'
+'<g class="sm-fc"><path d="M80 16.6L70 18L80 19.4Z" fill="#ff7a1a"/></g>'
+'<circle cx="80" cy="48" r="12" fill="#fff" stroke="#d9e3ee"/>'
+'<g class="sm-pile"><g fill="#fff" stroke="#d9e3ee"><ellipse cx="62" cy="58" rx="13" ry="4.5"/><circle cx="57" cy="54" r="6.5"/><circle cx="67" cy="55" r="6"/><circle cx="62" cy="49.5" r="5.5"/><circle cx="51.5" cy="57" r="3.8"/></g>'
+'<path d="M57 52q5 3 10 0" fill="none" stroke="#d93a3a" stroke-width="2.2" stroke-linecap="round"/>'
+'<g transform="translate(60 45) rotate(-24)"><ellipse cx="0" cy="5.5" rx="9.5" ry="2.2" fill="#222"/><rect x="-5" y="-4.5" width="10" height="10" rx="1" fill="#222"/><rect x="-5" y="1.5" width="10" height="2" fill="#c0392b"/></g>'
+'<g fill="none" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round"><path d="M50 55L40 59M44 57l-3-3.5M42 58l-4 .5"/><path d="M68 52L77 57M73 55l1.5-3M75 56l3.5-.5"/></g></g>'
+'<g fill="#fff"><circle class="sm-ch" cx="62" cy="52" r="1.6" style="--x:-14px;--y:-10px"/><circle class="sm-ch" cx="62" cy="52" r="1.3" style="--x:-4px;--y:-16px"/><circle class="sm-ch" cx="62" cy="52" r="1.5" style="--x:10px;--y:-9px"/></g>'
+'<g class="sm-up">'
+'<circle cx="80" cy="31" r="9" fill="#fff" stroke="#d9e3ee"/>'
+'<g fill="#333"><circle cx="80" cy="29" r="1"/><circle cx="80" cy="33" r="1"/><circle cx="80" cy="37" r="1"/></g>'
+'<path d="M71.5 24.5q8.5 4 17 0l1 3q-9.5 4-19 0z" fill="#d93a3a"/><path d="M86 27l2.5 8-3 .8-1-8z" fill="#d93a3a"/>'
+'<g class="sm-head"><circle cx="80" cy="17.5" r="7.5" fill="#fff" stroke="#d9e3ee"/>'
+'<g class="sm-eyes" fill="#222"><circle cx="77" cy="15.5" r="1"/><circle cx="83" cy="15.5" r="1"/></g>'
+'<path class="sm-nose" d="M80 16.6L70 18L80 19.4Z" fill="#ff7a1a"/>'
+'<path class="sm-smile" d="M76.5 21q3.5 2.5 7 0" fill="none" stroke="#333" stroke-width=".9" stroke-linecap="round"/>'
+'<path class="sm-sad" d="M76.5 22.3q3.5-2.5 7 0" fill="none" stroke="#333" stroke-width=".9" stroke-linecap="round"/>'
+'<ellipse cx="80" cy="10.5" rx="9.5" ry="2.2" fill="#222"/><rect x="75" y="1" width="10" height="10" rx="1" fill="#222"/><rect x="75" y="7.5" width="10" height="2" fill="#c0392b"/></g>'
+'<g class="sm-ar" fill="none" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round"><path d="M88 31L101 36M97 34l3-4M99 35l4-1"/></g>'
+'<g class="sm-al" fill="none" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round"><path d="M72 31L59 36M63 34l-3-4M61 35l-4-1"/></g>'
+'</g></svg>';

let raf=0,cv=null,rz=null;
function startSnow(n){
 if(cv||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 cv=document.createElement('canvas');
 cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none';
 document.body.appendChild(cv);
 const x=cv.getContext('2d');let W,H;
 rz=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rz();addEventListener('resize',rz);
 const fl=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:1.2+Math.random()*2.2,v:.4+Math.random()*.8,p:Math.random()*6.28}));
 const f=()=>{
  if(!document.hidden){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.85)';
   for(const s of fl){s.y+=s.v;s.p+=.015;s.x+=Math.sin(s.p)*.4;if(s.y>H+5){s.y=-5;s.x=Math.random()*W}x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}}
  raf=requestAnimationFrame(f)};
 f()}
function stopSnow(){cancelAnimationFrame(raf);if(rz)removeEventListener('resize',rz);rz=null;if(cv){cv.remove();cv=null}}

function current(A){
 if(A&&A.events_on===false)return null;
 const t=new Date(),v=(t.getMonth()+1)*100+t.getDate();
 return EV.find(e=>{const a=e.from[0]*100+e.from[1],b=e.to[0]*100+e.to[1];return a<=b?(v>=a&&v<=b):(v>=a||v<=b)})||null}

window.Evt={apply(A){
 if(!document.getElementById('evt-css')){const s=document.createElement('style');s.id='evt-css';s.textContent=CSS;document.head.appendChild(s)}
 document.querySelectorAll('.sm').forEach(e=>e.remove());
 document.querySelectorAll('.evt-man').forEach(e=>e.classList.remove('evt-man'));
 document.body.className=document.body.className.replace(/\bevt-\w+\b/g,'').trim();
 const e=current(A);
 if(!e){stopSnow();return}
 document.body.classList.add('evt-'+e.id);
 if(e.snow)startSnow(e.snow);
 if(e.man){const it=document.querySelector('.music .it');if(it){it.insertAdjacentHTML('beforeend',SM);it.parentNode.classList.add('evt-man')}}
}};
})();
