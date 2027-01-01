(function(){
var tb=document.getElementById('theme'),root=document.documentElement;
function cur(){return root.getAttribute('data-theme')==='light'?'light':'dark'}
function paint(){var l=cur()==='light';if(tb){tb.textContent=l?'\u263E':'\u2600';tb.setAttribute('aria-pressed',l)}var m=document.querySelector('meta[name=theme-color]');if(m)m.content=l?'#f6f3ec':'#17100F';root.style.colorScheme=l?'light':'dark'}
if(tb){tb.addEventListener('click',function(){var n=cur()==='light'?'dark':'light';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}paint()});paint()}
var nav=document.getElementById('nav'),bg=document.getElementById('burger');
if(bg&&nav){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)})}
var tb2=document.getElementById('top-btn');
if(tb2){tb2.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})})}
})();
