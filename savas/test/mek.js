// Mekanik testleri: node test/mek.js [ad]   Her mekanik, aşağıdaki listeye kendi kayıtlarını ekler.
const c=require('../core.js'),L=require('../data.js');let ok=0,bad=0;const T=(n,v)=>{v?ok++:(bad++,console.log('KALDI',n))};
const army=(f,t)=>({faction:f,lord:{level:1,hp:1},regiments:['kilic','kilic','mizrak','okcu','okcu','suvari','suvari','seckin','canavar'].map((k,i)=>({id:(t?'b':'a')+i,unit:f+'_'+k}))});
const kur=(mek,o={})=>{c.newBattle({seed:o.tohum||11,level:'zor',attacker:0,scene:o.sahne||'cayir',walls:o.sur||0,sides:[army(o.a||'yigit',0),army(o.b||'vampir',1)],mek});return c.S};
const adim=(sn,iki=true)=>{const S=c.S;for(let i=0;i<sn*30&&!S.over;i++){c.step();S.ev.length=0;if(iki&&S.step%30===0&&!S.over)c.aiStep(S.t,0)}return S};
// ad, mek değeri, seçenekler, özel denetim(S) (isteğe bağlı)
function duello(mek,f='yigit',level='zor'){
  return c.newBattle({seed:77,level,mek,sides:[{faction:f,regiments:[{id:'a',unit:f+'_suvari'}]},
    {faction:'yigit',bekle:300,regiments:[{id:'b',unit:'yigit_kilic'}]}]})}
function batarya(tur,sayi=4){
  const s=c.newBattle({seed:41,level:'zor',sides:['yigit','vampir'].map((f,i)=>({faction:f,regiments:[{id:i?'b':'a',unit:f+(i?'_kilic':'_okcu')}]})),
    mek:{top:{kim:['a'],tur,sayi}}});
  // Sabit hedefle menzil, zamanlama ve hasarı birbirinden bağımsız ölç.
  s.lv={...s.lv,ai:999999};return [s,s.reds[0],s.blues[0]]}
function kaydir(u,x,z){
  for(const m of u.men){m.x+=x-u.x;m.z+=z-u.z;m.px=m.x;m.pz=m.z}
  u.x=u.cx=u.pcx=x;u.z=u.cz=u.pcz=z}
function silahTest(tur){
  const high=tur==='mancinik',[s,u,e]=batarya(tur),n=u.ammo;
  adim(.04,false);T(tur+' kimlik',u.type==='okcu'&&s.toplar.length===4&&c.result().sides[0].regiments[0].id==='a');
  c.orderAttack(u,e,true);adim(2.9,false);
  T(tur+' kurulum',!u.order.run&&u.ammo===n&&!s.arrows.length);
  adim(.3,false);T(tur+' salvo',s.gulleler.length===4&&u.ammo===n-4&&!s.arrows.length);
  let peak=0;
  for(let i=0;i<150;i++){c.step();for(const a of s.gulleler)peak=Math.max(peak,a.y)}
  T(tur+' yörünge',high?peak>15:peak>0&&peak<6);
  T(tur+' hasar',e.alive<e.n0&&e.morale<1&&u.kills>0);
  T(tur+' tek yaylım alayı kaçırmaz',!e.rallied);
  T(tur+' doldurma',u.ammo===n-4&&u.gun.reload>0);
  const [walk,mobile]=batarya(tur),p=walk.toplar[0],z=p.z;c.orderMove(mobile,0,-28,0,0,true);adim(4,false);
  T(tur+' yürüyüş',!mobile.order.run&&mobile.vel<=1.56&&p.z>z&&mobile.gun.setup===0&&mobile.ammo===n);
  mobile.rout=true;mobile.routT=walk.t;const old=p.z;adim(5,false);
  T(tur+' terk edildi',mobile.gun.abandoned&&p.z===old&&mobile.ammo===0);
  const [s2,v,w]=batarya(tur);kaydir(w,0,-39);c.orderAttack(v,w);adim(4,false);
  T(tur+' yakın menzil',high?v.ammo===32:v.ammo<48);
  const [s3,a,b]=batarya(tur);c.orderAttack(a,b);a.eng=.85;adim(.5,false);
  T(tur+' dövüşte kurulum kesildi',a.gun.setup===0);
  if(high)return;
  const [s4,d,h]=batarya(tur);s4.engeller.push({x:0,z:0,r:14,h:8,hp:240});adim(6,false);
  T('engel',!s4.engeller[0].hp&&h.alive===h.n0);
  const s5=kur({top:{taraf:0,kim:['a3'],sayi:4}}),crew=s5.reds.find(q=>q.gun),friend=s5.reds.find(q=>q.rid==='a0'),target=s5.blues.find(q=>q.rid==='b1');
  s5.lv={...s5.lv,ai:999999};
  for(const q of s5.units)if(q!==crew&&q!==target&&q!==friend){q.gone=true;for(const m of q.men)m.gone=true}
  kaydir(crew,0,-60);kaydir(friend,0,-45);kaydir(target,0,40);
  adim(4,false);T('dost önündeyken otomatik ateş yok',crew.ammo===48);
  c.orderAttack(crew,target);adim(3,false);T('elle atışta dost hasarı',friend.alive<friend.n0);
  const [s6,l,r]=batarya(tur);kaydir(r,90,80);c.orderAttack(l,r);adim(4,false);
  T('menzil dışına yürür',l.vel>0&&l.ammo===48);
  for(const m of l.men)m.alive=false;l.alive=0;adim(.1,false);T('mürettebatsız top durur',l.gun.abandoned&&s6.toplar.length===4)}
const LISTE=[
 {ad:'top',mek:{top:{taraf:0,kim:['a3'],tur:'top',sayi:4}},ozel(){silahTest('top')}},
 {ad:'mancinik',mek:{top:{taraf:1,kim:['b4'],tur:'mancinik',sayi:4}},ozel(){silahTest('mancinik')}},
 {ad:'sahteKacis',mek:{sahteKacis:{kim:['suvari'],an:30,mesafe:55}},ozel(){
   const s=duello({sahteKacis:{taraf:0,an:2,mesafe:55}},'yigit','kolay'),u=s.reds[0],e=s.blues[0];
   c.orderAttack(u,e);adim(3,false);T('uzakta kaçmaz',!u.spent);
   for(let i=0;i<300&&!u.feint;i++)c.step();
   T('uygun anda çekilir',!!u.feint&&!u.rout);const m=u.morale;
   c.aiStep(s.t,1);T('kolay takip eder',e.target===u&&!!e.chase);
   adim(2,false);T('moral korunur',u.morale===m&&!u.rout);
   for(let i=0;i<450&&!u.counter;i++)c.step();
   T('karşı hücum',u.counter&&u.target===e&&u.counter.split&&!u.feint);
   const p=duello({sahteKacis:{taraf:0,an:60}});p.lv={...p.lv,ai:999999};const b=p.reds[0],r=p.blues[0];
   c.orderAttack(b,r);adim(7,false);T('an gelmeden bekler',!b.feint&&!b.spent);
   T('erken elle emir',c.feint(b));c.orderAttack(r,b);for(let i=0;i<450&&!b.counter;i++)c.step();
   T('elle kovalayan da kopar',b.counter&&b.counter.split);
   const a=duello({atliOkcu:{taraf:0}}),v=a.reds[0];
   for(const o of v.men){o.x+=90;o.z-=43}v.x=v.cx+=90;v.z=v.cz-=43;
   T('elle kaçış',c.feint(v));adim(10,false);
   T('kenardan döner',!v.feint&&v.counter&&v.cx<80&&v.cz>=-109&&!v.rout)}},
 {ad:'atliOkcu',mek:{atliOkcu:{taraf:0,kim:['a5'],ok:20,menzil:60}},ozel(){
   for(const f of ['yigit','dev','pegasus']){
     const s=duello({atliOkcu:{taraf:0,ok:4}},f),u=s.reds[0],e=s.blues[0];c.orderAttack(u,e);
     adim(12,false);T(f+' hareketli atış',u.kills>0&&u.eng===0&&u.vel>4&&u.ammo===3);
     T(f+' sınıf',u.big&&u.type==='suvari'&&u.range<92);
     adim(16,false);T(f+' ok bitti',!u.ranged&&!u.ammo&&u.target===e);
     adim(5,false);T(f+' hücum',u.eng>.1||s.over)}
   const short=duello({atliOkcu:{taraf:0,menzil:22,ok:2}}),a=short.reds[0];
   c.orderAttack(a,short.blues[0]);adim(18,false);T('kısa menzile girebilir',a.ammo<2);
   for(const uzak of [15,30]){const d=duello({atliOkcu:{taraf:0}}),y=d.reds[0],z=d.blues[0].z-uzak-y.z,x=d.blues[0].x-y.x;
     for(const o of y.men){o.x+=x;o.z+=z}y.x=y.cx+=x;y.z=y.cz+=z;let dokundu=false;for(let i=0;i<30&&!dokundu&&!d.over;i++){adim(1,true);dokundu=y.eng>.1}
     T('duran atlı okçuya hat saldırır '+uzak,dokundu)}
   const s=duello({atliOkcu:true}),u=s.reds[0];c.bowMode(u,false);T('elle hücum',!u.ranged);c.bowMode(u,true);T('elle yay',u.ranged)}},
 {ad:'bitis',mek:{bitis:{tur:'dayan',taraf:0,an:75}},ozel(){
   const s=kur({bitis:{tur:'baris',an:5,karart:true}}),u=s.reds[0];u.rout=true;u.men[0].gone=true;u.alive--;
   adim(6);const r=c.result();T('barış ve dönüş',r.baris&&r.sides[0].regiments.find(a=>a.id===u.rid).n===u.n0&&Math.abs(r.time-5)<.001);
   T('barışta titreme yok',s.men.every(m=>m.px===m.x&&m.pz===m.z&&m.pyaw===m.yaw));
   for(const taraf of [0,1]){kur({bitis:{tur:'dayan',taraf,an:3}});adim(4);T('dayan '+taraf,c.result().winner===taraf)}}},
 {ad:'urkme',mek:{urkme:{kim:['canavar','suvari']}},ozel(){
   const s=kur({urkme:{kim:['a5','a8'],sure:1}}),u=s.units.find(o=>o.rid==='a5'),v=s.units.find(o=>o.rid==='a8'),z=u.z;
   u.morale=.4;v.pressure=4;adim(.5,false);c.orderMove(u,10,10,0);
   T('ürküp geri koşar',u.panic&&v.panic&&!u.order&&u.cz<z);
   adim(1,false);u.morale=.4;adim(.1,false);T('yalnız bir defa',!u.panic&&!u.fear&&!u.rout)}},
 {ad:'safDegis',mek:{safDegis:[{kim:['a5','b3'],an:15}]},ozel(){
   const s=kur({safDegis:{kim:['b5'],an:1}}),u=s.changes[0],n=s.size[0];adim(1);
   T('yeni taraf',s.reds.includes(u)&&!s.blues.includes(u)&&s.size[0]===n+u.n0&&u.pauseT>s.t);
   T('eski kimlik',c.result().sides[1].regiments.some(r=>r.id==='b5'&&r.routed));
   c.orderMove(u,10,20,0);T('emir alır',u.order&&u.order.x===10)}},
 {ad:'takviye',mek:{takviye:[{taraf:1,kim:['b5'],an:12,pusu:true}]},ozel(){
   const s=kur({takviye:[{kim:['b5'],an:2,x:20,z:70,yaw:1,pusu:true}]}),u=s.pending[0],n=s.size[1];
   adim(1);T('pusu gizli',u.gone&&u.men.every(m=>m.gone)&&s.left[1]===1);
   adim(1);T('giriş',!u.gone&&s.size[1]>n&&u.yaw===1&&Math.abs(u.cx-20)<1);
   const p=kur({takviye:{kim:['b5'],an:1,x:0,z:-44,pusu:true}});adim(1,false);
   T('pusu morali düşürür',p.reds.some(o=>o.morale<.9));
   const w=kur({takviye:{kim:['a5','a6'],an:1,x:-110,z:-90}}),[l,r]=w.pending;adim(1,false);
   T('kenarda ayrı saflar',Math.abs(l.cx-r.cx)>=(l.files+r.files)*1.04);
   const a=kur({takviye:{kim:['b3'],an:90}});a.blues.forEach(o=>{if(!o.wait)o.rout=true});adim(.1);T('erken giriş',!a.over&&!a.pending.length);
   const b=kur({takviye:{kim:['a3'],an:90}});b.reds.forEach(o=>{if(!o.wait)o.rout=true});adim(.1);T('oyuncu yenildi',b.over&&!b.over.win&&b.pending.length===1)}},
 {ad:'siper',mek:{siper:[{taraf:0,z:-30,en:56,tur:'siper'},{taraf:1,z:34,en:50,tur:'araba'}]},ozel(){
   const s=kur({siper:[{taraf:0,z:-30,en:56,tur:'siper'}]}),h=s.reds.filter(u=>u.yer);
   T('hendek çukur, önü tümsek',c.height(0,-30)<c.height(0,-40)-.3&&c.height(0,-26.4)>c.height(0,-30)+.8);
   T('piyade siperde başlar',h.length>=2&&h.every(u=>u.siper));T('ova düz kalır',kur().spec.mek==null&&Math.abs(c.height(0,-30)-c.height(0,-31))<.2);
   const q=kur({siper:[{taraf:0,z:-30,en:56,tur:'siper'}]}),u=q.reds[0];c.orderMove(u,8,-34,2);
   T('emir hatta oturur',Math.abs(u.order.yaw??0)<.01||Math.abs(u.yaw)<.01);T('hattın dışına emir serbest',(c.orderMove(u,8,10,0),u.order.z===10));
   // araba duvarı: atlı ve canavar sağlam arabanın içinden geçmez, piyade ve kaçanlar takılıp kalmaz
   let ic=0,kir=0;for(let i=0;i<6;i++){const w=kur({siper:[{taraf:0,z:-30,en:56,tur:'araba'},{taraf:1,z:34,en:50,tur:'araba'}]},{tohum:50+i,a:L.playable[i],b:L.playable[i+4]}),iz=new Map();
     for(let k=0;k<2400&&!w.over;k++){adim(.1);for(const a of w.esya)for(const m of w.men)if(m.alive&&!m.gone&&m.u.big&&!m.u.solo&&!m.u.fly&&Math.abs(m.x-a.x)<1.6&&Math.abs(m.z-a.z)<3){const q=a.id??(a.id=w.esya.indexOf(a)),y=Math.sign(m.z-a.z),e=iz.get(m);if(a.hp>0&&e&&e[0]===q&&e[1]!==y&&w.t-e[2]<.3)ic++;iz.set(m,[q,y,w.t])}}kir+=w.esya.filter(a=>a.hp<=0).length;T('araba savaşı biter',!!w.over||w.t>239)}
   T('atlı sağlam arabayı aşamaz '+ic,ic<3);console.log('  kırılan araba',kir)}},
 {ad:'gemi',secenek:{sahne:'kiyi'},mek:{gemi:[{taraf:0,kim:['a0','a2'],an:5,x:-40,ates:true},{taraf:0,an:20,x:40}]},ozel(){
   for(const t of[0,1]){const S=c.newBattle({seed:9,level:'zor',attacker:t,scene:'kiyi',sides:[{faction:'yigit',regiments:[{id:'a',unit:'yigit_kilic'},{id:'s',unit:'yigit_suvari'}]},{faction:'vampir',regiments:[{id:'b',unit:'vampir_kilic'},{id:'s2',unit:'vampir_suvari'}]}],mek:{gemi:[{taraf:t,kim:['kilic'],an:4,x:-30},{taraf:t,kim:['suvari'],an:12,x:30}]}});S.lv={...S.lv,ai:999999};
     for(const u of S.units)if(u.team!==t)kaydir(u,u.x,-c.SEY*90);const u=S.units.find(q=>q.team===t&&q.type==='kilic'),v=S.units.find(q=>q.team===t&&q.type==='suvari'),n=u.alive;
     T('deniz '+t+'. tarafın arkasında',c.SEY===(t?1:-1)&&c.height(0,c.SEY*140)<-5&&c.height(0,-c.SEY*100)>-3);T('kayıkta başlar',!!u.gem&&!!v.gem&&u.men.every(m=>m.bin)&&Math.abs(u.cz)>120||u.cx==null);
     T('kayık sayısı '+S.esya.filter(e=>e.tur==='kayik').length,S.esya.filter(e=>e.tur==='kayik').length<=24);adim(2,false);c.orderMove(u,-10,0,0,0,true);T('emir yalnız çıkış yerini kaydırır',!u.order&&u.gem.hx===-10);
     adim(5,false);const h=u.gem&&u.gem.z;T('kürek çeker',h<149);T('ikinci dalga bekler',v.gem&&!v.gem.yol);adim(8,false);T('karaya çıkar',!u.gem&&Math.abs(u.cx+10)<6);T('denizde ölen yok',u.alive===n);adim(26,false);T('ikinci dalga da çıkar',!v.gem);T('kayıkta kalan yok',!S.men.some(m=>m.bin));T('kumda düzen kurar '+(u.cz*c.SEY).toFixed(),u.cz*c.SEY<96&&u.cohesion<3);T('savaş sürer',!S.over);
     u.rout=true;u.order=null;u.routT=S.t;u.rallied=9;u.morale=0;adim(25,false);T('kaçan denize gider',u.gone||u.men.every(m=>!m.alive||m.gone||m.z*c.SEY>90))}
   const S=c.newBattle({seed:9,level:'zor',attacker:0,scene:'cayir',sides:[{faction:'yigit',regiments:[{id:'a',unit:'yigit_kilic'}]},{faction:'vampir',regiments:[{id:'b',unit:'vampir_kilic'}]}],mek:{gemi:{taraf:0}}});T('kıyı dışında çalışmaz',!c.GEM&&!S.units.some(u=>u.gem));
   c.newBattle({seed:3,level:'zor',scene:'kiyi',sides:[army('yigit',0),army('vampir',1)]});T('kayıt yoksa deniz eski yerinde',c.SEY===1&&!c.GEM)}},
 {ad:'kusatma',mek:{kusatma:{taraf:1,sur:2,kule:2}},ozel(){const tek=(k,o)=>{const S=c.newBattle({seed:9,level:'zor',attacker:0,scene:'cayir',walls:2,sides:[{faction:'yigit',regiments:[{id:'a',unit:'yigit_'+(o||'kilic')}]},{faction:'vampir',regiments:[{id:'b',unit:'vampir_kilic'},{id:'o',unit:'vampir_okcu'}]}],mek:{kusatma:{taraf:1,sur:1,...k}}});S.lv={...S.lv,ai:999999};return S};
   let S=tek({}),u=S.reds[0],e=S.blues.find(q=>q.type==='kilic'),o=S.blues.find(q=>q.type==='okcu');adim(1,false);
   T('okçu sur üstünde',o.men.every(m=>c.height(m.x,m.z)>4)&&o.ust===1);T('eski sur çarpanı yok',S.walls[0]===0&&S.walls[1]===0);
   kaydir(e,60,c.surZ(40));kaydir(u,30,c.surZ(-8));u.yaw=0;c.orderMove(u,30,c.surZ(30),0,0,true);adim(6,false);T('kapalı surdan geçilmez',u.men.every(m=>!m.alive||c.surS(m.z)<-1.4));
   let t=0;while(c.SUR.kapi.hp>0&&t++<90)adim(1,false);T('kapı baltayla kırılır '+t+' sn',t>8&&t<85);adim(30,false);T('kırık kapıdan girilir',c.surS(u.cz)>8);
   S=tek({gedik:2});adim(.1,false);T('hazır gedik',c.SUR.gedik.length===2&&c.result().kusatma.gedik===2);u=S.reds[0];const g=c.SUR.gedik[0];kaydir(u,g.x,c.surZ(-14));for(const b of S.blues)kaydir(b,-90,c.surZ(b.type==='okcu'?75:60));let ustte=0;c.orderMove(u,g.x,c.surZ(26),0,0,true);adim(30,false);T('gedikten girilir',c.surS(u.cz)>12);T('gedik şehir hizasında',c.height(g.x,c.surZ(1))<2&&c.height(g.x+3.4,c.surZ(1))>5);kaydir(u,g.x,c.surZ(3));c.orderMove(u,g.x+18,c.surZ(1),0,0,true);for(let i=0;i<150;i++){const e=u.men.map(m=>m.x);c.step();S.ev.length=0;u.men.forEach((m,j)=>{if(m.alive&&Math.abs(e[j]-g.x)<2.6&&Math.abs(m.x-g.x)>=2.6&&c.surS(m.z)>-1.5&&c.surS(m.z)<12)ustte++})}T('gedikten sur üstüne çıkılmaz '+ustte,!ustte);
   S=tek({});T('savunan kapıyı açar',c.kapiAc(1)&&c.SUR.kapi.acik&&!c.kapiAc(0));u=S.reds[0];kaydir(S.blues[0],-90,c.surZ(60));kaydir(u,0,c.surZ(-14));c.orderMove(u,0,c.surZ(26),0,0,true);adim(20,false);T('açık kapıdan düşman da girer',c.surS(u.cz)>10);
   // meydan: savunan yokken 45 saniyede düşer, tek lider düşüremez
   S=tek({gedik:1});u=S.reds[0];e=S.blues.find(q=>q.type==='kilic');kaydir(e,-95,c.surZ(20));kaydir(u,0,c.SUR.meydan.z);adim(30,false);T('meydan sayar '+c.SUR.meydan.say.toFixed(0),c.SUR.meydan.say>25);kaydir(e,0,c.SUR.meydan.z+6);const say=c.SUR.meydan.say;adim(1.5,false);T('savunan gelince sayaç durur',c.SUR.meydan.say<=say+1);
   S=tek({gedik:1});u=S.reds[0];kaydir(S.blues.find(q=>q.type==='kilic'),-95,c.surZ(20));kaydir(u,0,c.SUR.meydan.z);kaydir(S.blues.find(q=>q.type==='okcu'),-95,c.surZ(70));adim(50,false);T('meydan düşünce savunma çözülür '+c.SUR.meydan.say.toFixed(0)+' '+u.alive+' '+!!S.over,c.SUR.meydan.dustu&&!!S.over&&S.over.win);
   S=tek({},'canavar');u=S.reds[0];kaydir(S.blues.find(q=>q.type==='kilic'),-95,c.surZ(20));kaydir(u,0,c.SUR.meydan.z);adim(20,false);T('tek canavar meydanı alamaz',c.SUR.meydan.say===0);
   S=tek({kule:4});u=S.reds[0];kaydir(u,34,c.surZ(-40));kaydir(S.blues.find(q=>q.type==='okcu'),-60,c.surZ(.6));kaydir(S.blues.find(q=>q.type==='kilic'),40,c.surZ(20));const n=u.alive;adim(25,false);T('kule vurur '+(n-u.alive),n-u.alive>2);
   S=tek({sure:60});kaydir(S.reds[0],0,c.surZ(-60));adim(61,false);T('süre dolunca savunan kazanır',S.over&&!S.over.win);
   const ik=(k,f='yigit',b='kilic')=>{const S=c.newBattle({seed:9,level:'zor',attacker:0,scene:'cayir',sides:[{faction:f,regiments:[{id:'a',unit:f+'_'+b},{id:'a2',unit:f+'_mizrak'}]},{faction:'vampir',regiments:[{id:'b',unit:'vampir_kilic'}]}],mek:{kusatma:{taraf:1,sur:1,...k}}});S.lv={...S.lv,ai:999999};kaydir(S.blues.find(q=>q.uid==='vampir_kilic')||S.reds.find(q=>q.uid==='vampir_kilic')||S.units.find(q=>q.uid==='vampir_kilic'),-90,c.surZ(60));return S};
   const bul=id=>c.S.units.find(q=>q.uid===id),icer=u=>u.men.filter(m=>m.alive&&!m.gone&&!(m.tir>0)&&c.surS(m.z)>-1.5).length;
   S=ik({merdiven:2});adim(.1,false);T('merdivenler taşınır',c.SUR.mrd.length===6&&c.SUR.mer.length===0);u=bul('yigit_kilic');kaydir(u,-26,c.surZ(-16));c.orderMove(u,-26,c.surZ(24),0,0,true);adim(3,false);T('merdiven sura gitmeden dayanmaz',!c.SUR.mer.length);adim(9,false);T('merdiven sura dayanır',c.SUR.mer.length===1);adim(45,false);T('merdivenden çıkılır '+icer(u),icer(u)>.8*u.alive&&c.SUR.kapi.hp>0);T('kapı kırılmadı',c.result().kusatma.kapi===0);
   T('merdivende asılı kalan yok',!u.men.some(m=>m.alive&&m.tir>0&&m.tir>=1));
   S=ik({merdiven:0});u=bul('yigit_kilic');adim(.1,false);kaydir(u,-26,c.surZ(-16));c.orderMove(u,-26,c.surZ(24),0,0,true);const kh=c.SUR.kapi.hp;adim(25,false);T('merdivensiz çıkılmaz',icer(u)===0||c.SUR.kapi.hp<=0);
   S=ik({},'vampir','seckin');u=bul('vampir_seckin');adim(.1,false);kaydir(u,-30,c.surZ(-12));c.orderMove(u,-30,c.surZ(24),0,0,true);adim(25,false);T('Kurtadamlar merdivensiz tırmanır '+icer(u),icer(u)>.8*u.alive&&c.SUR.kapi.hp>0);
   S=ik({},'mahzen','seckin');u=bul('mahzen_seckin');adim(.1,false);kaydir(u,-30,c.surZ(-12));c.orderMove(u,-30,c.surZ(24),0,0,true);adim(40,false);T('Kümbet Nöbetçileri surun altından geçer '+icer(u),icer(u)>.8*u.alive&&c.SUR.kapi.hp>0);
   S=ik({kocbasi:1});adim(.1,false);const ko=c.SUR.koc;T('koçbaşı bir alayda',!!ko&&!!ko.u);u=ko.u;kaydir(u,0,c.surZ(-20));ko.x=0;ko.z=c.surZ(-12);c.kapiVur(c.SUR.kapi,0);c.orderMove(u,0,c.surZ(24),0,0,true);const h0=c.SUR.kapi.hp;adim(12,false);T('koçbaşı kapıyı döver',c.SUR.kapi.hp<h0-100||ko.hp<=0);
   S=ik({kocbasi:1});adim(.1,false);const k2=c.SUR.koc,sa=k2.u;k2.u.rout=true;k2.u.panic=9;adim(.2,false);T('bozulan alay koçbaşını bırakır',k2.u!==sa);const di=S.units.find(q=>q.team===0&&q!==sa&&!q.solo);kaydir(di,k2.x,k2.z);adim(1.5,false);T('başka alay koçbaşını alır',k2.u===di);
   let gec=0,tak=0;for(let i=0;i<4;i++){const w=c.newBattle({seed:90+i,level:'zor',attacker:i&1,scene:'cayir',sides:[army(L.playable[i*2],0),army(L.playable[i*2+3],1)],mek:{kusatma:{sur:1+i%3,kule:i,hendek:1,gedik:i%3,merdiven:i,kocbasi:i&1}}}),y=new Map();while(!w.over){c.step();w.ev.length=0;if(w.step%30===0&&!w.over)c.aiStep(w.t,0);for(const m of w.men){if(!m.alive||m.gone||m.u.air>0||m.u.dive){y.delete(m);continue}const d=c.surS(m.z)<-1.5,b=y.get(m);if(b!=null&&b!==d&&!m.tk&&!(Math.abs(m.x)<5.2&&(c.SUR.kapi.hp<=0||c.SUR.kapi.acik))&&!c.SUR.gedik.some(p=>Math.abs(p.x-m.x)<4.2))gec++;y.set(m,d)}}if(w.t>890)tak++}T('kapalı surdan kimse geçmez '+gec,!gec);T('kuşatma tıkanmaz '+tak,tak<2)}},
 {ad:'tepe',mek:{tepe:[{x:0,z:36,r:50,h:10},{x:-60,z:-20,r:30,h:6}]},ozel(){const tek=[{x:0,z:0,r:40,h:10}];let S=kur({tepe:tek});
   T('tepe yüksekliği',Math.abs(c.tepY(0,0)-10)<.01&&c.tepY(41,0)===0&&c.height(0,0)>8);
   const kos=(z0,z1)=>{const S=duello({tepe:tek});S.lv={...S.lv,ai:999999};const u=S.reds[0];kaydir(u,0,z0);u.yaw=z1>z0?0:Math.PI;c.orderMove(u,0,z1,u.yaw,0,true);let t=0;while(t++<1200&&Math.abs(u.cz-z1)>6){c.step();S.ev.length=0}return t/30};
   const yuk=kos(-38,-4),as=kos(-4,-38);T('yokuş yukarı yavaş '+yuk.toFixed(1)+' / '+as.toFixed(1),yuk>as*1.15);
   // eşit iki alay: tepedeki kazanır
   let w=0,ka=0,kb=0;for(let i=0;i<20;i++){const d=i&1,S=c.newBattle({seed:i*17+3,level:'zor',mek:{tepe:[{x:0,z:0,r:40,h:10}]},sides:[0,1].map(t=>({faction:'yigit',regiments:[{id:t?'b':'a',unit:'yigit_kilic'}]}))});S.lv={...S.lv,ai:999999,atk:1,mb:0,mr:0};
     const u=S.units.find(q=>q.team===d),e=S.units.find(q=>q.team!==d);kaydir(u,0,d?4:-4);kaydir(e,0,d?-34:34);u.yaw=d?Math.PI:0;c.orderAttack(e,u,true);adim(120,false);ka+=u.alive;kb+=e.alive}
   T('tepedeki alay daha az kayıp verir '+ka+'/'+kb,ka>kb);
   // sırtın arkasına ok
   S=c.newBattle({seed:4,level:'zor',mek:{tepe:tek},sides:[0,1].map(t=>({faction:'yigit',regiments:[{id:t?'b':'a',unit:'yigit_'+(t?'kilic':'okcu')}]}))});S.lv={...S.lv,ai:999999};const[o]=S.reds,[k]=S.blues;kaydir(o,0,-38);kaydir(k,0,30);k.yaw=Math.PI;const n=k.alive;c.orderAttack(o,k,false);adim(40,false);T('ok sırtı aşar '+(n-k.alive),n-k.alive>4)}},
 {ad:'irmak',mek:{irmak:{z:4,en:14,gecit:[{x:-30},{x:45,en:16}]}},ozel(){let w=kur({irmak:{z:0,gecit:[{x:0,en:20}]}});
   T('derin yer çukur',c.height(60,c.irmZ(60))<-1.2);T('geçit sığ',c.height(0,c.irmZ(0))>-.7&&c.height(0,c.irmZ(0))<-.35);T('alanın dışında da akar',c.height(-300,c.irmZ(-300))<-1);
   T('kimse suda başlamaz',w.men.every(m=>c.suDer(m.x,m.z)<.05));T('uzak geçit yerine düz geçilir',!c.suGecit(100,-20,100,20)||Math.abs(c.suGecit(100,-20,100,20)[0])<20);
   T('geçide yönlenir',Math.abs(c.suGecit(40,-20,40,20)[0])<10);T('geçitte yönlenmez',!c.suGecit(0,-20,0,20));
   w=kur({irmak:{z:-30,gecit:[{x:0}]}});T('kayık ırmakta da kimse suda başlamaz',w.men.every(m=>c.suDer(m.x,m.z)<.05));
   // her hizip karşıya geçer, uçan ve deniz halkı yavaşlamaz
   for(const f of L.playable){const S=duello({irmak:{z:0,gecit:[{x:0,en:20}]}},f);S.lv={...S.lv,ai:999999};const u=S.reds[0];u.k={...u.k};kaydir(u,40,-24);c.orderMove(u,40,24,0,0,true);let t=0,derin=0;while(t++<45*30&&!(u.cz>20&&!u.order)){c.step();S.ev.length=0;if(u.su>.85)derin++}T(f+' geçti '+(t/30).toFixed(0)+' sn',u.cz>17);T(f+' derine girmedi '+derin,derin<60)}
   let tak=0;for(let i=0;i<4;i++){const w=kur({irmak:{z:i*8-12,gecit:[{x:i*20-30}]}},{tohum:70+i,a:L.playable[i],b:L.playable[i+5]}),su=new Map();
     while(!w.over){adim(1);for(const m of w.men)if(m.alive&&!m.gone&&c.suDer(m.x,m.z)>.7&&!m.hit){const n=(su.get(m)||0)+1;su.set(m,n);if(n===40)tak++}else su.set(m,0)}}T('derinde takılan yok '+tak,tak<8)}},
];
for(const q of LISTE){if(process.argv[2]&&process.argv[2]!==q.ad)continue;const w=[0,0];let ms=0,n=0,sure=0;
  // genel denetim: iki bilgisayar, taraflar ve tohumlar değişerek
  for(let i=0;i<8;i++){const F=L.playable,S=kur(q.mek,{...q.secenek,tohum:i*31+3,a:F[i%F.length],b:F[(i*5+3)%F.length]}),N=S.men.length;const t0=process.hrtime.bigint();adim(800);ms+=Number(process.hrtime.bigint()-t0)/1e6;n+=S.step;sure+=S.t;
    T(q.ad+' biter',!!S.over);T(q.ad+' sayılar sağlam',S.men.every(m=>isFinite(m.x)&&isFinite(m.z)&&isFinite(m.hp)));const r=c.result();T(q.ad+' sonuç',r.sides.every((s,t)=>s.regiments.length===9&&s.regiments.every(g=>g.id[0]===(t?'b':'a')&&g.n>=0&&g.n<=g.n0)));w[r.winner]++}
  if(q.ozel)q.ozel();console.log(q.ad.padEnd(10),'kazanan',w.join('/'),'| ort',(sure/8).toFixed(0),'sn | adım',(ms/n).toFixed(2),'ms')}
module.exports={kur,adim,T,c};console.log(ok,'tamam',bad,'kaldı');process.exitCode=bad?1:0;
