(function(){
  var KEY='ms-calc', f=document.getElementById('calc'); if(!f) return;
  var $=function(id){return document.getElementById(id)};
  var DEF={adults:2,children:1,seniors:0,pets:0,days:7,home:'mansion',fan:true,medical:false};
  function read(){return{adults:+$('adults').value||0,children:+$('children').value||0,seniors:+$('seniors').value||0,pets:+$('pets').value||0,days:+f.querySelector('input[name=days]:checked').value,home:f.querySelector('input[name=home]:checked').value,fan:$('fan').checked,medical:$('medical').checked}}
  function fill(s){$('adults').value=s.adults;$('children').value=s.children;$('seniors').value=s.seniors;$('pets').value=s.pets;f.querySelectorAll('input[name=days]').forEach(function(r){r.checked=(+r.value===s.days)});f.querySelectorAll('input[name=home]').forEach(function(r){r.checked=(r.value===s.home)});$('fan').checked=s.fan;$('medical').checked=s.medical}
  try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv)fill(Object.assign({},DEF,sv))}catch(e){}
  try{var q=new URLSearchParams(location.search); if(q.has('p')){var pp=Math.max(1,Math.min(20,+q.get('p')||2)); fill(Object.assign({},DEF,{adults:pp,children:0,seniors:0,pets:q.get('pet')?1:0,days:+q.get('d')===3?3:7}))}}catch(e){}
  var nf=function(n){return n.toLocaleString('ja-JP')};
  var SIZES=[300,500,700,1000,1500,2000,3000];
  function stat(h,n,unit,u,wide){return '<div class="stat'+(wide?' wide':'')+'"><span class="h">'+h+'</span><span class="n">'+n+'<small>'+unit+'</small></span><span class="u">'+u+'</span></div>'}
  function calc(){
    var s=read(); try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
    var P=s.adults+s.children+s.seniors, D=s.days, out=$('out'), al=$('alerts');
    if(P<1){out.innerHTML='<div class="stat wide"><span class="u">人数を1人以上入力してください。</span></div>';al.innerHTML='';return}
    var water=P*3*D+s.pets*0.5*D, bottles=Math.ceil(water/2), cases=Math.ceil(bottles/6);
    var toilet=P*5*D, meals=P*3*D, gas=Math.ceil(P*D*6/7);
    var phoneWh=P*15, lightWh=30, fanWh=s.fan?240:0, medWh=s.medical?400:0, dayWh=phoneWh+lightWh+fanWh+medWh;
    var need=Math.ceil(dayWh*1.25), ps=SIZES.find(function(x){return x>=need})||3000;
    var mah=D>=7?20000:10000;
    var h='';
    h+=stat('水（飲料水＋調理用）',nf(Math.ceil(water)),'L','2Lペットボトル '+nf(bottles)+'本（6本入りケース '+nf(cases)+'箱）'+(s.pets?'・ペット分を含む':''));
    h+=stat('簡易トイレ',nf(toilet),'回分','1人1日5回 × '+P+'人 × '+D+'日。凝固剤と防臭袋をセットで');
    h+=stat('非常食（ローリングストック）',nf(meals),'食','3食 × '+P+'人 × '+D+'日。主食（アルファ米・パックご飯）を中心に');
    h+=stat('カセットガスボンベ',nf(gas),'本','1本で強火約60分。カセットコンロとセットで');
    h+=stat('停電時の電源の目安',nf(ps),'Wh','ポータブル電源（1日分の使用量 約'+nf(dayWh)+'Wh＋変換ロス）。モバイルバッテリーは1人 '+nf(mah)+'mAh以上（PSEマーク付き）。'+(D>=7?'7日間しのぐにはソーラーパネルでの充電も組み合わせましょう。':''),true);
    out.innerHTML=h;
    var a=['<p><strong>'+P+'人'+(s.pets?'＋ペット'+s.pets+'匹':'')+'・'+D+'日分・'+(s.home==='mansion'?'マンション・集合住宅':'戸建て')+'の場合のポイント</strong></p>'];
    if(s.home==='mansion'){a.push('<p class="box warn"><strong>地震のあとはトイレを流さないでください。</strong>建物内の排水管が損傷していると、上の階から流した汚水が下の階であふれる事故につながります。管理会社や管理組合が排水設備の安全を確認するまでは、簡易トイレを使いましょう。</p>');a.push('<p>停電するとエレベーターと給水ポンプが止まり、高層階では断水することがあります。給水所から水を運ぶのは大変なので、水は多めに、階段で運べる給水袋（リュック型）もあると安心です。</p>')}
    else{a.push('<p>戸建てでも、下水道や浄化槽が被害を受けていると流せません。自治体から下水道の使用について案内があるまでは、簡易トイレを使いましょう。家具の転倒防止と、通電火災を防ぐ感震ブレーカーの設置もおすすめです。</p>')}
    if(s.children)a.push('<p>子ども：おむつ・おしりふき・液体ミルク・食べ慣れたおやつも'+D+'日分。お気に入りのおもちゃや絵本は心の安定につながります。</p>');
    if(s.seniors)a.push('<p>高齢者：常備薬（7日分以上）・お薬手帳のコピー・入れ歯と洗浄剤・やわらかい介護食・大人用おむつを忘れずに。</p>');
    if(s.pets)a.push('<p>ペット：フード・水は最低5日分、できれば7日分以上。ペットシーツ・リード・ケージ・ワクチン記録も用意しておくと、同行避難のときにも役立ちます。</p>');
    if(s.medical)a.push('<p>医療機器：機器の消費電力（W）を確認し、ポータブル電源は「定格出力」と「純正弦波」を必ずチェック。停電時の連絡先（主治医・機器業者・電力会社）をメモしておきましょう。</p>');
    a.push('<p>詳しくは <a href="/guides/kani-toilet/">簡易トイレ対策</a> ・ <a href="/guides/rolling-stock/">ローリングストック</a> ・ <a href="/guides/portable-power/">ポータブル電源の選び方</a> をご覧ください。</p>');
    al.innerHTML=a.join('');
    var pc=document.getElementById('calc-products');
    if(pc){var q=function(k,t,show){var li=pc.querySelector('[data-k="'+k+'"]');if(!li)return;li.hidden=(show===false);var e=li.querySelector('.pc-q');if(e)e.textContent=t?('わが家の目安：'+t):''};
      q('kouga-water','2L×6本入り '+nf(cases)+'箱（'+nf(bottles)+'本）');q('iris-water','持ち出し用に1人3本〜');
      q('bos-toilet',nf(toilet)+'回分');q('toilet-100',nf(Math.ceil(toilet/100))+'箱（100回分入りの場合）');
      q('onishi-10','主食 '+nf(P*D)+'食分〜（1日1食を主食に）');q('iwatani-stove','1台');q('iwatani-gas9',nf(gas)+'本（9本セット '+nf(Math.ceil(gas/9))+'箱）');
      q('jackery-1500',nf(ps)+'Wh以上',ps>=700);q('anker-c300','約'+nf(dayWh)+'Wh/日の使用なら',ps<700);q('solar-panel',D>=7?'7日分なら併用がおすすめ':'',D>=7);
      q('anker-zolo','1人1台・'+nf(mah)+'mAh以上');q('liquid-milk',s.children?'乳児がいれば'+D+'日分':'',s.children>0);q('first-aid','家族で1箱');q('pet-carrier',s.pets?nf(s.pets)+'匹分':'',s.pets>0);}
  }
  f.addEventListener('input',calc); f.addEventListener('change',calc);
  $('reset').addEventListener('click',function(){fill(DEF);calc()});
  $('print').addEventListener('click',function(){window.print()});
  calc();
})();
