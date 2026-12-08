function show(id){
 document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));
 $("game").classList.toggle("on",id==="game");
 window.scrollTo(0,0);
}
function popup(html,buttons){
 $("popBox").innerHTML=html;
 buttons.forEach(([label,fn,alt])=>{const b=document.createElement("button");b.textContent=label;if(alt)b.className="alt";b.onclick=()=>{$("pop").style.display="none";fn()};$("popBox").appendChild(b)});
 $("pop").style.display="flex";
}

/* الدخول */
$("startBtn").onclick=()=>{
 const n=$("name").value.trim().replace(/\s+/g," "),c=$("cls").value.trim().replace(/\s+/g," ");
 if(!n||!c){$("err").textContent="⚠️ أدخل اسم الطالب والصف والشعبة أولاً";return}
 $("err").textContent="";
 P=store.get(key(n,c))||{name:n,cls:c,best:{},serial:null,date:null};
 save();play("start");showMap();
};
$("logoutBtn").onclick=()=>{$("name").value="";$("cls").value="";show("login")};

function showMap(){
 $("who").innerHTML=`👋 أهلاً <b>${esc(P.name)}</b> (${esc(P.cls)})<br>⭐ مجموع النقاط: <b>${total()}</b> — ✅ المستويات: ${done()}/${L.length}`;
 $("levels").innerHTML="";
 L.forEach((l,i)=>{
  const b=document.createElement("button"),open=unlocked(i),r=P.best[i];
  b.className="lv";b.disabled=!open;
  b.innerHTML=`<span class="ic">${l.ic}</span><span class="t">المستوى ${i+1}: ${l.n}<small>${r?"أفضل نتيجة: "+r.score:open?"مفتوح – ابدأ الآن":"مغلق"}</small></span><span>${r?"✅":open?"▶️":"🔒"}</span>`;
  b.onclick=()=>showIntro(i);$("levels").appendChild(b);
 });
 $("resBtn").disabled=done()<L.length;
 show("map");
}

function showIntro(i){
 if(!unlocked(i))return;
 const l=L[i];
 $("intro").innerHTML=`<h2>${l.ic} المستوى ${i+1}: ${l.n}</h2>
 <div class="card"><b>📘 القاعدة</b><p>${l.ex}</p></div>
 <div class="card"><b>🧮 القانون</b><div class="law">${l.law}</div><small>${l.unit}</small></div>
 <div class="card"><b>🏠 من الحياة اليومية</b><p>${l.life}</p></div>
 <div class="card"><small>اقفز ⬆️ فوق الحاجز المنخفض، وانزلق ⬇️ تحت الحاجز العالي، وغيّر المسار لتتجنب الصندوق. 🌟 تعيد الطاقة. عند البوابة قف في مسار الإجابة الصحيحة.<br>للنجاح: 4 إجابات صحيحة من 6 على الأقل.</small></div>
 <button id="goRun">🏃 ابدأ الركض</button><button class="alt" id="goMap">🗺️ الخريطة</button>`;
 $("goRun").onclick=()=>startRun(i);$("goMap").onclick=showMap;
 show("intro");
}
