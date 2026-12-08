/* الحفظ */
const mem={};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let P=null,soundOn=true;
const key=(n,c)=>"prush:"+n+"|"+c;
const save=()=>{store.set(key(P.name,P.cls),P);store.set("prush:last",{name:P.name,cls:P.cls})};
const total=()=>Object.values(P.best).reduce((a,b)=>a+b.score,0);
const done=()=>Object.keys(P.best).length;
const unlocked=i=>i===0||!!P.best[i-1];
