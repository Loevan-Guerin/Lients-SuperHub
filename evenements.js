/* LIENTS SUPER HUB : événements de fête.
   Pour ajouter une fête plus tard : ajouter une ligne dans EV (dates de début et de fin). */
(function(){
const EV=[{id:'noel',from:[12,1],to:[1,5],snow:22,man:true}];

const CAP='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M0 14Q0 7 7 7Q12 1 22 5Q30 0 40 6Q48 1 58 5Q68 0 76 6Q86 1 93 7Q100 7 100 14Z" fill="#fff"/></svg>')+'")';

const CSS=`
body.evt-noel .it::before{content:"";position:absolute;left:3px;right:3px;top:-6px;height:13px;background:${CAP} center/100% 100% no-repeat;pointer-events:none;z-index:3;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
body.evt-noel .av::before{content:"";position:absolute;left:16%;right:16%;top:-6px;height:16px;background:${CAP} center/100% 100% no-repeat;pointer-events:none;z-index:3;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
.music.evt-man{padding-top:34px}
.sm{position:absolute;right:0;top:-36px;width:70px;height:42px;pointer-events:none;z-index:4;overflow:visible}
.sm-body,.sm-head,.sm-ar,.sm-al,.sm-fc{transform-box:view-box}
.sm-body{transform-origin:68px 60px;animation:smb 11s infinite}
.sm-head{transform-origin:80px 23px;animation:smh 11s infinite}
.sm-ar{transform-origin:88px 31px;animation:sma 11s infinite}
.sm-al{transform-origin:72px 31px;animation:smal 11s infinite}
.sm-fc{transform-origin:75px 18px;opacity:0;animation:smc 11s infinite}
.sm-nose{animation:smn 11s infinite}
.sm-eyes{animation:sme 11s infinite}
.sm-smile{animation:sms 11s infinite}
.sm-sad{opacity:0;animation:smd 11s infinite}
@keyframes smb{0%,40%{transform:rotate(0)}48%{transform:rotate(-16deg)}50%{transform:rotate(-14.5deg)}52%{transform:rotate(-17deg)}54%{transform:rotate(-14.5deg)}56%{transform:rotate(-17deg)}58%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(-90deg)}67.5%{transform:rotate(-86deg)}69%,82%{transform:rotate(-90deg)}90%{transform:rotate(6deg)}93%{transform:rotate(-2deg)}96%,100%{transform:rotate(0)}}
@keyframes smh{0%,27%{transform:rotate(0)}34%,84%{transform:rotate(-16deg)}92%,100%{transform:rotate(0)}}
@keyframes sma{0%,12%{transform:rotate(0)}18%,21%,24%{transform:rotate(-148deg)}19.5%,22.5%{transform:rotate(-140deg)}28%,100%{transform:rotate(0)}}
@keyframes smal{0%,38%{transform:rotate(0)}46%,58%,66%{transform:rotate(-34deg)}48%{transform:rotate(-28deg)}50%{transform:rotate(-37deg)}52%{transform:rotate(-27deg)}54%{transform:rotate(-38deg)}56%{transform:rotate(-30deg)}84%{transform:rotate(-20deg)}92%,100%{transform:rotate(0)}}
@keyframes smc{0%,21.9%{opacity:0;transform:none}22%{opacity:1;transform:translate(0,0) rotate(0);animation-timing-function:cubic-bezier(.4,0,1,1)}25%{transform:translate(-11px,17px) rotate(-75deg)}27.5%{transform:translate(-19px,41px) rotate(-105deg)}29%{transform:translate(-21px,35px) rotate(-125deg)}31%,92.9%{opacity:1;transform:translate(-22px,41px) rotate(-110deg)}93%,100%{opacity:0;transform:none}}
@keyframes smn{0%,21.9%{opacity:1}22%,92.9%{opacity:0}93%,100%{opacity:1}}
@keyframes sme{0%,28%{transform:none}34%,84%{transform:translateY(1.3px)}92%,100%{transform:none}}
@keyframes sms{0%,26%{opacity:1}30%,88%{opacity:0}92%,100%{opacity:1}}
@keyframes smd{0%,26%{opacity:0}30%,88%{opacity:1}92%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.sm *{animation:none!important}.sm-fc{opacity:0}}
`;

const SM='<svg class="sm" viewBox="0 0 110 66" aria-hidden="true">'
+'<ellipse cx="80" cy="61" rx="24" ry="4" fill="#fff"/>'
+'<g class="sm-fc"><path d="M80 16.6L70 18L80 19.4Z" fill="#ff7a1a"/></g>'
+'<g class="sm-body">'
+'<circle cx="80" cy="48" r="12" fill="#fff" stroke="#d9e3ee"/>'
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
