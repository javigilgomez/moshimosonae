(function(){
  var B={'必須':'b-req','マンション向け':'b-man','戸建て向け':'b-house','コスパ重視':'b-cost','長期保存':'b-long','おすすめ':'b-rec','持ち歩き用':'b-carry'};
  document.querySelectorAll('.prose table td, .prose table th').forEach(function(td){
    td.innerHTML=td.innerHTML.replace(/【(必須|マンション向け|戸建て向け|コスパ重視|長期保存|おすすめ|持ち歩き用)】/g,function(_,w){return '<span class="bdg '+B[w]+'">'+w+'</span>'});
  });
  var links=[].slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if(!links.length||!('IntersectionObserver' in window)) return;
  var map={}; links.forEach(function(a){var el=document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); if(el) map[el.id]=a});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')}); if(map[e.target.id]) map[e.target.id].classList.add('on')}})},{rootMargin:'-10% 0px -75% 0px'});
  Object.keys(map).forEach(function(id){io.observe(document.getElementById(id))});
})();
