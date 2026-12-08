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
(function(){function N(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[‌‍]/g,'')
.replace(/[^a-z0-9ऀ-ॣॱ-ॿ]+/g,' ').replace(/sh/g,'s').replace(/ch/g,'c').replace(/ri/g,'r').replace(/([aeiou])\1/g,'$1').replace(/w/g,'v').trim()}
/* stem: drop a final visarga / anusvara / virama so a typed stem and an inflected form meet */
function Q(s){return N(s).split(' ').filter(Boolean).map(function(w){return w.replace(/[ंः्]$/,'')})}
/* 3 exact word, 2 word starts with, 1 inside a compound (Sanskrit only), 0 none */
function score(hay,w,inside){var h=' '+hay+' ';if(h.indexOf(' '+w+' ')>-1)return 3;if(h.indexOf(' '+w)>-1)return 2;return inside&&w.length>3&&h.indexOf(w)>-1?1:0}

var q=document.getElementById('q'),box=document.getElementById('wfound'),ul=document.getElementById('wlist'),more=document.getElementById('wmore'),W=null,loading=false,shown=8,res=[],t;
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function load(){if(W||loading)return;loading=true;fetch('contents/upanishad-words.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){j.words.forEach(function(w){w._s=N(w[0]+' '+w[1]);w._m=N(w[2]+' '+w[3])});W=j;run()}).catch(function(){loading=false})}
function draw(){ul.innerHTML=res.slice(0,shown).map(function(h){var w=h.w,c=w[4];var links=Object.keys(c).sort(function(a,b){return c[b]-c[a]}).map(function(i){var r=W.repos[i];return '<a class="chip" href="/'+r[0]+'/search.html?q='+encodeURIComponent(w[0])+'">'+esc(r[1].replace(/ Upaniṣad$/,''))+' '+c[i]+'</a>'}).join(' ');
return '<li><span class="deva fd">'+esc(w[0])+'</span> <span class="ft">'+esc(w[1])+'</span> <span class="lang-en">— '+esc(w[2])+'</span> <span class="lang-mr">— '+esc(w[3])+'</span><span class="fm">'+links+'</span></li>'}).join('');more.hidden=res.length<=shown}
function run(){var ws=Q(q.value);shown=8;if(!W||!ws.length||ws.join('').length<2){box.hidden=true;return}
res=[];W.words.forEach(function(w){var total=0;if(ws.every(function(x){var s=Math.max(score(w._s,x,true),score(w._m,x,false)===3?2:0);total+=s;return s>0})){var n=0;for(var k in w[4])n+=w[4][k];res.push({w:w,s:total,n:n})}});
res.sort(function(a,b){return b.s-a.s||b.n-a.n||a.w[1].length-b.w[1].length});
var tot={};res.forEach(function(h){for(var k in h.w[4])tot[k]=(tot[k]||0)+h.w[4][k]});
document.getElementById('wall').innerHTML=res.length?'<b><span class="bl-en lang-en">All forms and compounds, by Upaniṣad:</span><span class="bl-mr lang-mr">सर्व रूपे व सामासिक शब्द, उपनिषदानुसार:</span></b> '+Object.keys(tot).sort(function(a,b){return tot[b]-tot[a]}).map(function(i){var r=W.repos[i];return '<a class="chip" href="/'+r[0]+'/search.html?q='+encodeURIComponent(q.value.trim())+'">'+esc(r[1].replace(/ Upaniṣad$/,''))+' '+tot[i]+'</a>'}).join(' '):'';document.getElementById('wn').textContent=res.length;box.hidden=!res.length;if(res.length){document.getElementById('none').hidden=true;draw()}}
more.addEventListener('click',function(){shown+=24;draw()});
q.addEventListener('focus',load);q.addEventListener('input',function(){load();clearTimeout(t);t=setTimeout(run,200)});
if(q.value){load()}})();
