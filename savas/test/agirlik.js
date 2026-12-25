// Ağırlık: savrulma payı sırası, kalkış gecikmesi, birkaç adımda durma, düşüş ve titreme. node test/agirlik.js
const c=require('../core.js');c.warm();let iyi=0,kotu=0;const ok=(a,b)=>{b?iyi++:(kotu++,console.log('KALDI',a))};
const K=['kilic','mizrak','okcu','suvari','seckin','canavar'],A=f=>({faction:f,lord:{level:1,hp:1},regiments:K.map((k,i)=>({id:'r'+i,unit:f+'_'+k}))});
const kur=(a,b,ag)=>{c.newBattle({seed:3,agirlik:ag,level:'zor',scene:'cayir',sides:[A(a),A(b)]});return c.S};
const bul=(S,t,k)=>S.units.find(u=>u.team===t&&u.type===k);
{const S=kur('yigit','dev'),s=k=>bul(S,0,k).sav;ok('okçu piyadeden kolay savrulur',s('okcu')>s('kilic'));ok('zırhlı seçkin piyadeden zor savrulur',s('seckin')<s('kilic'));ok('süvari daha zor',s('suvari')<s('seckin')*.7);ok('dev daha zor',bul(S,1,'kilic').sav<s('seckin')*.7)}
// kos: 3 sn koştur, durdur. kalkis: askerin 2 m/sn'ye ulaştığı an, yol: durdurulunca alınan yol, geri: adam başına geri geri yürünen adım
const kos=(ag,k)=>{const S=kur('yigit','dev',ag),u=bul(S,0,k),m=u.men[5];u.order={type:'move',x:u.x,z:u.z+40,yaw:0,run:true};let kalkis=0,geri=0;for(let i=0;i<90;i++){c.step();if(!kalkis&&m.sp>2)kalkis=i/30}
  c.halt(u);const z=u.cz;for(let i=0;i<90;i++){c.step();for(const o of u.men)if(o.vz<-.25)geri+=1/u.men.length}return{kalkis,geri,yol:u.cz-z,sp:m.sp,ep:Math.abs(m.ep)}};
for(const k of['kilic','okcu','seckin','suvari']){const e=kos(0,k),y=kos(1,k);ok(k+' emre eskisi kadar çabuk kalkar',y.kalkis<=e.kalkis+.04);ok(k+' birkaç adımda durur '+y.yol.toFixed(1),k==='suvari'?y.yol>2&&y.yol<9:y.yol>.7&&y.yol<3);ok(k+' geri geri yürümez',y.geri<=e.geri*.4+.5);ok(k+' sonunda dik durur',y.ep<.02)}
// savaş: sayılar bozulmaz, kimse havada kalmaz, yön titremesi eskiyi geçmez
const savas=(ag,a,b)=>{const S=kur(a,b,ag),p=new Map;let n=0,don=0,boz=0,yh=0,eg=0;while(!S.over&&S.t<120){if(S.step%30===0){c.aiStep(S.t,0);c.aiStep(S.t,1)}c.step();S.ev.length=0;for(const m of S.men){if(!isFinite(m.x+m.z+m.ep+m.er+m.yh))boz++;yh=Math.max(yh,m.yh);eg=Math.max(eg,Math.abs(m.ep),Math.abs(m.er));if(!m.alive||m.gone)continue;const q=p.get(m);if(q&&q[0]*m.vx+q[1]*m.vz<-.04)don++;p.set(m,[m.vx,m.vz]);n++}}
  for(let i=0;i<90;i++)c.step();return{boz,yh,eg,don:don/n,asili:S.men.filter(m=>!m.alive&&m.dead>=1&&m.yh>0).length,yatmamis:S.men.filter(m=>!m.alive&&!m.gone&&m.dead<.9).length}};
for(const[a,b]of[['yigit','vampir'],['sis','pegasus']]){const e=savas(0,a,b),y=savas(1,a,b);ok('sayılar sağlam',!y.boz);ok('sıçrama ölçülü '+y.yh.toFixed(2),y.yh>.05&&y.yh<.8);ok('eğim ölçülü',y.eg<=.41);ok('titreme artmaz',y.don<=e.don*1.25+.0005);ok('havada ölü yok',!y.asili);ok('ölen yere yatar '+y.yatmamis,y.yatmamis<=2)}
console.log(iyi+' tamam '+kotu+' kaldı');process.exit(kotu?1:0);
