// Yeni askerler: MakeHuman (CC0) bedeni, kumaşlar Blender ile; üretim: figur-ornegi/piyade/kaynak
// Ağ ve dokular hizip başına ayrı dosyada (efsane/yeni/<hizip>.js -> window.YENIV). Adresleri sayfa window.YENI ile verir, yoksa yeni/<hizip>.js
const YENI_HIZIP=["vampir", "bogaz", "yigit", "pegasus", "iskelet", "mahzen", "dev", "sis", "ejder", "deniz", "derin"],YENIV_=()=>typeof window==='undefined'?{}:window.YENIV||(window.YENIV={}),YENI_VAR=a=>!!YENIV_()[a],YENI_DOKU=a=>{const y=YENIV_()[a];if(!y.resim){y.resim=new Image();y.resim.src=y.doku}return y.resim},YENI_IS={};
// hazirla([hizip...]): eksik verileri indirir. İnmezse o hizip eski modeliyle savaşır, söz hiç bozulmaz
const yeniBir=a=>YENI_IS[a]||(YENI_IS[a]=new Promise(ok=>{const s=document.createElement('script'),son=v=>{clearTimeout(z);if(!v){YENI_IS[a]=null;s.remove()}ok(v)},z=setTimeout(()=>son(false),25000);s.onload=()=>son(YENI_VAR(a));s.onerror=()=>son(false);s.src=window.YENI&&window.YENI[a]||'yeni/'+a+'.js';document.head.append(s)}));
const yeniEksik=l=>[...new Set(l)].filter(a=>YENI_HIZIP.includes(a)&&!YENI_VAR(a));
const hazirla=l=>typeof document==='undefined'?Promise.resolve(false):Promise.all(yeniEksik(l).map(yeniBir)).then(r=>r.every(Boolean));
