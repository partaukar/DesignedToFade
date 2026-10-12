/* footer Instagram link follows contact.json, on every page */
fetch('contact.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(c){
  if(!c.instagram)return;
  document.querySelectorAll('a[href^="https://instagram.com/"]').forEach(function(a){a.href='https://instagram.com/'+c.instagram});
}).catch(function(){});
