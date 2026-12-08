// @ts-nocheck
/* eslint-disable */
export function initLanding() {
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
// hero board (two modes: job seeker / HR)
var MODE='cand',st=0,rows=document.getElementById('rows'),bt=document.getElementById('bt'),bs2=document.getElementById('bs'),fl=document.getElementById('fl'),bhd=document.getElementById('bhd'),stamps=[],rings=[],act=[];
var STG=['Applied','In Review','Shortlisted','Interview'];
var CAF=['AI is reading your CV…','AI is matching your skills…','HR is reviewing your application…','HR scheduled your interview'];
var HRF=['AI scored 24 applications…','HR is reviewing profiles and scores…','HR shortlisted the top candidates','HR scheduled interviews'];
var HRP=[['Nadia R.','Jakarta','#F7D5CB',87],['Bima S.','Bandung','#CFE9DD',74],['Citra W.','Surabaya','#F6E2B8',91]];
function ringH(v){return '<div class="ring" style="--v:0" data-v="'+v+'"><i>–</i></div>'}
function build(){
 if(MODE==='cand'){bt.textContent='Your application';bs2.textContent='Frontend Engineer';bhd.innerHTML='';
  rows.innerHTML='<div class="row"><div class="mono" style="color:#14201E;background:#CFE9DD">CV</div><div><b style="font-weight:600">CV score</b><div class="sub">AI analysis</div></div><div class="stamp">AI</div>'+ringH(82)+'</div>'+
  '<div class="row"><div class="mono" style="color:#14201E;background:#F6E2B8">JM</div><div><b style="font-weight:600">Job match</b><div class="sub">Frontend Engineer</div></div><div class="stamp">AI</div>'+ringH(87)+'</div>'+
  '<div class="row"><div class="mono" style="color:#14201E;background:#F7D5CB">ST</div><div><b style="font-weight:600">Application status</b><div class="sub">Updated by HR</div></div><div class="stamp" id="stg"></div></div>';
 }else{bt.textContent='Frontend Engineer';bs2.textContent='24 applicants';bhd.innerHTML='<span>Applicant · Location</span><span>Stage · AI score</span>';
  rows.innerHTML=HRP.map(function(p){return '<div class="row"><div class="mono" style="color:#14201E;background:'+p[2]+'">'+p[0][0]+'</div><div><b style="font-weight:600">'+p[0]+'</b><div class="sub">'+p[1]+'</div></div><div class="stamp"></div>'+ringH(p[3])+'</div>'}).join('')}
 stamps=[].slice.call(rows.querySelectorAll('.stamp'));rings=[].slice.call(rows.querySelectorAll('.ring'))}
function setStamp(e,t){if(e.textContent!==t){e.classList.remove('pop');void e.offsetWidth;e.textContent=t;e.classList.add('pop')}}
function draw(){
 if(MODE==='cand'){setStamp(stamps[0],'AI');setStamp(stamps[1],'AI');setStamp(stamps[2],STG[st])}
 else{stamps.forEach(function(e,i){setStamp(e,STG[Math.min(3,Math.max(0,st-i%2))])})}
 rings.forEach(function(r){var v=+r.dataset.v;r.style.setProperty('--v',v);r.firstChild.textContent=v});
 fl.textContent=(MODE==='cand'?CAF:HRF)[st]}
build();draw();var iv=setInterval(function(){st=(st+1)%4;draw()},2000);
// chips + cta
var ct=['Analyze my CV free','Post a job','Register your company'],hf=['/analyze','/register?role=hr','/register?role=hr'];
document.querySelectorAll('.chip').forEach(function(c,i){c.onclick=function(){document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});var a=document.getElementById('cta');a.firstChild.textContent=ct[i]+' ';a.setAttribute('href',hf[i]);MODE=i===0?'cand':'hr';st=0;build();draw()}});
// tabs
var T=[{h:'From CV to <em>hired</em>.',l:[['CV analysis','Score, 8 ATS checks, and line-by-line suggestions.'],['Find and apply','Save jobs and see how well your skills match.'],['Track status','See your application stage, interview schedule, and offers.']],r:[['Frontend Engineer','Interview'],['UI Engineer','Review'],['Web Developer','Applied']]},
{h:'From job post to <em>first day</em>.',l:[['Post jobs','Company profile and positions in one place.'],['Screen applicants','See scores and matches, move them between stages.'],['Interviews and offers','Schedule, evaluate, then send a PDF offer.']],r:[['Applied','24'],['Interview','6'],['Offered','2']]}],stg=document.getElementById('stage');
function tab(i){stg.innerHTML='<div class="pane"><h3>'+T[i].h+'</h3><ul>'+T[i].l.map(function(x){return '<li><span><b>'+x[0]+'</b>'+x[1]+'</span></li>'}).join('')+'</ul></div><div class="win pane">'+T[i].r.map(function(x,k){return '<div class="row" style="'+(k?'':'border-top:0')+'"><div class="mono" style="background:var(--mint)">'+x[0][0]+'</div><b style="font-weight:600">'+x[0]+'</b><span class="stamp" style="margin-left:auto">'+x[1]+'</span></div>'}).join('')+'</div>'}
tab(0);document.querySelectorAll('[data-t]').forEach(function(t){t.onclick=function(){document.querySelectorAll('[data-t]').forEach(function(x){x.setAttribute('aria-selected',x===t)});tab(+t.dataset.t)}});
// scrub
var sc=document.getElementById('scrub'),ctx=document.getElementById('ct'),cap=document.getElementById('cap'),sn=document.getElementById('sn'),CT=['CV received','Skills detected','Score calculated','Interview scheduled','Offer sent'],ck=-1;
function cl(x){return Math.min(1,Math.max(0,x))}
function sp(){var r=sc.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight));sc.style.setProperty('--p',p.toFixed(3));sn.textContent=Math.round(87*cl((p-.42)*5));var k=[.15,.28,.42,.56,.70].filter(function(t){return p>t}).length-1;if(k!==ck&&k>=0){ck=k;ctx.className='';void ctx.offsetWidth;ctx.className='pane';ctx.textContent=(k+1)+'. '+CT[k]}}
var rw=document.getElementById('rvw');if(rw){document.getElementById('pv').onclick=function(){rw.scrollBy({left:-440,behavior:'smooth'})};document.getElementById('nx').onclick=function(){rw.scrollBy({left:440,behavior:'smooth'})}};
addEventListener('scroll',sp,{passive:true});sp();
var gt=document.getElementById('gates'),stg2=document.getElementById('stages'),tl=document.getElementById('tl'),dots=stg2.querySelectorAll('.dot');
function sp2(){var r=gt.getBoundingClientRect();gt.style.setProperty('--g',cl(-r.top/(r.height-innerHeight)).toFixed(3));var q=tl.getBoundingClientRect();tl.style.setProperty('--t',cl((innerHeight*.6-q.top)/q.height).toFixed(3));dots.forEach(function(d){d.classList.toggle('on',d.getBoundingClientRect().top<innerHeight*.6)})}
addEventListener('scroll',sp2,{passive:true});sp2();
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,v=+el.dataset.v,d=+el.dataset.d,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1500),x=v*(1-Math.pow(1-k,3));el.textContent=x.toFixed(d).replace('.',',');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
document.querySelectorAll('.cnt').forEach(function(n){cio.observe(n)});
return function(){io.disconnect();cio.disconnect();clearInterval(iv);removeEventListener('scroll',sp);removeEventListener('scroll',sp2)};
}
