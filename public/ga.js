(function(){
  var ID='G-6B33CQJ4P5', KEY='ms-consent-v1', loaded=false;
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
  var c=null; try{c=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  function load(){
    if(loaded){gtag('consent','update',{analytics_storage:'granted'});return}
    loaded=true;
    gtag('consent','update',{analytics_storage:'granted'});
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  }
  function clearCookies(){var h=location.hostname,parts=h.split('.'),doms=['',h,'.'+h];if(parts.length>2)doms.push('.'+parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function(ck){var n=ck.split('=')[0].trim();if(n.indexOf('_ga')===0||n==='_gid'){doms.forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:'')})}})}
  function banner(){
    if(document.getElementById('ms-cb')) return;
    var d=document.createElement('div'); d.id='ms-cb'; d.className='cookiebar no-print'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Cookieの利用について'); d.setAttribute('aria-live','polite');
    d.innerHTML='<p>アクセス解析のためCookieを使用します（同意した場合のみ）。<a href="/privacy/">詳細</a></p><div class="cb-btns"><button type="button" class="btn sm" data-c="1">同意</button><button type="button" class="btn sm light" data-c="0">拒否</button></div>';
    d.addEventListener('click',function(ev){var t=ev.target.closest('[data-c]');if(!t)return;var on=t.getAttribute('data-c')==='1';try{localStorage.setItem(KEY,JSON.stringify({analytics:on,ts:Date.now()}))}catch(e){}if(on)load();else{if(loaded)gtag('consent','update',{analytics_storage:'denied'});clearCookies()}d.remove()});
    document.body.appendChild(d);
  }
  if(c&&c.analytics) load();
  function init(){ if(!c) banner(); document.querySelectorAll('[data-cookie-settings]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();banner()})}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

/* affiliate_click / clic_amazon: every click (left, middle, keyboard) on an Amazon link -> GA4, beacon transport */
(function(){
  function isAmz(h){try{var x=new URL(h,location.href).hostname.toLowerCase();return /(^|\.)amazon\.[a-z.]+$/.test(x)||/(^|\.)amzn\.(to|asia|com|eu)$/.test(x)}catch(e){return false}}
  function asin(h){var m=h.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?![A-Z0-9])/i);return m?m[1].toUpperCase():''}
  function pname(a){var n=a.getAttribute('data-product')||'';if(!n){var b=a.closest('.pick, .gear-card, .card, tr, li, [data-product-box]');if(b){var h=b.querySelector('h3, h4, strong, td');if(h)n=h.textContent}}return (n||'').replace(/\s+/g,' ').trim().slice(0,100)}
  var last=0;
  function on(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||!isAmz(a.href))return;if(e.type==='auxclick'&&e.button!==1)return;var t=Date.now();if(t-last<300)return;last=t;if(typeof window.gtag!=='function')return;
    var p={link_url:a.href,link_domain:new URL(a.href).hostname,asin:asin(a.href),product_name:pname(a),page_path:location.pathname,link_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,100),outbound:true,transport_type:'beacon'};
    window.gtag('event','affiliate_click',p);window.gtag('event','clic_amazon',p)}
  document.addEventListener('click',on,true);document.addEventListener('auxclick',on,true);
})();
