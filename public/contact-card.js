(function(){
  var KEY='ms-contact-card', root=document.getElementById('cardgen'); if(!root) return;
  var ids=['n1','m1','n2','m2','n3','m3','n4','m4','n5','m5','s1','s1a','s2','s2a','meet','rn','rt','pn','memo','vo'];
  var st={}; try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  function $(i){return document.getElementById('cg-'+i)}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function v(i){return (st[i]||'').trim()}
  ids.forEach(function(i){var el=$(i); if(!el) return; el.value=st[i]||''; el.addEventListener('input',function(){st[i]=el.value;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}draw()})});
  function dash(x){return x?esc(x):'<span style="color:#999">（未記入）</span>'}
  function draw(){
    var rows='';
    for(var k=1;k<=5;k++){ if(v('n'+k)||v('m'+k)||k<=2) rows+='<tr><th>家族'+k+'</th><td>'+dash(v('n'+k))+(v('m'+k)?'<br><small>'+esc(v('m'+k))+'</small>':'')+'</td></tr>' }
    var out='<h3>家族の防災連絡カード<small>作成日 '+new Date().toLocaleDateString('ja-JP')+'</small></h3><table>'+rows+
    '<tr><th>家を出た時の集合場所</th><td>'+dash(v('meet'))+'</td></tr>'+
    '<tr><th>第一の避難場所</th><td>'+dash(v('s1'))+(v('s1a')?'<br><small>'+esc(v('s1a'))+'</small>':'')+'</td></tr>'+
    '<tr><th>第二の避難場所</th><td>'+dash(v('s2'))+(v('s2a')?'<br><small>'+esc(v('s2a'))+'</small>':'')+'</td></tr>'+
    '<tr><th>遠方の連絡先<br><small>（連絡の中継役）</small></th><td>'+dash(v('rn'))+'　'+dash(v('rt'))+'</td></tr>'+
    '<tr><th>伝言ダイヤルの番号</th><td>'+dash(v('pn'))+'</td></tr>'+
    '<tr><th>持病・アレルギー等</th><td>'+dash(v('memo'))+'</td></tr></table>'+
    '<div class="cp-171"><b>災害用伝言ダイヤル「171」</b>　録音：171 → 1 → 電話番号 ／ 再生：171 → 2 → 電話番号<br>web171 や携帯各社の災害用伝言板も使えます。</div>'+
    '<p class="cp-cut">✂ 以下を切り取って財布に入れておけます</p><div class="cp-wallet"><b>もしもの連絡先</b>遠方の連絡先：'+dash(v('rn'))+' '+esc(v('rt'))+'<br>171 → 1（録音）／ 2（再生）：'+dash(v('pn'))+'<br>避難場所：'+dash(v('s1'))+'</div>';
    document.getElementById('card-preview').innerHTML=out;
  }
  document.getElementById('cg-print').addEventListener('click',function(){document.body.classList.add('printing-card');window.print()});
  window.addEventListener('afterprint',function(){document.body.classList.remove('printing-card')});
  document.getElementById('cg-clear').addEventListener('click',function(){if(!confirm('入力内容をすべて消しますか？'))return;st={};try{localStorage.removeItem(KEY)}catch(e){}ids.forEach(function(i){var el=$(i);if(el)el.value=''});draw()});
  draw();
})();
