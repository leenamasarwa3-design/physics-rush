/* مشاركة النتيجة */
function shareText(){
 const s=stats();
 return `🏆 أنهيت لعبة PHYSICS RUSH\n👤 ${P.name} (${P.cls})\n⭐ مجموع النقاط: ${total()}\n✅ نسبة الإجابات الصحيحة: ${Math.floor(s.pct)}%\n🎓 التقدير: ${s.grade}\n🏫 مدرسة حرثا الثانوية للبنين`;
}
function shareResult(){
 if(done()<L.length)return;
 const text=shareText(),t=encodeURIComponent(text),card=drawCert();
 const bytes=Uint8Array.from(atob(card.toDataURL("image/jpeg",.93).split(",")[1]),c=>c.charCodeAt(0));
 const file=new File([bytes],"physics-rush-result.jpg",{type:"image/jpeg"});
 const link=(href,label)=>`<a href="${href}" target="_blank" rel="noopener"><button type="button">${label}</button></a>`;
 popup(`<h2>📤 شارك نتيجتك</h2><textarea id="shareTxt" readonly rows="6" style="width:100%;font:inherit;border-radius:10px;padding:8px">${esc(text)}</textarea>
 <div><button id="nativeShare" hidden>📲 مشاركة صورة الشهادة</button></div>
 ${link("https://wa.me/?text="+t,"واتساب")}${link("https://twitter.com/intent/tweet?text="+t,"X")}
 <button id="copyTxt">📋 نسخ النص</button><button id="saveImg">🖼️ حفظ الصورة</button>
 <p><small>لفيسبوك وإنستغرام: احفظ الصورة ثم ارفعها في منشور.</small></p>`,[["إغلاق",()=>{},1]]);
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  $("nativeShare").hidden=false;
  $("nativeShare").onclick=()=>navigator.share({files:[file],text}).catch(()=>{});
 }
 $("copyTxt").onclick=()=>{
  const fallback=()=>{$("shareTxt").select();$("copyTxt").textContent=document.execCommand("copy")?"✅ تم النسخ":"حدّد النص وانسخه"};
  navigator.clipboard?navigator.clipboard.writeText(text).then(()=>$("copyTxt").textContent="✅ تم النسخ",fallback):fallback();
 };
 $("saveImg").onclick=()=>{
  const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=file.name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
}
$("shareCert").onclick=shareResult;
