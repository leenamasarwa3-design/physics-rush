/* ===== النتائج والشهادة ===== */
function stats(){
 const v=Object.entries(P.best);
 const c=v.reduce((a,[,r])=>a+r.correct,0),w=v.reduce((a,[,r])=>a+r.wrong,0);
 const pct=c+w?100*c/(c+w):0;
 const best=v.slice().sort((a,b)=>b[1].correct-a[1].correct||b[1].score-a[1].score)[0];
 const grade=pct>=90?"عالم فيزياء متميز":pct>=80?"خبير في الفيزياء":pct>=70?"مستكشف فيزيائي":"باحث في طريق التميز";
 return{c,w,pct,grade,best:best?L[best[0]].n:"—"};
}
function showResults(){
 if(done()<L.length)return;
 const s=stats();
 const row=(a,b)=>`<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
 $("results").innerHTML=`<h2>🏆 مبارك يا ${esc(P.name)}!</h2><div class="card"><table>
 ${row("اسم الطالب",esc(P.name))}${row("الصف والشعبة",esc(P.cls))}${row("مجموع النقاط",total())}${row("المستويات المكتملة",done()+" / "+L.length)}
 ${row("الإجابات الصحيحة",s.c)}${row("الإجابات الخاطئة",s.w)}${row("نسبة الإجابات الصحيحة",Math.floor(s.pct)+"%")}${row("أفضل مستوى أداءً",s.best)}${row("التقدير النهائي",s.grade)}</table></div>
 <button id="ct">🎓 شهادة الإنجاز والطباعة</button><button id="sh">📤 مشاركة النتيجة</button><button class="alt" id="mp2">🗺️ الخريطة</button>`;
 $("ct").onclick=showCert;$("sh").onclick=shareResult;$("mp2").onclick=showMap;
 show("results");win();confetti();
}
$("resBtn").onclick=showResults;
