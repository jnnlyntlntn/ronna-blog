/* Blog page: search box + filter tabs (incl. Saved) */
(function(){
  var rows=[].slice.call(document.querySelectorAll("#rows .row"));
  var q=document.getElementById("q"), none=document.getElementById("none");
  var tabs=document.querySelectorAll(".tab"), f="all";
  function refilter(){
    var term=q.value.trim().toLowerCase(), s=window.savedPosts(), shown=0;
    rows.forEach(function(r){
      var ok=(f==="all"||(f==="saved"?s.indexOf(r.dataset.id)>-1:r.dataset.kind===f))&&r.dataset.text.indexOf(term)>-1;
      r.hidden=!ok; if(ok) shown++;
    });
    none.hidden=shown>0;
  }
  window.refilter=refilter;
  q.addEventListener("input",refilter);
  tabs.forEach(function(t){t.addEventListener("click",function(){
    tabs.forEach(function(x){x.classList.remove("on")}); t.classList.add("on");
    f=t.dataset.f; refilter();
  })});
  refilter();
})();
