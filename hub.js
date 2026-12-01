(function(){var K='hub-lang',b=document.body;
function setL(l){b.setAttribute('data-lang',l);document.querySelectorAll('.langset button').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-l')===l)});try{localStorage.setItem(K,l)}catch(e){}}
try{var s=localStorage.getItem(K);if(s)setL(s)}catch(e){}
document.querySelectorAll('.langset button').forEach(function(x){x.addEventListener('click',function(){setL(x.getAttribute('data-l'))})});
function norm(s){s=(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
return s.replace(/[^a-z0-9\u0900-\u097f ]+/g,' ').replace(/\b(sri|shri|sree|swami|saint|sant|the|of|and)\b/g,' ').replace(/sh/g,'s').replace(/ch/g,'c').replace(/ri/g,'r').replace(/([aeiou])\1/g,'$1').replace(/w/g,'v').replace(/[^a-z0-9\u0900-\u097f ]+/g,' ').replace(/\s+/g,' ').trim()}
document.querySelectorAll('.card').forEach(function(c){c._n=norm(c.getAttribute('data-q'))});
var f='all',q=document.getElementById('q');
function apply(){var t=norm(q.value),any=false;
document.querySelectorAll('.shelf').forEach(function(sh){var vis=0;
sh.querySelectorAll('.card').forEach(function(c){var ok=(f==='all'||c.getAttribute('data-group')===f)&&(!t||t.split(' ').every(function(w){var w2=w.length>3&&w.slice(-1)==='s'?w.slice(0,-1):w;return (' '+c._n).indexOf(' '+w)>-1||(' '+c._n).indexOf(' '+w2)>-1}));c.hidden=!ok;if(ok)vis++});
sh.hidden=!vis;if(vis)any=true});document.getElementById('none').hidden=any}
document.querySelectorAll('.fchip').forEach(function(x){x.addEventListener('click',function(){f=x.getAttribute('data-f');document.querySelectorAll('.fchip').forEach(function(y){y.classList.toggle('on',y===x)});apply()})});
q.addEventListener('input',apply);})();
