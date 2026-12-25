// Savaş çekirdeği: ekrandan bağımsız, sabit 30 Hz adım. Çizim iki adım arasını yumuşatır.
let _s=1;const seedRng=s=>{_s=s>>>0},rnd=()=>{_s=(_s*1664525+1013904223)>>>0;return _s/4294967296},rr=(a,b)=>a+(b-a)*rnd();
const clamp=(x,a,b)=>x<a?a:x>b?b:x,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
// Savaş alanının dışı görüntü içindir: vadi, tepeler ve nehir. Alanın içi (|x|<112, |z|<75) hiç değişmez.
let GEM=null,SEY=1,SEA=false,RIV=false,VAL=1;const RVP=[[-140,-300],[-60,-228],[0,-186],[50,-170],[95,-170],[135,-182],[185,-146],[230,-84],[275,-60],[320,-100],[380,-78],[460,-16],[620,-50]];
function rivX(z){const P=RVP;if(z<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(z<P[i][0]){const a=P[i-1],b=P[i],m=k=>{const p=P[Math.max(0,k-1)],q=P[Math.min(P.length-1,k+1)];return(q[1]-p[1])/(q[0]-p[0])},h=b[0]-a[0],t=(z-a[0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*h*m(i-1)+(3*t2-2*t3)*b[1]+(t3-t2)*h*m(i)}return P[P.length-1][1]}
let HAT=[],ENG=null; // savunma hatları ve hücre engelleri; mekanik kapalıyken boştur
// Hatta göre yer: f ileri (düşman yönü), l yan
const hatF=(h,x,z)=>(x-h.x)*h.s+(z-h.z)*h.c,hatL=(h,x,z)=>(x-h.x)*h.c-(z-h.z)*h.s,hatXZ=(h,f,l)=>[h.x+f*h.s+l*h.c,h.z+f*h.c-l*h.s];
// Irmak: alanı bir uçtan öbürüne hafif kıvrılarak keser. en yarı genişlik, g geçitler (x, L yarı en)
let IRM=null,SUG=null;
const irmZ=x=>IRM.z+3*Math.sin(x*.035+1),SU_Y=-.3;
function suDer(x,z){const d=Math.abs(z-irmZ(x));if(d>=IRM.en)return 0;let g=0;for(const q of IRM.g)g=Math.max(g,1-sst(q.L-2,q.L+3,Math.abs(x-q.x)));return(1-sst(IRM.en*.4,IRM.en,d))*(1-.58*g)}
// Tepeler: x,z merkez, r yarıçap, h yükseklik
let TEP=[];
function tepY(x,z){let y=0;for(const q of TEP){const a=((x-q.x)**2+(z-q.z)**2)/(q.r*q.r);if(a<1)y+=q.h*(1-a)*(1-a)}return y}
// Sur: alanı boydan boya keser. s derinliktir (artı: şehrin içi). Yürüme yolu -1.5..4 arası, arkası toprak rampa
let SUR=null;
const surS=z=>(z-SUR.z)*SUR.sd,surZ=s=>SUR.z+s*SUR.sd,KG=4.6,GG=2.6,ASLAN=8.6; // kapı ve gedik yarı enleri, kapı kulelerinin dış kenarı
const gedikMi=x=>{for(const p of SUR.gedik)if(Math.abs(x-p.x)<GG)return p;return null};
// Gedik: surun içinden geçen dar yarık. Tabanı moloz yığını, yalnız şehre çıkar; sur üstüne yol vermez
const molozY=(d,s)=>Math.max(0,(1.35+.22*Math.sin(d*2.1+s*1.3))*kambur((s-.5)/7.5)+.16*Math.sin(s*2.3+d*3.1)*kambur((s-1)/9));
const koridor=x=>{if(Math.abs(x)<5)return 1;const g=SUR.gedik.length&&gedikMi(x);return g?2+SUR.gedik.indexOf(g):0};
const bolme=x=>{let n=x>0?1:0;for(const p of SUR.gedik)if(x>p.x)n++;return n};
function surY(x,z){const s=surS(z);if(s<-10||s>16)return 0;const a=Math.abs(x);if(a<5)return 0;
  const g=SUR.gedik.length&&gedikMi(x);if(g&&s>=-1.5)return molozY(x-g.x,s);
  if(s<-1.5){let y=SUR.hendek&&a>8&&s<-3.5?-1.5*kambur((s+6.8)/3.3):0;if(g){const d=x-g.x,k=1-sst(GG-1.1,GG,Math.abs(d));y=y*(1-k)+molozY(d,s)*k}return y}
  return s<=4?SUR.H:SUR.H*(1-(s-4)/12)}
const kambur=v=>v>1||v<-1?0:(1-v*v)*(1-v*v);
function hatY(x,z){let y=0;for(const h of HAT){if(h.araba)continue;const f=hatF(h,x,z);if(f<-3.2||f>6.4)continue;const l=Math.abs(hatL(h,x,z));if(l>h.L)continue;y+=(.62*kambur((f-3.6)/2.7)-.72*kambur(f/3.1))*(1-sst(h.L-4,h.L,l))}return y}
function height(x,z){if(SUR){const s=Math.abs(z-SUR.z);return s>34?yer0(x,z):yer0(x,z)*sst(15,34,s)+surY(x,z)}if(!IRM)return yer0(x,z);const d=Math.abs(z-irmZ(x))-IRM.en;if(d>30)return yer0(x,z);return d<0?-1.3*suDer(x,z):yer0(x,z)*sst(0,30,d)}
function yer0(x,z){let b=1.1*Math.sin(x*.031+1)*Math.cos(z*.027)+.5*Math.sin(x*.07+z*.05);if(TEP.length)b+=tepY(x,z);if(HAT.length)b+=hatY(x,z);if(z<75&&z>-75&&x<112&&x>-112)return b;const ax=Math.abs(x);
  if(SEA){z*=SEY;if(z>75&&GEM)return b*(1-sst(80,100,z))-8*sst(80,140,z)+9*sst(112,190,ax)*(1-sst(80,120,z))}if(SEA&&z>75)return b-8*sst(88,150,z)+9*sst(112,190,ax)*(1-sst(80,120,z));
  let h=b+13*sst(75,170,z)*(VAL?.12+.88*sst(45,150,Math.abs(x+20)):1)+5*sst(-75,-115,z)+9*sst(112,190,ax);const o=sst(135,240,Math.max(ax,Math.abs(z)*(z>0?.8:1)));if(o>0)h+=o*(4.5*Math.sin(x*.021+2)*Math.cos(z*.017+.6)+2.4*Math.sin(x*.05+z*.037)+(ax>150?(ax-150)*.05:0));
  if(RIV&&(x<-112||z>92)){const d=Math.abs(x-rivX(z))*.8;if(d<44)h=-3.2+(h+3.2)*sst(12,43,d)}return h}
const DT=1/30,RED=0,BLU=1,PI=Math.PI,FX=112,FZ0=-108,FZ1=92,FLY=7.5;
const T={ // sınıf tabanı: yürüme, koşma, aralık x/z, saldırı/sn, alınan hasar çarpanı, erim, yarıçap, saf genişliği
  kilic:{walk:2.2,run:4.6,sx:1.3,sz:1.5,atk:.085,def:.8,reach:1.6,rad:.5,files:20},mizrak:{walk:2.1,run:4.2,sx:1.3,sz:1.5,atk:.058,def:.72,reach:2,rad:.5,files:20},
  okcu:{walk:2.3,run:4.8,sx:1.45,sz:1.6,atk:.028,def:1.6,reach:1.6,rad:.5,files:18},suvari:{walk:4,run:10,sx:2.1,sz:3.5,atk:.1,def:.6,reach:2.3,rad:1,files:10},
  seckin:{walk:2.2,run:4.6,sx:1.5,sz:1.7,atk:.085,def:.8,reach:1.7,rad:.5,files:16},canavar:{walk:3.4,run:8,sx:6,sz:6,atk:1,def:.62,reach:4.2,rad:2,files:1},lider:{walk:3.8,run:9,sx:4,sz:4,atk:1,def:.62,reach:3.2,rad:1.2,files:1}};
const FULL={kilic:120,mizrak:120,okcu:90,suvari:40,seckin:80,canavar:1,lider:1};
const BIG={ejder_canavar:1,pegasus_canavar:1,yigit_canavar:1,pegasus_suvari:1,pegasus_lider:1}; // uçanlar
// denge payı: yüzlerce bilgisayar savaşından ölçüldü (sim.js)
const BAL={vampir:1.109,bogaz:1.003,iskelet:.961,mahzen:.876,ejder:.85,deniz:1.053,derin:.969,pegasus:1.18,yigit:1.04,dev:1.006,sis:.959,harami:1},PACE=.85;
const RANGE=92,GC=1.6,GN=170,st0=new Int32Array(GN*GN+2),MX=6000,cell=new Int32Array(MX),who_=new Int32Array(MX),ax=new Float32Array(MX),az=new Float32Array(MX),aR=new Float32Array(MX),aT=new Uint8Array(MX),aU=new Uint8Array(MX);
// Zorluk: atk düşman isabeti, mb/mr düşman ve oyuncu moral payı, ai karar aralığı (adım), go saldırıya geçiş (sn), hurt erken saldırı eşiği, pw düşman liderin güç bekleme çarpanı
const LEVELS={kolay:{atk:.68,mb:-.06,mr:.08,ai:75,go:38,hurt:60,help:26,pw:2.2},orta:{atk:.86,mb:-.02,mr:.04,ai:45,go:24,hurt:35,help:15,pw:1.4},zor:{atk:1,mb:0,mr:0,ai:30,go:12,hurt:12,help:0,pw:1}};
let S;const LEGD=typeof LEG!=='undefined'?LEG:require('./data.js');
const ev=(k,o)=>{if(S.ev.length<200)S.ev.push({k,...o})}; // ses ve efekt için olaylar
const mounted=u=>u.big,solo=u=>u.solo,isInf=u=>!u.big&&!u.solo&&u.type!=='okcu';
const fighting=u=>u.alive>0&&!u.rout&&!u.gone;
function log(s,c){S.log.push({t:S.t,s,c});if(S.log.length>5)S.log.shift()}
function slotPos(u,i,x=u.x,z=u.z,yaw=u.yaw,files=u.files,n=u.alive){
  const k=u.k,r=Math.floor(i/files),rows=Math.ceil(n/files),inR=r===rows-1?n-r*files:files,f=i-r*files,ox=(f-(inR-1)/2)*k.sx,oz=-(r-(rows-1)/2)*k.sz,s=Math.sin(yaw),c=Math.cos(yaw);
  return[x+ox*c+oz*s,z-ox*s+oz*c]}
// Askerleri yeni düzende en yakın yerlere dağıt: önce derinlik, sonra yan sıra
function reslot(u){const a=u.men.filter(m=>m.alive),s=Math.sin(u.yaw),c=Math.cos(u.yaw);u.alive=a.length;u.dirty=0;u.slotYaw=u.yaw;
  a.forEach(m=>{m._f=m.x*s+m.z*c;m._l=m.x*c-m.z*s});a.sort((p,q)=>q._f-p._f);
  for(let r=0;r*u.files<a.length;r++){const row=a.slice(r*u.files,(r+1)*u.files).sort((p,q)=>p._l-q._l);row.forEach((m,f)=>m.slot=r*u.files+f)}}

function addUnit(team,sp,x,z,files){const side=S.spec.sides[team],D=sp.lord?{faction:side.faction,cls:'lider',n:1,...(st=>({atk:st[0],dur:st[1],spd:st[2]}))(LEGD.factions[side.faction].lord.st||[100,100,100]),name:LEGD.factions[side.faction].lord.name}:LEGD.units[sp.unit],cls=D.cls,b=T[cls],M=side.mods||{},st=sp.lord?0:sp.stars||0,yaw=team?PI:0,q=(M.speed||1)*D.spd/100;
  const n=Math.max(1,Math.min(200,Math.round(sp.n==null?D.n:sp.n))),so=cls==='canavar'||cls==='lider',big=cls==='suvari'||sp.unit==='pegasus_seckin'||sp.lord&&['pegasus','yigit'].includes(side.faction),huge=soy(side.faction)==='dev'&&!big&&!so&&cls!=='okcu',ps=so?1:FULL[cls]/D.n;
  const k={...b};if(big&&!so){Object.assign(k,{sx:2.1,sz:3.5,rad:1,reach:2.3})}if(huge){k.sx=2.2;k.sz=2.6;k.rad=.95;k.reach=2.5}k.walk*=.5+.5*q;k.run*=q;
  if(sp.lord&&!big&&side.faction!=='ejder'){k.run*=.72}
  const lv=sp.lord?1+.05*((side.lord.level||1)-1):1,A=D.atk/100*ps*(1+.08*st)*(M.atk||1)*(sp.atk||1)*lv*BAL[side.faction]*PACE,H=D.dur/100*ps*(1+.06*st)*(M.hp||1)*BAL[side.faction];
  const u={id:S.units.length,rid:sp.id,origin:team,gun:null,lure:null,feint:null,spent:false,chase:null,counter:null,bow:false,ranged:false,arc:0,wx:.01,wz:.01,swap:null,fear:null,panic:0,pressure:.01,back:-1.5,pauseT:-1.5,shockT:-99.5,wait:null,ping:null,team,fac:side.faction,uid:sp.lord?side.faction+'_lider':sp.unit,type:cls,name:D.name,nick:sp.name||null,stars:st,k,big,solo:so,huge,fly:!!BIG[sp.lord?side.faction+'_lider':sp.unit],air:0,pair:0,A,Dm:b.def/H,x,z,yaw,files:files||k.files,men:[],alive:n,n0:n,morale:1,run:false,order:null,vel:0,eng:0,flank:0,loss:0,rout:false,gone:false,rallied:0,ammo:18,target:null,forced:false,dirty:0,shotT:0,cohesion:0,kills:0,leech:0,breathT:-99,b:{atk:1,def:1,spd:1,arrow:1,tgt:0,leech:1},range:RANGE*(D.mnz||100)/100,huc:(D.huc||100)/100+1e-9,oka:100/(D.zrh||100)+1e-9,moral:((D.mor||100)-100)*.005+1e-9,cx:x+.001,cz:z+.001,pcx:x+.001,pcz:z+.001,siren:-1.5,basinc:-1.5,su:0,ty:.01,egim:.01,dty:.01,rg0:0,ust:0,yor:.01,yk:.01,gem:null,fa:.001,mrd:0,kur:.01,kulT:-1.5,canT:.01,crumble:0,sav:.01,iv:.01,vo:.01,siper:null,yer:null,gun_:false,yol:null,dive:null,lkF:null,aim:null,routT:-1.5,hold:false,vis:1.01,lo:null,kk:{walk:.1,run:.1}};
  u.sav=clamp(Math.pow(kutle(u),-.42),.3,1.35);u.iv=u.vo=0;u.hp0=cls==='canavar'?100*H:sp.lord?80*lv*(M.hp||1)*(M.lordHp||1):.5;S.units.push(u);if(sp.lord){S.lords[team]=u;u.lord=true}
  for(let i=0;i<n;i++){const[a,b_]=slotPos(u,i),mid=u.files>>1;
    const m={u,slot:i,x:a+rr(-.15,.15),z:b_+rr(-.15,.15),vx:0,vz:0,yaw,sp:0,phase:rr(0,6.28),seed:rnd(),jx:rr(-.16,.16),jz:rr(-.16,.16),dead:0,action:0,act:0,cd:rr(0,1.2),flag:!so&&!big&&n>20&&i===mid,alive:true,gone:false,hp:u.hp0,tg:null,px:.1,pz:.1,pyaw:.1,pph:.1,pact:.1,pdead:.1,flanked:.1,err:.1,swing:0,stun:.1,riseT:0,fa:.1,fh:.1,fp:.1,fr:.1,tir:.1,bin:0,binT:.1,bx:.1,tk:0,td:1,mer:null,risen:0,sw:.1,rise:.1,yh:.1,yo:.1,hv:.1,ep:.1,er:.1,epo:.1,ero:.1,eq:.1,es:.1,dus:.1,hit:false};m.yh=m.yo=m.hv=m.ep=m.er=m.epo=m.ero=m.eq=m.es=m.dus=m.fa=m.fh=m.fp=m.fr=m.tir=m.pdead=m.flanked=m.err=m.stun=m.sw=m.rise=0;
    if(sp.lord&&sp.hp!=null)m.hp*=clamp(sp.hp,.1,1);
    m.px=m.x;m.pz=m.z;m.pyaw=m.yaw;m.pph=m.phase;m.pact=0;u.men.push(m);S.men.push(m)}
  return u}
// Diziliş: piyade ortada, mızrak kanatlarda, okçu arkada, süvari uçlarda
// Senaryolar: side.dizi (hilal: kanatlar önde, sari: atlılar yanlarda, dar: derin ve dar), side.onde: hattın önüne konan sınıflar
function deploy(t){const side=S.spec.sides[t],d=t?1:-1,on=side.onde||[],put=(r,x,z,f,c)=>{let q=Math.abs(z);if(on.includes(c))q=c==='suvari'?36:32;
    if(side.dizi==='hilal')q-=15*Math.min(1,(x/85)**2);else if(side.dizi==='sari'&&c==='suvari'){q=q>40?20:q;x=Math.sign(x||1)*Math.min(100,Math.abs(x)+18)}else if(side.dizi==='dar')x*=.8;return addUnit(t,r,x,d*q,f)};const L=side.regiments.filter(r=>LEGD.units[r.unit]&&r.n!==0).slice(0,9).map(r=>({r,c:LEGD.units[r.unit].cls,D:LEGD.units[r.unit]}));
  const W=o=>{const hg=soy(side.faction)==='dev'&&(o.c==='kilic'||o.c==='mizrak'||o.c==='seckin'),bg=o.c==='suvari'||o.r.unit==='pegasus_seckin',n=o.r.n==null?o.D.n:o.r.n;const f=o.c==='canavar'?1:clamp(bg?Math.round(n/4):hg?Math.round(n/4):Math.round(n/6),4,26);o.f=f;return o.c==='canavar'?8:f*(bg?2.1:hg?2.2:T[o.c].sx)};
  const yedek=[],kayit=mekL('takviye').filter(q=>q.kim); // kim yoksa kayıt sayılmaz
 
  for(let i=L.length-1;i>=0&&kayit.length;i--){const o=L[i],q=kayit.find(k=>mekKim(k,{team:t,rid:o.r.id,type:o.c}));
    if(q){W(o);yedek.unshift({o,q});L.splice(i,1)}}
  L.forEach(o=>o.w=W(o));const inf=L.filter(o=>['kilic','mizrak','seckin'].includes(o.c)&&o.r.unit!=='pegasus_seckin'),sp=inf.filter(o=>o.c==='mizrak'),ot=inf.filter(o=>o.c!=='mizrak'),line=[];ot.forEach((o,i)=>i%2?line.push(o):line.unshift(o));sp.forEach((o,i)=>i%2?line.unshift(o):line.push(o));
  const row=(a,z)=>{const g=a.length>5?3:5,tot=a.reduce((s,o)=>s+o.w+g,-g);let x=-tot/2;for(const o of a){put(o.r,x+o.w/2,z,o.f,o.c);x+=o.w+g}return tot/2};
  let half=0;if(line.length>6){const back=line.splice(1,1).concat(line.splice(line.length-2,1));half=row(line,d*44);row(back,d*57)}else half=row(line,d*44);
  row(L.filter(o=>o.c==='okcu'),d*(line.length>6?70:61));row(L.filter(o=>o.c==='canavar'),d*(inf.length?53:46));
  L.filter(o=>o.c==='suvari'||o.r.unit==='pegasus_seckin').forEach((o,i)=>put(o.r,(i%2?-1:1)*Math.min(98,half+14+(i>>1)*24),d*49,o.f,'suvari'));
  for(const {o,q} of yedek){const u=addUnit(t,o.r,0,0,o.f);u.wait=q;u.gone=true;for(const m of u.men)m.gone=true;S.pending.push(u)}
  if(side.lord&&side.lord.hp!==0)addUnit(t,{id:'lord',lord:true,hp:side.lord.hp},L.some(o=>o.c==='canavar')?-13:0,d*(inf.length?52:46))}
// Isınma: küçük bir savaşı hızla oynatır ki tarayıcı hesabı baştan derlesin, asıl savaşta takılma olmasın
function warm(){const a=(f,q)=>({faction:f,lord:{level:1,hp:1},regiments:['kilic','mizrak','okcu','suvari','seckin','canavar'].map((k,i)=>({id:i,unit:f+'_'+k,n:k==='canavar'?1:16}))});for(const[x,y]of[['ejder','iskelet'],['dev','pegasus']]){newBattle({seed:3,level:'zor',sides:[a(x),a(y)]});for(let i=0;i<800&&!S.over;i++){step();if(i%30===0)aiStep(S.t,0)}}}
// --- Yorgunluk: koşu ve hücum çok, dövüş orta, yürüyüş az yorar; duran dinlenir. yor 0 dinç, 1 bitkin
const YOR={kosu:1/75,dovus:1/110,yuru:1/450,din:1/65,sinif:{mizrak:1.05,okcu:.85,suvari:.9,seckin:1.1,canavar:.6,lider:.4},hizip:{iskelet:.5}};
const yorKat=u=>(YOR.sinif[u.lord?'lider':u.type]||1)*Math.pow(((LEGD.units[u.uid]||{}).zrh||100)/100,.6)*(YOR.hizip[u.fac]??1);
// Ağırlık: her alayın sıradan piyadeye göre kütlesi (sınıf, zırh, soy) ve ondan çıkan savrulma payı. spec.agirlik:0 kapatır
const AGR={sinif:{okcu:.75,seckin:1.2,suvari:5,canavar:14,lider:9},dev:6,kemik:.7,g:9.8,surtunme:9,ivme:.022};
const kutle=u=>(u.big&&!u.solo?AGR.sinif.suvari:AGR.sinif[u.lord?'lider':u.type]||1)*(u.huge?AGR.dev:1)*(soy(u.fac)==='iskelet'&&!u.big&&!u.solo?AGR.kemik:1)*Math.pow(((LEGD.units[u.uid]||{}).zrh||100)/100,.6);
// Sendeleme: (x,z) yönünde gelen darbe gövdeyi eğer, hafif olan bir adım geri kaçar. g: darbenin gücü
function sars(m,x,z,g){if(!S.agr||m.tir>0||m.bin||m.u.air>.3)return;const l=Math.hypot(x,z)||1,k=g*m.u.sav,s=Math.sin(m.yaw),c=Math.cos(m.yaw);x/=l;z/=l;
  m.eq=clamp(m.eq-(x*s+z*c)*2.6*k,-4,4);m.es=clamp(m.es+(x*c-z*s)*2.6*k,-4,4);if(m.alive&&!m.u.solo){m.vx+=x*.8*k;m.vz+=z*.8*k}}
// Yerden kesilme: v yukarı hız; gerisini yer çekimi yapar
function savur(m,v){if(S.agr&&!m.u.solo&&!(m.tir>0)&&!m.bin&&m.u.air<.3)m.hv=Math.max(m.hv,Math.min(3.4,v))}
// Her adımda: uçuş, düşüş ve gövdenin yaylanması. Yalnız hiç durmayan küçük titreşim kalmasın diye sıfıra oturur
function agirStep(m,u){
  if(m.yh>0||m.hv>0){m.hv-=AGR.g*DT;m.yh+=m.hv*DT;if(m.yh<=0){const v=-m.hv;m.yh=m.hv=0;if(v>1.2)puff(m.x,m.z,rr(.8,1.4),.16,rr(.8,1.6));if(m.alive)m.eq=clamp(m.eq-v*.5,-4,4)}}
  const w=u.solo?5:u.big||u.huge?7:9.5,hf=m.alive&&!m.hit&&m.sp>.2||m.alive&&!m.hit&&u.iv<-1?clamp(-u.iv*AGR.ivme*(u.big||u.solo?.5:1)*(.75+.5*m.seed),-.1,.1):0;
  if(!hf&&!m.ep&&!m.er&&!m.eq&&!m.es)return;
  m.eq+=((hf-m.ep)*w*w-m.eq*1.25*w)*DT;m.es+=(-m.er*w*w-m.es*1.25*w)*DT;m.ep=clamp(m.ep+m.eq*DT,-.4,.4);m.er=clamp(m.er+m.es*DT,-.4,.4);
  if(!hf&&Math.abs(m.ep)+Math.abs(m.er)<.002&&Math.abs(m.eq)+Math.abs(m.es)<.02)m.ep=m.er=m.eq=m.es=0}
// Ölen gövde hızlanarak devrilir, ağır olan daha geç; yere değince bir kez hafifçe seker, sürtünmeyle durur
function devril(m,u){const agr=u.solo||u.big||u.huge;agirStep(m,u);
  if(!m.dus){m.dead=Math.min(1,m.dead+DT/((u.solo?.95:agr?.7:.5)*(.88+.24*m.seed)));if(m.dead>=1){m.dus=.01;if(agr)for(let i=u.solo?10:2;i--;)puff(m.x+rr(-1,1)*(u.solo?2.5:.8),m.z+rr(-1,1)*(u.solo?2.5:.8),rr(1,2),.22,rr(.8,1.8))}}
  else if(m.dus<1){m.dus=Math.min(1,m.dus+DT/.27);m.dead=m.dus<1?1-(agr?.022:.04)*Math.sin(PI*m.dus):1}
  m.x+=m.vx*DT;m.z+=m.vz*DT;if(m.yh<=0){const v=Math.hypot(m.vx,m.vz),q=Math.max(0,1-AGR.surtunme*DT/(v||1));m.vx*=q;m.vz*=q}}
const yorEt=u=>S.yorSuz?0:clamp((u.yor-.25)/.75,0,1),yorAd=u=>u.yor<.25?'Dinç':u.yor<.5?'Terli':u.yor<.75?'Yorgun':'Bitkin';
function yorStep(u,B){if(S.yorSuz)return;const k=u.k,kosu=u.vel>k.walk*1.25&&k.run>k.walk*1.1;if(u.yk<.02)u.yk=yorKat(u);
  const a=u.eng>.05?YOR.dovus:kosu?YOR.kosu*(u.air>.3?.6:u.ranged?.5:1):u.vel>.3?YOR.yuru:-YOR.din*(u.aim?.5:1);u.yor=clamp(u.yor+a*DT*(a>0?u.yk:1),0,1);
  const q=yorEt(u);if(q>0&&!u.rout){B.spd*=1-.2*q;B.atk*=1-.24*q;B.def*=1+.1*q;B.tgt-=.09*q}}
// --- Tepe: yüksekten vuran ağır vurur, uzağa atar, morali sağlam olur; yokuş yukarı giden yavaşlar
function tepeStep(u,B){
  if(S.step%6===u.id%6){u.ty=tepY(u.cx,u.cz);const s=Math.sin(u.yaw),c=Math.cos(u.yaw);u.egim=(tepY(u.cx+s*3,u.cz+c*3)-tepY(u.cx-s*3,u.cz-c*3))/6;
    let b=u.target&&fighting(u.target)?u.target:null,bd=1e9;if(!b)for(const e of S.units)if(e.team!==u.team&&fighting(e)){const d=(e.cx-u.cx)**2+(e.cz-u.cz)**2;if(d<bd){bd=d;b=e}}
    const y=b&&u.air<.3&&b.air<.3&&Math.hypot(b.cx-u.cx,b.cz-u.cz)<130?u.ty-tepY(b.cx,b.cz):0;u.dty+=(y-u.dty)*(Math.abs(y)<Math.abs(u.dty)&&y*u.dty>=0?.015:.4); // tırmananın yorgunluğu temasta hemen geçmez
    if(!u.gun&&(u.type==='okcu'||u.bow)){if(!u.rg0)u.rg0=u.range;u.range=u.rg0*(1+clamp(u.dty*.015,-.1,.1))}}
  if(u.air>.3)return;const q=clamp(u.dty,-8,8);if(u.eng>.05||Math.abs(q)>2){B.tgt+=q*.006;if(u.eng>.03)B.atk*=1+q*.018}
  if(u.vel>.5)B.spd*=clamp(1-u.egim*(u.egim>0?1.15:.45),.55,1.2)}
// --- Kuşatma: sur, kapı, gedik, kuleler, meydan
const KAPI_SILAH={vampir:'Kapının üstünden kaynar kan döküldü',bogaz:'Kapının üstünden kızgın kum döküldü',iskelet:'Kapının üstünden mezar tozu savruldu',mahzen:'Kapının üstünden taş mühürler düştü',ejder:'Kapının ağzından alev püskürdü',deniz:'Kapının üstünden kaynar tuzlu su döküldü',derin:'Kapının üstünden kaynar katran döküldü',pegasus:'Kapının üstünden kızgın yağ döküldü',yigit:'Kapının üstünden kaynar yağ döküldü',dev:'Kapının üstünden kaya yuvarlandı',sis:'Kapının üstünden kor döküldü'};
function surKur(q){const D=q.taraf??(S.spec.attacker===0?1:0),sd=D?1:-1,sv=clamp(Math.round(q.sur??1),1,3);
  SUR={D,sd,z:sd*8,H:[0,6.5,9,12][sv],sv,hendek:!!q.hendek,yag:!!q.yag,gedik:[],par:[],kule:[],kapi:null,meydan:{x:0,z:sd*8+sd*46,r:13,say:0},yagT:20,mer:[],mrd:[],koc:null,fac:S.spec.sides[D].faction};
  S.end={tur:'dayan',taraf:D,an:clamp(q.sure??900,60,1200),yazi:'Akşam oldu, kuşatan çekildi'};
  const ek=(tur,x,s,hp,r,o={})=>{const e={tur,team:D,x,z:surZ(s),y:0,yaw:sd>0?PI:0,hp,hp0:hp,r,h:SUR.H+1,...o};S.esya.push(e);return e};
  const k=SUR.kapi=ek('kapi',0,1,[0,420,620,820][sv],4.6,{acik:false});k.vur=g=>kapiVur(k,g.high?50:80);S.engeller.push(k);
  for(const y of[-1,1])for(let i=0;i<20;i++){const x=y*(ASLAN+4+i*8),e=ek('sur',x,1,[0,380,560,760][sv],4.2);e.vur=g=>surVur(e,g.high?70:110);SUR.par.push(e);if(Math.abs(x)<FX+4)S.engeller.push(e)}
  const n=clamp(q.kule??0,0,4);for(const x of[-48.6,48.6,-80.6,80.6].slice(0,n)){const e=ek('kule',x,1.5,1,3,{t:rr(0,2)});SUR.kule.push(e)}
  SUR.nisan={team:D,fac:SUR.fac,A:1,b:{atk:1,leech:0},bow:false,solo:false,lord:false,kills:0,leech:0,cx:0,cz:surZ(2),kuleMi:true,name:'Kule'};
  for(let i=0;i<clamp(q.gedik??0,0,2);i++){const x=(i?1:-1)*(ASLAN+4+8*(i?3:2));surVur(SUR.par.find(p=>Math.abs(p.x-x)<1),1e9,true)}}
function kapiVur(k,n){if(k.hp<=0)return;k.hp-=n;if(k.hp>0)return;k.hp=0;for(let i=0;i<12;i++)puff(k.x+rr(-4,4),k.z+rr(-2,2),rr(1.5,3),.45,2);ev('kaya',{x:k.x,z:k.z});log('Kapı kırıldı!','y')}
function surVur(e,n,sus){if(e.hp<=0)return;e.hp-=n;if(e.hp>0)return;e.hp=0;SUR.gedik.push(e);if(sus)return;
  for(let i=0;i<18;i++)puff(e.x+rr(-5,5),e.z+rr(-4,4),rr(1.8,4),.5,2.4);ev('kaya',{x:e.x,z:e.z});log('Surda gedik açıldı!','y');
  for(const m of S.men)if(m.alive&&!m.gone&&m.u.air<.3&&Math.abs(m.x-e.x)<4&&Math.abs(surS(m.z)-1)<3)hurt(m,null)}
const kapiAcik=()=>SUR.kapi.hp<=0||SUR.kapi.acik;
// Merdiven, tırmanma ve yer altı: yalnız kuşatanın yayaları
const TIRMAN=new Set(['vampir_seckin','sis_seckin']),YERALTI=new Set(['mahzen_seckin']);
const ciktan=u=>u&&u.team!==SUR.D&&!u.big&&!u.solo&&!u.huge&&!u.gun,sizar=u=>ciktan(u)&&(TIRMAN.has(u.uid)?1:YERALTI.has(u.uid)?2:0);
const bosYer=x=>{let X=(x<0?-1:1)*clamp(Math.abs(x),ASLAN+4.5,92);for(let k=0;k<3;k++)for(const p of SUR.gedik)if(Math.abs(p.x-X)<GG+4)X=p.x+(X<p.x?-1:1)*(GG+4.5);return X};
const merdAt=x=>{for(const L of SUR.mer)if(L.hp>0&&Math.abs(x-L.x)<L.L)return L;return null};
// Adam surun dibinde ya da üstünde: çıkışa (ya da inişe) başlar
function surCik(m,u,x,ic){if(ic?u.team===SUR.D||u.big||u.solo||u.huge:!ciktan(u))return false;const z=sizar(u);
  if(!ic&&z&&Math.abs(x)>ASLAN+1&&!gedikMi(x)){m.tk=z;m.tir=.01;m.td=1;return true}
  const L=merdAt(x);if(!L||L.n>=(ic?6:18))return false;L.n++;m.tk=1;m.tir=ic?.99:.01;m.td=ic?-1:1;m.mer=L;m.x=L.x+(Math.round((x-L.x)/2.2)*2.2);return true}
function tirmanStep(m,u,t){const su=m.tk===2?5.5:(TIRMAN.has(u.uid)&&!m.mer?3.2:3)*Math.pow(SUR.H/6.4,.7);m.tir+=m.td*DT/su;m.hit=false;m.tg=null;m.vx=m.vz=0;m.sp=m.tk===2?0:1.2;m.phase+=DT*6;m.yaw=(SUR.sd>0?0:PI);m.action=0;if(m.tk===2)m.z=surZ(-2+m.tir*8);else m.z+=clamp(surZ(-1.75-(m.mer?.2*SUR.H*(1-m.tir):0))-m.z,-DT*5,DT*5);
  if(m.tir>=1||m.tir<=0){m.z=surZ(m.td<0?-2.2:m.tk===2?7:-.9);m.tir=0;m.mer=null}
  m.err=0}
const tirY=m=>m.tk===2?-(surY(m.x,m.z)+Math.sin(Math.min(1,m.tir)*PI)*2.6*(m.tir<.9?1:.5)):m.tir*SUR.H;
// Taşıyan alay sur dibine varınca merdivenler kalkar; koçbaşı kapıyı döver
function merStep(t){const Y=SUR;
  for(const e of Y.mrd){const u=e.u;if(!u||e.acik||e.hp<=0)continue;if(!fighting(u)){if(!u.alive||u.gone||u.rout)e.u=null;continue}
    const s=Math.sin(u.yaw),c=Math.cos(u.yaw);e.x=u.cx+c*e.o*3;e.z=u.cz-s*e.o*3;e.yaw=u.yaw}
  for(const u of S.units){if(!u.mrd||!fighting(u)||surS(u.cz)>-1.5&&u.mrd<1)continue;
    if(S.step%6)continue;let n=0,X=0;for(const m of u.men)if(m.alive&&!m.gone&&Math.abs(m.x)>ASLAN+1&&surS(m.z)>-6&&surS(m.z)<-1.4){n++;X+=m.x}
    if(n<8){u.kur=Math.max(0,u.kur-DT*3);continue}u.kur+=DT*6;if(u.kur<3.5)continue;
    const x=bosYer(X/n);u.mrd=0;Y.mer.push({x,L:3.4,n:0,hp:1,son:t});let i=-1;for(const e of Y.mrd)if(e.u===u){e.u=null;e.acik=true;e.x=x+(i++)*2.2;e.z=surZ(-1.5);e.yaw=Y.sd>0?PI:0;e.mer=Y.mer[Y.mer.length-1]}
    log(who(u)+': merdivenler dayandı','y');ev('kaya',{x,z:surZ(-2)})}
  if(S.step%30===0)for(const L of Y.mer){if(L.hp<=0)continue;L.n=0;for(const m of S.men)if(m.tir>0&&m.alive&&m.mer===L)L.n++;
    let sav=0,sal=0;for(const m of S.men)if(m.alive&&!m.gone&&!m.tir&&Math.abs(m.x-L.x)<6&&surS(m.z)>-1.5&&surS(m.z)<4.5)m.u.team===Y.D?m.u.rout||sav++:sal++;
    if(sav>=6&&sal<3&&t>L.son+7&&rnd()<.07){L.hp=0;for(const e of Y.mrd)if(e.mer===L)e.hp=0;for(const m of S.men)if(m.mer===L&&m.tir>0){if(rnd()<.55)hurt(m,Y.nisan);m.tir=0;m.mer=null;m.z=surZ(-2.4)}log('Merdivenler devrildi!',Y.D?'r':'g');ev('kaya',{x:L.x,z:surZ(-2)})}}
  const k=Y.koc;if(k&&k.hp>0){let u=k.u;if(u&&!fighting(u))u=k.u=null;
    if(!u&&S.step%15===0&&Y.kapi.hp>0)for(const v of S.units)if(ciktan(v)&&fighting(v)&&v.eng<.05&&Math.hypot(v.cx-k.x,v.cz-k.z)<10){k.u=v;break}
    if(u){const s=surS(u.cz),d=Math.abs(u.cx)<9&&s>-15?1:0,X=d?0:u.cx,Z=d?surZ(-5.2):u.cz+Math.cos(u.yaw)*(derinlik(u)/2+2.4),q=Math.hypot(X-k.x,Z-k.z),v=Math.min(q,3.4*DT);if(q>.02&&(surS(Z)<-4.5||surS(k.z)>0)){k.x+=(X-k.x)/q*v;k.z+=(Z-k.z)/q*v}k.yaw=d?(Y.sd>0?0:PI):u.yaw;
      if(Y.kapi.hp>0&&!Y.kapi.acik&&Math.abs(k.x)<1&&surS(k.z)>-6.2){k.t-=DT;if(k.t<=0){k.t=2.4;kapiVur(Y.kapi,58);ev('kaya',{x:0,z:Y.kapi.z});for(let i=0;i<3;i++)puff(rr(-1,1),surZ(-1.6),1.2,.3,1)}}}}}
function gecitler(){const a=SUR.gedik.map(p=>({x:p.x,L:GG,g:1}));if(kapiAcik())a.push({x:0,L:KG,g:0});return a}
function kapiAc(t){const k=SUR.kapi;if(t!==SUR.D||k.hp<=0)return false;if(k.acik&&S.men.some(m=>m.alive&&!m.gone&&Math.abs(m.x)<5&&Math.abs(surS(m.z)+1)<2.5)){log('Kapı ağzı dolu, kapanmıyor','y');return false}k.acik=!k.acik;log(k.acik?'Kapı açıldı: herkes geçebilir':'Kapı kapandı','y');ev('kaya',{x:k.x,z:k.z});return true}
// Kuşatma gereci: koçbaşı en kalabalık alaya, merdivenler ötekilere
function gerecVer(q){const a=S.units.filter(u=>ciktan(u)&&isInf(u)&&!u.wait).sort((p,r)=>r.n0-p.n0||p.id-r.id),yon=SUR.sd>0?0:PI;
  if(q.kocbasi&&a.length){const u=a.shift(),e={tur:'koc',team:1-SUR.D,x:u.cx,z:u.cz+Math.cos(yon)*8,y:0,yaw:yon,hp:1,hp0:1,r:2,h:3,u,t:1};SUR.koc=e;S.esya.push(e)}
  for(const u of a.filter(u=>!sizar(u)).slice(0,clamp(q.merdiven??0,0,3))){u.mrd=1;for(const o of[-1,0,1]){const e={tur:'mrd',team:1-SUR.D,x:u.cx+o*3,z:u.cz,y:0,yaw:yon,hp:1,hp0:1,r:1,h:1,u,o,acik:false};SUR.mrd.push(e);S.esya.push(e)}}}
// Okçular sur üstünde başlar; ötekiler kapının ardında
function surDiz(){const ok=S.units.filter(u=>u.team===SUR.D&&u.type==='okcu'&&!u.wait).slice(0,4);
  ok.forEach((u,i)=>{const f=Math.ceil(u.alive/2),w=f*u.k.sx,y=i%2?1:-1;u.files=f;reslot(u);yerKoy(u,y*Math.min(FX-4-w/2,ASLAN+2+w/2+(i>>1)*(w+3)),surZ(.6),SUR.sd>0?PI:0)})
  for(const u of S.units)if(u.team===SUR.D&&surS(u.z)<22&&!ok.includes(u)||u.team!==SUR.D&&surS(u.z)>-20)yerKoy(u,u.x,surZ(u.team===SUR.D?26:-40),u.yaw);gerecVer(mekL('kusatma')[0])}
// Aralarında sur, kapı kanadı ya da kapı var mı (yakın dövüş için)
function surArada(x,z,X,Z){const a=surS(z),b=surS(Z);if((a<-1.5)!==(b<-1.5)){if(!gecitler().some(p=>Math.abs(x-p.x)<p.L+.8&&Math.abs(X-p.x)<p.L+.8))return true}
  return Math.max(a,b)>-1.5&&Math.min(a,b)<11&&koridor(x)!==koridor(X)}
// Sura göre yol: geçilecek yerin başı
function surYol(x,z,tx,tz,u){const a=surS(z),b=surS(tz),ax=Math.abs(x),ic=a>=-1.5,team=u?u.team:SUR.D,ko=ic&&a<13?koridor(x):0,tko=b>=-1.5&&b<13?koridor(tx):0;
  if(ko&&b>=-1.5&&ko!==tko){const c=ko>1?SUR.gedik[ko-2].x:0,l=ko>1?GG-1:3.5;return[clamp(x,c-l,c+l),surZ(16)]}
  if(ic===b>=-1.5){if(!ic||a>13&&b>13)return null;
    if(ko&&ko===tko)return null;if(a<=13&&!ko&&tko)return[tko>1?x:Math.sign(x)*ASLAN,surZ(17)];const ay=bolme(x)!==bolme(tx);
    return (ay||tko)&&Math.min(a,b)<13?a<13?[x,surZ(17)]:Math.abs(tx-x)>(tko>1?1.2:6)&&a<17.5?[tx,surZ(18)]:null:null}
  let g=null,bd=1e9;for(const p of gecitler()){const d=Math.abs(x-p.x)+Math.abs(tx-p.x)+(p.g?6:0);if(d<bd){bd=d;g=p}}
  if(ciktan(u)&&(SUR.mer.length||u.mrd||sizar(u))){let m=null;for(const L of SUR.mer)if(L.hp>0){const d=Math.abs(x-L.x)+Math.abs(tx-L.x)+14+L.n*1.5;if(d<bd){bd=d;m=L}}
    if(!ic&&!m&&(sizar(u)||u.mrd)&&bd>30){const X=bosYer(tx);return[Math.abs(x-X)<12?bosYer(x):X,surZ(sizar(u)?-1.2:-1.9)]}
    if(m){const X=clamp(x,m.x-2.6,m.x+2.6);return Math.abs(x-m.x)<m.L-.3?[X,surZ(ic?-4:0)]:[X,surZ(ic?clamp(a,0,3):a>-4.4?-5:-4)]}}
  if(!g)return ic?[clamp(x,-14,14),surZ(18)]:team===SUR.D?[clamp(x,-4,4),surZ(-4)]:[clamp(x,-3.8,3.8),surZ(-1.9)];
  const d=Math.abs(x-g.x),X=clamp(x,g.x-g.L+1.2,g.x+g.L-1.2);
  if(!ic)return d<g.L-.5?[X,surZ(16)]:[X,surZ(a>-9?-10:-9)];
  return d<g.L-.3?[X,surZ(g.g?-9:-7)]:a>13?[X,surZ(15)]:[x,surZ(17)]}
function surYuru(m,u,mo,so){const s0=surS(m.z),ax=Math.abs(m.x);let c=99;
  if(s0>-6&&s0<8&&SUR.gedik.length&&gedikMi(m.x))c=mo||so?2.2:1.5;else if(s0>-10&&s0<-1){if(SUR.hendek&&ax>7&&s0<-3.5)c=mo||so?2.6:1.3}
  if(c<99){const v=Math.hypot(m.vx,m.vz);if(v>c){m.vx*=c/v;m.vz*=c/v}}
  let x=m.x+m.vx*DT,z=m.z+m.vz*DT;const s1=surS(z);
  if(s1>-1.5&&s1<13&&s0<13&&((Math.abs(x)<5)!==(ax<5)||Math.abs(x)<ASLAN&&ax>=ASLAN))x=m.x; // kapı kulelerinin yan yüzü
  if(SUR.gedik.length&&s1>-1.5&&s1<14&&s0<14&&koridor(x)!==koridor(m.x))x=m.x; // gediğin yan yüzü: sur üstüne geçilmez
  if((s0<-1.5)!==(s1<-1.5)){const g=Math.abs(x)<4.8?kapiAcik():!!gedikMi(x);if(!g&&surCik(m,u,x,s0>=-1.5))return;if(!g)z=surZ(s0<-1.5?Math.min(s0,-1.55):Math.max(s0,-1.45))}
  if(s0>=13&&s1<13&&Math.abs(x)>=5&&Math.abs(x)<ASLAN)z=m.z;
  m.x=x;m.z=z;
  // kapıya yüklenen: kuşatanın yaya askeri ve canavarı
  const k=SUR.kapi;if(u.team!==SUR.D&&!u.rout&&k.hp>0&&!k.acik&&ax<5.4&&s0<-1.4&&s0>(so?-5:-3.4)&&!m.tg&&u.type!=='okcu'){kapiVur(k,DT*(so?20:u.huge?4:mo?.4:1));m.hit=true;if(rnd()<.5*DT)spark(m.x,1.4,m.z)}}
function surStep(t){const Y=SUR,k=Y.kapi,D=Y.D;if(Y.mrd.length||Y.koc)merStep(t);
  if(S.step%10===0){ // meydan sayacı: yalnız kuşatan varken işler, savunan gelince durur
    const M=Y.meydan;let sal=0,sav=0;for(const m of S.men)if(m.alive&&!m.gone&&!m.u.rout&&m.u.air<.3&&(m.x-M.x)**2+(m.z-M.z)**2<(M.r+3)**2)m.u.team===D?sav+=m.u.solo?12:1:m.u.solo||(sal+=1);
    M.sal=sal;M.sav=sav;if(sal>=15&&sav<8){if(!M.say)log(D?'Meydan elimizde, tut!':'Meydan düşüyor!',D?'g':'r');M.say+=DT*10}else if(sal<15)M.say=Math.max(0,M.say-DT*20);
    if(M.say>=45&&!M.dustu){M.dustu=true;log('Meydan düştü, savunma çözüldü!',D?'g':'r');for(const u of S.units)if(u.team===D&&fighting(u)){u.morale=0;startRout(u)}}
    // duvardakiler ve meydandakiler sağlam durur
    for(const u of S.units){u.ust=u.air<.3&&surS(u.cz)>-1.5&&surS(u.cz)<5&&Math.abs(u.cx)>5?1:0}}
  // kuleler: yakınında savunan varken atar
  for(const e of Y.kule){e.t-=DT;if(e.t>0)continue;e.t=1.7;if(!S.units.some(u=>u.team===D&&fighting(u)&&!u.solo&&Math.abs(u.cx-e.x)<36&&surS(u.cz)<30))continue;
    let b=null,bd=78;for(const u of S.units)if(u.team!==D&&fighting(u)){const d=Math.hypot(u.cx-e.x,u.cz-e.z)-(u.air>.3?25:0);if(d<bd){bd=d;b=u}}
    if(!b)continue;const y0=Y.H+7;for(let i=0;i<3;i++){const o=b.men[rnd()*b.men.length|0];if(!o.alive||o.gone)continue;const d=Math.hypot(o.x-e.x,o.z-e.z),T=clamp(d/40,.6,2),tx=o.x+o.vx*T*.8+rr(-1.4,1.4),tz=o.z+o.vz*T*.8+rr(-1.4,1.4),y1=height(tx,tz)+.8+b.air*FLY;S.arrows.push({x:e.x,y:y0,z:surZ(-2),vx:(tx-e.x)/T,vz:(tz-surZ(-2))/T,vy:(y1-y0)/T+4.9*T,fire:Y.fac==='ejder',u:Y.nisan,t:0})}}
  // kapının kendi silahı
  if(k.hp>0&&t>Y.yagT){const l=S.men.filter(m=>m.alive&&!m.gone&&m.u.team!==D&&m.u.air<.3&&Math.abs(m.x)<6&&surS(m.z)<-1&&surS(m.z)>-7);
    if(l.length>=6||l.some(m=>m.u.solo)){Y.yagT=t+(Y.yag?9:15);if(Y.koc&&Y.koc.hp>0&&Math.abs(Y.koc.x)<4&&surS(Y.koc.z)>-9&&rnd()<(Y.yag?.3:.15)){Y.koc.hp=0;Y.koc.u=null;log('Koçbaşı tutuştu!',D?'r':'g')}let c=Y.yag?9:4;for(const m of l){if(m.u.solo){for(let i=0;i<(Y.yag?9:5);i++)if(m.alive)hurt(m,Y.nisan)}else if(c-->0)hurt(m,Y.nisan);m.u.morale-=.06/Math.max(1,l.length)}
      for(let i=0;i<14;i++)flame(rr(-4,4),Y.H*.9,surZ(-2),rr(-1,1),-Y.sd*rr(1,3),1.3);ev('alev',{u:l[0].u});log(KAPI_SILAH[Y.fac]||'Kapının üstünden kaynar yağ döküldü',D?'r':'g')}}}
// --- Çıkarma: askerler kayıkla gelir, sığ suda iner. Yalnız kıyı sahnesinde; kuşatmayla birlikte olmaz
const DENIZ_Y=-3.2,KIYIZ=108.5,KAYZ=114;
function gemKur(){const q=mekL('gemi');if(!q.length||!SEA||SUR)return;const L=q[0].taraf??S.spec.attacker??1;GEM={L,kay:[],gemi:[],atT:9,son:-99,ates:q.some(o=>o.ates)};SEY=L?1:-1}
const suKiyi=(x,z)=>z*SEY>98?clamp((DENIZ_Y+.35-height(x,z))/1.1,0,1):0;
function gemDiz(){const L=GEM.L,list=mekL('gemi'),bin=S.units.filter(u=>u.team===L&&!u.wait&&!u.fly&&!u.gun),N=Math.max(1,bin.length),pay=Math.max(1,Math.min(4,Math.floor(24/N)));let kalan=24;
  SUG=new Float32Array(GN*GN);for(let Z=0;Z<GN;Z++)for(let X=0;X<GN;X++)SUG[X+GN*Z]=suKiyi((X+.5-GN/2)*GC,(Z+.5-GN/2)*GC);
  const alindi=new Set();for(const q of list){const us=bin.filter(u=>!alindi.has(u)&&(!q.kim||mekKim({kim:q.kim},u)||u.lord&&q.kim.includes('lord'))).sort((a,b)=>a.x-b.x);if(!us.length)continue;
    const say=us.map(u=>{const b=Math.max(1,Math.min(kalan-(N-alindi.size-1),pay,Math.ceil(u.alive/14)));kalan-=b;alindi.add(u);return b}),en=say.map(b=>b*6+4),top=en.reduce((a,b)=>a+b,0),k=Math.min(1,186/top);let x=clamp(q.x??0,-95+top*k/2,95-top*k/2)-top*k/2;
    us.forEach((u,i)=>{const w=en[i]*k,an=Math.max(0,q.an??5);u.gem={x:x+w/2,z:150+Math.min(26,Math.max(0,an-5)*.6),an,yol:false,kay:[],yer:[]};x+=w;const mo=mounted(u),kol=u.solo?1:u.huge?2:mo?3:4,adet=Math.ceil(u.alive/say[i]),sira=Math.ceil(adet/kol),ara=Math.min(mo?2.6:u.huge?2:1.15,10/Math.max(1,sira));
      for(let j=0;j<say[i];j++){const e={tur:'kayik',team:L,x:0,z:0,px:0,pz:0,y:0,yaw:L?PI:0,hp:1,hp0:1,r:2,h:2,su:1,o:(j-(say[i]-1)/2)*6*k,ph:rnd()*6};u.gem.kay.push(e);GEM.kay.push(e);S.esya.push(e)}
      u.men.forEach((m,n)=>{const b=Math.floor(n/adet),r=n-b*adet;u.gem.yer.push([b,u.solo?0:(r%kol-(kol-1)/2)*(2.9/Math.max(1,kol-1)),((sira-1)/2-Math.floor(r/kol))*ara,r]);m.bin=1});kayikSur(u,0);u.x=u.cx=u.pcx=u.gem.x;u.z=u.cz=u.pcz=SEY*u.gem.z;for(const m of u.men){m.px=m.x;m.pz=m.z;m.yaw=m.pyaw=L?PI:0}for(const e of u.gem.kay){e.px=e.x;e.pz=e.z}})}
  for(const u of S.units)if(u.team!==L&&!u.wait&&S.spec.sides[u.team].bekle==null)yerKoy(u,u.x,u.z+SEY*34,u.yaw);else if(u.team===L&&!u.wait&&!u.gem)yerKoy(u,u.x,SEY*(u.gun?84:90),u.yaw);
  for(const x of[-72,6,84]){const e={tur:'gemi',team:L,x,z:SEY*(188+Math.abs(x)*.2),y:0,yaw:PI/2+(x>0?.25:-.2),hp:1,hp0:1,r:6,h:9,su:1,ph:x};GEM.gemi.push(e);S.esya.push(e)}
  GEM.nisan={team:L,fac:S.spec.sides[L].faction,A:1,b:{atk:1,leech:0},bow:false,solo:false,lord:false,kills:0,leech:0,cx:0,cz:SEY*180,kuleMi:true,name:'Gemiler'}}
function kayikSur(u,d){const g=u.gem;g.z=Math.max(KAYZ,g.z-d);const w=S.t;for(const e of g.kay){e.px=e.x;e.pz=e.z;e.x=g.x+e.o;e.z=SEY*(g.z+Math.sin(e.ph)*1.2)}
  u.men.forEach((m,i)=>{if(!m.bin)return;const[b,a,c]=g.yer[i],e=g.kay[b];m.x=e.x+a;m.z=e.z-SEY*c;m.vx=m.vz=m.sp=0})}
// Kayıkta: emir yalnız karaya çıkılacak yeri kaydırır. Varınca askerler sırayla atlar
function gemStep(t){const L=GEM.L;let kara=false,yolda=false;for(const u of S.units)if(u.team===L&&fighting(u))u.gem?yolda=yolda||u.gem.yol:kara=true;
  for(const u of S.units){const g=u.gem;if(!g)continue;if(!u.alive){u.gem=null;continue}
    if(!g.yol&&(t>=g.an||!kara&&!yolda&&t>8)){g.yol=yolda=true;if(u.team===0||t>12)log(who(u)+' kıyıya kürek çekiyor',u.team?'r':'g')}
    if(g.hx!=null){const q=clamp(g.hx-g.x,-5*DT,5*DT);g.x+=q;if(Math.abs(g.hx-g.x)<.05)g.hx=null}
    kayikSur(u,g.yol?4.4*DT:0);
    if(g.z<=KAYZ){u.gem=null;GEM.son=t;let say=0;u.men.forEach((m,i)=>{if(!m.alive)return;const[b,a,c,r]=g.yer[i];m.binT=t+.3+r*(mounted(u)||u.huge?.22:.09);m.bx=g.kay[b].x+a;say++});for(const e of g.kay){e.px=e.x;e.pz=e.z}
      u.x=u.cx=g.x;u.z=u.cz=SEY*KIYIZ;u.yaw=u.team?PI:0;u.order=null;orderMove(u,g.x,SEY*88,u.team?PI:0,0,true);ev('takviye',{x:g.x,z:SEY*100});log(who(u)+' karaya çıkıyor',u.team?'r':'g')}}
  if(GEM.ates&&t>GEM.atT&&yolda){GEM.atT=t+4.5;const f=S.units.filter(u=>u.team!==L&&fighting(u)&&u.air<.3&&u.cz*SEY>30);if(f.length){const e=f[rnd()*f.length|0],s=GEM.gemi[rnd()*3|0],tx=e.cx+rr(-13,13),tz=Math.max(-100,Math.min(96,(e.cz+rr(-13,13))*SEY))*SEY,x=s.x,z=s.z,y=2,len=Math.hypot(tx-x,tz-z);
    S.gulleler.push({u:GEM.nisan,high:true,x,y,z,px:x,py:y,pz:z,x0:x,y0:y,z0:z,tx,tz,ty:height(tx,tz)+.25,len,travel:0,speed:46,rise:len*.2,hit:new Set(),kork:null,left:4});ev('topAt',{x,z})}}}
function binStep(m,u,t){if(u.gem||t<m.binT){m.sp=m.vx=m.vz=0;m.hit=false;m.tg=null;m.err=0;return}m.bin=0;m.x=m.bx;m.z=SEY*(KIYIZ+rr(-.8,.8))}
// Bilgisayar: çıkan taraf köprübaşı tutar, savunan kayıkların gittiği yere koşar
function gemAi(side,t,me,en){const L=GEM.L,bin=S.units.filter(u=>u.gem&&fighting(u));if(!bin.length)return false;const kara=me.filter(u=>fighting(u)&&!u.gem&&!u.feint&&!u.counter),dus=en.filter(u=>fighting(u)&&!u.gem),yon=(side===L?-SEY:SEY)>0?0:PI,nere=(u,f)=>{let b=null,bd=1e9;for(const e of f){const d=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(d<bd){bd=d;b=e}}return[b,bd]};
  if(side===L){for(const u of kara){const[e,d]=nere(u,dus);if(u.eng>.05)continue;if(e&&d<(mounted(u)?34:24)&&!u.ranged){if(u.target!==e)orderAttack(u,e)}else if(u.fly){if(u.order)halt(u)}else if(!u.order&&u.cz*SEY>92)orderMove(u,u.cx,SEY*88,yon,0,true)}return true}
  if(S.spec.sides[side].bekle!=null||HAT.some(h=>h.taraf===side))return false; // siperdeki ya da bekleyen savunan yerinde kalır
  const hedef=bin.filter(u=>u.gem.yol).sort((a,b)=>a.gem.z-b.gem.z);if(!hedef.length)hedef.push(...bin.sort((a,b)=>a.gem.an-b.gem.an).slice(0,3));let n=0,o=0;
  for(const u of kara){const[e,d]=nere(u,dus);if(u.eng>.05&&u.type!=='okcu')continue;const ok=u.type==='okcu'||u.ranged||u.gun;
    if(e&&d<(ok?0:mounted(u)?60:42)){if(u.target!==e)orderAttack(u,e);continue}if(u.gun)continue;
    const h=hedef[(ok?o++:n++)%hedef.length],z=SEY*(ok?66:mounted(u)?64:isInf(u)?89:80),x=clamp((h.gem.hx??h.gem.x)+(ok?0:((u.id%3)-1)*4),-95,95);if(Math.hypot(u.x-x,u.z-z)>7&&(!u.order||u.order.type!=='move'||Math.hypot(u.order.x-x,u.order.z-z)>9))orderMove(u,x,z,yon,0,Math.abs(u.cz-z)>12)}
  const l=S.lords[side];if(l&&fighting(l)&&!l.dive&&dus.length)aiPower(side,l,dus,me,kara.some(u=>u.eng>.06));return true}
// --- Irmak
function irmKur(){const q=mekL('irmak')[0],g=q.gecit||[{x:0}];
  IRM={z:q.z??0,en:clamp(q.en??14,8,30)/2,g:g.slice(0,4).map(a=>({x:clamp(a.x??0,-95,95),L:clamp(a.en??20,10,60)/2}))};
  SUG=new Float32Array(GN*GN);for(let Z=0;Z<GN;Z++)for(let X=0;X<GN;X++)SUG[X+GN*Z]=suDer((X+.5-GN/2)*GC,(Z+.5-GN/2)*GC)}
// Kimse savaşa suyun içinde başlamaz
function kiyiDiz(){for(const u of S.units){const d=u.team?1:-1,b=derinlik(u)/2+IRM.en+3,f=(u.z-irmZ(u.x))*d;if(f<b)yerKoy(u,u.x,clamp(irmZ(u.x)+d*b,FZ0+4,FZ1-4),u.yaw)}}
const suEt=u=>!u.fly&&soy(u.fac)!=='deniz',suda=(x,z)=>SUG[gx(x)+GN*gx(z)];
// Yol derin suyu kesiyorsa en yakın geçidin başı; geçit çok uzaksa boş döner ve düz geçilir
function suGecit(x,z,tx,tz){if(!IRM)return null;const a=z-irmZ(x),b=tz-irmZ(tx);if(a*b>=0)return null;
  const x0=x+(tx-x)*a/(a-b),W=IRM.en;let g=null,bd=1e9;for(const q of IRM.g){const d=Math.abs(x-q.x)+Math.abs(tx-q.x);if(d<bd){bd=d;g=q}}
  if(!g||bd-Math.abs(x-tx)>120)return null;const d=Math.abs(x-g.x),y=a<0?-1:1;
  if(d>g.L-1){if(Math.abs(a)<W)return null;const X=clamp(x,g.x-g.L+3,g.x+g.L-3);return[X,irmZ(X)+y*Math.min(W+5,Math.max(W+1,Math.abs(a)))]}
  return Math.abs(x0-g.x)<g.L-1?null:[x,irmZ(x)-y*(W+4)]}
const yolBul=(x,z,X,Z,t)=>SUR?surYol(x,z,X,Z,t):suGecit(x,z,X,Z);
function suYuru(m,mo,so){const s=suda(m.x,m.z);if(s<.12)return;const a=mo||so?4.4:3,c=s<.5?a:a+((mo||so?1.4:.95)-a)*(s-.5)*2,v=Math.hypot(m.vx,m.vz);if(v>c){m.vx*=c/v;m.vz*=c/v}
  if(v>.7&&rnd()<(mo||so?3.2:1.1)*DT&&S.parts.length<1000)for(let i=0;i<2;i++)S.parts.push({k:0,x:m.x+rr(-.4,.4),y:(IRM?SU_Y:DENIZ_Y)+.1,z:m.z+rr(-.4,.4),vx:rr(-.8,.8),vy:rr(.8,1.8),vz:rr(-.8,.8),s:rr(.3,.7),a:.5,life:.5,t:0,c:[.86,.93,.95]})}
// --- Siper ve araba duvarı
function hatKur(){
  HAT=mekL('siper').slice(0,6).map(q=>{const taraf=q.taraf??0,yaw=q.yaw??(taraf?PI:0);
    return{taraf,araba:q.tur==='araba',x:q.x??0,z:q.z??(taraf?36:-36),yaw,s:Math.sin(yaw),c:Math.cos(yaw),L:clamp(q.en??50,8,60)/2,ar:[]}});
  ENG=new Uint8Array(GN*GN); // 1 hendek, 2 araba, 3 arabalar arası
  for(const h of HAT){
    if(h.araba){const n=Math.max(1,Math.floor(h.L*2/5.2));
      for(let i=0;i<n;i++){const l=(i-(n-1)/2)*5.2,[x,z]=hatXZ(h,0,l),a={h,tur:'araba',team:h.taraf,x,z,l,yaw:h.yaw+rr(-.05,.05),hp:220,hp0:220,r:1.9,h_:0};
        a.vur=g=>arabaVur(a,g.high?80:115);h.ar.push(a);S.esya.push(a);S.engeller.push(a)}
      h.L=n*2.6}
    hatHucre(h)}}
function hatHucre(h){const R=h.L+7;
  for(let Z=gx(h.z-R);Z<=gx(h.z+R);Z++)for(let X=gx(h.x-R);X<=gx(h.x+R);X++){
    const x=(X+.5-GN/2)*GC,z=(Z+.5-GN/2)*GC,f=hatF(h,x,z),l=hatL(h,x,z);if(Math.abs(l)>h.L)continue;
    if(h.araba){if(Math.abs(f)>1.2)continue;const a=h.ar.reduce((p,q)=>Math.abs(q.l-l)<Math.abs(p.l-l)?q:p);
      ENG[X+GN*Z]=a.hp<=0?0:Math.abs(a.l-l)<=1.7?2:3}
    else if(f>-1.6&&f<5)ENG[X+GN*Z]=1}}
function arabaVur(a,n){if(a.hp<=0)return;a.hp-=n;if(a.hp>0)return;a.hp=0;hatHucre(a.h);
  for(let i=0;i<7;i++)puff(a.x+rr(-2,2),a.z+rr(-1.5,1.5),rr(1.2,2.4),.4,1.6);ev('kaya',{x:a.x,z:a.z});log('Araba duvarında gedik açıldı',a.h.taraf?'g':'r')}
const derinlik=(u,files=u.files)=>(Math.ceil(u.alive/files)-1)*u.k.sz;
// Alayın kendi hattı: verilen yer hattın hemen çevresindeyse
function hatBul(u,x,z){for(const h of HAT){if(h.taraf!==u.team||Math.abs(hatL(h,x,z))>h.L)continue;const f=hatF(h,x,z);if(f<7&&f>-13)return h}return null}
function hatYeri(h,u,x,z,files){const w=Math.min(files||u.files,u.alive)*u.k.sx/2,l=hatL(h,x,z),s=Math.max(0,h.L-w);
  const [a,b]=hatXZ(h,-derinlik(u,files||u.files)/2+(h.araba?-1.9:.9),clamp(l,-s,s));return[a,b,h.yaw]}
function yerKoy(u,x,z,yaw){u.x=u.cx=u.pcx=x;u.z=u.cz=u.pcz=z;u.yaw=u.slotYaw=yaw;for(const m of u.men){const[a,b]=slotPos(u,m.slot);m.x=m.px=a;m.z=m.pz=b;m.yaw=m.pyaw=yaw}}
// Savunanın piyadesi savaşa hattın arkasında başlar; araba duvarında topçu ortaya, arabaların dibine girer
function hatDiz(){
  const en=u=>u.gun_?18:Math.min(u.files,u.alive)*u.k.sx,topcu=u=>u.type==='okcu'&&mekL('top').some(q=>mekKim(q,u));
  const bos=S.units.filter(u=>!u.wait&&(isInf(u)||topcu(u)&&HAT.some(h=>h.araba&&h.taraf===u.team)));
  for(const u of bos)u.gun_=!isInf(u);
  for(const h of HAT){
    const yakin=u=>Math.abs(hatF(h,u.x,u.z))<18&&Math.abs(hatL(h,u.x,u.z))<h.L+(h.araba?14:4),yan=Math.abs(h.x)>20&&h.araba;
    const a=bos.filter(u=>u.team===h.taraf&&!u.yer&&(u.gun_?h.araba&&!yan:yan?h.L*2.2>en(u):yakin(u))).sort((p,q)=>(p.gun_?0:1)-(q.gun_?0:1)||Math.abs(hatL(h,p.x,p.z))-Math.abs(hatL(h,q.x,q.z)));
    let top=0;const al=a.filter(u=>top+en(u)<h.L*2.15?(top+=en(u),1):0),sol=[],sag=[],orta=al.filter(u=>u.gun_);
    al.filter(u=>!u.gun_).sort((p,q)=>hatL(h,p.x,p.z)-hatL(h,q.x,q.z)).forEach((u,i,r)=>(i<r.length/2?sol:sag).push(u));
    let l=-top/2;for(const u of[...sol,...orta,...sag]){const w=en(u),[x,z]=hatXZ(h,0,l+w/2),y=hatYeri(h,u,x,z);l+=w;
      u.yer=u.gun_?[...hatXZ(h,-5.5,hatL(h,x,z)),h.yaw]:y;yerKoy(u,...u.yer)}}
  for(const u of S.units)ortu(u)}
function ortu(u){u.siper=null;if(u.big||u.solo||!fighting(u))return;const d=derinlik(u)/2;
  for(const h of HAT){if(h.taraf!==u.team&&h.araba)continue;const f=hatF(h,u.cx,u.cz);if(Math.abs(hatL(h,u.cx,u.cz))<h.L+2&&f<2.5&&f>-d-(h.araba?u.type==='okcu'?26:7:5)){u.siper=h;return}}}
// Önden gelen vuruş mu (vx,vz: vuruşun gidiş yönü)
const onden=(h,vx,vz)=>vx*h.s+vz*h.c<-.45*Math.hypot(vx,vz);
// Süvari ve canavar araba duvarını dolanır: yolu kesiliyorsa en yakın uç ya da gedik
const kapali=(h,X,Z)=>HAT.some(o=>o!==h&&o.araba&&Math.abs(hatF(o,X,Z))<5&&Math.abs(hatL(o,X,Z))<o.L+3);
function gecit(x,z,tx,tz){
  for(const h of HAT){if(!h.araba)continue;const a=hatF(h,x,z),b=hatF(h,tx,tz);if(a*b>=0)continue;
    const la=hatL(h,x,z),lb=hatL(h,tx,tz),l0=la+(lb-la)*a/(a-b);if(Math.abs(l0)>h.L+2.5)continue;
    let g=null,bd=1e9;for(const q of [-h.L-6,h.L+6,...h.ar.filter(q=>q.hp<=0).map(q=>q.l)]){
      const[X,Z]=hatXZ(h,0,q);if(Math.abs(X)>FX-4||kapali(h,X,Z))continue;const d=Math.abs(la-q)+Math.abs(lb-q);if(d<bd){bd=d;g=q}}
    if(g==null){ // köşeleri komşu duvarla kapalı ordugâh: açık kalan en yakın uçtan dolan
      let p=null;bd=1e9;for(const o of HAT)if(o!==h&&o.araba&&o.taraf===h.taraf)for(const q of[-o.L-6,o.L+6]){const w=hatXZ(o,0,q);if(kapali(o,...w)||Math.abs(w[0])>FX-4)continue;const d=Math.hypot(w[0]-x,w[1]-z)+Math.hypot(w[0]-tx,w[1]-tz);if(d<bd){bd=d;p=w}}
      if(p)return p;continue}
    const yan=a<0?-1:1;
    return Math.abs(la-g)>2.2?hatXZ(h,yan*Math.max(4,Math.min(9,Math.abs(a))),g):hatXZ(h,-yan*7,g)}
  return null}
// Engelli alanda adım: hendekte yavaşlar, arabadan geçemez, arabaya yüklenen düşman onu kırar
function yuru(m,u,mo){
  const so=u.solo,g=ENG[gx(m.x)+GN*gx(m.z)];
  if(g===1||g===3){const c=g===1?mo||so?3.2:u.huge?2:1.35:.9,v=Math.hypot(m.vx,m.vz);if(v>c){m.vx*=c/v;m.vz*=c/v}}
  const yasak=(x,z)=>{const e=ENG[gx(x)+GN*gx(z)];return e===2||e===3&&(mo||so)};
  // emirsiz savunan siperini bırakıp ileri atılmaz
  const h=u.siper;if(h&&!u.order&&h.taraf===u.team){const f=hatF(h,m.x,m.z)-(h.araba?-1.4:.9),v=m.vx*h.s+m.vz*h.c;if(f>0&&v>-1){const q=v+Math.min(1.5,f*2);m.vx-=q*h.s;m.vz-=q*h.c}}
  const x=m.x+m.vx*DT,z=m.z+m.vz*DT;
  if(!yasak(x,z)){m.x=x;m.z=z;return}
  if(yasak(m.x,m.z)){for(const h of HAT)if(h.araba){const f=hatF(h,m.x,m.z);if(Math.abs(f)<2.6&&Math.abs(hatL(h,m.x,m.z))<h.L+1){const q=(f<0?-4:4)*DT;m.x+=q*h.s;m.z+=q*h.c;return}}m.x=x;m.z=z;return} // itilip içine düşen dışarı çıkar
  let a=null,bd=16;for(const h of HAT)for(const q of h.ar)if(q.hp>0){const d=(q.x-m.x)**2+(q.z-m.z)**2;if(d<bd){bd=d;a=q}}
  if(!yasak(x,m.z))m.x=x;else if(!yasak(m.x,z))m.z=z;
  if(!a)return;
  if(u.team!==a.h.taraf&&!u.rout&&(so||!m.tg)){arabaVur(a,DT*(so?40:u.huge?7:mo?.5:1.3));m.hit=true;if(rnd()<.6*DT)spark(a.x,height(a.x,a.z)+1,a.z)}
  if(!mo&&!so){const l=hatL(a.h,m.x,m.z)-a.l,q=(l<0?-1:1)*1.5*DT,X=m.x+q*a.h.c,Z=m.z-q*a.h.s;if(!yasak(X,Z)){m.x=X;m.z=Z}}}
function newBattle(spec){seedRng(spec.seed||7);SEA=spec.scene==='kiyi';GEM=null;SEY=1;SUR=null;VAL=spec.walls?0:1;{const pl=spec.place||{},sc=spec.scene;RIV=!SEA&&!spec.walls&&!(spec.mek&&(spec.mek.irmak||spec.mek.kusatma))&&(pl.river!=null?pl.river>0:sc!=='col'&&sc!=='gece'&&sc!=='dag')}
  S={spec,toplar:[],esya:[],gulleler:[],engeller:[],changes:[],revision:0,pending:[],joined:[false,false],level:spec.level||'kolay',lv:LEVELS[spec.level]||LEVELS.kolay,t:0,step:0,units:[],men:[],arrows:[],parts:[],stuck:[],fx:[],ev:[],log:[],over:null,kills:[0,0],aiState:{},lords:[null,null],cd:[[8,8,8],[12,12,12]],walls:[0,0],yorSuz:spec.yorgunluk===0,agr:spec.agirlik!==0};
  if(spec.walls&&spec.attacker!=null&&!(spec.mek&&spec.mek.kusatma))S.walls[1-spec.attacker]=spec.walls;
  const end=mekL('bitis')[0];S.end=end?{tur:'baris',an:240,taraf:0,...end}:null;
  const ks=mekL('kusatma')[0];HAT=[];ENG=null;IRM=SUG=null;TEP=ks?[]:mekL('tepe').slice(0,5).map(q=>({x:q.x??0,z:q.z??0,r:clamp(q.r??40,15,70),h:clamp(q.h??8,2,12)}));if(ks)surKur(ks);else{if(spec.mek&&spec.mek.irmak)irmKur();if(spec.mek&&spec.mek.gemi)gemKur();if(spec.mek&&spec.mek.siper)hatKur()}
  deploy(0);deploy(1);if(IRM)kiyiDiz();if(SUR)surDiz();if(HAT.length)hatDiz();
  for(const q of mekL('safDegis').filter(q=>q.kim))for(const u of S.units)if(!u.lord&&!u.swap&&mekKim(q,u)){u.swap=q;S.changes.push(u)}
  for(const q of mekL('urkme'))for(const u of S.units)if(!u.lord&&(u.big||u.type==='canavar')&&mekKim(q,u)){u.fear=q;u.pressure=0}
  for(const q of mekL('atliOkcu'))for(const u of S.units)if(u.big&&!u.solo&&mekKim(q,u)){
    u.bow=true;u.ammo=Math.max(0,Math.floor(q.ok??20));u.ranged=u.ammo>0;u.range=clamp(q.menzil??60,10,RANGE*.85);
    u.arc=u.x<0?1:-1;u.Dm*=1.18}
  for(const q of mekL('sahteKacis'))for(const u of S.units)if(!u.lord&&mekKim(q,u))u.lure=q;
  for(const q of mekL('top'))for(const u of S.units)if(!u.gun&&u.type==='okcu'&&mekKim(q,u))battery(u,q);
  if(GEM)gemDiz();teams();return S}
function teams(){S.reds=S.units.filter(u=>!u.team);
  if(S.reds.some(u=>u.origin))S.reds.sort((a,b)=>Number(!!a.lord)-Number(!!b.lord));
  S.blues=S.units.filter(u=>u.team);S.size=[0,1].map(t=>S.units.filter(u=>u.team===t&&!u.wait).reduce((a,u)=>a+val(u),0))}
const val=u=>u.solo?60:u.n0;
// Seçmeli mekanikler: spec.mek yoksa hepsi kapalıdır. mekL('top') her zaman dizi verir; mekKim: kayıt bu alayı kapsıyor mu
const mekL=k=>{const m=S.spec.mek&&S.spec.mek[k];return !m?[]:m===true?[{}]:Array.isArray(m)?m:[m]};
const mekKim=(o,u)=>(o.taraf==null||o.taraf===u.team)&&(!o.kim||o.kim.includes(u.rid)||o.kim.includes(u.type));
const foe=u=>u.team===1; // oyuncu her zaman 0. taraf
const who=u=>`${u.team?'Düşman':'Bizim'} ${u.name}`;
// --- emirler
function orderMove(u,x,z,yaw,files,run){if(u.gem){u.gem.hx=clamp(x,-95,95);return}if(!fighting(u)||u.panic||u.feint)return;
  if(HAT.length&&isInf(u)){const h=hatBul(u,x,z);if(h)[x,z,yaw]=hatYeri(h,u,x,z,files)} // hattın yanına verilen emir hatta oturur
  u.order={type:'move',x:clamp(x,-FX,FX),z:clamp(z,FZ0,FZ1),run:!u.gun&&!!run};u.target=null;u.hold=false;u.forced=u.eng>.03;u.forceT=S.t;
  if(files)u.files=clamp(Math.round(files),Math.min(3,u.alive),u.alive);u.yaw=yaw;reslot(u)}
function orderAttack(u,e,run=true){if(u.gem){if(e)u.gem.hx=clamp(e.cx,-95,95);return}if(!fighting(u)||u.panic||u.feint||!e||e.gone||!e.alive)return;u.order={type:'attack',run:u.gun?false:run};u.target=e;u.hold=false;u.forced=false;const y=Math.atan2(e.x-u.x,e.z-u.z);if(Math.abs(wrap(y-u.slotYaw||0))>1){u.yaw=y;reslot(u)}}
// Durdurulan alay verdiği hızla birkaç adım daha gider, sonra durur
function halt(u){if(u.gem)return;const kay=S.agr&&!SUR&&!ENG&&!SUG&&u.vel>1.5&&u.eng<.03&&u.air<.3&&!u.rout?Math.min((u.big||u.solo?.62:.32)/DT,u.vel*.65/(Math.hypot(u.cx-u.pcx,u.cz-u.pcz)||1)):0,kx=(u.cx-u.pcx)*kay,kz=(u.cz-u.pcz)*kay;u.feint=u.chase=u.counter=null;u.order=null;u.target=null;u.forced=false;u.x=(u.cx??u.x)+(kx||0);u.z=(u.cz??u.z)+(kz||0);reslot(u)}
// --- efektler
function puff(x,z,s,a,life,c){if(S.parts.length<1100)S.parts.push({k:0,x,y:height(x,z)+.3,z,vx:rr(0,1),vy:rr(.3,1),vz:rr(-.5,.5),s,a,life,t:0,c})}
function spark(x,y,z){if(S.parts.length<1100)for(let i=0;i<2;i++)S.parts.push({k:1,x,y,z,vx:rr(-3,3),vy:rr(1,4),vz:rr(-3,3),s:.05,a:1,life:rr(.15,.4),t:0})}
function flame(x,y,z,vx,vz,s=1){if(S.parts.length<1100)S.parts.push({k:2,x,y,z,vx:vx+rr(-1,1),vy:rr(.3,2),vz:vz+rr(-1,1),s:s*rr(.5,1),a:1,life:rr(.35,.8),t:0})}
function glow(x,y,z,c,s=.5,vy=1.5,life=1){if(S.parts.length<1100)S.parts.push({k:3,x,y,z,vx:rr(-.6,.6),vy:vy*rr(.5,1.3),vz:rr(-.6,.6),s,a:1,life:life*rr(.7,1.3),t:0,c})}
// ölen adam. by: vuran alay (büyü ve ok için de)
function hurt(m,by,melee){if(!m.alive||m.gone)return;if(--m.hp>0){if(rnd()<.4)spark(m.x,height(m.x,m.z)+1.4+m.u.air*FLY,m.z);m.u.loss+=m.u.solo?1/m.u.hp0:0;return}
  m.alive=false;m.dead=.001;m.tg=null;const u=m.u;u.alive--;u.loss+=1;u.dirty=u.dirty||S.t;S.kills[1-u.team]++;
  if(by){by.kills+=u.solo?20:1;if(melee&&soy(by.fac)==='vampir'&&!by.solo){by.leech+=(by.fac==='bogaz'?.1:.2)*by.b.leech;if(by.leech>=1){by.leech--;raise(by,1)}}}
  if(soy(u.fac)==='iskelet'&&!u.solo&&!m.risen&&rnd()<(u.fac==='mahzen'?.17:.34))m.riseT=S.t+rr(6,14);
  if(u.type==='canavar'&&u.kulT===-1.5&&BEC[u.fac]&&BEC[u.fac].tur==='kul'&&!S.over){const q=BEC[u.fac];u.kulT=S.t+q.bekle;addFx({x:m.x,z:m.z,r:3.2,team:9,dur:q.bekle,vis:'fire',from:[m.x,m.z]});ev('dusen',{u});log(`${u.name} küle döndü`,'y');return}
  if(u.solo){ev('dusen',{u});if(u.lord){for(const o of S.units)if(o.team===u.team&&!o.wait)o.morale-=.18;log(`${u.name} yere serildi!`,u.team?'g':'r')}else log(`${who(u)} devrildi!`,u.team?'g':'r')}}
function stand(m){const u=m.u;m.alive=true;m.dead=0;m.pdead=0;m.hp=u.hp0;m.riseT=0;m.vx=m.vz=0;m.yh=m.yo=m.hv=m.ep=m.er=m.epo=m.ero=m.eq=m.es=m.dus=0;m.tg=null;m.rise=1;u.alive++;const[x,z]=slotPos(u,u.alive-1);if(Math.hypot(m.x-u.cx,m.z-u.cz)>25){m.x=x;m.z=z;m.px=x;m.pz=z}m.slot=u.alive-1;u.dirty=u.dirty||S.t}
function raise(u,n){if(u.gone||!u.alive||u.solo)return 0;let k=0;for(const m of u.men){if(k>=n)break;if(!m.alive&&!m.gone&&m.dead>=1){stand(m);glow(m.x,height(m.x,m.z)+.6,m.z,PWC[u.fac]||[1,1,1],.6);k++}}return k}
const PWC={vampir:[1.4,.12,.2],iskelet:[.3,1.5,1.1],ejder:[1.8,.7,.15],deniz:[.25,1.1,1.5],pegasus:[1.3,1.25,.8],yigit:[1.5,1,.3],dev:[.8,1.1,.4],harami:[1,1,1]};
const men=(t,x,z,r)=>{const o=[];for(const m of S.men)if(m.alive&&!m.gone&&(t===2||m.u.team===t)&&(m.x-x)**2+(m.z-z)**2<r*r)o.push(m);return o};
function blast(by,x,z,r,p,kn=0){let n=0;for(const m of men(1-by.team,x,z,r)){const u=m.u;if(kn&&!u.solo){const d=Math.hypot(m.x-x,m.z-z)||1,f=kn*(1.2-d/r)*(S.agr?u.sav:u.huge?.4:1);m.vx+=(m.x-x)/d*f;m.vz+=(m.z-z)/d*f;m.stun=S.t+(S.agr?.45+.35*u.sav:.8);sars(m,m.x-x,m.z-z,1.4);savur(m,f*.24)}
  if(u.solo){for(let i=0;i<Math.round(p*10);i++)hurt(m,by);n++}else if(rnd()<p*Math.min(1.3,u.Dm*u.b.def*1.35)){hurt(m,by);n++}}return n}
const addFx=o=>{S.fx.push({t:0,...o});return o};
// Liderlerin güçleri. t: point yer seçilir, unit düşman alayı seçilir, self liderin çevresi, army bütün ordu
const POW={
 vampir:[{t:'unit',go:(L,x,z,u)=>addFx({u,team:u.team,dur:10,mods:{tgt:-.28,atk:.85},dps:.03,by:L,vis:'bats'})},{t:'army',go:L=>addFx({army:1,team:L.team,dur:15,mods:{leech:3.5,atk:1.08},vis:'aura'})},{t:'self',go:L=>addFx({x:L.cx,z:L.cz,r:32,team:L.team,dur:12,mods:{arrow:.25,def:.88},vis:'fog'})}],
 iskelet:[{t:'point',go:(L,x,z)=>{blast(L,x,z,11,.32);let n=26;for(const u of S.units)if(u.team===L.team&&Math.hypot(u.cx-x,u.cz-z)<45&&n>0)n-=raise(u,Math.min(12,n));addFx({x,z,r:11,team:9,dur:1.6,vis:'ring'})}},{t:'army',go:L=>addFx({army:1,team:L.team,dur:12,mods:{def:.62,spd:.72},vis:'aura'})},{t:'point',go:(L,x,z)=>addFx({x,z,r:15,team:1-L.team,dur:8,mods:{spd:.4,tgt:-.22,atk:.85},vis:'frost'})}],
 ejder:[{t:'point',go:(L,x,z)=>{blast(L,x,z,10,.36);addFx({x,z,r:10,team:1-L.team,dur:4,dps:.05,mods:{tgt:-.12},by:L,vis:'fire',from:[L.cx,L.cz]})}},{t:'army',go:L=>addFx({army:1,team:L.team,dur:15,mods:{atk:1.25},vis:'aura'})},{t:'self',go:L=>{addFx({x:L.cx,z:L.cz,r:36,team:1-L.team,dur:8,mods:{tgt:-.3,atk:.88},vis:'roar'});rally(L,40,.25)}}],
 deniz:[{t:'point',go:(L,x,z)=>{blast(L,x,z,13,.2,16);addFx({x,z,r:13,team:1-L.team,dur:3,mods:{spd:.5},vis:'wave'})}},{t:'point',go:(L,x,z)=>addFx({x,z,r:18,team:L.team,dur:7,heal:4.2,mods:{tgt:.1},vis:'heal'})},{t:'army',go:L=>addFx({army:1,team:L.team,dur:12,mods:{spd:1.2,tgt:.2,atk:1.08},vis:'aura'})}],
 pegasus:[{t:'point',go:(L,x,z)=>{L.dive={x,z,t:0,x0:L.cx,z0:L.cz};L.order=null;L.target=null}},{t:'point',go:(L,x,z)=>addFx({x,z,r:19,team:L.team,dur:12,mods:{def:.6,tgt:.1},vis:'light'})},{t:'army',go:L=>addFx({army:1,team:L.team,dur:15,mods:{spd:1.25},vis:'aura'})}],
 yigit:[{t:'point',near:34,go:(L,x,z)=>{L.dive={x,z,t:0,x0:L.cx,z0:L.cz,low:1};L.order=null;L.target=null}},{t:'self',go:L=>{rally(L,60,.4);addFx({x:L.cx,z:L.cz,r:50,team:L.team,dur:8,mods:{tgt:.2},vis:'roar'})}},{t:'army',go:L=>addFx({army:1,team:L.team,dur:15,mods:{atk:1.22,tgt:.06},vis:'aura'})}],
 dev:[{t:'point',go:(L,x,z)=>addFx({x,z,r:9,team:9,dur:1.1,vis:'rock',from:[L.cx,L.cz],end:()=>{blast(L,x,z,9,.5,14);for(let i=0;i<16;i++)puff(x+rr(-5,5),z+rr(-5,5),rr(1.5,3),.35,rr(1,2.2));ev('kaya',{x,z})}})},{t:'self',go:L=>{blast(L,L.cx,L.cz,17,.13,13);addFx({x:L.cx,z:L.cz,r:18,team:1-L.team,dur:5,mods:{spd:.45},vis:'quake'})}},{t:'self',go:L=>{const m=L.men[0];m.hp=Math.min(L.hp0,m.hp+L.hp0*.35);addFx({x:L.cx,z:L.cz,r:42,team:L.team,dur:12,mods:{atk:1.16,tgt:.08},vis:'roar'})}}]};
for(const id in clans){let b=soy(id);BAL[id]??=BAL[b];POW[id]=POW[b];PWC[id]=PWC[b]}
// Canavar becerileri: her hizbin kendi satırı. V tuşu ya da kart düğmesi; bilgisayar uygun anda kendisi kullanır.
// tur: uluma çevreyi ürkütür, soluk öne üfler, alev öne ateş dizer, kol çevredekini tutar, pike havadan iner, hucum düz çarpar, kul bir kez küllerinden doğar
const BEC={
 vampir:{tur:'uluma',ad:'Üç Başlı Uluma',tr:'Çevresindeki düşman ürker ve zayıf vurur',cd:45,r:26,moral:.16,atk:.85,sn:8},
 bogaz:{tur:'uluma',ad:'Av Havlaması',tr:'Çevresindeki düşman ürker, ayağı dolaşır ve kaçamaz',cd:40,r:22,moral:.1,spd:.6,sn:8},
 iskelet:{tur:'soluk',ad:'Mezar Soluğu',tr:'Öne üflediği ayaz düşmanı vurur, yakındaki ölüleri kaldırır',cd:45,ileri:12,r:9,p:.18,spd:.5,sn:6,kaldir:10},
 mahzen:{tur:'soluk',ad:'Kümbet Tozu',tr:'Öne üflediği toz düşmanı uzun süre ağırlaştırır',cd:45,ileri:12,r:12,p:.1,spd:.4,atk:.85,sn:10},
 ejder:{tur:'alev',ad:'Üç Ağızdan Ateş',tr:'Önüne üç sıra alev döker, yer bir süre yanar',cd:45,adet:3,ara:7,r:5,p:.15,dps:.04,sn:4},
 deniz:{tur:'kol',ad:'Kıskaç',tr:'Kollarıyla çevresindekileri tutar ve ezer',cd:45,r:13,spd:.15,dps:.05,sn:6},
 derin:{tur:'kol',ad:'Dip Akıntısı',tr:'Geniş bir alandaki düşmanı kendine çeker ve yavaşlatır',cd:45,r:19,spd:.35,dps:.02,sn:8,cek:9},
 pegasus:{tur:'pike',ad:'Pike',tr:'Yükselip uzaktaki bir alayın ortasına iner, önce okçuyu seçer',cd:50,menzil:62,p:.22},
 yigit:{tur:'kul',ad:'Küllerinden Doğuş',tr:'Savaşta bir kez, düşünce küle döner ve alevler içinde yeniden doğar',bekle:9,can:.45,r:9,p:.18},
 dev:{tur:'hucum',ad:'Boynuz Hücumu',tr:'Düz koşar, yolundakileri savurur ve sonunda sertçe çarpar',cd:45,menzil:32,yol:.1,p:.2},
 sis:{tur:'hucum',ad:'Yayla Koşusu',tr:'Uzun bir hücumla safları yarıp geçer',cd:45,menzil:42,yol:.1,p:.1}};
const beceri=u=>u.type==='canavar'?BEC[u.fac]:null;
const canHazir=u=>{const q=beceri(u);return !!q&&q.tur!=='kul'&&fighting(u)&&!u.gem&&S.t>=u.canT&&u.air<.3&&!u.dive&&!u.panic&&!u.wait};
const kelle=(u,x,z,r)=>men(1-u.team,x,z,r).reduce((a,m)=>a+(m.u.rout?.3:m.u.solo?10:m.u.huge?3:m.u.big?2:1),0);
const ileri=(u,d)=>[u.cx+Math.sin(u.yaw)*d,u.cz+Math.cos(u.yaw)*d];
// Hedef yeri: beceri şimdi kullanılsa nereye ve kaç kişiye değer
function canYer(u){const q=beceri(u);
  if(q.tur==='uluma'||q.tur==='kol')return[u.cx,u.cz,kelle(u,u.cx,u.cz,q.r)];
  if(q.tur==='soluk'){const[x,z]=ileri(u,q.ileri);return[x,z,kelle(u,x,z,q.r)]}
  if(q.tur==='alev'){let n=0;for(let i=0;i<q.adet;i++)n+=kelle(u,...ileri(u,8+i*q.ara),q.r);return[...ileri(u,8+q.ara),n]}
  let b=null,bs=0;for(const e of S.units){if(e.team===u.team||!fighting(e)||e.air>.3)continue;const d=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(d>q.menzil||d<9)continue;
    const s=(e.solo?14:e.alive)*(q.tur==='pike'&&e.type==='okcu'?2.2:1)*(e.eng>.05&&q.tur==='hucum'?.6:1)*(e.type==='mizrak'&&q.tur==='hucum'?.5:1);if(s>bs){bs=s;b=e}}
  return b?[b.cx,b.cz,bs*.4]:[u.cx,u.cz,0]}
function canKullan(u,enaz=1){if(!canHazir(u))return false;const q=beceri(u),[x,z,n]=canYer(u);if(n<enaz)return false;
  if(q.tur==='uluma'){for(const e of S.units)if(e.team!==u.team&&fighting(e)&&Math.hypot(e.cx-u.cx,e.cz-u.cz)<q.r){if(!e.lord)e.morale-=q.moral;if(e.fear)e.pressure+=3}
    addFx({x,z,r:q.r,team:1-u.team,dur:q.sn,mods:{atk:q.atk||1,spd:q.spd||1},vis:'roar'})}
  else if(q.tur==='soluk'){blast(u,x,z,q.r,q.p);addFx({x,z,r:q.r,team:1-u.team,dur:q.sn,mods:{spd:q.spd,atk:q.atk||1,tgt:-.08},vis:'frost'});
    let k=q.kaldir||0;for(const e of S.units)if(k>0&&e.team===u.team&&Math.hypot(e.cx-u.cx,e.cz-u.cz)<34)k-=raise(e,Math.min(6,k))}
  else if(q.tur==='alev')for(let i=0;i<q.adet;i++){const[a,b]=ileri(u,8+i*q.ara);blast(u,a,b,q.r,q.p);addFx({x:a,z:b,r:q.r,team:1-u.team,dur:q.sn,dps:q.dps,by:u,mods:{tgt:-.08},vis:'fire',from:[u.cx,u.cz]})}
  else if(q.tur==='kol'){if(q.cek)for(const m of men(1-u.team,x,z,q.r))if(!m.u.solo){const d=Math.hypot(m.x-x,m.z-z)||1;m.vx-=(m.x-x)/d*q.cek;m.vz-=(m.z-z)/d*q.cek;m.stun=S.t+.6}
    addFx({x,z,r:q.r,team:1-u.team,dur:q.sn,dps:q.dps,by:u,mods:{spd:q.spd},vis:'quake'})}
  else{const d=Math.hypot(x-u.cx,z-u.cz)||1,L=q.tur==='hucum'?Math.min(q.menzil,d+8):d,X=clamp(u.cx+(x-u.cx)/d*L,-FX,FX),Z=clamp(u.cz+(z-u.cz)/d*L,FZ0,FZ1);
    if(q.tur==='hucum'&&(HAT.length&&gecit(u.cx,u.cz,X,Z)||SUR&&surArada(u.cx,u.cz,X,Z)))return false;
    u.dive={x:X,z:Z,t:0,x0:u.cx,z0:u.cz,low:q.tur==='hucum'?1:0,yol:q.yol,son:q.p};u.order=null;u.target=null}
  u.canT=S.t+q.cd;ev('beceri',{u,tur:q.tur});log(`${who(u)}: ${q.ad}`,u.team?'r':'g');return true}
// Zümrüdüanka: kül yığını bekler, sonra alevle kalkar
function kulStep(t){for(const u of S.units){if(!(u.kulT>0)||u.alive||t<u.kulT)continue;const q=beceri(u),m=u.men[0];u.kulT=-1;m.gone=false;stand(m);m.hp=u.hp0*q.can;m.slot=0;
  u.rout=false;u.gone=false;u.crumble=0;u.morale=.75;u.order=u.target=null;u.air=u.pair=0;u.vel=0;u.x=u.cx=u.pcx=m.x;u.z=u.cz=u.pcz=m.z;m.px=m.x;m.pz=m.z;
  blast(u,m.x,m.z,q.r,q.p,12);addFx({x:m.x,z:m.z,r:q.r,team:1-u.team,dur:3,dps:.03,by:u,mods:{tgt:-.1},vis:'fire',from:[m.x,m.z]});for(let i=0;i<24;i++)glow(m.x+rr(-2,2),height(m.x,m.z)+1,m.z+rr(-2,2),[1.4,.6,.15],.8,5,1.6);ev('beceri',{u,tur:'kul'});log(`${u.name} küllerinden doğdu!`,u.team?'r':'g')}}
function rally(L,r,k){for(const u of S.units)if(u.team===L.team&&u.alive&&!u.gone&&Math.hypot(u.cx-L.cx,u.cz-L.cz)<r){u.morale=Math.min(1,u.morale+k);if(u.rout&&u.morale>.35)unrout(u)}}
const RNGE=95;
function canCast(team,i){const L=S.lords[team];return L&&fighting(L)&&S.cd[team][i]<=0&&!L.dive}
function cast(team,i,x,z,u){if(!canCast(team,i))return false;const L=S.lords[team],P=POW[L.fac][i],R=P.near||RNGE;
  if(P.t==='unit'&&(!u||!u.alive||u.gone||u.team===team||Math.hypot(u.cx-L.cx,u.cz-L.cz)>RNGE))return false;
  if(P.t==='point'){const d=Math.hypot(x-L.cx,z-L.cz);if(d>R){if(!P.near)return false;x=L.cx+(x-L.cx)*R/d;z=L.cz+(z-L.cz)*R/d}}
  P.go(L,x,z,u);const f=LEGD.factions[L.fac].lord.powers[i],M=S.spec.sides[team].mods||{};S.cd[team][i]=f.cd*(M.cooldown||1)*(team?S.lv.pw:1);ev('guc',{u:L,i});log(`${L.name}: ${f.name}`,team?'r':'g');return true}
function fxStep(){let w=0;for(const f of S.fx){f.t+=DT;
    if(f.dps&&S.step%6===0){const L=f.u?f.u.men:men(f.team,f.x,f.z,f.r);for(const m of L)if(m.alive&&!m.gone){if(f.vis==='fire'&&m.u.fear)m.u.pressure+=.6;if(rnd()<f.dps*.2*m.u.Dm*1.4*(m.u.solo?14:1))hurt(m,f.by)}}
    if(f.heal&&S.step%6===0){f.acc=(f.acc||0)+f.heal*.2;for(const u of S.units)if(u.team===f.team&&fighting(u)&&!u.solo&&Math.hypot(u.cx-f.x,u.cz-f.z)<f.r+5){const q=u.huge?.4:u.big?.4:1;if(rnd()<f.heal*.2*q)raise(u,1)}else if(u.solo&&u.team===f.team&&fighting(u)&&Math.hypot(u.cx-f.x,u.cz-f.z)<f.r)u.men[0].hp=Math.min(u.hp0,u.men[0].hp+.3)}
    if(f.t<f.dur)S.fx[w++]=f;else if(f.end)f.end()}
  S.fx.length=w;for(const c of S.cd)for(let i=0;i<3;i++)c[i]=Math.max(0,c[i]-DT);
  for(const t of[0,1]){const me=S.units.filter(u=>u.team===t&&fighting(u)).reduce((a,u)=>a+val(u)*u.alive/u.n0,0);S.left=S.left||[1,1];S.left[t]=me/(S.size[t]||1)}}
function pickArrowTarget(u){let b=null,bs=1e9;for(const e of S.units)if(e.team!==u.team&&e.alive&&!e.gone&&!e.rout){const d=Math.hypot(e.x-u.x,e.z-u.z);if(d>u.range)continue;const s=d+(e.eng>.1?45:0)+(e.solo?20:0);if(s<bs){bs=s;b=e}}return b}
// Arada sırt varsa oku daha dik at
function asir(m,o,t){const y0=height(m.x,m.z)+1.9,y1=height(o.x,o.z)+.5;for(let k=0;k<4;k++,t*=1.3){let ok=true;for(const q of[.2,.4,.6,.8])if(y0+(y1-y0)*q+4.9*t*t*q*(1-q)<height(m.x+(o.x-m.x)*q,m.z+(o.z-m.z)*q)+.6)ok=false;if(ok)break}return Math.min(t,4)}
function shoot(m,e){const a=e.men;let o=null;for(let i=0;i<8;i++){const q=a[(rnd()*a.length)|0];if(q.alive&&!q.gone){o=q;break}}if(!o)return;
  const d=Math.hypot(o.x-m.x,o.z-m.z),t=TEP.length||SUR?asir(m,o,clamp(d/36,.7,2.6)):clamp(d/36,.7,2.6),sp=m.u.bow?2+d*.042:1.2+d*.022,tx=o.x+o.vx*t*.85+rr(-sp,sp),tz=o.z+o.vz*t*.85+rr(-sp,sp),y0=height(m.x,m.z)+(m.u.bow?2.6+m.u.air*FLY:1.9),y1=height(tx,tz)+.2+o.u.air*FLY;
  S.arrows.push({x:m.x,y:y0,z:m.z,vx:(tx-m.x)/t,vz:(tz-m.z)/t,vy:(y1-y0)/t+4.9*t,fire:m.u.fac==='ejder',u:m.u,t:0})}
function startRout(u){u.feint=u.chase=u.counter=null;u.rout=true;u.order=null;u.target=null;u.routT=S.t;u.rallied++;ev('kac',{u});log(who(u)+' kaçıyor!',u.team?'g':'r')}
function unrout(u){u.rout=false;u.x=u.cx;u.z=u.cz;u.yaw=u.team?PI:0;u.order=null;reslot(u);ev('toparlan',{u});log(who(u)+' toparlandı',u.team?'r':'g')}
const gx=x=>clamp((x/GC+GN/2)|0,2,GN-3);
function shock(u){
  for(const e of S.units)if(e.team!==u.team&&fighting(e)&&Math.hypot(u.cx-e.cx,u.cz-e.cz)<35){e.morale=Math.max(0,e.morale-(S.t-e.shockT<10?.05:.22));e.shockT=S.t}} // aynı dalgadaki öteki alaylar az ekler
function enter(t,early=false){
  if(!early&&!S.pending.some(u=>t+1e-8>=(u.wait.an??60)))return;
  for(const team of [0,1])for(const q of new Set(S.pending.filter(u=>u.team===team).map(u=>u.wait))){
    const wave=S.pending.filter(u=>u.team===team&&u.wait===q&&(early?u.team===1:t+1e-8>=(q.an??60)));
    if(!wave.length)continue;
    const first=wave[0],yaw=q.yaw??(first.team?PI:0),s=Math.sin(yaw),c=Math.cos(yaw),x=q.x??0,z=q.z??(first.team?85:-98);
    const width=u=>u.files*u.k.sx+3;
    const half=wave.reduce((a,u)=>a+width(u),0)/2,depth=Math.max(...wave.map(u=>Math.ceil(u.alive/u.files)*u.k.sz))/2;
    const rx=Math.min(FX,Math.abs(c)*half+Math.abs(s)*depth),rz=Math.min((FZ1-FZ0)/2,Math.abs(s)*half+Math.abs(c)*depth);
    const ox=clamp(x,-FX+rx,FX-rx),oz=clamp(z,FZ0+rz,FZ1-rz);
    let offset=-half;
    for(const u of wave){
      const w=width(u)/2,d=Math.ceil(u.alive/u.files)*u.k.sz/2,dx=Math.abs(c)*w+Math.abs(s)*d,dz=Math.abs(s)*w+Math.abs(c)*d;
      offset+=w;u.x=u.cx=u.pcx=clamp(ox+c*offset,-FX+dx,FX-dx);u.z=u.cz=u.pcz=clamp(oz-s*offset,FZ0+dz,FZ1-dz);offset+=w;
      u.wait=null;u.gone=false;u.yaw=yaw;u.arc=u.x<0?1:-1;u.ping={x,z,t,pusu:q.pusu};S.joined[u.team]=true;
      for(const m of u.men){const [a,b]=slotPos(u,m.slot);m.gone=false;m.x=m.px=a;m.z=m.pz=b;m.yaw=m.pyaw=yaw}
      orderMove(u,u.x+s*14,u.z+c*14,yaw,0,false);if(q.pusu)shock(u)}
    ev('takviye',{x,z});log(q.yazi||(q.pusu?'Pusu!':'Takviye geldi'),first.team?'r':'g');
    S.pending=S.pending.filter(u=>u.wait);teams()}}
function changeSide(t){
  for(const u of S.changes)if(!u.wait&&t+1e-8>=(u.swap.an??60)){
    const q=u.swap;u.swap=null;if(!fighting(u))continue;
    halt(u);u.team=1-u.team;u.pauseT=t+1.2;u.vel=0;u.aim=null;u.eng=0;u.hold=false;
    for(const e of S.units){if(e.target===u&&e.team===u.team)halt(e);if(e.aim===u)e.aim=null}
    for(const m of S.men)if(m.u===u||m.tg&&m.tg.u===u){m.tg=null;m.hit=false;m.action=0;m.act=0}
    shock(u);teams();S.revision++;log(q.yazi||u.name+' saf değiştirdi',u.team?'r':'g')}
  if(S.changes.some(u=>!u.swap))S.changes=S.changes.filter(u=>u.swap)}
function timedEnd(t){
  const q=S.end,baris=q.tur==='baris',side=q.taraf;
  const win=baris?S.left[0]*S.size[0]>=S.left[1]*S.size[1]:!!(side?S.blues:S.reds).some(fighting)===!side;
  S.over={t,win,baris,dayan:!baris};log(q.yazi||(baris?'Barış':win?'Dayandın':'Düşman dayandı'),'y');
  ev(baris?'takviye':'son',{win,x:0,z:0})}
// Barış: herkes olduğu yerde durur (önceki konum da eşitlenir, yoksa çizim iki konum arasında titrer)
function dur(){for(const m of S.men){m.yo=m.yh=m.hv=m.ep=m.epo=m.er=m.ero=m.eq=m.es=0;m.action=m.act=m.pact=m.sp=0;m.px=m.x;m.pz=m.z;m.pyaw=m.yaw;m.pph=m.phase;m.pdead=m.dead}
  for(const u of S.units){u.pcx=u.cx;u.pcz=u.cz;u.pair=u.air;u.vel=0}S.arrows.length=S.gulleler.length=0}
function step(){if(!S)return;const men=S.men,t=(S.t+=DT);S.step++;
  if(S.end){
    if(!S.over&&t+1e-8>=S.end.an){if(!S.left)S.left=[1,1];timedEnd(t)}
    if(S.over?S.over.baris:S.end.tur==='baris'&&S.end.karart&&S.end.an-t<=3){dur();return}}
  if(S.pending.length&&!S.over)enter(t);if(S.changes.length&&!S.over)changeSide(t);
  // hücrelere sayarak sıralama: komşular bellekte yan yana durur
  st0.fill(0);const N_=men.length;for(let i=0;i<N_;i++){const m=men[i];m.px=m.x;m.pz=m.z;m.pyaw=m.yaw;m.pph=m.phase;m.pact=m.act;m.pdead=m.dead;m.yo=m.yh;m.epo=m.ep;m.ero=m.er;if(!m.alive||m.gone){cell[i]=-1;continue}const g=gx(m.x)+GN*gx(m.z);cell[i]=g;st0[g+1]++}
  for(let g=0;g<GN*GN;g++)st0[g+1]+=st0[g];for(let i=N_-1;i>=0;i--){const g=cell[i];if(g<0)continue;const m=men[i],u=m.u,k=--st0[g+1];who_[k]=i;ax[k]=m.x;az[k]=m.z;aR[k]=u.k.rad;aU[k]=u.id;aT[k]=(u.team?1:0)|(u.air>.3?2:0)|(u.rout?4:0)}
  S.air=S.units.some(u=>u.air>.1);for(const u of S.units)unitStep(u,t);
  if(S.step%S.lv.ai===0&&!S.over)aiStep(t);if(S.step%30===10&&!S.over)helpStep();
  for(let i=0;i<men.length;i++)manStep(men[i],i,t);
  if(S.toplar.length)gunsStep();
  arrowsStep();fxStep();if(!S.over)kulStep(t);if(SUR&&!S.over)surStep(t);if(GEM&&!S.over)gemStep(t);
  if(!S.over){const r=S.reds.some(fighting);if(r&&S.pending.length&&!S.blues.some(fighting)){enter(t,true);if(S.blues.some(fighting))S.left[1]=S.blues.reduce((a,u)=>a+(fighting(u)?val(u)*u.alive/u.n0:0),0)/S.size[1]}const b=S.blues.some(fighting);if(!r||!b||!S.end&&t>720){const w=!r&&!b?S.left[0]>S.left[1]:!S.end&&t>720?S.spec.attacker===1:r;S.over={win:w,t};ev('son',{win:w});log(w?'Zafer!':'Yenilgi',w?'g':'r')}}
}
const canFeint=u=>(u.bow||u.lure)&&fighting(u)&&!u.spent&&!u.panic&&!u.feint;
function feint(u,manual=true){
  if(!canFeint(u))return false;
  let enemy=null,best=manual||u.eng>.03?Infinity:25;
  for(const v of S.units)if(v.team!==u.team&&fighting(v)&&(manual||u.eng>.03||isInf(v)||mounted(v)&&!v.solo)){
    const d=Math.hypot(v.cx-u.cx,v.cz-u.cz);if(d<=best){best=d;enemy=v}}
  if(!enemy)return false;
  // Düz geri gidilemiyorsa aynı mesafeyi yana doğru katet.
  const len=clamp(u.lure?.mesafe??55,5,150),back=Math.atan2(u.cx-enemy.cx,u.cz-enemy.cz);
  let x=u.cx,z=u.cz,yaw=back,score=-Infinity;
  for(let i=0;i<24;i++){
    const a=back+i*PI/12,tx=clamp(u.cx+len*Math.sin(a),-FX+12,FX-12),tz=clamp(u.cz+len*Math.cos(a),FZ0+12,FZ1-12);
    const q=Math.hypot(tx-u.cx,tz-u.cz)+len*.18*Math.cos(a-back);
    if(q>score){score=q;x=tx;z=tz;yaw=Math.atan2(tx-u.cx,tz-u.cz)}}
  halt(u);orderMove(u,x,z,yaw,0,true);u.forced=true;u.spent=true;for(const m of u.men)m.tg=null;
  u.feint={enemy,x,z,seen:new Set(),starts:new Map(),limit:S.t+len/u.k.run*1.8+4};
  if(!u.team)log(u.name+' sahte kaçışa geçti','y');return true}
function feintStep(u,t){
  const f=u.feint;let enemy=f.enemy,split=false;
  for(const v of S.units)if(v.team!==u.team&&v.target===u&&fighting(v)&&(isInf(v)||v.big&&!v.solo)){
    enemy=v;
    if(!f.starts.has(v))f.starts.set(v,{x:v.cx,z:v.cz});
    const start=f.starts.get(v);
    if(Math.hypot(v.cx-start.x,v.cz-start.z)>16&&!S.units.some(o=>o!==v&&o.team===v.team&&fighting(o)&&!o.chase&&Math.hypot(o.cx-v.cx,o.cz-v.cz)<22)){split=true;break}}
  if(!split&&fighting(enemy)&&t<f.limit&&Math.hypot(u.cx-f.x,u.cz-f.z)>4){u.forced=true;u.forceT=t;return}
  u.feint=null;halt(u);
  if(fighting(enemy)&&enemy.team!==u.team){
    u.aim=null;u.counter={enemy,until:t+Math.max(12,Math.hypot(u.cx-enemy.cx,u.cz-enemy.cz)/u.k.run+4),split};orderAttack(u,enemy);
    if(!u.team)log(u.name+' geri döndü','g')}}
function chaseDecision(u,live,dist){
  if(u.chase){
    const v=u.chase.bait;if(v.feint&&fighting(v)&&u.target===v)return true;
    u.chase=null}
  for(const v of live)if(v.feint&&(dist(u,v)<32||u.target===v)){
    if(!v.feint.seen.has(u)){
      v.feint.seen.add(u);
      if(rnd()<({kolay:1,orta:.5,zor:.1}[S.level]??.5)){
        orderAttack(u,v);u.chase={bait:v};return true}}
    if(u.target===v)halt(u)}
  return false}
function bowMode(u,on){
  if(!u.bow||!fighting(u))return;
  u.ranged=on&&u.ammo>0;u.aim=null;u.shotT=0;u.forced=false}
// Atlı okçu hedefle arasındaki uzaklığı korurken teğet yönde ilerler.
function ride(u,e){
  let dx=e.cx-u.x,dz=e.cz-u.z,d=Math.hypot(dx,dz)||1;
  const radius=u.range*(u.range<35?.86:.7),radial=clamp((d-radius)/12,-1.6,1.6),side=u.arc*clamp((u.range+9-d)/15,0,1);
  let x=(dx*radial+dz*side)/d,z=(dz*radial-dx*side)/d;
  for(const v of S.units)if(v.team!==u.team&&fighting(v)){
    const a=u.x-v.cx,b=u.z-v.cz,r=Math.hypot(a,b)||1,avoid=v.type==='okcu'?u.range*.86:Math.min(u.range*.8,v.big?42:26);
    if(r<avoid){const f=Math.min(3,(avoid-r)*.18)/r;x+=a*f;z+=b*f}}
  // Sınırda hareketi kenara paralel çevir.
  if(Math.abs(u.x)>94&&x*u.x>0){x=-Math.sign(u.x)*.25;if(Math.abs(z)<.6)z=u.z>-8?-1:1}
  if((u.z>FZ1-18&&z>0)||(u.z<FZ0+18&&z<0)){z=-Math.sign(u.z)*.25;if(Math.abs(x)<.6)x=u.x>0?-1:1}
  const n=Math.hypot(x,z)||1;u.wx=x/n;u.wz=z/n;
  turn(u,Math.atan2(x,z),2.8);if(Math.abs(wrap(u.yaw-u.slotYaw))>1.1)reslot(u)}
// Top ve mancınık: makineler askerden bağımsız kalır, mühimmat alaya aittir.
function battery(u,q){
  const high=q.tur==='mancinik',n=clamp(Math.floor(q.sayi??4),1,8);
  u.gun={high,min:high?30:0,setup:0,reload:0,aim:null,abandoned:false,autoT:-10,blocked:0,pieces:[]};
  u.range=high?145:130;u.ammo=n*(high?8:12);u.k.walk=u.k.run=high?1.25:1.55;u.k.atk*=.55;
  u.name=high?'Mancınık':'Topçu';
  for(let i=0;i<n;i++){
    const p={u,offset:(i-(n-1)/2)*(high?4:3.5),x:u.x,z:u.z,yaw:u.yaw,px:u.x,pz:u.z,pyaw:u.yaw,placed:false};
    S.toplar.push(p);u.gun.pieces.push(p)}
  if(!u.wait){
    const side=S.units.filter(v=>v.team===u.team&&v.gun&&!v.gun.high).length-1;
    const dx=(side%2?1:-1)*87-u.x;
    if(!high&&!u.yer&&S.units.some(v=>v.team===u.team&&isInf(v)&&!v.wait)){
      const dz=(u.team?1:-1)*(39+Math.floor(side/2)*15)-u.z;
      u.x+=dx;u.cx+=dx;u.pcx+=dx;u.z+=dz;u.cz+=dz;u.pcz+=dz;
      for(const m of u.men){m.x+=dx;m.px=m.x;m.z+=dz;m.pz=m.z}}
    gunPose(u)}}
function gunPose(u){
  const g=u.gun,s=Math.sin(u.yaw),c=Math.cos(u.yaw),front=(Math.ceil(u.alive/u.files)-1)*u.k.sz*.5+3.2;
  for(const p of g.pieces){
    p.px=p.x;p.pz=p.z;p.pyaw=p.yaw;
    if(g.abandoned)continue;
    const x=u.cx+s*front+c*p.offset,z=u.cz+c*front-s*p.offset;
    if(!p.placed){p.x=p.px=x;p.z=p.pz=z;p.yaw=p.pyaw=u.yaw;p.placed=true}
    else{p.x+=(x-p.x)*.2;p.z+=(z-p.z)*.2;p.yaw+=wrap(u.yaw-p.yaw)*.22}}}
function clearShot(u,x,z,tx,tz){
  const dx=tx-x,dz=tz-z,d=Math.hypot(dx,dz)||1;
  for(const v of S.units)if(v.team===u.team&&u!==v&&v.alive&&!v.gone&&v.air<.3){
    const f=((v.cx-x)*dx+(v.cz-z)*dz)/d,h=Math.abs((v.cx-x)*dz-(v.cz-z)*dx)/d;
    if(f< -25||f>d+30||h>35)continue;
    for(const m of v.men)if(m.alive&&!m.gone){
      if(u.gun.high){if((m.x-tx)**2+(m.z-tz)**2<36)return false;continue}
      const a=((m.x-x)*dx+(m.z-z)*dz)/d;
      if(a>0&&a<d+10&&Math.abs((m.x-x)*dz-(m.z-z)*dx)<d*(m.u.k.rad+1))return false}}
  return true}
function gunTarget(u,far=false){
  let best=null,score=-Infinity;
  for(const e of S.units)if(e.team!==u.team&&fighting(e)&&e.air<.3){
    const d=Math.hypot(e.cx-u.cx,e.cz-u.cz);
    if(d<u.gun.min||!far&&d>u.range)continue;
    const q=Math.min(130,e.alive)-e.vel*6-e.cohesion*2-d*.28+(d<=u.range?80:0);
    if(q>score&&(far||clearShot(u,u.cx,u.cz,e.cx,e.cz))){best=e;score=q}}
  return best}
function fireGun(p,e,safe){
  const u=p.u,g=u.gun,high=g.high,dx=e.cx-p.x,dz=e.cz-p.z,d=Math.hypot(dx,dz)||1;
  if(d<g.min||d>u.range)return false;
  const x=p.x+dx/d*(high?0:1.9),z=p.z+dz/d*(high?0:1.9),y=height(x,z)+(high?3.4:1.5);
  const spread=(high?3.6:1.5)+d*(high?.035:.015);
  const tx=e.cx+rr(-spread,spread)+p.offset*.65,tz=e.cz+rr(-spread,spread);
  if(safe&&!clearShot(u,x,z,tx,tz))return false;
  const len=Math.hypot(tx-x,tz-z)||1;
  S.gulleler.push({u,high,x,y,z,px:x,py:y,pz:z,x0:x,y0:y,z0:z,tx,tz,ty:height(tx,tz)+.25,
    len,travel:0,speed:high?28:58,rise:high?Math.max(12,len*.27):len*.014,hit:new Set(),kork:null,left:high?10:7});
  if(!high&&S.parts.length<960){
    for(let i=0;i<3;i++)flame(x,y,z,dx/d*4,dz/d*4,1.5);
    for(let i=0;i<5;i++)S.parts.push({k:4,x,y,z,vx:dx/d*2+rr(-1,1),vy:rr(.7,1.6),vz:dz/d*2+rr(-1,1),s:rr(1,2),a:.62,life:rr(1.2,2.3),t:0})}
  u.ammo--;return true}
function gunStep(u){
  const g=u.gun;
  if(u.wait)return;
  // Mürettebat kaçarsa silah meydanda kalır, toparlanan alay yakın dövüşe katılır
  if(!fighting(u)&&!g.abandoned){g.abandoned=true;u.ammo=0}
  if(g.abandoned){gunPose(u);return}
  const moving=u.vel>.12||u.order?.type==='move'||u.cohesion>4||u.eng>.01||u.pauseT>S.t;
  g.reload=Math.max(0,g.reload-DT);
  const manual=u.target&&S.t-g.autoT>3;
  if(moving||!u.ammo){g.setup=0;g.aim=null;gunPose(u);return}
  if(manual)g.aim=u.target;
  else if(SUR&&u.team!==SUR.D&&!kapiAcik()&&SUR.gedik.length<2){if(!g.aim||!g.aim.sur||g.aim.sur.hp<=0){const L=SUR.par.filter(p=>p.hp>0&&Math.abs(p.x)>14&&Math.abs(p.x)<60&&!SUR.kule.some(k=>Math.abs(k.x-p.x)<6)).sort((a,b)=>Math.abs(a.x-u.cx)-Math.abs(b.x-u.cx)),e=g.high?SUR.kapi:L[0]||SUR.kapi;g.aim={sur:e,cx:e.x,cz:surZ(-2.2),x:e.x,z:e.z,alive:1,rout:false,gone:false,air:0,team:SUR.D,men:[]}}}
  else if(S.step%15===u.id%15)g.aim=gunTarget(u);
  else if(g.aim&&!fighting(g.aim))g.aim=null;
  const e=g.aim;
  if(e&&fighting(e)){
    const angle=Math.atan2(e.cx-u.cx,e.cz-u.cz);
    turn(u,angle,.75)}
  gunPose(u);g.setup=Math.min(3,g.setup+DT);
  if(!e||!fighting(e)||g.setup<3||g.reload>0||S.over)return;
  if(Math.abs(wrap(Math.atan2(e.cx-u.cx,e.cz-u.cz)-u.yaw))>.26)return;
  const d=Math.hypot(u.cx-e.cx,u.cz-e.cz);if(d<g.min||d>u.range||e.air>.3)return;
  let fired=0;
  for(const p of g.pieces)if(u.ammo&&fired<u.alive&&fireGun(p,e,!manual))fired++;
  g.reload=fired?(g.high?13:7):.6;
  if(fired)ev(g.high?'tasAt':'topAt',{x:u.cx,z:u.cz})}
// Engel sözleşmesi: merkez x,z, yarıçap r, yükseklik h, kalan can hp, isteğe bağlı vur().
function shellObstacle(a){
  for(const o of S.engeller)if(o.hp>0&&!(o.acik)&&!(o.vur&&o.team===a.u.team)&&(a.x-o.x)**2+(a.z-o.z)**2<=(o.r??1.6)**2&&a.y<height(a.x,a.z)+(o.h??3)){
    if(o.vur){o.vur(a);if(o.hp>0||a.high)return true;return a.left-->3?false:true}else o.hp=Math.max(0,o.hp-(a.high?45:60));return true}
  return false}
function impact(a){
  if(S.parts.length<1000)for(let i=0;i<4;i++)puff(a.x+rr(-1,1),a.z+rr(-1,1),rr(1,2),.38,1.4);
  ev('gulle',{x:a.x,z:a.z})}
function shellHits(a){
  const X=gx(a.x),Z=gx(a.z),r=a.high?3:1;
  for(let b=Math.max(0,Z-r);b<=Math.min(GN-1,Z+r)&&a.left;b++)
    for(let j=st0[Math.max(X-r,0)+GN*b+1];j<st0[Math.min(GN-1,X+r)+GN*b+2]&&a.left;j++){
      const m=S.men[who_[j]],v=m.u;if(!m.alive||m.gone||v.air>.3||a.hit.has(m))continue;
      const d2=(m.x-a.x)**2+(m.z-a.z)**2,R=a.high?4.6:v.k.rad+.68;
      if(d2>R*R)continue;
      a.hit.add(m);const by=v.team===a.u.team?null:a.u;
      const chance=(a.high?.85-.55*d2/(R*R):.9)*(v.big?.46:1)*v.b.def*(v.siper&&onden(v.siper,a.tx-a.x0,a.tz-a.z0)?.5:1);
      if(rnd()>chance)continue;
      // Gülle bir alayı bir kez sarsar, sonraki isabetleri az ekler: ilk yaylım kaçırmaz, üst üste gelenler kaçırır
      a.left--;v.morale=Math.max(0,v.morale-(a.kork===v?.011:.075));a.kork=v;
      if(v.solo){const hits=Math.min(7,Math.ceil(v.hp0*.18));for(let i=0;i<hits&&m.alive;i++)hurt(m,by)}
      else{m.vx=(a.tx-a.x0)/a.len*6;m.vz=(a.tz-a.z0)/a.len*6;m.stun=S.t+.5;hurt(m,by)}}}
function gunsStep(){
  for(const u of S.units)if(u.gun)gunStep(u);
  let w=0;
  for(const a of S.gulleler){
    a.px=a.x;a.py=a.y;a.pz=a.z;
    const prev=a.travel;a.travel+=DT*a.speed;
    const f=a.travel/a.len;
    a.x=a.x0+(a.tx-a.x0)*f;a.z=a.z0+(a.tz-a.z0)*f;
    const ground=height(a.x,a.z);
    a.y=f>=1?ground+.25:a.y0+(a.ty-a.y0)*f+4*a.rise*f*(1-f);
    if(shellObstacle(a)){impact(a);continue}
    if(a.high&&f>=1){a.x=a.tx;a.z=a.tz;impact(a);shellHits(a);continue}
    if(!a.high){
      if(prev<a.len&&f>=1)impact(a);
      if(a.y<ground){impact(a);continue}
      if(a.y<ground+2&&a.travel>2)shellHits(a);
      if(!a.left||a.travel>a.len+10){if(f<1)impact(a);continue}}
    S.gulleler[w++]=a}
  S.gulleler.length=w}
function unitStep(u,t){if(!u.alive||u.gone||u.pauseT>t){u.eng=0;return}if(S.agr){u.iv+=(clamp((u.vel-u.vo)/DT,-6,6)-u.iv)*DT*8;u.vo=u.vel}
  let sx=0,sz=0,en=0,fl=0,err=0,n=0;if(SUG&&S.step%6===u.id%6){let s=0;if(suEt(u))for(const m of u.men)if(m.alive&&!m.gone)s+=Math.min(1,suda(m.x,m.z)*1.4);u.su=s/Math.max(1,u.alive)}for(const m of u.men){if(!m.alive||m.gone)continue;n++;sx+=m.x;sz+=m.z;if(m.hit)en++;if(m.flanked>0){m.flanked-=DT;fl++}err+=m.err||0}
  if(!n){u.gone=true;return}
  u.pcx=u.cx??sx/n;u.pcz=u.cz??sz/n;u.cx=sx/n;u.cz=sz/n;u.eng+=(en/n-u.eng)*.15;u.flank+=(fl/n-u.flank)*.1;u.cohesion=err/n;u.loss*=1-DT/6;
  if(u.gem){u.eng=0;u.x=u.cx;u.z=u.cz;return}
  let e=u.target;const k0=u.k,B=u.b;B.atk=B.def=B.spd=B.arrow=B.leech=1;B.tgt=0;
  for(const f of S.fx)if(f.mods&&(f.u?f.u===u:f.team===u.team&&(f.army||Math.hypot(u.cx-f.x,u.cz-f.z)<f.r+(u.solo?2:5))))for(const q in f.mods)q==='tgt'?B.tgt+=f.mods.tgt:B[q]*=f.mods[q];
  yorStep(u,B);
  if(S.walls[u.team]){B.def*=1-.07*S.walls[u.team];B.tgt+=.03*S.walls[u.team]}
  if(u.siren>t){B.atk*=.9;B.tgt-=.05}if(u.basinc>t){B.spd*=.82;B.tgt-=.07}if(u.fac==='sis'&&u.eng<.05)B.arrow*=.6;
  if(ENG&&S.step%10===u.id%10)ortu(u);if(u.siper&&u.siper.taraf===u.team)B.tgt+=.14;
  if(TEP.length)tepeStep(u,B);if(SUR&&u.team!==SUR.D&&SUR.gedik.length&&u.air<.3&&!u.solo){const s=surS(u.cz);if(s>-6&&s<10&&SUR.gedik.some(p=>Math.abs(u.cx-p.x)<GG+3)){B.atk*=.85;B.def*=1.15}}if(SUR&&u.team===SUR.D){if(u.ust)B.tgt+=.1;if(Math.hypot(u.cx-SUR.meydan.x,u.cz-SUR.meydan.z)<SUR.meydan.r+5&&!SUR.meydan.dustu&&u.morale<.32&&!u.rout)u.morale=.32}
  if(u.su>.05){B.atk*=1-.12*u.su;B.def*=1+.12*u.su;B.tgt-=.03*u.su}
  const k=u.kk||(u.kk={});k.walk=k0.walk*B.spd;k.run=k0.run*B.spd;
  if(e&&(!e.alive||e.gone||(e.rout&&!(u.big&&!u.solo&&Math.hypot(e.x-u.x,e.z-u.z)<45)))){u.target=null;if(u.order&&u.order.type==='attack')halt(u)}
  if(u.dirty&&t-u.dirty>1.5&&u.eng<.05)reslot(u);
  // moral
  let near=0,gen=0,rn=0;for(const o of S.units){if(o===u||!o.alive||o.gone)continue;const d=Math.hypot(o.cx-u.cx||0,o.cz-u.cz||0);if(o.team===u.team){if(o.rout&&d<40)rn++;if(o.lord&&!o.rout&&d<42)gen=1}else if(!o.rout&&d<32){near++;if(o.solo&&!o.lord)B.tgt-=.05;if(u.fac==='derin')o.basinc=t+.2;else if(soy(u.fac)==='deniz')o.siren=t+.2}}
  u.genNear=gen;
  const lost=u.solo?(1-u.men[0].hp/u.hp0)*.8:1-n/u.n0,rate=u.solo?0:u.loss/u.n0,tgt=clamp(1.03+(u.team?S.lv.mb:S.lv.mr)-lost*1.02-rate*1.25-Math.min(.34,u.flank*1.7)-Math.min(.24,rn*.08)+(gen?u.fac==='bogaz'?.2:.12:0)+u.moral-(S.lords[u.team]&&!S.lords[u.team].alive?.08:0)-(S.left&&S.left[u.team]<.3&&S.left[1-u.team]>.5?.12:0)+(u.fac==='yigit'?.06:u.fac==='harami'?-.08:0)+B.tgt-(u.eng>.05&&near>1?.05*(near-1):0),0,1);
  if(!u.feint)u.morale+=(tgt-u.morale)*DT*(tgt<u.morale?(u.fac==='yigit'?.34:.5):(u.fac==='yigit'?.3:.16));u.morale=clamp(u.morale,0,1);
  if(u.fear&&!u.rout&&!S.over){
    if(u.morale<(u.fear.esik??.45)||u.pressure>=Math.max(3,u.n0*.11)){
      u.panic=t+Math.max(.1,u.fear.sure??8);u.fear=null;u.back=u.yaw+PI;halt(u);u.air=u.pair=0;
      log(who(u)+' ürktü!',u.team?'g':'r')}
    u.pressure*=1-DT/2}
  if(u.panic){
    if(t<u.panic){u.x=u.cx;u.z=u.cz;u.yaw=u.back;u.vel=k.run;return}
    u.panic=0;halt(u);if(u.morale<.3&&soy(u.fac)!=='iskelet')startRout(u)}
  if(u.lure&&!u.spent&&t+1e-8>=(u.lure.an??40)&&!S.over)feint(u,false);
  if(u.feint){feintStep(u,t);e=u.target}
  if(u.counter&&(t>u.counter.until||u.target!==u.counter.enemy||!fighting(u.target)))u.counter=null;
  if(!u.rout){if(!u.feint&&u.morale<(u.solo?.14:.2)&&!S.over){if(soy(u.fac)==='iskelet'){if(!u.crumble){u.crumble=1;log(who(u)+' dağılıyor!',u.team?'g':'r')}if(S.step%30===u.id%30){let c=Math.ceil(u.n0*(u.fac==='mahzen'?.025:.035));if(u.solo)hurt(u.men[0]);else for(const m of u.men)if(c>0&&m.alive&&rnd()<.3){c--;m.risen=1;hurt(m)}}}else startRout(u)}else u.crumble=0}
  else{u.x=u.cx;u.z=u.cz;
    if(u.rallied<(u.fac==='yigit'?4:3)&&t-u.routT>(u.fac==='yigit'?5:9)&&near===0&&u.morale>.42&&(u.solo||n>u.n0*.25))unrout(u);
    return}
  // atılış gücü (Bellerophon, Köroğlu)
  if(u.dive){const v=u.dive,D=v.low?.75:1.25;v.t+=DT/D;const q=Math.min(1,v.t);u.x=v.x0+(v.x-v.x0)*q;u.z=v.z0+(v.z-v.z0)*q;const m=u.men[0];if(SUR&&v.low&&surArada(m.x,m.z,u.x,u.z)){u.x=m.x;u.z=m.z;u.dive=null;u.air=0;return}m.x=u.x;m.z=u.z;m.yaw=u.yaw=Math.atan2(v.x-v.x0,v.z-v.z0);m.sp=9;u.pair=u.air;u.air=v.low?.12*Math.sin(q*PI):Math.sin(Math.min(1,q*1.02)*PI)*1.7;if(v.low&&S.step%4===0)blast(u,u.x,u.z,4.5,v.yol??.16,9);if(q>=1){blast(u,u.x,u.z,v.low?8:10,v.son??(v.low?.2:.38),15);u.air=0;u.dive=null;for(let i=0;i<14;i++)puff(u.x+rr(-5,5),u.z+rr(-5,5),rr(1.2,2.6),.3,rr(.8,1.8));ev('kaya',{x:u.x,z:u.z})}return}
  // uçuş: uzak hedefe havadan gider, yanına inince hücum etmiş sayılır
  u.pair=u.air;if(u.fly){const o=u.order,D=o?o.type==='move'?Math.hypot(o.x-u.cx,o.z-u.cz):e?Math.hypot(e.cx-u.cx,e.cz-u.cz):0:0,up=o&&(u.air>.05?D>(o.type==='move'?7:15):D>26);u.air=clamp(u.air+(up?.75:-1.3)*DT,0,1)}
  // ejder alevi: temas anında
  if(u.fac==='ejder'&&u.type!=='okcu'&&u.eng>.05&&t-u.breathT>26){u.breathT=t;ev('alev',{u});for(const m of u.men)if(m.alive&&m.hit&&m.tg){const s=Math.sin(m.yaw),c=Math.cos(m.yaw),y=height(m.x,m.z)+(u.solo?3:1.7);for(let i=0;i<(u.solo?12:3);i++)flame(m.x+s*.5,y,m.z+c*.5,s*rr(3,8),c*rr(3,8),u.solo?2:1);if(m.tg.u.fear)m.tg.u.pressure+=2;if(rnd()<.42)hurt(m.tg,u,true)}}
  // hareket
  let want=0,dx=0,dz=0,d=0;const o=u.order;
  if(o){
    if(o.type==='move'){dx=o.x-u.x;dz=o.z-u.z;d=Math.hypot(dx,dz);if(d<.4&&u.cohesion<2.5){u.order=null;u.forced=false}want=d>.15?(o.run?k.run:k.walk):0;want=Math.min(want,.4+d*1.6);
      if(u.forced&&t-u.forceT>9)u.forced=false}
    else if(u.ranged&&!u.counter&&e){ride(u,e);dx=u.wx;dz=u.wz;d=1;want=k.run*.87}
    else if(e){dx=e.cx-u.x;dz=e.cz-u.z;d=Math.hypot(dx,dz);
      if(u.type==='okcu'&&!u.counter&&u.ammo>0){want=d>u.range*(u.gun?1:.9)?(o.run?k.run:k.walk):0;if(!u.ust)turn(u,Math.atan2(dx,dz),1.2)}
      else{want=o.run&&d<70?k.run:o.run&&u.big?k.run:o.run?k.run*.8:k.walk;if(u.eng<.03||mounted(u))turn(u,Math.atan2(dx,dz),1.4);if(Math.abs(wrap(u.yaw-u.slotYaw))>1.1)reslot(u);want=Math.min(want,d*1.5)}}
  }
  if(!u.forced){if(u.eng>.03)want=Math.min(want,u.solo?1.6:mounted(u)?2.2:.5)}
  // dağılan birlik toplansın
  const slack=u.solo?20:mounted(u)||u.huge?9:5;if(u.air>.3)want=Math.max(want,k.run*.9);if(u.eng<.03)want*=clamp(1.7-u.cohesion/slack,.22,1);
  u.vel+=clamp(want-u.vel,-7*DT,(mounted(u)||u.solo?5:4)*DT);
  if(ENG){u.yol=null;if(mounted(u)&&!u.solo&&u.air<.3&&o&&!u.ranged&&d>1&&(u.yol=gecit(u.x,u.z,u.x+dx,u.z+dz))){dx=u.yol[0]-u.x;dz=u.yol[1]-u.z;d=Math.hypot(dx,dz)||1;if(u.eng<.05)want=o.run?k.run:k.walk;turn(u,Math.atan2(dx,dz),2);u.vel+=clamp(want-u.vel,-7*DT,5*DT)}}
  if((SUR||SUG&&suEt(u))&&u.air<.3){if(!ENG)u.yol=null;
    if(!u.yol&&o&&!u.ranged&&d>1&&want>0&&(u.yol=yolBul(u.x,u.z,u.x+dx,u.z+dz,u))){dx=u.yol[0]-u.x;dz=u.yol[1]-u.z;d=Math.hypot(dx,dz)||1;if(u.eng<.05){turn(u,Math.atan2(dx,dz),1.6);want=(o.run?k.run:k.walk)*clamp(1.7-u.cohesion/slack,.4,1);u.vel+=clamp(want-u.vel,-7*DT,5*DT)}}
    if(u.su>.1)u.vel=Math.min(u.vel,(u.big||u.solo?4.4:3)*(1-.55*u.su))}
  if(d>.01){const q=Math.min(d,u.vel*DT);u.x+=dx/d*q;u.z+=dz/d*q}else u.vel*=.8;
  if(u.eng>.12&&!u.forced&&!(u.siper&&!u.order)){const f=.5*DT;u.x+=(u.cx-u.x)*f;u.z+=(u.cz-u.z)*f}
  if(u.ranged&&!u.counter){
    u.aim=u.eng>(u.range<35?.32:.08)?null:e&&fighting(e)&&Math.hypot(e.cx-u.cx,e.cz-u.cz)<=u.range?e:pickArrowTarget(u);
    if(u.aim){u.shotT+=DT;if(u.shotT>5.4){u.shotT=0;if(!--u.ammo){bowMode(u,false);if(!u.team)log(u.name+' artık hücum edecek, ok kalmadı','y')}}}
    else u.shotT=Math.min(u.shotT,2.8)}
  if(!u.gun&&u.type==='okcu'&&!u.counter){u.aim=u.eng>.04||u.vel>.3||u.ammo<=0||u.cohesion>(u.ust?16:4)?null:(e&&Math.hypot(e.cx-u.x,e.cz-u.z)<u.range?e:(S.step+u.id*7)%15===0||!u.aim||u.aim.rout||!u.aim.alive||u.aim.gone?pickArrowTarget(u):u.aim);
    if(u.aim){if(!o&&!u.ust)turn(u,Math.atan2(u.aim.x-u.x,u.aim.z-u.z),.25);u.shotT+=DT;if(u.shotT>5.2){u.shotT=0;u.ammo--;if(u.ammo===0&&!u.team)log('Okçuların oku bitti','y')}}else u.shotT=Math.min(u.shotT,2.8)}
}
function turn(u,y,r){u.yaw=wrap(u.yaw+clamp(wrap(y-u.yaw),-r*DT,r*DT))}
let PX_=0,PZ_=0;function push(i,mx_,mz_,X,Z,me,my,fl,so,big){let px=0,pz=0;for(let b=-1;b<=1;b++){const c0=X-1+GN*(Z+b),e=st0[c0+4];for(let j=st0[c0+1];j<e;j++){const dx=mx_-ax[j],dz=mz_-az[j],d2=dx*dx+dz*dz;if(d2>9)continue;if(who_[j]===i||(aT[j]&2)!==fl)continue;const om=aR[j]>my*1.5,r=(my+aR[j])*(aU[j]===me?.92:1);
    if(d2<r*r&&d2>1e-6){const d=Math.sqrt(d2),q=(r-d)/d*(so?.25:big?(om?3:1):(om?6:4.5));px+=dx*q;pz+=dz*q}}}PX_=px;PZ_=pz}
function seek(x0,x1,z0,z1,mx_,mz_,tm,rp){let bj=-1,bd=1e9;for(let b=z0;b<=z1;b++){const e=st0[x1+GN*b+2];for(let j=st0[x0+GN*b+1];j<e;j++){const f=aT[j];if((f&1)===tm||f&2)continue;const dx=ax[j]-mx_,dz=az[j]-mz_,d=dx*dx+dz*dz+(f&4?rp:0);if(d<bd){bd=d;bj=j}}}return bj}
function strike(m,u,g,t,K,mo,so,reach){m.hit=true;const o=g,ou=o.u,rel=Math.abs(wrap(Math.atan2(m.x-o.x,m.z-o.z)-o.yaw)),back=rel>1.9;if(back)o.flanked=1.5;
      const am=u.A*u.b.atk*(u.team?S.lv.atk:1)*(.6+.4*u.morale);
      if(so){ // canavar ve lider: geniş vuruş
        m.swing=(m.swing||rr(.5,1.2))-DT;if(m.swing<=0){m.swing=u.lord?1.35:1.7;m.sw=1;let c=u.lord?3:4;const s=Math.sin(m.yaw),co=Math.cos(m.yaw),q=men[0]&&S.men,X2=gx(m.x+s*1.5),Z2=gx(m.z+co*1.5);
          for(let b=-2;b<=2&&c>0;b++)for(let a=-2;a<=2&&c>0;a++)for(let c0=clamp(X2+a,0,GN-1)+GN*clamp(Z2+b,0,GN-1),j=st0[c0+1];j<st0[c0+2]&&c>0;j++){const v=S.men[who_[j]];if(v.u.team===u.team||!v.alive||v.gone||v.u.air>.3)continue;const dx=v.x-m.x,dz=v.z-m.z,d=Math.hypot(dx,dz);if(d>reach+.8||dx*s+dz*co<d*.2)continue;c--;
            if(v.u.solo){const n=(u.lord?4.2:4.6)*am*v.u.Dm*v.u.b.def*1.5;for(let i=0;i<n;i++)if(i+1<=n||rnd()<n-i)hurt(v,u,true);sars(v,dx,dz,1.6);c=0}else{if(rnd()<.62*am*v.u.Dm*v.u.b.def*1.3)hurt(v,u,true);if(!v.u.huge){const q=S.agr?v.u.sav:1;v.vx+=dx/d*rr(3,7)*q;v.vz+=dz/d*rr(3,7)*q;v.stun=t+(S.agr?.25+.25*q:.5);savur(v,(1.4+v.seed)*q)}sars(v,dx,dz,1.6)}}
          puff(m.x+s*3,m.z+co*3,1.6,.2,1);ev('vurus',{u})}}
      else{let p=K.atk*ou.Dm*(back?2.2:1)*.75*(ou.rout?2.5:1)*am;const ml=ou.big||ou.type==='canavar';
      if(u.type==='mizrak'&&ml)p*=3.2;if(u.big&&ou.type==='mizrak'&&!back)p*=.45;
      if(u.fac==='yigit'&&0)p*=1;
      if((mo||u.huge&&m.sp>3.6)&&m.sp>(mo?5.5:3.6)){const brace=ou.type==='mizrak'&&rel<1.1&&ou.vel<3;p=(brace?.25:back?3.6:2.4)*(mo?1:.35)*u.huc*u.A*u.b.atk*(u.team?S.lv.atk:1);p*=ou.Dm;if(ml)p*=.35;if(ou.huge)p*=.6;if(ou.solo)p*=.5;if(brace&&rnd()<1.5*DT*u.Dm*1.6)hurt(m,ou,true)}
      else if(!mo&&m.sp>3)p*=1.6*u.huc;
      if(u.counter&&u.counter.split&&u.counter.enemy===ou&&m.sp>3)p*=1.65;if(u.bow)p*=.62;if(ou.siper&&onden(ou.siper,o.x-m.x,o.z-m.z))p*=.5;if(u.siper&&u.siper.taraf===u.team&&ENG[gx(o.x)+GN*gx(o.z)]&&!o.u.siper)p*=1.5;if(TEP.length&&ou.air<.3)p*=clamp(1+(tepY(m.x,m.z)-tepY(o.x,o.z))*.15,.85,1.18);p*=ou.b.def;if(rnd()<p*DT){if(!ou.solo&&(mo&&m.sp>5||u.huge)){const q=S.agr?ou.sav:1;o.vx=(m.vx*.6+rr(-2,2))*q;o.vz=(m.vz*.6+rr(-2,2))*q;savur(o,(mo?m.sp*.26:1.5)*q);puff(o.x,o.z,1.5,.28,1.2)}else if(S.agr&&ou.solo)sars(o,o.x-m.x,o.z-m.z,.5);hurt(o,u,true)}
      else if(S.agr&&!ou.solo&&rnd()<(mo&&m.sp>5?2.2:.45)*DT)sars(o,o.x-m.x,o.z-m.z,mo||u.huge?1.4:.9)}
      if(rnd()<.3*DT)spark((m.x+o.x)/2,height(m.x,m.z)+1.4,(m.z+o.z)/2)}
// Ürken hayvan yalnız komşu hücrelerdeki askerleri ezer.
function trample(m,X,Z,s,c,t){
  for(let b=Z-1;b<=Z+1;b++)for(let j=st0[X-1+b*GN+1];j<st0[X+1+b*GN+2];j++){
    const o=S.men[who_[j]];if(o.u===m.u||!o.alive||o.u.air>.3||o.stun>t)continue;
    const x=o.x-m.x,z=o.z-m.z;
    if(x*x+z*z>(m.u.solo?6:2.6)||x*s+z*c<0)continue;
    const side=x*c>z*s?7:-7;{const q=S.agr?o.u.sav:1;o.vx=(s*4+c*side)*q;o.vz=(c*4-s*side)*q;o.stun=t+(S.agr?.3+.35*q:.65);sars(o,o.vx,o.vz,1);savur(o,1.3*q)}
    if(!o.u.solo&&rnd()<.055)hurt(o,o.u.team===m.u.team?null:m.u)}}
function manStep(m,i,t){const u=m.u;if(m.gone)return;const mo=mounted(u),k=u.kk||u.k,K=u.k,so=u.solo;
  if(!m.alive){if(m.riseT&&t>m.riseT&&u.alive&&!u.gone&&!S.over){m.risen=1;stand(m);glow(m.x,height(m.x,m.z)+.5,m.z,PWC.iskelet,.5);return}if(S.agr){if(m.dead<1||m.vx||m.vz||m.yh||m.ep||m.er)devril(m,u)}else if(m.dead<1||m.vx||m.vz){m.dead=Math.min(1,m.dead+DT*2.4);m.x+=m.vx*DT;m.z+=m.vz*DT;m.vx*=.88;m.vz*=.88;if(Math.abs(m.vx)+Math.abs(m.vz)<.02)m.vx=m.vz=0}return}
  if(u.pauseT>t){m.sp=m.vx=m.vz=0;return}
  if(m.bin){binStep(m,u,t);if(m.bin)return}
  if(m.tir>0){if(SUR){tirmanStep(m,u,t);return}m.tir=0}
  const X=gx(m.x),Z=gx(m.z),men=S.men;let px=0,pz=0;
  // itişme (3x3 göz)
  if(so&&u.lord&&u.dive)return;const my=K.rad,air=u.air>.3;if(m.rise>0)m.rise-=DT;
  const mx_=m.x,mz_=m.z;push(i,mx_,mz_,X,Z,u.id,my,air?2:0,so,mo||u.huge);px=PX_;pz=PZ_;
  // hedef arama, sırayla
  let g=m.tg;if(g&&(!g.alive||g.gone))g=m.tg=null;
  const dolan=ENG&&mo&&!so&&!air;if(dolan&&g&&gecit(m.x,m.z,g.x,g.z)&&Math.hypot(g.x-m.x,g.z-m.z)>K.reach+1)g=m.tg=null;
  const kiyi=!air&&(SUR||SUG&&suEt(u));if(kiyi&&g&&(SUR?g.u.air<.3&&surArada(m.x,m.z,g.x,g.z):!m.hit&&suGecit(m.x,m.z,g.x,g.z)&&Math.hypot(g.x-m.x,g.z-m.z)>K.reach+1))g=m.tg=null;
  if((i+S.step)%5===0){const atk=u.order&&u.order.type==='attack',R=u.rout||air||u.feint?0:u.ranged&&!u.counter||u.forced?1:(so?(atk||u.eng>.03||!u.order?6:3):u.type==='okcu'?2:mo?(atk||u.eng>.03?6:3):(atk||u.eng>.03?5:3));g=null;let bd=1e9;
    if(R){const x0=Math.max(0,X-R),x1=Math.min(GN-1,X+R),z0=Math.max(0,Z-R),z1=Math.min(GN-1,Z+R);
      const bj=seek(x0,x1,z0,z1,mx_,mz_,u.team?1:0,mo?0:25);if(bj>=0){g=men[who_[bj]];if(!g.alive||g.gone||SUR&&kiyi&&surArada(m.x,m.z,g.x,g.z))g=null}}
    m.tg=g}
  let tx=0,tz=0,yaw=u.yaw,mx=k.run*(m.stun>t?4:1.25),bd=1e9;m.hit=false;
  if(g){bd=Math.hypot(g.x-m.x,g.z-m.z)}
  if(u.panic){
    g=m.tg=null;const s=Math.sin(u.back),c=Math.cos(u.back);
    tx=clamp(s*k.run,(-FX-m.x)*3,(FX-m.x)*3);tz=clamp(c*k.run,(FZ0-m.z)*3,(FZ1-m.z)*3);
    if(m.sp>2)trample(m,X,Z,s,c,t)}
  else if(u.rout){const dir=u.team?1:-1,a=(m.seed-.5)*1.2,v=(mo?9:4.5)*(.85+m.jx);tx=Math.sin(a)*v;tz=Math.cos(a)*v*dir;if(Math.abs(m.x)>FX)tx=-Math.sign(m.x)*2;
    if(dolan){const w=gecit(m.x,m.z,m.x,dir*110);if(w){const a=w[0]-m.x,b=w[1]-m.z,l=Math.hypot(a,b)||1;tx=a/l*v;tz=b/l*v}}
    if(kiyi){const w=yolBul(m.x,m.z,m.x,dir*110,u);if(w){const a=w[0]-m.x,b=w[1]-m.z,l=Math.hypot(a,b)||1;tx=a/l*v;tz=b/l*v}}
    if(m.z>FZ1+22||m.z<FZ0-22||GEM&&u.team===GEM.L&&m.z*SEY>110){m.gone=true;u.alive--;return}}
  else{
    const reach=K.reach+(g?g.u.k.rad-.5:0);
    if(g&&(!u.ranged||u.counter)&&!u.forced&&!(u.type==='okcu'&&bd>3)){const dx=g.x-m.x,dz=g.z-m.z;yaw=Math.atan2(dx,dz);const v=mo?(m.sp>5?m.sp:3.6):bd>reach?Math.max(3,Math.min(u.vel+1,k.run)):0;tx=dx/(bd||1)*v;tz=dz/(bd||1)*v}
    else{let[sx,sz]=slotPos(u,m.slot);if(dolan){const w=gecit(m.x,m.z,sx,sz);if(w)[sx,sz]=w}if(kiyi){const w=yolBul(m.x,m.z,sx,sz,u);if(w)[sx,sz]=w}const ex=sx+m.jx-m.x,ez=sz+m.jz-m.z;m.err=Math.hypot(ex,ez);
      let q=mo||so?1.3:1.9;tx=ex*q;tz=ez*q;const lim=Math.max(u.order&&!u.order.run?k.walk*1.7:k.run*.95,u.vel*1.25),l=Math.hypot(tx,tz);if(l>lim){tx*=lim/l;tz*=lim/l}
      const o=u.order;if(o&&u.vel>.1&&u.ranged&&!u.counter&&o.type==='attack'){tx+=u.wx*u.vel;tz+=u.wz*u.vel}
      else if(u.yol&&u.vel>.1){const a=u.yol[0]-u.x,b=u.yol[1]-u.z,l=Math.hypot(a,b)||1;tx+=a/l*u.vel;tz+=b/l*u.vel}
      else if(o&&u.vel>.1){let dx=o.type==='move'?o.x-u.x:(u.target?u.target.cx-u.x:0),dz=o.type==='move'?o.z-u.z:(u.target?u.target.cz-u.z:0),d=Math.hypot(dx,dz)||1;tx+=dx/d*u.vel;tz+=dz/d*u.vel}
      if(m.err<.25&&u.vel<.1){tx=tz=0}}
    if(g&&bd<reach+.35&&!air)strike(m,u,g,t,K,mo,so,reach);
  }
  if(m.stun>t){tx=ty0(m.vx);tz=ty0(m.vz)}
  tx+=px;tz+=pz;const v=Math.hypot(tx,tz);if(v>mx){tx*=mx/v;tz*=mx/v}
  const yv=S.agr&&!mo&&!so&&m.stun<=t&&tx*tx+tz*tz<m.vx*m.vx+m.vz*m.vz; // yavaşlayan piyade birkaç adımda durur, kalkışı gecikmez
  const ac=1-Math.exp(-(m.yh>0?.4:mo||so?3:m.stun>t?1.5:yv?3.6+1.2*Math.min(1.2,u.sav):7)*DT);m.vx+=(tx-m.vx)*ac;m.vz+=(tz-m.vz)*ac;if(kiyi&&SUG)suYuru(m,mo,so);if(SUR&&!air)surYuru(m,u,mo,so);else if(ENG&&!air)yuru(m,u,mo);else{m.x+=m.vx*DT;m.z+=m.vz*DT}m.sp=Math.hypot(m.vx,m.vz);
  if(m.sp>1.3&&!(g&&m.hit))yaw=Math.atan2(m.vx,m.vz);
  if(S.agr)agirStep(m,u);
  m.yaw+=wrap(yaw-m.yaw)*(1-Math.exp(-7*DT));
  m.phase+=DT*(so&&!u.lord||u.uid==='ejder_lider'?(m.sp>.4?1.5+m.sp*.75:0):mo?(m.sp>.6?5+m.sp*.75:0):(m.sp>.35?(2.5+m.sp*2.1)/(u.huge||u.solo?1.5:1):0));
  const charge=u.order&&(u.order.run||u.order.type==='attack')&&u.vel>1||u.eng>.03||(isInf(u)&&g)||so&&u.eng>.02;
  let a=u.rout?4:m.hit?1:(u.type!=='okcu'&&charge)?3:0;
  if((u.ranged||u.type==='okcu'&&!u.gun)&&!u.counter&&!u.rout&&!m.hit){a=2;const T0=2.9+m.cd*.9;let v0=0;if(u.aim){const q=u.shotT-T0;if(q>0&&q<1.3)v0=sst(0,1,q);else if(q>=1.3&&q<1.7)v0=-(1-(q-1.3)/.4);if(q>=1.3&&q-DT<1.3&&u.ammo>0)shoot(m,u.aim)}m.act=v0;if(v0<0)m.pact=v0}
  else if(so){m.sw=Math.max(0,(m.sw||0)-DT*2.2);m.act=m.sw}else m.act+=((a===3||a===1?1:0)-m.act)*DT*3.5;
  m.action=a;
  if(u.air>.3);else if(mo&&m.sp>5&&rnd()<2.8*DT)puff(m.x,m.z,rr(1.2,2.3),.15,rr(1.5,3));else if(!mo&&m.sp>3&&rnd()<.12*DT)puff(m.x,m.z,rr(.6,1.2),.12,rr(1,2));else if(m.hit&&rnd()<.12*DT)puff(m.x,m.z,rr(1,1.8),.1,rr(1.5,3));
}
function arrowsStep(){const men=S.men;let w=0;
  for(const a of S.arrows){a.t+=DT;a.x+=a.vx*DT;a.z+=a.vz*DT;a.vy-=9.8*DT;a.y+=a.vy*DT;const h=height(a.x,a.z);let rm=false;
    if(a.y<h+2+(S.air?FLY:0)&&a.vy<0){let hit=null;const X=gx(a.x),Z=gx(a.z);for(let b=-1;b<=1&&!hit;b++)for(let c=-1;c<=1&&!hit;c++)for(let c0=X+c+GN*(Z+b),j=st0[c0+1];j<st0[c0+2];j++){const o=men[who_[j]];const oy=a.y-h-o.u.air*FLY;if(o.u.team!==a.u.team&&o.alive&&oy<2+o.u.k.rad&&oy>-1&&(o.x-a.x)**2+(o.z-a.z)**2<(o.u.solo?3.4:o.u.big||o.u.huge?.8:.42)){hit=o;break}}
      if(hit){if(hit.u.fear)hit.u.pressure+=a.fire?2:1;if(rnd()<(a.u.bow?.18:.36)*(hit.u.siper&&onden(hit.u.siper,a.vx,a.vz)?.3:SUR&&hit.u.ust&&hit.u.team===SUR.D&&a.vz*SUR.sd>0?.32:1)*hit.u.Dm*hit.u.b.def*hit.u.b.arrow*hit.u.oka*a.u.A*a.u.b.atk*(a.u.team?S.lv.atk:1)*(hit.u.solo?1.7:1)){sars(hit,a.vx,a.vz,.6);hurt(hit,a.u)}else{sars(hit,a.vx,a.vz,.6);spark(a.x,a.y,a.z)}rm=true}}
    if(!rm&&a.y<h+.1){const v=Math.hypot(a.vx,a.vy,a.vz);S.stuck.push({x:a.x,y:h,z:a.z,dx:a.vx/v,dy:a.vy/v,dz:a.vz/v,fire:a.fire,t:0});if(S.stuck.length>450)S.stuck.shift();rm=true}
    if(!rm)S.arrows[w++]=a}
  S.arrows.length=w;for(const s of S.stuck)s.t+=DT;
  w=0;for(const p of S.parts){p.t+=DT;p.x+=p.vx*DT;p.y+=p.vy*DT;p.z+=p.vz*DT;if(p.k===1)p.vy-=9*DT;if(p.k===2){p.vx*=.94;p.vz*=.94}if(p.t<p.life)S.parts[w++]=p}S.parts.length=w}
// Boştaki piyade yakına gelen düşmana kendiliğinden karşılık verir. H ile durdurulan birlik yerinde kalır
function helpStep(){if(S.pending.some(u=>!u.team)||S.end&&S.end.tur==='dayan'&&!S.end.taraf)return;const R=S.lv.help;if(!R)return;for(const u of S.reds){if(!isInf(u)||!fighting(u)||u.feint||u.order||u.hold||u.eng>.05)continue;let b=null,bd=R;for(const e of S.blues){if(!fighting(e)||e.feint||e.ranged||mounted(e)&&u.type!=='mizrak')continue;const d=Math.hypot(e.cx-u.cx,e.cz-u.cz);if(d<bd){bd=d;b=e}}if(b)orderAttack(u,b)}}
// --- düşman komutanı (side: hangi ordu)
// Atış koridoru açılmıyorsa alayı açık kanada kaydır.
function gunOrders(u,t,live,dir,near){
  const g=u.gun;g.autoT=t;
  if(u.eng>.01||u.feint||u.counter)return;
  const e=gunTarget(u);
  if(e){g.blocked=0;if(u.target!==e)orderAttack(u,e,false);return}
  const far=gunTarget(u,true),[v,d]=near(u,live);
  if(!far){
    if(d<g.min&&t<100){if(!u.order)orderMove(u,u.x,clamp(u.z-dir*14,FZ0+6,FZ1-6),u.yaw,0,false)}
    else orderAttack(u,v,false);
    return}
  if(Math.hypot(far.cx-u.cx,far.cz-u.cz)>u.range){orderAttack(u,far,false);return}
  if(u.yer)return; // araba duvarındaki top yerini bırakmaz
  if(!g.blocked)g.blocked=t;
  if(t-g.blocked<3||u.order?.type==='move')return;
  const sign=u.x<0?-1:1;
  orderMove(u,Math.abs(u.x)<65?sign*72:u.x-sign*24,u.z,dir<0?PI:0,0,false)}
// Kuşatma komutanı. Savunan: geçitlerin ardında durur, ezilince meydana çekilir, meydana gireni kovar.
// Kuşatan: okçu ve topla başlar, kapıya iki alay yollar, geçit açılınca hepsi birden ve ayrı yerlerden yüklenir
function surAi(side,t,me,live,near,dist){
  const st=S.aiState[side],Y=SUR,M=Y.meydan,ser=me.filter(u=>fighting(u)&&!u.panic),yaya=ser.filter(u=>(isInf(u)||u.type==='canavar')&&!u.gun),G=gecitler(),L=S.lords[side],yon=side===Y.D?(Y.sd>0?PI:0):(Y.sd>0?0:PI),icte=e=>surS(e.cz)>-1.6&&e.air<.3||e.air>.3&&surS(e.cz)>0;
  const git=(u,x,z,run)=>{if(Math.hypot(x-u.x,z-u.z)>4&&(!u.order||u.order.type!=='move'||Math.hypot(u.order.x-x,u.order.z-z)>5))orderMove(u,x,z,yon,0,run)};
  for(const u of ser)if(u.gun&&!u.gun.abandoned&&u.ammo&&u.team===Y.D)gunOrders(u,t,live,side?-1:1,near);
  if(side===Y.D){
    const ici=live.filter(icte),mey=ici.filter(e=>dist(e,M)<M.r+8);
    if(!st.cek&&(yaya.filter(u=>!u.solo).length<=1||S.left&&S.left[side]<.45||mey.length&&M.say>1))st.cek=true;
    const yer=G.length?G:[{x:0,g:0}];yaya.forEach((u,i)=>{
      if(mey.length&&M.sav<30&&u.eng<.05){orderAttack(u,near(u,mey)[0]);return}
      const[e,d]=ici.length?near(u,ici):[null,1e9];if(u.target&&!icte(u.target)&&u.target.air<.3)halt(u);
      if(e&&d<(st.cek?22:48)&&u.eng<.05){if(u.target!==e)orderAttack(u,e);return}
      if(u.eng>.05||u.order&&u.order.type==='attack')return;
      if(st.cek)git(u,M.x+(i%3-1)*14,M.z-Y.sd*(6-(i/3|0)*10),true);else{const g=yer[i%yer.length],n=i/yer.length|0;git(u,clamp(g.x+(n%2?1:-1)*(n?16:0),-95,95),surZ(24+(n>2?12:0)),false)}});
    for(const u of ser)if(u.big&&!u.solo){if(u.ranged)continue;const[e,d]=ici.length?near(u,ici):[null,1e9];if(e&&d<75&&u.eng<.05){if(u.target!==e)orderAttack(u,e)}else if(!u.order&&u.eng<.05)git(u,(u.x<0?-1:1)*30,M.z,false)}
      else if(u.type==='okcu'&&!u.gun){const[e,d]=ici.length?near(u,ici):[null,1e9];if(u.ammo<=0&&!u.order){if(e&&d<60)orderAttack(u,e);else if(surS(u.z)<6)git(u,u.x,surZ(28),false)}}
    if(!Y.kapi.acik&&Y.kapi.hp>0&&S.left&&S.left[1-side]<.25&&S.left[side]>.5&&!st.huruc){st.huruc=true;kapiAc(side)}
    if(st.huruc)for(const u of ser)if(!u.target&&u.type!=='okcu'&&u.eng<.05)orderAttack(u,near(u,live)[0])
  }else{
    const cik=yaya.filter(u=>(u.mrd||sizar(u))&&!st.yuk),mv=SUR.mer.some(L=>L.hp>0);
    const topcu=ser.some(u=>u.gun&&u.ammo&&!u.gun.abandoned),ic=live.filter(icte);
    if(mv)for(const L of SUR.mer)if(L.hp>0&&!G.length)G.push({x:L.x,L:3,m:1});if(!G.length)st.yuk=0;if(!gecitler().length){// geçecek yer ve onu açacak kimse kalmadıysa kuşatan çekilir
      if(t>60&&!me.some(u=>fighting(u)&&!u.big&&!u.lord&&u.type!=='okcu'||fighting(u)&&u.ammo>0&&(u.gun||u.type==='okcu')||u.fly&&fighting(u))){for(const u of me)if(fighting(u))startRout(u);return}}const hazir=G.length>0&&(G[0].m||!topcu||G.length>1||t>150);if(hazir&&!st.yuk){st.yuk=t}
    yaya.sort((a,b)=>b.n0*b.A-a.n0*a.A).forEach((u,i)=>{
      if(u.fly){const o=live.filter(e=>e.type==='okcu'&&!e.gun&&e.eng<.2),h=o.length?o:ic.length?ic:live;if(u.eng<.05&&(!u.target||!fighting(u.target))&&(t>25||st.yuk))orderAttack(u,near(u,h)[0]);return}
      if(u.eng>.08&&!(Y.kapi.hp>0&&surS(u.cz)<-1))return;
      if(SUR.koc&&SUR.koc.hp>0&&SUR.koc.u===u&&SUR.kapi.hp>0){if(t>12&&!st.yuk&&(!u.order||u.order.type!=='move'))orderMove(u,0,surZ(-8.2-derinlik(u)/2),yon,0,true);if(!st.yuk||t<st.yuk+20)return}
      if((u.mrd||sizar(u))&&surS(u.cz)<-1.4){if(t>12&&(!u.order||u.order.type!=='move'||surS(u.order.z)<10)){st.mx??={};const n=st.mx[u.id]??=Object.keys(st.mx).length,X=bosYer([-26,27,-60,61][n%4]);orderMove(u,X,surZ(24),yon,0,true)}return}
      if(sizar(u)!==2&&(st.mx&&u.id in st.mx)&&!st.yuk&&surS(u.cz)<8){const ust=S.units.filter(o=>o.team===side&&st.mx[o.id]!=null&&fighting(o)&&surS(o.cz)>-1.4).length;if(ust<2&&u.alive>12){const X=bosYer([-26,27,-60,61][st.mx[u.id]%4]);if(u.eng<.05&&(!u.order||u.order.type!=='move'||surS(u.order.z)>6))orderMove(u,X,surZ(2),yon,0,true);return}}
      if(!st.yuk&&surS(u.cz)<-1.4){const on=u.solo||(st.on=[...(st.on||[]).filter(q=>yaya.includes(q)),...yaya.filter(q=>!q.solo&&!q.fly&&!(st.on||[]).includes(q)).sort((a,b)=>(SUR.koc&&SUR.koc.u===b)-(SUR.koc&&SUR.koc.u===a))].slice(0,2)).includes(u);
        if(on&&t>14)git(u,0,surZ(20),true);else git(u,clamp(u.x,-70,70),surZ(-46),false);return}
      const g=G.length?G[(i+(st.yuk|0))%G.length]:{x:u.cx},icim=surS(u.cz)>5;
      if(!icim&&u.order&&u.order.type==='move'&&surS(u.order.z)>10)return;
      if(!icim){orderMove(u,g.x,surZ(24),yon,0,true);u.forced=false;return}
      const[e,d]=ic.length?near(u,ic):[null,1e9];if(e&&d<(M.say>1?14:40)){if(u.target!==e)orderAttack(u,e)}else git(u,M.x+(i%3-1)*6,M.z,true)});
    for(const u of ser)if(u.big&&!u.solo){if(u.ranged){if(!u.target)orderAttack(u,near(u,live)[0]);continue}
      if(u.fly){const o=live.filter(e=>e.type==='okcu'&&e.eng<.3);if((!u.target||!fighting(u.target))&&u.eng<.05&&t>25)orderAttack(u,near(u,o.length?o:live)[0]);continue}
      if(!st.yuk||t<st.yuk+14||!gecitler().length)continue;if(surS(u.cz)<5){if(!u.order)orderMove(u,gecitler()[0].x,surZ(26),yon,0,true)}else{const[e,d]=ic.length?near(u,ic):[null,1e9];if(u.eng<.05){if(e&&d<60){if(u.target!==e)orderAttack(u,e)}else git(u,M.x,M.z,true)}}}
      else if(u.type==='okcu'&&!u.gun){const o=live.filter(e=>e.type==='okcu'&&e.ust),[e,d]=near(u,o.length?o:live);if(u.ammo<=0){if(st.yuk&&!u.order)orderMove(u,G[0].x,surZ(24),yon,0,true)}else if(u.eng<.05&&(d>u.range*.85||!o.length&&st.yuk&&t>st.yuk+20&&surS(u.cz)<-30)&&!u.order){if(d>u.range*.85){const q=Math.min(18,d-u.range*.75)/d;orderMove(u,u.x+(e.x-u.x)*q,Math.sign(1)*(u.z+(e.z-u.z)*q),yon,0,false)}else if(st.yuk)orderMove(u,G[0].x,surZ(20),yon,0,true)}}}
  if(L&&fighting(L)&&!L.dive){const kav=ser.some(u=>u!==L&&u.eng>.06);
    if(L.men[0].hp/L.hp0<.35){if(side!==Y.D&&ser.length===1&&L.eng<.05&&!me.some(u=>u!==L&&fighting(u))){startRout(L);return}if(!L.order)git(L,side===Y.D?M.x:0,side===Y.D?M.z+Y.sd*8:surZ(-60),true)}
    else if(side===Y.D){const ici=live.filter(icte),[e,d]=ici.length?near(L,ici):[null,1e9];if(e&&d<34&&L.eng<.05){if(L.target!==e)orderAttack(L,e)}else if(!L.order&&L.eng<.05)git(L,0,surZ(st.cek?44:32),false)}
    else if(st.yuk&&t>st.yuk+18&&gecitler().length){if(surS(L.cz)<5&&!L.fly){if(!L.order)orderMove(L,gecitler()[0].x,surZ(22),yon,0,true)}else{const[e,d]=near(L,live.filter(icte).length?live.filter(icte):live);if(L.eng<.05&&d<40){if(L.target!==e)orderAttack(L,e)}}}
    aiPower(side,L,live,me,kav)}}
function aiStep(t,side=BLU){const me=side?S.blues:S.reds,en=(side?S.reds:S.blues).filter(e=>e.alive&&!e.gone),live=en.filter(fighting),dir=side?-1:1;if(!live.length)return;
  for(const u of me)if(u.type==='canavar'&&canHazir(u))canKullan(u,BEC[u.fac].tur==='pike'||BEC[u.fac].tur==='hucum'?20:14);
  const st=S.aiState[side]||(S.aiState[side]={go:false,flank:{}}),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),near=(u,f)=>{let b=null,bd=1e9;for(const e of f){const d=dist(u,e);if(d<bd){bd=d;b=e}}return[b,bd]};
  if(SUR){surAi(side,t,me,live,near,dist);return}
  if(GEM&&gemAi(side,t,me,en))return;
  const chasing=new Set();
  if(live.some(v=>v.feint)||me.some(u=>u.chase))for(const u of me)if(fighting(u)&&!u.feint&&!u.counter&&(isInf(u)||u.big&&!u.solo)&&chaseDecision(u,live,dist))chasing.add(u);
  const inf=me.filter(u=>!u.feint&&!u.counter&&!chasing.has(u)&&(isInf(u)||u.type==='canavar')&&fighting(u)),eInf=live.filter(isInf),hurtBy=me.reduce((a,u)=>a+u.n0-u.alive,0);
  let guard=null,hostile=null;
  if(S.toplar.length){
    const guns=me.filter(u=>u.gun&&fighting(u)&&!u.gun.abandoned&&u.ammo);
    hostile=live.filter(u=>u.gun&&!u.gun.abandoned&&u.ammo);
    if((hostile.length||guns.length)&&S.spec.sides[side].bekle==null)st.go=true; // mevzide bekleyen taraf topu var diye hattını bırakmaz
    for(const u of guns)gunOrders(u,t,live,dir,near);
    if(guns.length&&!guns[0].yer&&inf.length>1&&(t<24||live.some(v=>v.big&&dist(guns[0],v)<38))){
      const u=guns[0],[threat,d]=near(u,live);
      guard=near(u,inf.filter(e=>e.type==='mizrak'))[0];
      if(guard&&guard.eng<.04){
        if(d<30)orderAttack(guard,threat);
        else{const x=clamp(u.x+(u.x<0?19:-19),-100,100),z=u.z-dir*4;
          if(Math.hypot(guard.x-x,guard.z-z)>6)orderMove(guard,x,z,u.yaw,0,false)}}}}
  // hattı tutan taraf kovalamaz ama dibine gelene karşılık verir, liderin gücünü kullanır
  const tut=()=>{for(const u of inf){if(u.target&&dist(u,u.target)>30)halt(u);if(!u.order&&u.eng<.05){const[e,d]=near(u,live);if(e&&d<20&&!(mounted(e)&&u.type!=='mizrak'))orderAttack(u,e)}}
    const L=S.lords[side];if(L&&fighting(L)&&!L.dive)aiPower(side,L,live,me,inf.some(u=>u.eng>.06))};
  if(S.end&&S.end.tur==='dayan'){
    if(side===S.end.taraf){for(const u of me)if(!inf.includes(u)&&!(u.gun&&u.ammo)&&fighting(u)&&u.target&&dist(u,u.target)>12)halt(u);tut();return}
    st.go=true
  }else if(S.pending.some(u=>u.team===side)&&hurtBy<S.lv.hurt*2+60){tut();return} // çok kayıp verirse beklemeyi bırakır
  if(S.joined[side]){st.go=true;if(me.some(u=>u.ping&&t-u.ping.t<.5))return;for(const u of me)if(u.ping&&u.ping.pusu&&t-u.ping.t<4&&fighting(u)){
    const arch=live.filter(e=>e.type==='okcu'),rear=live.filter(e=>(u.x-e.x)*Math.sin(e.yaw)+(u.z-e.z)*Math.cos(e.yaw)<0);
    orderAttack(u,near(u,arch.length?arch:rear.length?rear:live)[0])}}
  if(!st.go&&(t>(S.spec.sides[side].bekle??S.lv.go*(S.spec.attacker===1-side?1.8:1))||hurtBy>S.lv.hurt||inf.some(u=>near(u,live)[1]<48)))st.go=true;
  if(!st.go)return;
  // dörtnala dolaşan atlı okçu kovalanmaz, ama duran ya da yanaşan okçuya hat da saldırır
  const kosan=e=>e.ranged&&e.vel>2,raiders=live.filter(e=>e.ranged&&!e.feint),lineTargets=live.filter(e=>!kosan(e)&&!e.feint);
  const taken=new Map();for(const u of inf)if(u.target)taken.set(u.target,(taken.get(u.target)||0)+1);
  const saf=st.yedek&&!st.sal&&inf.length>1?inf.filter(u=>u!==st.yedek):inf,line=saf.length?saf.reduce((a,u)=>a+u.z,0)/saf.length:0;
  // siperdeki savunma hattını bırakmaz: dibine geleni karşılar, sonra yerine döner; düşman eriyince ileri çıkar
  if(HAT.length&&!st.cik&&(st.go&&S.spec.attacker===side||t>200||S.left&&S.left[1-side]<S.left[side]-.35))st.cik=true;
  const hatlar=HAT.filter(h=>h.taraf===side)[0],hatDis=e=>hatF(hatlar,e.cx,e.cz)>9;
  const oz=IRM&&inf.length?Math.sign(inf.reduce((a,u)=>a+u.cz-irmZ(u.cx),0)):0,onde=e=>(e.cz-irmZ(e.cx))*oz<-IRM.en-1; // karşı kıyıda
  if(IRM&&!st.cik&&(t>240||S.left&&S.left[1-side]<S.left[side]-.35))st.cik=true;
  const kiyi=IRM&&!st.cik&&!HAT.length&&S.spec.attacker===1-side&&live.filter(onde).length*2>=live.length;
  // geçen taraf geçit başında toplanır, sonra hep birlikte yüklenir
  if(IRM&&oz&&!kiyi&&!st.gec&&live.filter(onde).length*2>=live.length){
    st.t0??=t;let hazir=0;const al=[...inf].sort((a,b)=>a.x-b.x),pay=IRM.g.map(()=>0);
    for(const u of al){const w=Math.min(u.files,u.alive)*u.k.sx,i=IRM.g.reduce((p,q,j)=>Math.abs(q.x-u.x)+pay[j]*.5<Math.abs(IRM.g[p].x-u.x)+pay[p]*.5?j:p,0),g=IRM.g[i],n=Math.round(pay[i]/Math.max(1,w));pay[i]+=w;
      const x=clamp(g.x+[0,-1,1,0,-1,1,0,-1,1][n%9]*(w+2),-FX+8,FX-8),z=irmZ(x)+oz*(IRM.en+9+derinlik(u)/2+(n/3|0)*14);if(Math.hypot(x-u.x,z-u.z)<7)hazir++;else if(u.eng<.05&&(!u.order||u.order.type!=='move'))orderMove(u,x,z,oz>0?PI:0,0,true)}
    if(hazir>=inf.length*.6||t-st.t0>18||inf.some(u=>u.eng>.1))st.gec=true}
  const ts=TEP.length&&!IRM&&!HAT.length&&S.spec.attacker===1-side?TEP.filter(q=>q.h>3&&q.z*-dir>-12).sort((a,b)=>Math.abs(a.x)-a.h*3-Math.abs(b.x)+b.h*3)[0]:null;
  if(ts&&!st.cik&&(t>220||S.left&&S.left[1-side]<S.left[side]-.35))st.cik=true;
  if(!S.yorSuz&&!st.sec&&st.go){st.sec=true;const a=inf.filter(isInf);if(a.length>=5&&a.length>eInf.length&&!HAT.length&&!IRM&&!ts)st.yedek=a.filter(u=>u.type!=='mizrak').sort((p,q)=>p.Dm-q.Dm)[0]}
  for(const u of inf){
    if(ts&&!st.cik&&u!==guard){const[e,d]=near(u,live),ex=e.cx-ts.x,ez=e.cz-ts.z,D=Math.hypot(ex,ez);if(u.target&&dist(u,u.target)>38)halt(u);
      if(d<24&&u.eng<.05){if(u.target!==e)orderAttack(u,e)}
      else if(!u.order&&u.eng<.05){st.yer??={};const y=st.yer[u.id]??=[clamp(u.x-ts.x,-ts.r*.9,ts.r*.9)*.8,0],x=ts.x+y[0],z=ts.z+dir*ts.r*.16;if(Math.hypot(x-u.x,z-u.z)>5)orderMove(u,x,z,side?PI:0,0,false)}
      continue}
    if(IRM&&oz&&!kiyi&&st.t0!=null&&!st.gec)break;
    if(u===guard)continue;
    if(kiyi){const yakin=live.filter(e=>!onde(e)&&!e.feint),[e,d]=yakin.length?near(u,yakin):[null,1e9];if(u.target&&(onde(u.target)||dist(u,u.target)>45))halt(u);
      if(e&&d<24&&u.eng<.05){if(u.target!==e)orderAttack(u,e)}
      else if(!u.order&&u.eng<.05){const g=IRM.g.reduce((p,q)=>Math.abs(q.x-u.x)<Math.abs(p.x-u.x)?q:p),x=g.x+clamp(u.x-g.x,-34,34),z=irmZ(x)+oz*(IRM.en+20+derinlik(u)/2);if(Math.hypot(x-u.x,z-u.z)>4)orderMove(u,x,z,oz>0?PI:0,0,false)}
      continue}
    if(u.yer&&!st.cik){
      const[e,d]=near(u,live);
      if(u.target&&dist(u,u.target)>16)halt(u);
      if(!u.order){const h=hatlar,arka=hatF(h,e.cx,e.cz)<-3||Math.abs(hatL(h,e.cx,e.cz))>h.L; // yalnız arkaya sarkana döner
        if(d<15&&arka&&u.eng<.05)orderAttack(u,e);else if(u.eng<.05&&Math.hypot(u.x-u.yer[0],u.z-u.yer[1])>2)orderMove(u,...u.yer,0,true)}
      continue}
    if(HAT.length&&!st.cik&&hatlar){const[e,d]=near(u,live);if(u.target&&hatDis(u.target))halt(u);if(!u.order&&u.eng<.05&&d<34&&!hatDis(e))orderAttack(u,e);continue}
    if(u===st.yedek&&!st.sal){const[e,d]=near(u,live);st.temas??=inf.some(o=>o.eng>.06)?t:null;const on=inf.filter(o=>o!==u);
      if(d<24||st.temas!=null&&t-st.temas>3||on.length<3||me.some(o=>o.rout&&isInf(o))||on.reduce((a,o)=>a+o.yor,0)>.5*on.length)st.sal=true;
      else{const z=on.reduce((a,o)=>a+o.z,0)/on.length-dir*10;if(!u.order&&Math.abs(z-u.z)>7)orderMove(u,u.x*.9,z,side?PI:0,0,false);continue}}
    if(u.target&&kosan(u.target)&&dist(u,u.target)>14)halt(u);
    if(!lineTargets.length)continue;
    if(u.order&&u.order.type==='attack'&&u.target&&fighting(u.target))continue;if(u.eng>.08)continue;
    let b=null,bs=1e9;for(const e of lineTargets){const d=dist(u,e)+(taken.get(e)||0)*24+(mounted(e)?(u.type==='mizrak'?-5:40):0);if(d<bs){bs=d;b=e}}
    const d=dist(u,b);if(d<36||inf.length<3||eInf.length<2){orderAttack(u,b);taken.set(b,(taken.get(b)||0)+1)}
    else if(!u.order||u.order.type!=='move'||Math.abs(u.order.x-u.x)+Math.abs(u.order.z-u.z)<4){const tz=u.z+dir*Math.min(14,d-26);orderMove(u,u.x+clamp(b.x-u.x,-7,7)*(eInf.length<3?1:.4),clamp(tz,line+dir*22-14,line+dir*22+14),Math.atan2(b.x-u.x,b.z-u.z),0,d<(S.yorSuz?60:48))}}
  for(const u of me)if(u.type==='okcu'&&!u.feint&&!u.counter&&fighting(u)){const[e,d]=near(u,live);
    if(u.gun&&u.ammo)continue;
    if(raiders.length&&u.ammo&&u.eng<.05){
      const [r,rd]=near(u,raiders);
      if(rd<u.range){if(u.target!==r)orderAttack(u,r,false);continue}
      if(u.target&&u.target.ranged)halt(u)}
    if(u.eng>.05)continue;if(u.ammo<=0){if(!u.target)orderAttack(u,e)}else if(d>u.range*.86&&!u.order){const q=Math.min(18,d-u.range*.78)/d;orderMove(u,u.x+(e.x-u.x)*q,u.z+(e.z-u.z)*q,Math.atan2(e.x-u.x,e.z-u.z),0,false)}}
  const clash=inf.some(u=>u.eng>.06);
  for(const u of me)if(u.big&&!u.solo&&!u.feint&&!u.counter&&!chasing.has(u)&&fighting(u)){if(kiyi&&!u.ranged){const e=near(u,live.filter(e=>!onde(e)&&!e.feint));if(u.target&&onde(u.target))halt(u);if(e[0]&&e[1]<70&&u.eng<.05&&u.target!==e[0])orderAttack(u,e[0]);continue}
    const threat=live.filter(e=>mounted(e)&&!e.feint),[c,cd]=near(u,threat);
    if(u.ranged){
      if(!u.target&&Math.abs(u.x)<62&&t<35){if(!u.order)orderMove(u,Math.sign(u.x||1)*76,u.z+dir*18,side?PI:0,0,true);continue}
      const foot=live.filter(e=>isInf(e));const [v]=near(u,foot.length?foot:live);
      if(!u.target||!fighting(u.target)||dist(u,v)+18<dist(u,u.target))orderAttack(u,v);
      continue}
    if(hostile?.length&&u.eng<.05){const [gun]=near(u,hostile);
      if(!st.flank[u.id]){st.flank[u.id]=1;orderMove(u,Math.sign(u.x||1)*83,gun.z-dir*16,side?PI:0,0,true)}
      else if(!u.order||u.order.type!=='move'||Math.abs(u.z-gun.z)<26)orderAttack(u,gun);
      continue}
    if(raiders.length&&u.eng<.05){orderAttack(u,near(u,raiders)[0]);continue}
    if(u.ping&&u.ping.pusu&&t-u.ping.t<4&&u.target)continue;
    if(c&&cd<42&&(!u.target||!u.target.big)&&u.eng<.05){orderAttack(u,c);continue}
    if(u.target&&u.order)continue;if(!clash&&t<55)continue;
    const pool=lineTargets.filter(e=>e.type==='okcu'),[e]=near(u,pool.length?pool:lineTargets.filter(q=>q.type!=='mizrak').length?lineTargets.filter(q=>q.type!=='mizrak'):lineTargets);
    if(!e)continue;const s=Math.sign(u.x)||1;
    if(!st.flank[u.id]){st.flank[u.id]=1;orderMove(u,s*92,e.z,side?PI:0,0,true)}else if(!u.order||dist(u,e)<40)orderAttack(u,e)}
  const L=S.lords[side];if(L&&fighting(L)&&!L.dive){const[e,d]=near(L,live.filter(q=>!q.big));const hp=L.men[0].hp/L.hp0;
    if(hp<.35&&inf.length){if(!L.order||L.order.type!=='move'){const z=line-dir*26;orderMove(L,0,z,side?PI:0,0,true)}}
    else if(clash&&e&&d<45){if(!L.target)orderAttack(L,e)}else if(inf.length&&!L.order){const z=line-dir*14;if(Math.abs(z-L.z)>7)orderMove(L,0,z,side?PI:0,0,false)}else if(!inf.length&&!L.target)orderAttack(L,e||near(L,live)[0]); // yalnız atlı kaldıysa lider ona da gider
    aiPower(side,L,live,me,clash)}
}
// Bilgisayarın lider güçlerini kullanması
function aiPower(side,L,live,me,clash){const i=[0,1,2].filter(i=>canCast(side,i));if(!i.length)return;const P=POW[L.fac],D=(a,b)=>Math.hypot(a.cx-b.cx,a.cz-b.cz),c=i[(rnd()*i.length)|0],p=P[c],k=soy(L.fac)+c;
  const best=(list,r,f=()=>1)=>{let b=null,bs=0;for(const u of list){if(!u.alive||u.gone||D(u,L)>r)continue;let s=0;for(const o of list)if(D(u,o)<14)s+=val(o)*o.alive/o.n0*f(o);if(s>bs){bs=s;b=u}}return[b,bs]},fr=me.filter(fighting);
  if(k==='deniz1'||k==='pegasus1'){const[u]=best(fr.filter(u=>u.eng>.05),90,o=>1.2-o.alive/o.n0*(k==='deniz1'?1:0));if(u)cast(side,c,u.cx,u.cz);return}
  if(p.t==='unit'){const[u]=best(live.filter(u=>!u.rout),RNGE);if(u&&(clash||D(u,L)<60))cast(side,c,0,0,u);return}
  if(p.t==='point'){const[u,s]=best(live.filter(u=>!u.rout&&u.air<.3),p.near||RNGE);if(u&&s>40)cast(side,c,u.cx,u.cz);return}
  if(p.t==='army'){if(clash)cast(side,c);return}
  if(p.t==='self'){if(k==='dev2'?L.men[0].hp<L.hp0*.6||clash:k==='yigit1'?me.some(u=>u.rout&&!u.gone&&D(u,L)<60)||fr.some(u=>u.morale<.45):k==='vampir2'?live.some(u=>u.type==='okcu'&&u.aim):live.some(u=>D(u,L)<(k==='dev1'?14:32)))cast(side,c)}}
const ty0=v=>v;
// Sonuç: kaçanların bir bölümü orduya döner
function result(){const peace=S.over&&S.over.baris,w=S.over?S.over.win?0:1:S.left[0]>S.left[1]?0:1;return{...(peace?{baris:true}:{}),winner:w,time:S.end&&S.over?S.over.t:S.t,sides:[0,1].map(t=>{const L=S.lords[t];return{regiments:S.units.filter(u=>u.origin===t&&!u.lord).map(u=>{let on=0,fl=0;for(const m of u.men)if(m.alive)m.gone?fl++:on++;const k=t===w?.95:.6;return{id:u.rid,unit:u.uid,n:peace?on+fl:u.wait?u.n0:u.solo?on||(fl&&t===w)?1:0:Math.round((u.rout?on*k:on)+fl*k),n0:u.n0,kills:u.kills,routed:u.rout||u.team!==u.origin}}),lord:L?{hp:L.alive||L.men[0].gone?clamp(L.men[0].hp/L.hp0,.05,1):0,kills:L.kills,fell:!L.men[0].alive}:null}}),...(SUR?{kusatma:{kapi:SUR.kapi.hp<=0?1:0,gedik:SUR.gedik.length}}:{})}}
if(typeof module!=='undefined')module.exports={height,halt,get GEM(){return GEM},get SEY(){return SEY},get SUR(){return SUR},surS,surZ,surYol,kapiAc,kapiVur,surVur,tepY,irmZ,suDer,suGecit,get IRM(){return IRM},hurt,mekL,mekKim,warm,LEVELS,newBattle,step,aiStep,feint,bowMode,beceri,canHazir,canKullan,BEC,orderAttack,orderMove,cast,canCast,result,get S(){return S}};
