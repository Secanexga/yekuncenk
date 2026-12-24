// Surun uçanlara, devlere, yalnız lidere ve topçuya cevabı: node test/kusatma-ordular.js [ad]
const c=require('../core.js'),L=require('../data.js');const T={ucan:['pegasus',['suvari','suvari','suvari','seckin','okcu','okcu','kilic','canavar']],dev:['dev',['seckin','seckin','kilic','kilic','mizrak','okcu','canavar','suvari']],lider:['yigit',['kilic'],10],topcu:['yigit',['okcu','okcu','kilic','kilic','mizrak','seckin','suvari','canavar']]};
const sav=['kilic','kilic','mizrak','okcu','okcu','suvari','seckin','canavar'];
for(const ad of process.argv[2]?[process.argv[2]]:Object.keys(T)){const[f,q,lv]=T[ad];let w=0,ged=0,kap=0,sn=0;const N=8;for(let i=0;i<N;i++){const D=i&1,g=L.playable[(i*3+1)%11],A=(F,R,h,l=1)=>({faction:F,lord:{level:l,hp:1},regiments:R.map((k,j)=>({id:h+j,unit:F+'_'+k}))});
  const S=c.newBattle({seed:i*13+5,level:'zor',attacker:1-D,scene:'cayir',sides:D?[A(f,q,'a',lv),A(g,sav,'b')]:[A(g,sav,'a'),A(f,q,'b',lv)],mek:{kusatma:{taraf:D,sur:2,kule:2},...(ad==='topcu'?{top:{taraf:1-D,kim:[(D?'a':'b')+0,(D?'a':'b')+1],tur:'top',sayi:4}}:{})}});
  while(!S.over){c.step();S.ev.length=0;if(S.step%30===0&&!S.over)c.aiStep(S.t,0)}const r=c.result();w+=r.winner===D;ged+=r.kusatma.gedik;kap+=r.kusatma.kapi;sn+=S.t/N}
  console.log(ad.padEnd(6),'savunan',w,'/',N,'gedik',ged,'kapı',kap,'ort',sn.toFixed(0),'sn')}
