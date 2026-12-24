// Savunan siperde ya da araba duvarında: eşit orduda belirgin üstün, iki alay eksikle başa baş olmalı.
const c=require('../core.js'),L=require('../data.js');
const tum=['kilic','kilic','mizrak','okcu','okcu','suvari','suvari','seckin','canavar'];
const army=(f,t,eksik)=>({faction:f,lord:{level:1,hp:1},regiments:tum.filter((k,i)=>!eksik||i!==0&&i!==3).map((k,i)=>({id:(t?'b':'a')+i,unit:f+'_'+k}))});
let kotu=0;
for(const tur of ['siper','araba'])for(const eksik of [0,1]){let won=0,uzun=0;
  for(let i=0;i<24;i++){const f=L.playable[i%7],d=i&1;
    const s=c.newBattle({seed:i*31+3,level:'zor',attacker:1-d,scene:'cayir',sides:[army(f,0,eksik&&d===0),army(f,1,eksik&&d===1)],mek:{siper:[{taraf:d,tur,en:56,z:d?30:-30}]}});
    while(!s.over){c.step();s.ev.length=0;if(!s.over&&s.step%30===0)c.aiStep(s.t,0)}
    if(c.result().winner===d)won++;if(s.t>=720)uzun++}
  const [a,b]=eksik?[7,17]:[18,24];if(won<a||won>b||uzun)kotu=1;
  console.log(tur,eksik?'iki alay eksik':'eşit','savunan',won,'/ 24, süre sınırı',uzun)}
process.exitCode=kotu;
