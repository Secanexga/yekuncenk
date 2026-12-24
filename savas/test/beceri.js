// Canavar becerileri: node test/beceri.js   On bir hizbin her biri için: kullanılır, işe yarar, bekleme süresi işler; Zümrüdüanka yalnız bir kez doğar.
const c=require('../core.js'),L=require('../data.js');let ok=0,bad=0;const T=(n,v)=>{v?ok++:(bad++,console.log('KALDI',n))};
const kur=(f,g='yigit')=>{const S=c.newBattle({seed:5,level:'zor',attacker:0,scene:'cayir',sides:[{faction:f,regiments:[{id:'a',unit:f+'_canavar'},{id:'k',unit:f+'_kilic'}]},{faction:g,regiments:[{id:'b',unit:g+'_kilic'},{id:'c',unit:g+'_kilic'}]}]});S.lv={...S.lv,ai:999999};return S};
const koy=(u,x,z,yaw)=>{const dx=x-u.cx,dz=z-u.cz;for(const m of u.men){m.x+=dx;m.z+=dz;m.px=m.x;m.pz=m.z}u.x=u.cx=u.pcx=x;u.z=u.cz=u.pcz=z;if(yaw!=null)u.yaw=yaw};
const adim=sn=>{for(let i=0;i<sn*30&&!c.S.over;i++){c.step();c.S.ev.length=0}};
for(const f of L.playable){const S=kur(f),u=S.units.find(q=>q.team===0&&q.type==='canavar'),k=S.units.find(q=>q.uid.endsWith('kilic')&&q.team===0),[e,e2]=S.units.filter(q=>q.team===1),q=c.beceri(u);
  adim(.1);T(f+' becerisi var',q&&q.ad&&q.tr);koy(k,60,-60);koy(e2,-60,60);
  if(q.tur==='kul'){T(f+' elle kullanılmaz',!c.canHazir(u));
    for(let tur=0;tur<2;tur++){const m=u.men[0];for(let i=0;i<999&&m.alive;i++)c.hurt(m,null);T(f+' düştü '+tur,!u.alive);adim(q.bekle+1.5);T(f+(tur?' ikinci kez doğmaz':' doğdu'),tur?!u.alive:u.alive===1&&u.men[0].alive&&m.hp<=u.hp0*q.can+.01);if(!tur){const x=u.cx;c.orderMove(u,20,0,0);adim(5);T(f+' doğunca yürür',Math.abs(u.cx-x)>2)}}
    continue}
  koy(u,0,0,0);koy(e,0,60,Math.PI);T(f+' uzakta boşa gitmez',q.menzil>=60||!c.canKullan(u));
  koy(e,0,q.tur==='pike'||q.tur==='hucum'?26:q.tur==='uluma'?14:11,Math.PI);u.yaw=0;const m0=e.morale,h0=e.alive,s0=e.men.reduce((a,m)=>a+(m.alive?m.hp:0),0);
  T(f+' kullanıldı',c.canKullan(u));T(f+' hemen ikinci kez olmaz',!c.canKullan(u));adim(4);
  T(f+' etkisi '+(h0-e.alive)+' kayıp, moral '+(m0-e.morale).toFixed(2),e.alive<h0||e.morale<m0-.05||e.rout);
  T(f+' alayı tek vuruşta silmez',e.alive>h0*.35);
  adim(q.cd);T(f+' yeniden hazır',S.over||!u.alive||u.canT<=S.t)}
console.log(ok,'geçti',bad,'kaldı');process.exit(bad?1:0);
