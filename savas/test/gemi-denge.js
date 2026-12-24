// Çıkarma dengesi, Zor'da bot bota: node test/gemi-denge.js [ilk son fazla]   IZ=1 gidişi yazar. Savunanın 24'te 14-18 kazanması aranır
const L=global.LEG=require('../data.js'),c=require('../core.js');
const K=['kilic','kilic','mizrak','okcu','okcu','suvari','seckin','canavar'],army=(f,h,faz=1)=>({faction:f,lord:{level:2,hp:1},regiments:K.map((k,j)=>({id:h+j,unit:f+'_'+k,n:faz>1&&k!=='canavar'?Math.round(L.units[f+'_'+k].n*faz):undefined}))});
const a0=+process.argv[2]||0,a1=+process.argv[3]||24,faz=+process.argv[4]||1;let won=0,sure=0,asili=0,uzun=0;
for(let i=a0;i<a1;i++){const C=i&1,A=army(L.playable[i%11],'a',C===0?faz:1),B=army(L.playable[(i*5+3)%11],'b',C===1?faz:1),p=C?'b':'a';
  const s=c.newBattle({seed:i*31+3,level:'zor',attacker:C,scene:'kiyi',sides:[A,B],mek:{gemi:[{taraf:C,kim:[p+0,p+2,p+3,p+7],an:5,x:-40,ates:i%3===0},{taraf:C,an:i%2?18:24,x:42}]}});
  while(!s.over){c.step();s.ev.length=0;if(!s.over&&s.step%30===0)c.aiStep(s.t,0);
    if(process.env.IZ&&s.step%300===0){console.log('t',s.t.toFixed(0));for(const t of[C,1-C])console.log(t===C?' çık':' sav',s.units.filter(u=>u.team===t).map(u=>u.type.slice(0,3)+(u.gone||!u.alive?'-':(u.solo?Math.round(u.men[0].hp/u.hp0*100)+'%':u.alive)+(u.rout?'K':'')+(u.gem?'g':'')+'@'+u.cx.toFixed(0)+','+(u.cz*c.SEY).toFixed(0)+(u.eng>.05?'*':''))).join(' '))}}
  asili+=s.units.filter(u=>u.gem&&u.alive).length;uzun+=s.t>600;const w=(c.result().winner===1-C);won+=w;sure+=s.t;if(process.env.AY)console.log(i,'çıkan',C,w?'savunan':'çıkan',s.t.toFixed(0))}
console.log('çıkarma x'+faz,'savunan',won,'/',a1-a0,'ort',(sure/(a1-a0)).toFixed(0),'kayıkta kalan',asili,'600 sn üstü',uzun);
