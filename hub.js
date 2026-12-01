(function(){var K='hub-lang',b=document.body;
function setL(l){b.setAttribute('data-lang',l);document.querySelectorAll('.langset button').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-l')===l)});try{localStorage.setItem(K,l)}catch(e){}}
try{var s=localStorage.getItem(K);if(s)setL(s)}catch(e){}
document.querySelectorAll('.langset button').forEach(function(x){x.addEventListener('click',function(){setL(x.getAttribute('data-l'))})});
function norm(s){s=(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
return s.replace(/[^a-z0-9\u0900-\u097f ]+/g,' ').replace(/\b(sri|shri|sree|swami|saint|sant|the|of|and)\b/g,' ').replace(/sh/g,'s').replace(/ch/g,'c').replace(/ri/g,'r').replace(/([aeiou])\1/g,'$1').replace(/w/g,'v').replace(/[^a-z0-9\u0900-\u097f ]+/g,' ').replace(/\s+/g,' ').trim()}
document.querySelectorAll('.card').forEach(function(c){c._n=norm(c.getAttribute('data-q'))});
var f='all',q=document.getElementById('q');
var base=b.getAttribute('data-base')||'',libs=[],DB=[],shown=12;
try{libs=JSON.parse(b.getAttribute('data-contents')||'[]')}catch(e){}
libs.forEach(function(L){var el=document.getElementById('data-'+L.id);if(!el)return;try{JSON.parse(el.textContent).forEach(function(e){e._lib=L;e._n=norm(e.t+' '+e.d+' '+(e.a||'')+' '+(e.c||'')+' '+(e.ty||'')+' '+(e.ph||'')+' '+(e.k||''));e._tn=norm(e.t+' '+e.d);DB.push(e)})}catch(x){}});
function hit(n,words){return words.every(function(w){var w2=w.length>3&&w.slice(-1)==='s'?w.slice(0,-1):w;return (' '+n).indexOf(' '+w)>-1||(' '+n).indexOf(' '+w2)>-1})}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function renderFound(t){var box=document.getElementById('found'),ul=document.getElementById('foundlist'),more=document.getElementById('foundmore');
if(!t||t.length<2||!DB.length){box.hidden=true;return 0}
var words=t.split(' '),res=DB.filter(function(e){return hit(e._n,words)});
res.sort(function(a,c){return (hit(c._tn,words)?1:0)-(hit(a._tn,words)?1:0)});
if(!res.length){box.hidden=true;return 0}
document.getElementById('foundn').textContent=res.length;
ul.innerHTML=res.slice(0,shown).map(function(e){return '<li><a href="'+base+'/'+esc(e.u)+'"><span class="ft">'+esc(e.t)+'</span> <span class="deva fd">'+esc(e.d)+'</span><span class="fm"><span class="chip">'+esc(e._lib.en)+'</span>'+(e.a?'<span class="chip lg">'+esc(e.a)+'</span>':'')+(e.ph?'<span class="chip veda">'+esc(e.ph)+'</span>':'')+'</span></a></li>'}).join('');
more.hidden=res.length<=shown;box.hidden=false;return res.length}
document.getElementById('foundmore').addEventListener('click',function(){shown+=24;apply()});
function apply(){var t=norm(q.value),any=false;
document.querySelectorAll('.shelf').forEach(function(sh){var vis=0;
sh.querySelectorAll('.card').forEach(function(c){var ok=(f==='all'||c.getAttribute('data-group')===f)&&(!t||t.split(' ').every(function(w){var w2=w.length>3&&w.slice(-1)==='s'?w.slice(0,-1):w;return (' '+c._n).indexOf(' '+w)>-1||(' '+c._n).indexOf(' '+w2)>-1}));c.hidden=!ok;if(ok)vis++});
sh.hidden=!vis;if(vis)any=true});var fc=renderFound(t);document.getElementById('none').hidden=any||fc>0}
document.querySelectorAll('.fchip').forEach(function(x){x.addEventListener('click',function(){f=x.getAttribute('data-f');document.querySelectorAll('.fchip').forEach(function(y){y.classList.toggle('on',y===x)});apply()})});
q.addEventListener('input',function(){shown=12;apply()});})();
