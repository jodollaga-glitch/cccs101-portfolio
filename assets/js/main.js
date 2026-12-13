(function(){var d=document.documentElement,s=function(k,v){try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
var el=s("el")||"anemo";d.dataset.el=el;
document.querySelectorAll(".els button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.el===el);
b.onclick=function(){d.dataset.el=b.dataset.el;s("el",b.dataset.el);document.querySelectorAll(".els button").forEach(function(x){x.setAttribute("aria-pressed",x===b)})}});
var i=document.getElementById("intro");if(!i)return;
var seen=null;try{seen=sessionStorage.getItem("seen")}catch(e){}
function end(){i.remove();try{sessionStorage.setItem("seen","1")}catch(e){}}
if(seen){i.remove();return}
i.addEventListener("animationend",function(e){if(e.target===i)end()});
document.getElementById("skip").onclick=end})();
