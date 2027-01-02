(function(){
var feed=document.getElementById('wr-feed');if(!feed)return;
var btns=[].slice.call(document.querySelectorAll('#wr-filter .btn'));
var more=document.getElementById('wr-more'),none=document.getElementById('wr-none');
var STEP=20,active='all',shown=STEP;

function posts(){return [].slice.call(feed.querySelectorAll('.wr-post'))}
function match(p){return active==='all'||p.getAttribute('data-g')===active}

function verseBox(lines,cls){
  var d=document.createElement('div');d.className='wr-exc'+(cls?' '+cls:'');
  lines.forEach(function(l){var s=document.createElement('span');s.textContent=l;d.appendChild(s)});
  return d;
}
function render(){
  var all=posts();
  var pool=all.filter(match);
  all.forEach(function(p){p.hidden=true});
  pool.slice(0,shown).forEach(function(p){p.hidden=false});
  if(more){var rest=pool.length-shown;more.hidden=rest<=0;more.textContent='عرض المزيد'+(rest>0?' ('+rest+')':'')}
  if(none)none.hidden=pool.length>0;
}
btns.forEach(function(b){b.addEventListener('click',function(){
  active=b.getAttribute('data-f');shown=STEP;
  btns.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false')});
  render();
})});
if(more)more.addEventListener('click',function(){shown+=STEP*2;render()});

var feats=[].slice.call(document.querySelectorAll('[data-feat]'));
feats.forEach(function(a){a.addEventListener('click',function(e){
  var target=a.getAttribute('href');
  e.preventDefault();
  active='hurt';shown=999;
  btns.forEach(function(x){var on=x.getAttribute('data-f')==='hurt';x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false')});
  render();
  var t=target&&document.querySelector(target);
  if(t)t.scrollIntoView({block:'start'});
})});

render();

})();

/* classical collection: real poems, attributed, strongest first */
(function(){
var box=document.getElementById('cls-list');if(!box)return;
function verseRow(a,b){var d=document.createElement('div');d.className='lt-b';var x=document.createElement('span');x.textContent=a;var y=document.createElement('span');y.textContent=b;d.appendChild(x);d.appendChild(y);return d}
var store={};
fetch('writings/classics.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d||!d.poems||!d.poems.length)return;
  d.poems.slice().sort(function(a,b){return (b.impact||0)-(a.impact||0)}).forEach(function(p){
    var a=document.createElement('article');a.className='wr-post wr-cls-card';
    var tag=document.createElement('span');tag.className='wr-tag';tag.textContent='من الشعر';a.appendChild(tag);
    var h=document.createElement('h4');h.className='wr-ptitle';h.textContent=p.label||p.poet;a.appendChild(h);
    var meta=document.createElement('p');meta.className='wr-cls-meta';
    if(p.label){var nb=document.createElement('b');nb.textContent=p.poet;meta.appendChild(nb)}
    var parts=[];if(p.real&&p.real!==p.poet){parts.push(p.real)}
    if(p.beloved){parts.push('· '+p.beloved)}
    if(parts.length){var sp=document.createElement('span');sp.textContent=(p.label?' · ':'')+parts.join(' ');meta.appendChild(sp)}
    a.appendChild(meta);
    var ex=document.createElement('div');ex.className='wr-exc wr-exc--verse';
    p.excerpt.forEach(function(v){ex.appendChild(verseRow(v[0],v[1]))});
    a.appendChild(ex);
    var btn=document.createElement('button');btn.type='button';btn.className='wr-story-btn';
    btn.setAttribute('data-story',p.id);btn.textContent='اقرأ القصيدة ('+p.verseCount+' بيت)';a.appendChild(btn);
    store[p.id]=p;
    box.appendChild(a);
  });
}).catch(function(){});
/* story reader */
var ov=document.createElement('div');ov.className='wr-story';ov.hidden=true;
ov.innerHTML='<div class="wr-story-panel" role="dialog" aria-modal="true" aria-label="القصيدة"><div class="wr-story-bar"><i></i></div><button type="button" class="wr-story-x" aria-label="إغلاق">×</button><div class="wr-story-body"></div><div class="wr-story-foot"><button type="button" class="wr-story-prev">السابق</button><span class="wr-story-count"></span><button type="button" class="wr-story-next">التالي</button></div></div>';
document.body.appendChild(ov);
var segList=[],segI=0,panel=ov.querySelector('.wr-story-panel'),body=ov.querySelector('.wr-story-body'),
    bar=ov.querySelector('.wr-story-bar i'),cnt=ov.querySelector('.wr-story-count'),
    prevB=ov.querySelector('.wr-story-prev'),nextB=ov.querySelector('.wr-story-next');
var TURN=/^(لَ|لكن|وإذا|إذا|حتى|فَ|وَلَ)/;
function makeSegs(vs){var out=[],cur=[];vs.forEach(function(v){
  if(cur.length>=6||(cur.length>=3&&TURN.test(v[0]))){out.push(cur);cur=[]}
  cur.push(v)});if(cur.length)out.push(cur);return out}
function drawSeg(){
  body.innerHTML='';
  var box=document.createElement('div');box.className='wr-exc wr-exc--verse';
  segList[segI].forEach(function(v){box.appendChild(verseRow(v[0],v[1]))});
  body.appendChild(box);
  bar.style.width=((segI+1)/segList.length*100)+'%';
  cnt.textContent=(segI+1)+' / '+segList.length;
  prevB.disabled=segI===0;nextB.textContent=segI===segList.length-1?'تمّت القصيدة':'التالي';
}
function openStory(id){var p=store[id];if(!p)return;segList=makeSegs(p.verses);segI=0;ov.hidden=false;
  document.body.style.overflow='hidden';drawSeg();panel.scrollTop=0}
function closeStory(){ov.hidden=true;document.body.style.overflow=''}
function step(d){var n=segI+d;if(n<0)return;if(n>=segList.length){closeStory();return}segI=n;drawSeg();panel.scrollTop=0}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-story]');if(b){openStory(b.getAttribute('data-story'))}});
ov.querySelector('.wr-story-x').addEventListener('click',closeStory);
nextB.addEventListener('click',function(){step(1)});
prevB.addEventListener('click',function(){step(-1)});
body.addEventListener('click',function(){step(1)});
document.addEventListener('keydown',function(e){if(ov.hidden)return;
  if(e.key==='Escape')closeStory();else if(e.key==='ArrowLeft')step(1);else if(e.key==='ArrowRight')step(-1)});
var tx=null;
ov.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
ov.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;
  if(dx<-40)step(1);else if(dx>40)step(-1)},{passive:true});
})();
