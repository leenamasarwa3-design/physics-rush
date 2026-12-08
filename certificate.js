let certCanvas=null;
function drawCert(){
 const c=document.createElement("canvas");c.width=2339;c.height=1654;
 const g=c.getContext("2d"),W2=c.width,mid=W2/2,s=stats();
 g.fillStyle="#fffdf6";g.fillRect(0,0,W2,c.height);
 [["#14275c",36,50],["#c9a227",12,92],["#14275c",4,116]].forEach(([col,lw,m])=>{g.strokeStyle=col;g.lineWidth=lw;g.strokeRect(m,m,W2-2*m,c.height-2*m)});
 for(const [x,y] of [[92,92],[W2-92,92],[92,c.height-92],[W2-92,c.height-92]]){g.fillStyle="#c9a227";g.beginPath();g.arc(x,y,34,0,7);g.fill()}
 const atom=(x,y,r)=>{g.save();g.translate(x,y);g.strokeStyle="#2b7fb855";g.lineWidth=5;for(let k=0;k<3;k++){g.beginPath();g.ellipse(0,0,r,r*.36,k*Math.PI/3,0,7);g.stroke()}g.fillStyle="#c9a22799";g.beginPath();g.arc(0,0,r*.13,0,7);g.fill();g.restore()};
 atom(320,320,130);atom(W2-320,320,130);
 g.fillStyle="#2b7fb833";g.font="bold 80px serif";g.textAlign="center";
 g.fillText("P = F / A",330,640);g.fillText("D = m / V",W2-330,640);
 g.direction="rtl";
 const tx=(t,y,size,col="#222",bold=false,x=mid,max=1900)=>{g.font=`${bold?"bold ":""}${size}px "Traditional Arabic","Noto Naskh Arabic","Geeza Pro",Tahoma,Arial`;g.fillStyle=col;g.textAlign="center";g.fillText(t,x,y,max)};
 tx("المملكة الأردنية الهاشمية",220,60,"#14275c",true);
 tx("وزارة التربية والتعليم وتنمية الموارد البشرية",300,52,"#14275c",true);
 tx("مدرسة حرثا الثانوية للبنين",378,50,"#14275c");
 tx("شهادة إنجاز وتميز في عالم الفيزياء",510,90,"#9a7410",true);
 tx("تُمنح هذه الشهادة للطالب:",600,48);
 tx(P.name,715,92,"#14275c",true);
 tx("من الصف: "+P.cls,805,48);
 tx("تقديراً لمشاركته المتميزة وإتمامه مستويات لعبة PHYSICS RUSH، ونجاحه في تطبيق",895,44);
 tx("القواعد والمفاهيم الفيزيائية، وتحقيقه مجموع:",960,44);
 tx(total()+" نقطة",1055,70,"#9a7410",true);
 tx("بتقدير: "+s.grade,1140,56,"#14275c",true);
 tx("مع تمنياتنا له بمزيد من النجاح والإبداع والتميز.",1220,44);
 const col=(x,a,b)=>{tx(a,1300,40,"#9a7410",true,x,600);tx(b,1365,44,"#14275c",true,x,600)};
 col(W2-480,"تصميم اللعبة وتطويرها:","الطالب عمرو ثامر عبيدات");
 col(mid,"بإشراف المعلمين:","لينا مصاروه – إبراهيم الطيار");
 col(480,"بمتابعة مدير المدرسة:","محمد عبيدات");
 tx("مدرسة حرثا الثانوية للبنين",1432,40,"#14275c",true);
 tx("تاريخ الإصدار: "+P.date,1500,32,"#555",false,W2-520);
 g.direction="ltr";tx("Serial: "+P.serial,1500,32,"#555",false,520);
 return c;
}
function showCert(){
 if(done()<L.length)return;
 certCanvas=drawCert();
 const url=certCanvas.toDataURL("image/jpeg",.93);
 $("certImg").src=url;$("printImg").src=url;
 show("cert");
}
function makePdf(canvas){
 const bin=atob(canvas.toDataURL("image/jpeg",.93).split(",")[1]);
 const content="q 841.89 0 0 595.28 0 0 cm /Im0 Do Q";
 const objs=["<</Type/Catalog/Pages 2 0 R>>","<</Type/Pages/Kids[3 0 R]/Count 1>>",
  "<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>",
  `<</Type/XObject/Subtype/Image/Width ${canvas.width}/Height ${canvas.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${bin.length}>>\nstream\n${bin}\nendstream`,
  `<</Length ${content.length}>>\nstream\n${content}\nendstream`];
 let pdf="%PDF-1.4\n";const off=[];
 objs.forEach((o,k)=>{off.push(pdf.length);pdf+=`${k+1} 0 obj\n${o}\nendobj\n`});
 const x=pdf.length;
 pdf+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<</Size ${objs.length+1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
 const bytes=new Uint8Array(pdf.length);for(let k=0;k<pdf.length;k++)bytes[k]=pdf.charCodeAt(k)&255;
 return new Blob([bytes],{type:"application/pdf"});
}
$("pdfBtn").onclick=()=>{
 const a=document.createElement("a");a.href=URL.createObjectURL(makePdf(certCanvas));a.download="physics-rush-certificate.pdf";
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$("printBtn").onclick=()=>window.print();
$("backBtn").onclick=showMap;
