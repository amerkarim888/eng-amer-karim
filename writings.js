(function(){
var feed=document.getElementById('wr-feed');if(!feed)return;
var posts=[].slice.call(feed.querySelectorAll('.wr-post'));
var btns=[].slice.call(document.querySelectorAll('#wr-filter .btn'));
var more=document.getElementById('wr-more'),none=document.getElementById('wr-none');
var STEP=20,active='all',shown=STEP;
function render(){
  var pool=posts.filter(function(p){return active==='all'||p.getAttribute('data-g')===active});
  posts.forEach(function(p){p.hidden=true});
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
