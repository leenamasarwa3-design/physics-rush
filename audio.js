/* المؤثرات الصوتية من مجلد audio */
const SOUNDS=["start","jump","slide","coin","star","hit","correct","wrong","gate","win"];
const buffers={},tags={};
let ac=null;
const web=location.protocol.startsWith("http")&&!!(window.AudioContext||window.webkitAudioContext);
if(web){
 ac=new (window.AudioContext||window.webkitAudioContext)();
 SOUNDS.forEach(n=>fetch(`audio/${n}.wav`).then(r=>r.arrayBuffer()).then(d=>ac.decodeAudioData(d)).then(b=>buffers[n]=b).catch(()=>{}));
 ["pointerdown","keydown"].forEach(ev=>addEventListener(ev,()=>{if(ac.state==="suspended")ac.resume()}));
}else SOUNDS.forEach(n=>tags[n]=new Audio(`audio/${n}.wav`));
function play(n){
 if(!soundOn)return;
 if(buffers[n]){const s=ac.createBufferSource();s.buffer=buffers[n];s.connect(ac.destination);s.start()}
 else if(tags[n]){const t=tags[n].cloneNode();t.play().catch(()=>{})}
}
const win=()=>play("win");
function confetti(){for(let i=0;i<70;i++){const d=document.createElement("div");d.className="conf";d.style.left=Math.random()*100+"vw";d.style.background=`hsl(${Math.random()*360},90%,60%)`;d.style.animationDelay=Math.random()+"s";document.body.appendChild(d);setTimeout(()=>d.remove(),4000)}}
function soundLabels(){$("soundBtn").textContent=soundOn?"🔊 الصوت يعمل":"🔇 الصوت متوقف";$("muteBtn").textContent=soundOn?"🔊":"🔇"}
$("soundBtn").onclick=$("muteBtn").onclick=()=>{soundOn=!soundOn;soundLabels()};
