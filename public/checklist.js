(function(){
  var lists=document.querySelectorAll('.prose ul.check');
  if(!lists.length) return;
  var key='ms-check:'+location.pathname, saved={};
  try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}}
  var n=0, all=[];
  lists.forEach(function(ul){
    ul.classList.add('interactive');
    ul.querySelectorAll('li').forEach(function(li){
      var id='i'+(n++); all.push(li);
      li.setAttribute('role','checkbox'); li.tabIndex=0;
      function paint(){var on=!!saved[id];li.classList.toggle('done',on);li.setAttribute('aria-checked',on?'true':'false')}
      paint();
      li.addEventListener('click',function(ev){if(ev.target.closest('a'))return;saved[id]=!saved[id];if(!saved[id])delete saved[id];save();paint();upd()});
      li.addEventListener('keydown',function(ev){if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();li.click()}});
    });
  });
  var bar=document.createElement('div'); bar.className='checkbar no-print';
  bar.innerHTML='<span class="prog"></span><span class="meter"><i></i></span><button type="button" class="btn sm" data-a="print">チェックリストを印刷</button><button type="button" class="btn sm light" data-a="reset">リセット</button>';
  var first=lists[0]; first.parentNode.insertBefore(bar,first);
  function upd(){var d=Object.keys(saved).length;bar.querySelector('.prog').textContent=all.length+'項目中 '+d+'項目チェック済み（この端末に保存されます）';bar.querySelector('.meter i').style.width=(all.length?Math.round(d/all.length*100):0)+'%'}
  bar.addEventListener('click',function(ev){var a=ev.target.getAttribute('data-a');if(a==='print')window.print();if(a==='reset'&&confirm('チェックをすべて外しますか？')){saved={};save();all.forEach(function(li){li.classList.remove('done');li.setAttribute('aria-checked','false')});upd()}});
  upd();
})();
