// Bilgisayar bilgisayara karşı: node test/sim.js <tohum başı> <tohum sonu> [taraflar]
const c=require('../core.js'),L=require('../data.js');const[,,a,b,only]=process.argv;
const army=f=>({faction:f,lord:{level:1,hp:1},regiments:['kilic','kilic','mizrak','mizrak','okcu','suvari','seckin','canavar'].map((k,i)=>({id:'r'+i,unit:f+'_'+k}))});
const F=L.playable,W={},M={};for(const f of F){W[f]=[0,0];M[f]={}}
let tt=0,n=0,ms=0;for(let s=+a;s<=+b;s++)for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){if(only&&!only.split(',').some(x=>x===F[i]||x===F[j]))continue;const sw=s%2,p=sw?F[j]:F[i],q=sw?F[i]:F[j],t0=Date.now();
  c.newBattle({seed:s*977+i*31+j,...(process.env.YORSUZ?{yorgunluk:0}:{}),level:'zor',sides:[army(p),army(q)]});const S=c.S;while(!S.over){c.step();S.ev.length=0;if(S.step%S.lv.ai===0&&!S.over)c.aiStep(S.t,0)}ms+=Date.now()-t0;
  const w=S.over.win?p:q,l=S.over.win?q:p;W[w][0]++;W[w][1]++;W[l][1]++;M[w][l]=(M[w][l]||0)+1;tt+=S.t;n++}
console.log(n,'savaş, ort süre',(tt/n).toFixed(0),'sn, hesap',(ms/n).toFixed(0),'ms');for(const f of F)console.log(f.padEnd(8),W[f].join('/').padEnd(6),JSON.stringify(M[f]));
