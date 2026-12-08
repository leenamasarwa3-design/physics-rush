/* ===== الاختبار القصير ===== */
function endRun(){
 R.over=true;cancelAnimationFrame(raf);R.zi=0;
 popup(`<h2>🏁 وصلت يا ${esc(P.name)}!</h2><p>بقي الاختبار القصير.</p>`,[["📝 ابدأ الاختبار",showQuiz]]);
}
function showQuiz(){
 const q=L[R.i].z[R.zi],box=$("quiz");let locked=false;
 box.innerHTML=`<h2>📝 اختبار المستوى ${R.i+1} — سؤال ${R.zi+1}/3</h2><div class="card"><b>${q[0]}</b></div><div id="opts"></div><div id="fb" class="card" hidden></div>`;
 shuffle(q[1].map((t,k)=>({t,ok:k===0}))).forEach(o=>{
  const b=document.createElement("button");b.className="opt";b.textContent=o.t;if(o.ok)b.dataset.ok=1;
  b.onclick=()=>{
   if(locked)return;locked=true;
   const bonus=answer(o.ok);
   b.classList.add(o.ok?"good":"bad");
   box.querySelector("[data-ok]").classList.add("good");
   $("fb").hidden=false;
   $("fb").innerHTML=`<p>${o.ok?"✅ ممتاز يا "+esc(P.name)+"! +50":"❌ ليست صحيحة."} ${q[2]}</p><p>${bonus}</p><button id="next">التالي</button>`;
   $("next").onclick=()=>{R.zi++;R.zi<3?showQuiz():finishLevel()};
  };
  $("opts").appendChild(b);
 });
 show("quiz");
}
function finishLevel(){
 const passed=R.correct>=4,i=R.i;
 if(passed){
  R.score+=100;
  const old=P.best[i];
  if(!old||R.score>old.score||(R.score===old.score&&R.correct>old.correct))P.best[i]={score:R.score,correct:R.correct,wrong:R.wrong,coins:R.coins};
  if(done()===L.length&&!P.serial){
   const d=new Date();
   P.date=`${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")}`;
   P.serial=`PR-${d.getFullYear()}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  }
  save();win();confetti();
 }
 const last=i===L.length-1;
 $("levelEnd").innerHTML=`<h2>${passed?"🎉 اجتزت المستوى يا "+esc(P.name)+"!":"💪 اقتربت يا "+esc(P.name)}</h2>
 <div class="card">الإجابات الصحيحة: ${R.correct} من 6<br>العملات: ${R.coins}<br>نقاط هذه المحاولة: <b>${R.score}</b><br>أفضل نتيجة: ${P.best[i]?P.best[i].score:"—"}<br>المجموع الكلي: <b>${total()}</b></div>
 ${passed?"":"<p>تحتاج 4 إجابات صحيحة على الأقل.</p>"}
 ${passed&&!last?'<button id="nx">المستوى التالي ⏭️</button>':""}
 ${done()===L.length?'<button id="fin">🏆 النتائج النهائية</button>':""}
 <button class="alt" id="re">🔁 إعادة المستوى</button><button class="alt" id="mp">🗺️ الخريطة</button>`;
 if($("nx"))$("nx").onclick=()=>showIntro(i+1);
 if($("fin"))$("fin").onclick=showResults;
 $("re").onclick=()=>showIntro(i);$("mp").onclick=showMap;
 show("levelEnd");
}
