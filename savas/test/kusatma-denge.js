// Kuşatma: savunan eşit orduda açık ara üstün, kuşatan yarı fazlaysa başa baş.  node test/kusatma-denge.js [ilk] [son] [fazla 0/1] ; AY=1 ayrıntı
const c=require('../core.js'),L=require('../data.js');
const tum=['kilic','kilic','mizrak','okcu','okcu','suvari','seckin','canavar'],army=(f,t,k)=>({faction:f,lord:{level:1,hp:1},regiments:tum.map((q,i)=>{const n=L.units[f+'_'+q].n;return{id:(t?'b':'a')+i,unit:f+'_'+q,...(k>1&&q!=='canavar'?{n:Math.round(n*k)}:{})}})});
let won=0,sure=0,gecen=0,kirik=0,ged=0,meydan=0;const a0=+process.argv[2]||0,a1=+process.argv[3]||24,faz=+process.argv[4]||0;
for(let i=a0;i<a1;i++){const D=i&1,f=L.playable[i%11],g=L.playable[(i*5+3)%11],A=army(D?g:f,0,faz&&D===1?1.5:1),B=army(D?f:g,1,faz&&D===0?1.5:1);
  const s=c.newBattle({seed:i*31+3,level:'zor',attacker:1-D,scene:'cayir',sides:[A,B],mek:{kusatma:{taraf:D,sur:1+i%3,kule:i%3*2,hendek:i%2,gedik:i%4===3?1:0,merdiven:process.env.MRD?1+i%3:0,kocbasi:process.env.MRD?1:0}}});const yan=new Map();
  while(!s.over){c.step();s.ev.length=0;if(!s.over&&s.step%30===0)c.aiStep(s.t,0);
    for(const m of s.men){if(m.tir>0&&!m.say){m.say=1;global.TT=(global.TT||0)+1}if(!m.alive||m.gone||m.u.air>0||m.u.dive){yan.delete(m);continue}const y=c.surS(m.z)<-1.5,e=yan.get(m);if(e!=null&&e!==y&&!m.tk){const ax=Math.abs(m.x);if(!(ax<5.2&&(c.SUR.kapi.hp<=0||c.SUR.kapi.acik)||c.SUR.gedik.some(p=>Math.abs(p.x-m.x)<4.2)))gecen++}yan.set(m,y)}
    if(process.env.IZ&&s.step%450===0){console.log('t',s.t.toFixed(0),'kapı',c.SUR.kapi.hp|0,'gedik',c.SUR.gedik.length,'meydan',c.SUR.meydan.say.toFixed(0));for(const t of[D,1-D])console.log(t===D?' sav':' sal',s.units.filter(u=>u.team===t).map(u=>u.type.slice(0,3)+(u.gone||!u.alive?'-':(u.solo?Math.round(u.men[0].hp/u.hp0*100)+'%':u.alive)+(u.rout?'K':'')+'@'+u.cx.toFixed(0)+','+c.surS(u.cz).toFixed(0)+(u.eng>.05?'*':'')+(u.air>.3?'^':''))).join(' '))}}
  const w=c.result().winner===D,R=c.result().kusatma;won+=w;sure+=s.t;kirik+=R.kapi;ged+=R.gedik;meydan+=!!c.SUR.meydan.dustu;if(process.env.AY)console.log(i,'savunan',D?f:g,'sur',1+i%3,w?'TUTTU':'düştü',s.t.toFixed(0),'sn kapı',R.kapi,'gedik',R.gedik,c.SUR.meydan.dustu?'meydan':'')}
console.log('kuşatma',faz?'yarı fazla':'eşit','savunan',won,'/',a1-a0,'ort',(sure/(a1-a0)).toFixed(0),'kapı',kirik,'gedik',ged,'meydan',meydan,'surdan geçen',gecen);process.exitCode=gecen?1:0;
console.log('tırmanan',global.TT||0)
