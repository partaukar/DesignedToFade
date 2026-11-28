/* page copy follows site.json (edited in /admin) */
fetch('site.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){
  document.querySelectorAll('[data-copy]').forEach(function(e){var v=d[e.getAttribute('data-copy')];if(v)e.textContent=v});
  var m=d.archive_main,s=d.archive_sub;
  if(m&&s){var t=document.createElement('div');t.textContent=m;var a=t.innerHTML;t.textContent=s;window.dtfLine=a+' <i>'+t.innerHTML+'</i>'}
  dispatchEvent(new Event('resize'));
}).catch(function(){});
/* footer Instagram link follows contact.json, on every page */
fetch('contact.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(c){
  if(!c.instagram)return;
  document.querySelectorAll('a[href^="https://instagram.com/"]').forEach(function(a){a.href='https://instagram.com/'+c.instagram});
}).catch(function(){});
