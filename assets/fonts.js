
(function(){
  var h=document.documentElement,bs=[].slice.call(document.querySelectorAll(".fs button"));
  function set(v,save){h.setAttribute("data-font",v);bs.forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-f")===v))});if(save){try{localStorage.setItem("hs-font",v)}catch(e){}}}
  bs.forEach(function(b){b.addEventListener("click",function(){set(b.getAttribute("data-f"),true)})});
  set(h.getAttribute("data-font")||"2",false);
})();
