// Tepe: savunan yamacı tutunca düz arazidekinden (DUZ=1: 16/24) belirgin üstün, ama yenilmez olmamalı: 17-21.  node test/tepe-denge.js [ilk] [son]
const c=require('../core.js'),L=require('../data.js');
const tum=['kilic','kilic','mizrak','okcu','okcu','suvari','suvari','seckin','canavar'],army=(f,t)=>({faction:f,lord:{level:1,hp:1},regiments:tum.map((k,i)=>({id:(t?'b':'a')+i,unit:f+'_'+k}))});
let won=0,uzun=0,sure=0;const a0=+process.argv[2]||0,a1=+process.argv[3]||24;
for(let i=a0;i<a1;i++){const f=L.playable[i%7],d=i&1,G=[[{x:0,z:36,r:55,h:10}],[{x:-30,z:34,r:42,h:8},{x:36,z:40,r:40,h:7}],[{x:10,z:30,r:48,h:12},{x:-60,z:0,r:30,h:6}]][i%3];
  const s=c.newBattle({seed:i*31+3,level:'zor',attacker:1-d,scene:'cayir',sides:[army(f,0),army(f,1)],mek:process.env.DUZ?undefined:{tepe:G.map(q=>({...q,z:q.z*(d?1:-1)}))}});let su=0;
  while(!s.over){c.step();s.ev.length=0;if(!s.over&&s.step%30===0)c.aiStep(s.t,0)}
  if(c.result().winner===d)won++;if(s.t>=720)uzun++;sure+=s.t;if(process.env.AY)console.log(i,f,'savunan',d,'kazanan',c.result().winner,s.t.toFixed(0))}
console.log('tepe savunan',won,'/',a1-a0,'süre sınırı',uzun,'ort',(sure/(a1-a0)).toFixed(0));if(a1-a0===24)process.exitCode=won<17||won>21||uzun?1:0;
