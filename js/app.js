/* Shared: night mode, footer year, saved-post hearts */
(function(){
  var root=document.documentElement;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}

  // night mode
  if(get("mode")==="night") root.setAttribute("data-mode","night");
  var btn=document.getElementById("night");
  if(btn) btn.addEventListener("click",function(){
    var night=root.getAttribute("data-mode")!=="night";
    if(night) root.setAttribute("data-mode","night"); else root.removeAttribute("data-mode");
    set("mode",night?"night":"day");
  });

  // footer year
  var y=document.getElementById("yr"); if(y) y.textContent=new Date().getFullYear();

  // saved posts (hearts) - list of ids kept in localStorage
  function saved(){try{return JSON.parse(get("saved")||"[]")}catch(e){return []}}
  window.savedPosts=saved;
  var hearts=document.querySelectorAll(".heart");
  function paint(){
    var s=saved();
    hearts.forEach(function(h){
      var on=s.indexOf(h.dataset.id)>-1;
      h.textContent=on?"♥":"♡"; h.setAttribute("aria-pressed",on);
    });
  }
  hearts.forEach(function(h){
    h.addEventListener("click",function(){
      var s=saved(),i=s.indexOf(h.dataset.id);
      if(i>-1) s.splice(i,1); else s.push(h.dataset.id);
      set("saved",JSON.stringify(s)); paint();
      if(window.refilter) window.refilter();
    });
  });
  paint();
})();
