// Bekleme hareketleri: oynuyor mu, çeşitli mi, emirle kesiliyor mu, savaşa dokunuyor mu, bütün hiziplerde derleniyor mu. node test/hareket.js [1|2|3], parçalar yan yana koşabilir
const{chromium}=require('./tarayici.js');const P=+process.argv[2]||0;let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;if(!c)console.log('KALDI',n)};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:320,height:180}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text().slice(0,400)));
await p.goto('file://'+__dirname+'/../test.html?test');
const kur=(a,b)=>p.evaluate(([A,B])=>{const S=(f,h)=>({faction:f,lord:LEG.factions[f].lord?{level:1,hp:1}:null,regiments:['kilic','mizrak','okcu','suvari','seckin','canavar'].filter(k=>LEG.units[f+'_'+k]).map((k,i)=>({id:h+i,unit:f+'_'+k}))});LegBattle.start({seed:3,level:'kolay',player:0,attacker:0,scene:'cayir',sides:[S(A,'a'),S(B,'b')]}).catch(e=>console.error(String(e)));LBT.frame(0);LBT.begin();LBT.S.lv.ai=1e9;window.t=0;for(const u of LBT.S.units)u.order=null},[a,b]);
if(!P||P===1){await kur('yigit','deniz');
const r=await p.evaluate(()=>{const S=LBT.S,B=LBT.BOS,ad=new Set(),yap=new Set(),en=[];let ayni=0;const iz=()=>S.men.map(m=>[m.x,m.z,m.yaw,m.hp,m.action,m.act].join()).join(';');
 for(let i=0;i<360;i++){LBT.frame(t+=33.4);let c={},n=0;S.men.forEach((m,j)=>{const k=B.no[j];if(m.u.type==='kilic'&&!m.u.team&&k>0){c[k]=(c[k]||0)+1;n++}if(k>0){ad.add(k);yap.add(j)}});en.push(n);const M=Math.max(0,...Object.values(c));if(i>60)ayni=Math.max(ayni,M)}
 const u=S.blues.find(u=>u.type==='kilic'),J=S.men.map((m,j)=>m.u===u?j:-1).filter(j=>j>=0),once=J.filter(j=>B.no[j]>0).length;const y=iz();for(let i=0;i<4;i++)LBT.frame(t);const donuk=y===iz();
 LBT.sel.clear();LBT.sel.add(u);u.order={type:'move',x:u.cx,z:u.cz+60*(u.team?-1:1)*1,run:false};const s=[];for(let i=0;i<8;i++){LBT.frame(t+=33.4);s.push(J.filter(j=>B.no[j]>0).length)}
 return{cesit:ad.size,yapan:yap.size,adam:S.men.length,ayni,toplam:J.length,once,s,donuk}});console.log(JSON.stringify(r));
T('çeşit',r.cesit>=18);T('12 saniyede çoğu oynadı',r.yapan>r.adam*.75);T('aynı anda aynı hareket az',r.ayni<r.toplam*.25);T('emirden önce oynayan var',r.once>10);T('emirle 0,2 saniyede kesildi',r.s[6]===0);T('hesap değişmedi',r.donuk);
await p.evaluate(()=>LBT.close({}))}
// aynı tohum, havuz açık ve kapalı: savaş birebir aynı mı
if(!P||P===2){const Z=[];for(const k of[0,1]){await kur('vampir','dev');Z.push(await p.evaluate(k=>{const S=LBT.S;S.lv.ai=30;const h=420;S.units.forEach(u=>{const q=S.units.filter(v=>v.team!==u.team)[u.id%5];u.order={type:'attack',run:true};u.target=q});while(S.step<h){if(k)LBT.frame(t+=33.4);else LBT.step();S.ev.length=0}return S.men.map(m=>[m.x,m.z,m.hp].join()).join(';')},k));await p.evaluate(()=>LBT.close({}))}
T('savaş birebir aynı',Z[0]===Z[1])}
if(!P||P===3)for(const[a,c]of[['iskelet','ejder'],['pegasus','harami'],['bogaz','derin'],['mahzen','sis']]){await kur(a,c);const g=await p.evaluate(()=>{for(const u of LBT.S.units)for(let i=0;i<3;i++){for(const v of[LBT.view,LBT.goal]){v.x=u.cx;v.z=u.cz;v.d=30}LBT.frame(t+=33.4)};const B=LBT.BOS,k={};LBT.S.men.forEach((m,j)=>{const q=m.u.uid;k[q]=k[q]||0;if(B.no[j]!==0)k[q]++});return Object.keys(k).filter(q=>!k[q])});T(a+' '+c+' hepsi havuzda: '+g,!g.length);await p.evaluate(()=>LBT.close({}))}
T('hata yok '+er.slice(0,3),!er.length);console.log(ok,'tamam',bad,'kaldı');await b.close()})();
