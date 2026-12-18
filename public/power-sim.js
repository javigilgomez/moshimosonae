(function(){
  var f=document.getElementById('ps'); if(!f) return;
  var KEY='ms-powersim', EFF=0.85, $=function(id){return document.getElementById(id)};
  var rows=[].slice.call(f.querySelectorAll('.ps-row'));
  var NAMES={}; rows.forEach(function(r){NAMES[r.getAttribute('data-id')]=r.querySelector('b').textContent});
  var DEF={}; rows.forEach(function(r){DEF[r.getAttribute('data-id')]={on:r.querySelector('.ps-on').checked,w:+r.querySelector('.ps-w').value,h:+r.querySelector('.ps-h').value}});
  var DEFDAYS=2;
  var TIERS=[{n:'300Wh級',c:'約300Wh前後',rated:300,r:'定格出力は約300W前後が中心'},{n:'700〜1000Wh級',c:'約500〜1000Wh',rated:1000,r:'定格出力は約600〜1500W前後が中心'},{n:'1500Wh級以上',c:'約1500Wh以上',rated:2000,r:'定格出力は約2000Wが中心'}];
  var nf=function(n){return Math.round(n).toLocaleString('ja-JP')};
  function clamp(v,a,b){v=+v; if(isNaN(v))v=0; return Math.max(a,Math.min(b,v))}
  function readRow(r){return{on:r.querySelector('.ps-on').checked,w:clamp(r.querySelector('.ps-w').value,0,3000),h:clamp(r.querySelector('.ps-h').value,0,24)}}
  function read(){var s={days:+f.querySelector('input[name=days]:checked').value,l:{}}; rows.forEach(function(r){s.l[r.getAttribute('data-id')]=readRow(r)}); return s}
  function fill(s){
    f.querySelectorAll('input[name=days]').forEach(function(x){x.checked=(+x.value===s.days)});
    rows.forEach(function(r){var id=r.getAttribute('data-id'),v=(s.l&&s.l[id])||DEF[id];r.querySelector('.ps-on').checked=!!v.on;r.querySelector('.ps-w').value=v.w;r.querySelector('.ps-h').value=v.h});
  }
  try{var sv=JSON.parse(localStorage.getItem(KEY)||'null'); if(sv&&sv.l&&[1,2,3].indexOf(sv.days)>-1) fill(sv)}catch(e){}
  function stat(h,n,unit,u,wide){return '<div class="stat'+(wide?' wide':'')+'"><span class="h">'+h+'</span><span class="n">'+n+'<small>'+unit+'</small></span><span class="u">'+u+'</span></div>'}
  function calc(){
    var s=read(); try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
    var peak=0, day=0, items=[], any=false;
    rows.forEach(function(r){var id=r.getAttribute('data-id'),v=s.l[id]; r.classList.toggle('on',v.on); if(v.on){any=true;peak+=v.w;var wh=v.w*v.h;day+=wh;items.push({id:id,wh:wh})}});
    var out=$('out'),tm=$('tier-msg'),wr=$('ps-warn'),bars=$('bars');
    var tiers=document.querySelectorAll('.ps-tier');
    if(!any||day<=0){
      out.innerHTML='<div class="stat wide"><span class="u">使いたい家電を1つ以上チェックして、使用時間を入力してください。</span></div>';tm.innerHTML='';wr.innerHTML='';bars.innerHTML='';tiers.forEach(function(t){t.hidden=true});return}
    var total=day*s.days, need=Math.ceil(total/EFF/10)*10;
    var ti=need<=300?0:(need<=1000?1:2), T=TIERS[ti];
    var h='';
    h+=stat('合計消費電力（同時に使った場合）',nf(peak),'W','選んだ家電をすべて同時に使ったときのWです。電源の「定格出力」がこれ以上必要です。');
    h+=stat('1日の使用量',nf(day),'Wh','合計 '+nf(total)+'Wh（'+s.days+'日分）');
    h+=stat('必要容量（変換ロス約15%込み）',nf(need),'Wh','（'+nf(total)+'Wh ÷ 0.85）。余裕を見て、少し大きめを選ぶと安心です。',true);
    out.innerHTML=h;
    tm.innerHTML='<p class="ps-lbl">おすすめの容量クラス</p><p class="ps-tier-n">'+T.n+'</p><p class="u">必要容量 '+nf(need)+'Wh に対する目安です（'+T.c+'）。'+T.r+'。</p>';
    var w='';
    if(peak>T.rated){w+='<div class="box warn"><p><strong>出力に注意：</strong>同時に使うと合計 '+nf(peak)+'W になり、この容量クラスの標準的な定格出力（約'+nf(T.rated)+'W）を超えます。定格出力が '+nf(Math.ceil(peak/100)*100)+'W 以上のモデルを選ぶか、電子レンジ・ケトルなどを単独で使う運用にしましょう。</p></div>'}
    if(need>3000){w+='<div class="box warn"><p><strong>1台では足りない可能性：</strong>必要容量が 3000Wh を超えています。使う家電を絞る、ソーラーパネルで回復させる、カセットコンロ・カセットガスストーブなど別の手段と組み合わせる、といった工夫をおすすめします。</p></div>'}
    if(s.l.kettle&&s.l.kettle.on&&s.l.kettle.w>=900){w+='<div class="box tip"><p><strong>電子レンジ・電気ケトル：</strong>消費電力が大きいため、ほかの家電と同時に使わず、短時間で使うのがコツです。カセットコンロがあれば、湯沸かしはそちらのほうが電気を節約できます。</p></div>'}
    if(s.l.fridge&&s.l.fridge.on){w+='<div class="box tip"><p><strong>冷蔵庫：</strong>起動時に定格より大きな電力が必要です。余裕のある定格出力のモデルを選び、扉を開けない工夫を。食材の安全は<a href="/guides/fridge-food-safety-blackout/">停電時の冷蔵庫・冷凍庫のガイド</a>をご覧ください。</p></div>'}
    if(s.l.cpap&&s.l.cpap.on){w+='<div class="box warn"><p><strong>医療機器：</strong>命に関わる機器は、必ず主治医・機器メーカー・販売店に停電時の対応を確認し、専用バッテリーや事前登録の制度も検討してください。このシミュレーターは目安です。</p></div>'}
    wr.innerHTML=w;
    var mx=0; items.forEach(function(i){if(i.wh>mx)mx=i.wh});
    bars.innerHTML=items.sort(function(a,b){return b.wh-a.wh}).map(function(i){var p=mx?Math.max(3,Math.round(i.wh/mx*100)):0;return '<div class="ps-bar"><span class="ps-bn">'+NAMES[i.id]+'</span><span class="ps-bt"><i style="width:'+p+'%"></i></span><span class="ps-bv">'+nf(i.wh)+'Wh</span></div>'}).join('');
    tiers.forEach(function(t){t.hidden=(+t.getAttribute('data-t')!==ti)});
  }
  f.addEventListener('input',calc); f.addEventListener('change',calc);
  var rb=$('ps-reset'); if(rb) rb.addEventListener('click',function(){fill({days:DEFDAYS,l:DEF});calc()});
  calc();
})();
