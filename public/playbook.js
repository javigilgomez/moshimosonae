(function(){
  var w=document.querySelector('[data-pb]'); if(!w) return;
  var key='ms-pb:'+w.getAttribute('data-pb'), saved={};
  try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}}
  var items=[].slice.call(w.querySelectorAll('.pb-steps li')), bar=document.querySelector('[data-pb-bar]');
  function paint(li,i){var on=!!saved['s'+i];li.classList.toggle('done',on);li.setAttribute('aria-checked',on?'true':'false')}
  function upd(){var d=Object.keys(saved).length;if(bar){bar.querySelector('.prog').textContent=items.length+'項目中 '+d+'項目完了（この端末に保存）';bar.querySelector('.meter i').style.width=(items.length?Math.round(d/items.length*100):0)+'%'}}
  items.forEach(function(li,i){paint(li,i);li.addEventListener('click',function(e){if(e.target.closest('a'))return;var k='s'+i;if(saved[k])delete saved[k];else saved[k]=1;save();paint(li,i);upd()});li.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();li.click()}})});
  if(bar)bar.addEventListener('click',function(e){if(e.target.getAttribute('data-a')==='reset'&&confirm('チェックをすべて外しますか？')){saved={};save();items.forEach(paint);upd()}});
  upd();
})();
