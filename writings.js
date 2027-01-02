(function(){
var feed=document.getElementById('wr-feed');if(!feed)return;
var list=document.getElementById('rom-list');
var btns=[].slice.call(document.querySelectorAll('#wr-filter .btn'));
var more=document.getElementById('wr-more'),none=document.getElementById('wr-none');
var STEP=20,active='all',shown=STEP;
var rom=[],romBuilt=0;

function posts(){return [].slice.call(feed.querySelectorAll('.wr-post'))}
function match(p){return active==='all'||p.getAttribute('data-g')===active}

function verseBox(lines,cls){
  var d=document.createElement('div');d.className='wr-exc'+(cls?' '+cls:'');
  lines.forEach(function(l){var s=document.createElement('span');s.textContent=l;d.appendChild(s)});
  return d;
}
function card(p){
  var a=document.createElement('article');
  a.className='wr-post';a.setAttribute('data-g','lovep');a.id='rp-'+p.id;
  var tag=document.createElement('span');tag.className='wr-tag';tag.textContent='قصائد حب';a.appendChild(tag);
  if(p.title){var h=document.createElement('h4');h.className='wr-ptitle';h.textContent=p.title;a.appendChild(h)}
  a.appendChild(verseBox(p.excerpt));
  var det=document.createElement('details');det.className='wr-full';
  var sm=document.createElement('summary');sm.textContent='القصيدة كاملة';det.appendChild(sm);
  det.appendChild(verseBox(p.lines,'wr-exc--full'));
  a.appendChild(det);
  return a;
}
function build(n){
  if(!list)return;
  while(romBuilt<n&&romBuilt<rom.length){list.appendChild(card(rom[romBuilt++]));}
}
function render(){
  if(active==='all'||active==='lovep')build(shown);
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

/* romantic collection: load, then publish the tab count and prepend the cards */
fetch('writings/romantic.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d||!d.poems||!d.poems.length)return;
  rom=d.poems.slice().sort(function(a,b){return (b.impact||0)-(a.impact||0)});
  var tab=document.querySelector('#wr-filter .btn[data-f="lovep"]');
  if(tab){var b=tab.querySelector('b');if(b)b.textContent=rom.length;tab.hidden=false}
  var total=document.getElementById('wr-total');
  if(total){var base=parseInt(total.getAttribute('data-base')||total.textContent,10)||0;total.textContent=base+rom.length}
  render();
}).catch(function(){});
})();

/* classical collection: real poems, attributed, strongest first */
(function(){
var box=document.getElementById('cls-list');if(!box)return;
function verseRow(a,b){var d=document.createElement('div');d.className='lt-b';var x=document.createElement('span');x.textContent=a;var y=document.createElement('span');y.textContent=b;d.appendChild(x);d.appendChild(y);return d}
fetch('writings/classics.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d||!d.poems||!d.poems.length)return;
  d.poems.slice().sort(function(a,b){return (b.impact||0)-(a.impact||0)}).forEach(function(p){
    var a=document.createElement('article');a.className='wr-post wr-cls-card';
    var tag=document.createElement('span');tag.className='wr-tag';tag.textContent='من الشعر';a.appendChild(tag);
    var h=document.createElement('h4');h.className='wr-ptitle';h.textContent=p.poet;a.appendChild(h);
    var meta=document.createElement('p');meta.className='wr-cls-meta';
    var parts=[];parts.push(p.real);
    if(p.beloved){parts.push('· '+p.beloved)}
    meta.textContent=parts.join(' ')+' · ';
    var src=document.createElement('a');src.href=p.sourceUrl;src.target='_blank';src.rel='noopener noreferrer';src.textContent='المصدر: '+p.source;
    meta.appendChild(src);a.appendChild(meta);
    var ex=document.createElement('div');ex.className='wr-exc';
    p.excerpt.forEach(function(v){var s=document.createElement('span');s.textContent=v[0]+' ... '+v[1];ex.appendChild(s)});
    a.appendChild(ex);
    var det=document.createElement('details');det.className='wr-full';
    var sm=document.createElement('summary');sm.textContent='القصيدة كاملة ('+p.verseCount+' بيت)';det.appendChild(sm);
    var full=document.createElement('div');full.className='wr-exc wr-exc--full';
    p.verses.forEach(function(v){full.appendChild(verseRow(v[0],v[1]))});
    det.appendChild(full);a.appendChild(det);
    box.appendChild(a);
  });
}).catch(function(){});
})();
