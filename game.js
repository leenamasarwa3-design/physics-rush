/* ===== اللعب ===== */
const cv=$("cv"),X=cv.getContext("2d");
let W=0,H=0,R=null,raf=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;X.setTransform(d,0,0,d,0,0)}
addEventListener("resize",resize);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

function startRun(i){
 cancelAnimationFrame(raf);
 R={i,lane:1,x:1,jump:0,slide:0,energy:100,coins:0,score:0,correct:0,wrong:0,streak:0,
    t:0,objs:[],spawn:1.2,gate:null,gi:0,nextGate:8,paused:false,last:0,flash:0,fx:[],over:false,scroll:0};
 show("game");resize();$("q").style.display="none";hud();
 raf=requestAnimationFrame(loop);
}
function hud(){
 $("hud").innerHTML=`<span>👤 ${esc(P.name)}</span><span>المستوى ${R.i+1}</span><span>المجموع ${total()}</span><span>نقاط المستوى ${R.score}</span><span>🪙 ${R.coins}</span><span>⚡ <b id="bar"><i style="width:${R.energy}%"></i></b> ${R.energy}</span>`;
}
function answer(ok){
 if(ok){R.correct++;R.score+=50;R.streak++;play("correct");
  if(R.streak===3){R.score+=50;R.streak=0;return "🔥 ثلاث إجابات متتالية: مكافأة 50 نقطة!"}}
 else{R.wrong++;R.streak=0;play("wrong")}
 return "";
}
function openGate(){
 const q=L[R.i].g[R.gi],opts=shuffle(q[1].map((t,k)=>({t,ok:k===0})));
 R.objs=[];R.gate={q,opts,d:30,dur:20,left:20};
 $("q").innerHTML=`🚪 تحدي ${R.gi+1}/3: ${q[0]}${q[3]||""}<div id="lanes"></div><div id="timer"></div><button id="cross">اعبر الآن ⚡</button>`;
 opts.forEach((o,k)=>{const b=document.createElement("button");b.textContent=o.t;b.onclick=()=>{R.lane=k;mark()};$("lanes").appendChild(b)});
 $("cross").onclick=()=>{if(R.gate&&!R.paused){R.x=R.lane;closeGate()}};
 $("q").style.display="block";mark();play("gate");
}
function mark(){const b=$("lanes");if(b)[...b.children].forEach((c,k)=>c.classList.toggle("sel",k===R.lane))}
function closeGate(){
 const g=R.gate;R.gate=null;$("q").style.display="none";
 const ok=g.opts[R.lane].ok,bonus=answer(ok);
 if(!ok)R.energy=Math.max(0,R.energy-10);
 R.gi++;R.nextGate=R.t+7;R.spawn=R.t+1.5;R.paused=true;hud();
 popup(`<h2>${ok?"✅ أحسنت يا "+esc(P.name)+"! +50":"❌ حاول التركيز يا "+esc(P.name)}</h2>${ok?"":"<p>الإجابة الصحيحة: <b>"+g.q[1][0]+"</b></p>"}<p>${g.q[2]}</p><p>${bonus}</p>`,[["متابعة الركض ▶️",()=>{R.paused=false;R.last=0;checkEnergy()}]]);
}
function checkEnergy(){
 if(R.energy>0||R.over)return;
 R.over=true;R.paused=true;cancelAnimationFrame(raf);
 popup(`<h2>🔋 نفدت الطاقة!</h2><p>لا بأس يا ${esc(P.name)}، حاول مرة أخرى.</p>`,[["🔁 إعادة المستوى",()=>startRun(R.i)],["🗺️ الخريطة",showMap,1]]);
}
function spawnRow(){
 const lanes=shuffle([0,1,2]),n=Math.random()<.4?2:1;
 for(let k=0;k<n;k++){const type=["jump","slide","block"][Math.random()*3|0];R.objs.push({type,lane:lanes[k],d:30,ic:L[R.i].obs[["jump","slide","block"].indexOf(type)]})}
 const free=lanes[2],star=Math.random()<.12;
 for(let k=0;k<3;k++)R.objs.push({type:star&&k===1?"star":"coin",lane:free,d:30+k*2});
}
function act(a){
 if(!R||R.paused||!$("game").classList.contains("on"))return;
 if(a==="left")R.lane=Math.max(0,R.lane-1);
 if(a==="right")R.lane=Math.min(2,R.lane+1);
 if(a==="jump"&&R.jump<=0){R.jump=.75;R.slide=0;play("jump")}
 if(a==="slide"){R.slide=.75;R.jump=0;play("slide")}
 mark();
}
function update(dt){
 R.flash=Math.max(0,R.flash-dt);R.jump=Math.max(0,R.jump-dt);R.slide=Math.max(0,R.slide-dt);
 R.x+=(R.lane-R.x)*Math.min(1,dt*14);
 R.fx.forEach(f=>f.t-=dt);R.fx=R.fx.filter(f=>f.t>0);
 if(R.gate){
  R.scroll+=dt*4;R.gate.left-=dt;R.gate.d=30*R.gate.left/R.gate.dur;
  const t=$("timer");if(t)t.style.width=Math.max(0,100*R.gate.left/R.gate.dur)+"%";
  if(R.gate.left<=0)closeGate();
  return;
 }
 const speed=10+R.i*.7;
 R.t+=dt;R.scroll+=dt*speed;
 if(R.gi<3&&R.t>=R.nextGate&&!R.objs.some(o=>o.type!=="coin"&&o.type!=="star"&&o.d>0)){openGate();return}
 if(R.gi>=3&&R.t>=R.nextGate){endRun();return}
 if(R.t>=R.spawn&&R.t<R.nextGate-2){spawnRow();R.spawn=R.t+1.5}
 for(const o of R.objs){
  const before=o.d;o.d-=speed*dt;
  if(before>0&&o.d<=0&&o.lane===Math.round(R.x)){
   if(o.type==="coin"){R.coins++;R.score+=10;o.dead=1;play("coin");R.fx.push({t:.7,s:"+10",lane:o.lane});hud()}
   else if(o.type==="star"){R.energy=Math.min(100,R.energy+15);o.dead=1;play("star");R.fx.push({t:.7,s:"⚡+15",lane:o.lane});hud()}
   else if(!((o.type==="jump"&&R.jump>0)||(o.type==="slide"&&R.slide>0))){R.energy=Math.max(0,R.energy-15);R.flash=.35;o.dead=1;play("hit");hud();checkEnergy()}
  }
 }
 R.objs=R.objs.filter(o=>!o.dead&&o.d>-2);
}
function proj(lane,d){
 const hz=H*.3,gy=H-130,s=6/(6+Math.max(d,-1.5)),lw=Math.min(W*.3,170);
 return{x:W/2+(lane-1)*lw*s,y:hz+(gy-hz)*s,s,lw:lw*s};
}
function poly(pts,fill){X.beginPath();pts.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fillStyle=fill;X.fill()}
function box(x,y,w,h,c){X.fillStyle=c;X.fillRect(x-w/2,y-h,w,h);poly([[x-w/2,y-h],[x-w/2+w*.12,y-h-w*.12],[x+w/2+w*.12,y-h-w*.12],[x+w/2,y-h]],"#ffffff66");poly([[x+w/2,y-h],[x+w/2+w*.12,y-h-w*.12],[x+w/2+w*.12,y-w*.12],[x+w/2,y]],"#00000055")}
function emoji(t,x,y,s){X.font=s+"px sans-serif";X.textAlign="center";X.textBaseline="middle";X.fillStyle="#fff";X.fillText(t,x,y)}
function draw(){
 const l=L[R.i],hz=H*.3;
 const sky=X.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#080822");sky.addColorStop(.35,l.col);sky.addColorStop(1,"#0b0b2a");
 X.fillStyle=sky;X.fillRect(0,0,W,H);
 for(let k=0;k<40;k++){X.fillStyle="#ffffff99";X.fillRect((k*97+R.scroll*(k%3+1))%W,(k*53)%hz,2,2)}
 for(let k=0;k<12;k++){const h=30+(k*37)%70,w=W/12;X.fillStyle="#0d0d33cc";X.fillRect(k*w,hz-h,w-4,h);X.fillStyle="#5ef2ff88";for(let y=hz-h+8;y<hz-6;y+=14)X.fillRect(k*w+6,y,4,5)}
 const a=proj(-.55,60),b=proj(2.55,60),c=proj(2.55,-1.5),e=proj(-.55,-1.5);
 poly([[a.x,a.y],[b.x,b.y],[c.x,c.y],[e.x,e.y]],"#2a2a55");
 for(const ln of [-.5,.5,1.5,2.5]){const p=proj(ln,60),q=proj(ln,-1.5);X.strokeStyle="#5ef2ff";X.lineWidth=2;X.beginPath();X.moveTo(p.x,p.y);X.lineTo(q.x,q.y);X.stroke()}
 for(let k=0;k<10;k++){const z=(k*3-R.scroll%3);const p=proj(-.5,z),q=proj(2.5,z);X.strokeStyle="#ffffff2a";X.beginPath();X.moveTo(p.x,p.y);X.lineTo(q.x,q.y);X.stroke();
  for(const s of [-1.1,3.1]){const m=proj(s,z);emoji(l.ic,m.x,m.y-40*m.s,Math.max(8,46*m.s))}}
 for(const o of R.objs.slice().sort((a,b)=>b.d-a.d)){
  const p=proj(o.lane,o.d),w=p.lw*.75;
  if(o.type==="coin"){X.fillStyle="#ffd54a";X.beginPath();X.ellipse(p.x,p.y-w*.35,w*.2*(Math.abs(Math.cos(R.scroll))*.6+.4),w*.2,0,0,7);X.fill()}
  else if(o.type==="star")emoji("🌟",p.x,p.y-w*.4,w*.55);
  else if(o.type==="jump"){box(p.x,p.y,w,w*.35,"#ff7a00");emoji(o.ic,p.x,p.y-w*.45,w*.35);emoji("⬆️",p.x,p.y-w*.17,w*.25)}
  else if(o.type==="slide"){X.fillStyle="#ccc";X.fillRect(p.x-w/2,p.y-w*1.5,w*.08,w*1.5);X.fillRect(p.x+w*.42,p.y-w*1.5,w*.08,w*1.5);box(p.x,p.y-w*.8,w,w*.6,"#e63977");emoji(o.ic,p.x-w*.2,p.y-w*1.1,w*.32);emoji("⬇️",p.x+w*.2,p.y-w*1.1,w*.32)}
  else{box(p.x,p.y,w,w*1.25,"#6b4bd8");emoji(o.ic,p.x,p.y-w*.8,w*.5);emoji("⛔",p.x,p.y-w*.25,w*.3)}
 }
 if(R.gate)for(let k=0;k<3;k++){const p=proj(k,R.gate.d),w=p.lw*.9;X.strokeStyle=k===R.lane?"#ffd54a":"#5ef2ff";X.lineWidth=Math.max(2,w*.07);X.strokeRect(p.x-w/2,p.y-w*1.3,w,w*1.3);emoji(["①","②","③"][k],p.x,p.y-w*1.5,Math.max(10,w*.28))}
 const me=proj(R.x,0);
 runner(X,me.x,me.y,Math.min(W*.13,60),R.scroll*1.6,R.jump,R.slide);
 R.fx.forEach(f=>{const p=proj(f.lane,0);emoji(f.s,p.x,p.y-130-(0.7-f.t)*70,24)});
 if(R.flash>0){X.fillStyle=`rgba(255,0,0,${R.flash})`;X.fillRect(0,0,W,H)}
}
function loop(ts){
 if(!R||R.over)return;
 raf=requestAnimationFrame(loop);
 const dt=R.last?Math.min(.05,(ts-R.last)/1000):0;R.last=ts;
 if(!R.paused)update(dt);
 if(!R.over)draw();
}
addEventListener("keydown",e=>{
 const m={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"jump",ArrowDown:"slide",KeyA:"left",KeyD:"right",KeyW:"jump",KeyS:"slide",Space:"jump"}[e.code];
 if(m&&$("game").classList.contains("on")){e.preventDefault();act(m)}
});
let tp=null;
cv.addEventListener("pointerdown",e=>tp=[e.clientX,e.clientY]);
cv.addEventListener("pointerup",e=>{if(!tp)return;const dx=e.clientX-tp[0],dy=e.clientY-tp[1];tp=null;if(Math.max(Math.abs(dx),Math.abs(dy))<25)return;act(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy<0?"jump":"slide"))});
document.querySelectorAll("#pad button").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();act(b.dataset.a)}));
function pause(){
 if(!R||R.paused||R.over||!$("game").classList.contains("on"))return;
 R.paused=true;
 popup("<h2>⏸ استراحة</h2>",[["▶️ متابعة",()=>{R.paused=false;R.last=0}],["🗺️ الخريطة",()=>{R.over=true;showMap()},1]]);
}
$("pauseBtn").onclick=pause;
document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});
