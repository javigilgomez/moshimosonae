(function(){
  var tabs=[].slice.call(document.querySelectorAll('.cl-tab')),secs=[].slice.call(document.querySelectorAll('.cl-sec'));
  function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem('ms-cl:'+k)||'{}');localStorage.setItem('ms-cl:'+k,JSON.stringify(v))}catch(e){return {}}}
  function show(id,push){secs.forEach(function(s){s.hidden=s.id!==id});tabs.forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('data-t')===id?'true':'false')});if(push&&history.replaceState)history.replaceState(null,'','#'+id)}
  secs.forEach(function(sec){
    var key=sec.getAttribute('data-key'),saved=store(key),items=[].slice.call(sec.querySelectorAll('.cl-list li'));
    function upd(){var d=items.filter(function(li){return saved[li.dataset.i]}).length,p=items.length?Math.round(d/items.length*100):0;sec.querySelector('.cl-prog').textContent=items.length+'項目中 '+d+'項目チェック済み（この端末に保存）';sec.querySelector('.meter i').style.width=p+'%';sec.querySelector('.cl-pct').textContent=p+'%';var tp=document.querySelector('[data-pc="'+key+'"]');if(tp){tp.textContent=p+'%';tp.classList.toggle('full',p===100)}}
    items.forEach(function(li,i){li.dataset.i='i'+i;li.setAttribute('role','checkbox');li.tabIndex=0;
      function paint(){var on=!!saved[li.dataset.i];li.classList.toggle('done',on);li.setAttribute('aria-checked',on?'true':'false')}paint();
      li.addEventListener('click',function(){if(arguments[0]&&arguments[0].target.closest('a'))return;if(saved[li.dataset.i])delete saved[li.dataset.i];else saved[li.dataset.i]=1;store(key,saved);paint();upd()});
      li.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();li.click()}});
    });
    sec.querySelector('.cl-bar').addEventListener('click',function(e){var a=e.target.getAttribute('data-a');
      if(a==='print'){document.body.classList.add('cl-printing');secs.forEach(function(s){s.classList.toggle('cl-target',s===sec)});window.print()}
      if(a==='reset'&&confirm('このリストのチェックをすべて外しますか？')){saved={};store(key,saved);items.forEach(function(li){li.classList.remove('done');li.setAttribute('aria-checked','false')});upd()}});
    upd();
  });
  window.addEventListener('afterprint',function(){document.body.classList.remove('cl-printing')});
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.getAttribute('data-t'),true)});t.addEventListener('keydown',function(e){var i=tabs.indexOf(t);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();n.click()}})});
  var h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).classList.contains('cl-sec'))show(h,false);
})();
