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
fetch('writings/classics.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d||!d.poems||!d.poems.length)return;
  var TURN=/^(لَ|لكن|وإذا|إذا|حتى|فَ|وَلَ)/;
  function splitPassages(p){
    var vs=(p.verses.length>10?p.verses.slice(2):p.verses.slice()).slice(0,20);
    var out=[],cur=[];
    vs.forEach(function(v){if(cur.length>=4||(cur.length>=2&&TURN.test(v[0]))){out.push(cur);cur=[]}cur.push(v)});
    if(cur.length)out.push(cur);
    return out.slice(0,5);
  }
  d.poems.slice().sort(function(a,b){return (b.impact||0)-(a.impact||0)}).forEach(function(p){
   splitPassages(p).forEach(function(seg,si){
    var a=document.createElement('article');a.className='wr-post wr-cls-card';
    var tag=document.createElement('span');tag.className='wr-tag';tag.textContent='من الشعر';a.appendChild(tag);
    var h=document.createElement('h4');h.className='wr-ptitle';
    var nParts=splitPassages(p).length;
    h.textContent=(p.label||p.poet)+(nParts>1?' — '+(si+1)+' من '+nParts:'');a.appendChild(h);
    var meta=document.createElement('p');meta.className='wr-cls-meta';
    if(p.label){var nb=document.createElement('b');nb.textContent=p.poet;meta.appendChild(nb)}
    var parts=[];if(p.real&&p.real!==p.poet){parts.push(p.real)}
    if(p.beloved){parts.push('· '+p.beloved)}
    if(parts.length){var sp=document.createElement('span');sp.textContent=(p.label?' · ':'')+parts.join(' ');meta.appendChild(sp)}
    a.appendChild(meta);
    var ex2=document.createElement('div');ex2.className='wr-exc wr-exc--verse';
    seg.forEach(function(v){ex2.appendChild(verseRow(v[0],v[1]))});
    a.appendChild(ex2);
    box.appendChild(a);
   });
  });
}).catch(function(){});
})();
