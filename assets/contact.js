
(function(){
  var f=document.getElementById("cf");if(!f)return;
  var st=document.getElementById("cf-status"),btn=document.getElementById("cf-btn"),why="";
  f.addEventListener("submit",function(e){
    e.preventDefault();
    if(document.getElementById("cf-honey").value){return}
    var n=f.elements.namedItem("name").value.trim(),m=f.elements.namedItem("email").value.trim(),g=f.elements.namedItem("message").value.trim();
    if(!n||!/^\S+@\S+\.\S+$/.test(m)||!g){st.textContent="Please add your name, a valid email and your project details.";st.className="status-msg err";return}
    btn.disabled=true;btn.textContent="Sending...";st.textContent="";st.className="status-msg";
    fetch("https://formsubmit.co/ajax/harmindersingh310@gmail.com",{
      method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({name:n,email:m,phone:f.elements.namedItem("phone").value.trim(),service:f.elements.namedItem("service").value,message:g,page:location.href,_subject:"New enquiry from your portfolio website",_template:"table",_captcha:"false"})
    }).then(function(r){return r.json().catch(function(){return{success:false,message:"Unexpected response ("+r.status+")"}})}).then(function(d){
      if(d&&(d.success===true||d.success==="true")){if(typeof window.hsTrack==="function")window.hsTrack("generate_lead");f.reset();st.textContent="Thanks "+n+". Your message is sent. I'll reply soon.";st.className="status-msg ok"}
      else{why=(d&&d.message)||"";throw new Error("fail")}
    }).catch(function(){
      var txt=encodeURIComponent("Name: "+n+"\nEmail: "+m+"\nPhone: "+f.elements.namedItem("phone").value.trim()+"\nService: "+f.elements.namedItem("service").value+"\n\n"+g);
      st.innerHTML='Your message could not be sent automatically ('+String(why||"the form service could not be reached").replace(/</g,"&lt;")+'). Please <a href="https://wa.me/919501264662?text='+txt+'" target="_blank" rel="noopener">send it on WhatsApp</a> or email <a href="mailto:harmindersingh310@gmail.com">harmindersingh310@gmail.com</a>.';st.className="status-msg err";
    }).finally(function(){btn.disabled=false;btn.textContent="Send message"});
  });
})();
