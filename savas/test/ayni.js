// Eski savaşlar aynı kaldı mı? Dondurulmuş çekirdek (temel/) ile bugünkü çekirdeği mek OLMADAN aynı savaşlarda adım adım karşılaştırır.
// node test/ayni.js   temel/ klasörüne dokunma: ölçü odur.
const path=require('path'),yukle=d=>{const L=require(path.join(d,'data.js')),c=require(path.join(d,'core.js'));return{L,c}};
const E=yukle(path.join(__dirname,'temel')),Y=yukle(path.join(__dirname,'..')),F=E.L.playable,K=['kilic','kilic','mizrak','mizrak','okcu','suvari','seckin','canavar'],SC=['cayir','orman','dag','col','kar','kiyi','gece'];
const army=(f,i)=>({faction:f,lord:{level:1+i%4,hp:1},...(i%3===1?{dizi:'hilal'}:i%3===2?{onde:['suvari']}:{}),regiments:K.map((k,j)=>({id:'r'+j,unit:f+'_'+k,stars:(i+j)%4}))});
const spec=i=>({seed:i*977+5,yorgunluk:0,agirlik:0,level:['kolay','orta','zor'][i%3],attacker:i%2,scene:SC[i%7],walls:i%4===3?2:0,sides:[army(F[i%F.length],i),army(F[(i*3+2)%F.length],i+1)]});
const iz=S=>{let h=S.t;for(const m of S.men)h=(h*31+m.x*7+m.z*13+(m.alive?1:0)+(m.gone?3:0))%1e9;return h};
let bad=0,ms=[0,0],n=0;for(const M of[E,Y])M.c.warm();
for(let i=0;i<11;i++){const s=spec(i);const R=[E,Y].map((M,k)=>{M.c.newBattle(JSON.parse(JSON.stringify(s)));const S=M.c.S,o=[],t0=process.hrtime.bigint();while(!S.over){M.c.step();S.ev.length=0;if(S.step%30===0&&!S.over)M.c.aiStep(S.t,0);if(S.step%150===0)o.push(iz(S))}ms[k]+=Number(process.hrtime.bigint()-t0)/1e6;if(k)n+=S.step;return{o,r:JSON.stringify(M.c.result())}});
  const j=R[0].o.findIndex((v,q)=>v!==R[1].o[q]);if(R[0].r!==R[1].r||j>=0||R[0].o.length!==R[1].o.length){bad++;console.log('DEĞİŞTİ: savaş',i,s.sides.map(x=>x.faction).join('-'),j>=0?'ilk fark ~'+(j+1)*5+'. saniye':'sonuç')}}
console.log(bad?bad+' savaş değişti: mek kapalıyken oyun aynı kalmalı':'11 savaş birebir aynı','| adım',(ms[0]/n).toFixed(2),'->',(ms[1]/n).toFixed(2),'ms');process.exit(bad?1:0);
