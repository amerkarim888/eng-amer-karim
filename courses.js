(function(){
var box=document.getElementById('course-list');if(!box)return;
var STATE={'مكتمل':'c-done','قيد التعلّم':'c-prog','مسجّل':'c-reg'};
fetch('courses/courses.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d||!d.courses||!d.courses.length)return;
  d.courses.forEach(function(c){
    var row=document.createElement('li');row.className='course';
    var top=document.createElement('div');top.className='course-top';
    var p=document.createElement('span');p.className='course-provider';p.textContent=c.provider;top.appendChild(p);
    var st=document.createElement('span');st.className='course-state '+(STATE[c.state]||'');st.textContent=c.state+(c.progress?' · '+c.progress:'');top.appendChild(st);
    row.appendChild(top);
    var t=document.createElement('h3');t.className='course-title';t.textContent=c.title;row.appendChild(t);
    var meta=document.createElement('div');meta.className='course-meta';
    if(c.lang){var l=document.createElement('span');l.className='pill';l.textContent=c.lang;meta.appendChild(l)}
    if(c.date){var dt=document.createElement('span');dt.className='pill';dt.textContent=c.date;meta.appendChild(dt)}
    if(c.cert){var a=document.createElement('a');a.className='btn pri';a.href=c.cert;a.target='_blank';a.rel='noopener';a.textContent='الشهادة';meta.appendChild(a)}
    if(c.note){var nt=document.createElement('div');nt.className='course-note';nt.textContent=c.note;row.appendChild(nt)}
    row.appendChild(meta);
    box.appendChild(row);
  });
  var n=document.getElementById('course-count');if(n)n.textContent=d.courses.length;
}).catch(function(){});
})();
