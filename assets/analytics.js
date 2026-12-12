(function(){
  'use strict';
  var id='G-XG0DS5SRG9', key='hs-analytics-consent-v1', choice='', started=false;
  try { choice=localStorage.getItem(key)||''; } catch(e) {}
  window['ga-disable-'+id]=true;
  function cleanRef(){try{var u=new URL(document.referrer);return u.origin+'/';}catch(e){return '';}}
  function start(){
    if(started)return; started=true; window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:cleanRef(),send_page_view:true});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
  }
  window.hsTrack=function(event){if(choice==='granted'&&started&&['whatsapp_click','email_click','generate_lead'].indexOf(event)!==-1){window.gtag('event',event,{send_to:id,page_location:location.origin+location.pathname,page_referrer:cleanRef()});}};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/^mailto:/i.test(h))window.hsTrack('email_click');else if(/^https:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)(\/|$)/i.test(h))window.hsTrack('whatsapp_click');},true);
  function clearCookies(){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga($|_)/.test(n)){['','; domain='+location.hostname].forEach(function(d){document.cookie=n+'=; Max-Age=0; path=/'+d+'; SameSite=Lax';});}});}
  function setChoice(v){var was=started;choice=v;try{localStorage.setItem(key,v);}catch(e){} panel.hidden=true;if(v==='granted'){start();}else{window['ga-disable-'+id]=true;clearCookies();if(was){location.reload();}}}
  var style=document.createElement('style');style.textContent='#hs-analytics-panel{position:fixed;bottom:90px;left:16px;z-index:90;width:min(380px,calc(100vw - 32px));padding:16px;background:var(--bg,#fff);color:var(--fg,#111);border:1px solid var(--line,#ccc);border-radius:12px;box-shadow:0 8px 28px #0002;font:inherit;font-size:13px;line-height:1.55}#hs-analytics-panel[hidden]{display:none!important}#hs-analytics-panel p{margin:6px 0 12px}#hs-analytics-panel button{font:inherit;font-weight:600;background:var(--bg,#fff);color:var(--fg,#111);border:1px solid var(--line,#ccc);border-radius:7px;padding:8px 12px;cursor:pointer;margin-right:8px}#hs-cookie-settings{font:inherit;color:inherit;background:none;border:0;text-decoration:underline;cursor:pointer;padding:0}';document.head.appendChild(style);
  var panel=document.createElement('aside');panel.id='hs-analytics-panel';panel.setAttribute('aria-label','Analytics cookie preferences');panel.innerHTML='<strong>Analytics preferences</strong><p>Optional Google Analytics cookies help measure visits and enquiry interactions. Contact details and message contents are not sent by our analytics events. You can change your choice in the footer.</p><button type="button" data-choice="granted">Accept analytics</button><button type="button" data-choice="denied">Reject analytics</button>';document.body.appendChild(panel);
  panel.addEventListener('click',function(e){var v=e.target.getAttribute('data-choice');if(v)setChoice(v);});
  var settings=document.createElement('button');settings.id='hs-cookie-settings';settings.type='button';settings.textContent='Cookie settings';settings.addEventListener('click',function(){panel.hidden=false;panel.querySelector('button').focus();});var footer=document.querySelector('footer .wrap')||document.querySelector('footer')||document.body;footer.appendChild(settings);
  panel.hidden=choice==='granted'||choice==='denied';if(choice==='granted')start();
})();
