// Eşit ordular: aynı tohumda yayı sırayla iki tarafa ver.
const c=require('../core.js'),L=require('../data.js');
const army=f=>({faction:f,lord:{level:1,hp:1},regiments:['kilic','kilic','mizrak','mizrak','okcu','suvari','seckin','canavar'].map((k,i)=>({id:'r'+i,unit:f+'_'+k}))});
let won=0,timeout=0;
for(let i=0;i<12;i++)for(const taraf of [0,1]){
  const f=L.playable[i%L.playable.length];
  const s=c.newBattle({seed:977*i+5,level:'zor',attacker:i%2,sides:[army(f),army(f)],mek:{atliOkcu:{taraf,kim:['suvari'],ok:20,menzil:60}}});
  while(!s.over){c.step();s.ev.length=0;if(!s.over&&s.step%30===0)c.aiStep(s.t,0)}
  const win=c.result().winner===taraf;if(win)won++;if(s.t>=720)timeout++;
  console.log(i,f,taraf,win?'kazandı':'kaybetti',Math.round(s.t))}
console.log('Atlı okçu',won,'/ 24, süre sınırı',timeout);process.exitCode=won<9||won>15||timeout?1:0;
