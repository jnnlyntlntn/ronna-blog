/* Contact form: validate, then open the visitor's email app */
(function(){
  var EMAIL="your-email@example.com"; // TODO: your real email
  var f=document.getElementById("cf");
  function err(id,msg){document.getElementById(id).textContent=msg; return !msg;}
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var n=document.getElementById("n").value.trim(),
        m=document.getElementById("e").value.trim(),
        t=document.getElementById("m").value.trim();
    var a=err("en",n?"":"Please type your name.");
    var b=err("ee",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)?"":"Please type a valid email.");
    var c=err("em",t.length>=10?"":"Message needs at least 10 characters.");
    if(!(a&&b&&c)) return;
    location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Hello from "+n)+"&body="+encodeURIComponent(t+"\n\n- "+n+" ("+m+")");
    document.getElementById("ok").textContent="Thank you! Your email app should open now 💌";
    f.reset();
  });
})();
