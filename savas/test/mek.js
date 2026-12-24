// Mekanik testleri: node test/mek.js [ad]   Her mekanik, aşağıdaki listeye kendi kayıtlarını ekler.
const c=require('../core.js'),L=require('../data.js');let ok=0,bad=0;const T=(n,v)=>{v?ok++:(bad++,console.log('KALDI',n))};
const army=(f,t)=>({faction:f,lord:{level:1,hp:1},regiments:['kilic','kilic','mizrak','okcu','okcu','suvari','suvari','seckin','canavar'].map((k,i)=>({id:(t?'b':'a')+i,unit:f+'_'+k}))});
const kur=(mek,o={})=>{c.newBattle({seed:o.tohum||11,level:'zor',attacker:0,scene:o.sahne||'cayir',walls:o.sur||0,sides:[army(o.a||'yigit',0),army(o.b||'vampir',1)],mek});return c.S};
const adim=(sn,iki=true)=>{const S=c.S;for(let i=0;i<sn*30&&!S.over;i++){c.step();S.ev.length=0;if(iki&&S.step%30===0&&!S.over)c.aiStep(S.t,0)}return S};
// ad, mek değeri, seçenekler, özel denetim(S) (isteğe bağlı)
const LISTE=[
 // {ad:'irmak',mek:{irmak:{z:0,gecit:[{x:0}]}},ozel(){const S=kur({irmak:{z:0}});T('ırmak yatağı çukur',c.height(0,0)<c.height(0,30)-.5)}},
];
for(const q of LISTE){if(process.argv[2]&&process.argv[2]!==q.ad)continue;const w=[0,0];let ms=0,n=0,sure=0;
  // genel denetim: iki bilgisayar, taraflar ve tohumlar değişerek
  for(let i=0;i<8;i++){const F=L.playable,S=kur(q.mek,{...q.secenek,tohum:i*31+3,a:F[i%F.length],b:F[(i*5+3)%F.length]}),N=S.men.length;const t0=process.hrtime.bigint();adim(800);ms+=Number(process.hrtime.bigint()-t0)/1e6;n+=S.step;sure+=S.t;
    T(q.ad+' biter',!!S.over);T(q.ad+' sayılar sağlam',S.men.every(m=>isFinite(m.x)&&isFinite(m.z)&&isFinite(m.hp)));const r=c.result();T(q.ad+' sonuç',r.sides.every((s,t)=>s.regiments.length===9&&s.regiments.every(g=>g.id[0]===(t?'b':'a')&&g.n>=0&&g.n<=g.n0)));w[r.winner]++}
  if(q.ozel)q.ozel();console.log(q.ad.padEnd(10),'kazanan',w.join('/'),'| ort',(sure/8).toFixed(0),'sn | adım',(ms/n).toFixed(2),'ms')}
module.exports={kur,adim,T,c};console.log(ok,'tamam',bad,'kaldı');process.exitCode=bad?1:0;
