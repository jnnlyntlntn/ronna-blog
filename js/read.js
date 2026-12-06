/* Article page: reading progress bar */
(function(){
  var bar=document.getElementById("bar");
  function update(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    bar.style.setProperty("--w",(max>0?h.scrollTop/max*100:0)+"%");
  }
  window.addEventListener("scroll",update); update();
})();
