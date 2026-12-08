/* نقطة بدء اللعبة */
/* بدء */
soundLabels();
(function(){
 const last=store.get("prush:last");if(last){$("name").value=last.name;$("cls").value=last.cls}
 const h=$("hero").getContext("2d");let p=0;
 (function anim(){
  requestAnimationFrame(anim);if(!$("login").classList.contains("on"))return;
  p+=.12;h.clearRect(0,0,300,220);
  h.strokeStyle="#5ef2ff";h.lineWidth=2;for(let k=0;k<3;k++){h.beginPath();h.ellipse(150,110,130,45,k*Math.PI/3+p*.08,0,7);h.stroke()}
  runner(h,150,190,70,p,0,0);
  ["⚖️","🚢","✈️"].forEach((e,k)=>{h.font="28px sans-serif";h.textAlign="center";h.fillText(e,150+Math.cos(p*.2+k*2.1)*120,115+Math.sin(p*.2+k*2.1)*80)});
 })();
})();
