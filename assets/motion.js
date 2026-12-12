
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sel=".head,.stats div,.facts,.why div,.card,.job,.proj,.filters,.sp,.quote,.step,.stack,.post,details,.form,.lines,.sp-note,.note";
  var els=[].slice.call(document.querySelectorAll(sel));
  els.forEach(function(el){
    el.classList.add("rv");
    var sibs=[].slice.call(el.parentNode.children).filter(function(c){return c.matches(sel)});
    var i=Math.max(0,sibs.indexOf(el));
    el.style.setProperty("--d",Math.min(i,5)*90+"ms");
  });
  if(reduce||!("IntersectionObserver" in window)){els.forEach(function(el){el.classList.add("in")})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.classList.remove("rv","in");t.style.removeProperty("--d")},1300)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
    els.forEach(function(el){io.observe(el)});
  }
  var pg=document.getElementById("pg"),links=[].slice.call(document.querySelectorAll("nav a[href^='#']")),secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
  var tick=false;
  function upd(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    if(pg)pg.style.transform="scaleX("+(max>0?Math.min(1,h.scrollTop/max):0)+")";
    var y=h.scrollTop+120,cur=-1;
    secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
    links.forEach(function(a,i){a.classList.toggle("on",i===cur&&!a.classList.contains("hire"))});
    tick=false;
  }
  window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  upd();
  // direction variants
  [].forEach.call(document.querySelectorAll(".about>div:first-child,.contact-grid>div:first-child"),function(x){x.classList.add("rv","rv-l");els.push(x);if(io)io.observe(x);else x.classList.add("in")});
  [].forEach.call(document.querySelectorAll(".about>.why,.contact-grid>.form"),function(x){
    if(!x.classList.contains("rv")){x.classList.add("rv");els.push(x);if(io)io.observe(x);else x.classList.add("in")}
    x.classList.add("rv-r");
  });
  [].forEach.call(document.querySelectorAll(".card,.quote,.sp,.proj"),function(x){x.classList.add("rv-s")});
  // count-up numbers
  [].forEach.call(document.querySelectorAll(".stats strong"),function(el){
    var m=/^(\d+)(\+?)$/.exec(el.textContent.trim());if(!m||reduce||!("IntersectionObserver" in window))return;
    var end=+m[1],suf=m[2];
    var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();var t0=null;
      function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(step)}
      requestAnimationFrame(step)},{threshold:.6});o.observe(el);
  });
})();
