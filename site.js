/* footer Instagram link follows contact.json, on every page */

/* page text follows site.json (edited in /admin). Only italics, bold and text colour are allowed through; font size stays fixed by the page CSS. */
(function(){
  function clean(html){
    var t=document.createElement('template');t.innerHTML=html;
    (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3)return;
      if(c.nodeType!==1){c.remove();return;}
      var tag=c.tagName.toLowerCase();walk(c);
      if(tag==='i'||tag==='em'||tag==='b'||tag==='strong'||tag==='br')return;
      if(tag==='span'){var st=c.getAttribute('style')||'';if(/font-style:\s*italic/i.test(st)){var e=document.createElement('em');var cm=st.match(/color:\s*(#[0-9a-f]{3,8}|rgb\([^)]*\))/i);e.innerHTML=cm?'<span style="color:'+cm[1]+'">'+c.innerHTML+'</span>':c.innerHTML;c.replaceWith(e);return}var m=(c.getAttribute('style')||'').match(/color:\s*(#[0-9a-f]{3,8}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\))/i);
        c.removeAttribute('style');[].slice.call(c.attributes).forEach(function(a){c.removeAttribute(a.name)});
        if(m)c.setAttribute('style','color:'+m[1]);return;}
      c.replaceWith.apply(c,[].slice.call(c.childNodes));
    })})(t.content);
    return t.innerHTML;
  }
  window.dtfClean=clean;
  fetch('site.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){
    document.querySelectorAll('[data-html]').forEach(function(e){var v=d[e.getAttribute('data-html')];if(v)e.innerHTML=clean(v)});
    dispatchEvent(new Event('resize'));
  }).catch(function(){});
})();
