// Yorgunluk: node test/yorgun-denge.js [ilk son]   Aynı ordu, ama bir tarafta bir alay fazla: fazla olan yedek tutar (YOK=1: tutmaz). Ayrıca kimin ne kadar yorulduğunu yazar
const L=global.LEG=require('../data.js'),c=require('../core.js'),K=['kilic','kilic','mizrak','mizrak','okcu','suvari','seckin','canavar'],army=(f,x)=>({faction:f,lord:{level:1,hp:1},regiments:(x?['kilic',...K]:K).map((k,j)=>({id:'r'+j,unit:f+'_'+k}))});
const a0=+process.argv[2]||0,a1=+process.argv[3]||44;let w=0,sure=0;const T={};
for(let i=a0;i<a1;i++){const f=L.playable[i%11],y=i>>1&1,s=c.newBattle({seed:i*53+7,level:'zor',sides:[army(f,!y),army(f,y)]});if(process.env.YOK)s.aiState[y]={go:false,flank:{},sec:true};
  while(!s.over){c.step();s.ev.length=0;if(!s.over&&s.step%30===0)c.aiStep(s.t,0);if(!s.over&&(s.step===900||s.step===1800))for(const u of s.units)if(u.alive&&!u.gone&&!u.rout){const k=(u.lord?'lider':u.type)+' '+s.step/30;(T[k]??=[]).push(u.yor)}}
  w+=(s.over.win?0:1)===y;sure+=s.t}
console.log('fazla taraf kazandı',w,'/',a1-a0,'ort',(sure/(a1-a0)).toFixed(0),'sn');for(const k of Object.keys(T).sort())console.log(k.padEnd(12),(T[k].reduce((a,b)=>a+b)/T[k].length).toFixed(2));
