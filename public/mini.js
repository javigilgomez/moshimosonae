(function(){
  var box=document.getElementById('mini'); if(!box) return;
  var P=4, D=7, pet=false;
  function nf(n){return n.toLocaleString('ja-JP')}
  function render(){
    var people=P+(pet?0:0);
    var water=P*3*D+(pet?0.5*D:0), bottles=Math.ceil(water/2);
    var rows=[['水（飲料水＋調理用）',nf(Math.ceil(water))+'L ・ 2L × '+nf(bottles)+'本'],['簡易トイレ',nf(P*5*D)+'回分'],['非常食',nf(P*3*D)+'食'],['カセットボンベ',nf(Math.ceil(P*D*6/7))+'本']];
    box.querySelector('.mini-out').innerHTML=rows.map(function(r){return '<div class="sp-row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('');
    box.querySelector('.mini-cap').textContent=P+'人'+(pet?'＋ペット':'')+'・'+D+'日分の目安';
    var a=box.querySelector('.mini-more'); a.href='/calculator/?p='+P+'&d='+D+(pet?'&pet=1':'');
  }
  box.addEventListener('click',function(e){
    var t=e.target.closest('[data-p],[data-d],[data-pet]'); if(!t) return;
    if(t.dataset.p){P=+t.dataset.p; box.querySelectorAll('[data-p]').forEach(function(x){x.setAttribute('aria-pressed',x===t)})}
    if(t.dataset.d){D=+t.dataset.d; box.querySelectorAll('[data-d]').forEach(function(x){x.setAttribute('aria-pressed',x===t)})}
    if(t.dataset.pet){pet=!pet; t.setAttribute('aria-pressed',pet)}
    render();
  });
  render();
})();
