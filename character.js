/* رسم الشخصية */
function runner(g,x,y,u,phase,jump,slide){
 const lift=jump>0?Math.sin(Math.PI*(1-jump/.75))*u*1.5:0;
 g.save();g.fillStyle="#0006";g.beginPath();g.ellipse(x,y,u*.5,u*.13,0,0,7);g.fill();
 g.translate(x,y-lift);if(slide>0)g.scale(1.15,.52);
 const sw=Math.sin(phase)*u*.18;g.lineCap="round";
 const line=(a,b,c,d,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 line(-u*.15,-u*.7,-u*.2,-u*.08-Math.max(0,sw),u*.2,"#26306b");line(u*.15,-u*.7,u*.2,-u*.08-Math.max(0,-sw),u*.2,"#26306b");
 line(-u*.3,-u*1.2,-u*.55,-u*.8+sw,u*.15,"#ffcc99");line(u*.3,-u*1.2,u*.55,-u*.8-sw,u*.15,"#ffcc99");
 const gr=g.createLinearGradient(-u*.35,0,u*.35,0);gr.addColorStop(0,"#ff9f1a");gr.addColorStop(1,"#d6336c");
 line(0,-u*1.15,0,-u*.8,u*.66,gr);
 line(0,-u*1.1,0,-u*.85,u*.34,"#2bc4e8");
 const h=g.createRadialGradient(-u*.1,-u*1.78,u*.05,0,-u*1.68,u*.34);h.addColorStop(0,"#ffe0bd");h.addColorStop(1,"#e0a070");
 g.fillStyle=h;g.beginPath();g.arc(0,-u*1.68,u*.3,0,7);g.fill();
 g.fillStyle="#3b2412";g.beginPath();g.arc(0,-u*1.73,u*.31,Math.PI*.9,Math.PI*2.1);g.fill();
 g.restore();
}
