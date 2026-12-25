// ---- KERBEROS, resimden üretilen gövde. Ağ, ağırlık ve doku hazır gelir (uretilen.js); hareketleri oyunun kendi iskeleti verir
const yG=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
MT.doku=58;MT.boya=59;
CAN.kangal={tip:0,n:4,PB:[1.05,.36],PK:[1.40,.60],CE:[1.375,.79],KU:[1.2,-.80,1.0],bx:.22,hx:.56,on:[1.02,.42,.56,.44,.12,.5,.285,-1],ar:[1.0,-.55,.42,-.80,.13,-.76,.27,-1],sal:.28};
function kangalGovde(l){const D=URETILEN[l],c=CAN.kangal,A=(s,T)=>{const q=atob(s),u=new Uint8Array(q.length);for(let i=0;i<q.length;i++)u[i]=q.charCodeAt(i);return new T(u.buffer)},P=A(D.p,Int16Array),N=A(D.nr,Int8Array),b=A(D.b,Uint8Array),w=A(D.w,Uint8Array),ao=A(D.ao,Uint8Array),uv=D.uv&&A(D.uv,Uint16Array),C=D.c&&A(D.c,Uint8Array),f=new Float32Array(D.n*19),el=k=>k===41||k===43||k===62||k===65,q=v=>-Math.log(1-Math.min(.985,Math.pow(v/255,1.25)))/2.5;
 // kenar çizgisi yönü: aynı yerdeki köşelerin ortak yönü zaten düzgün
 for(let i=0;i<D.n;i++){const p=[0,1,2].map(e=>P[i*3+e]/8192),n=[0,1,2].map(e=>N[i*3+e]/127),b1=b[i*2],b2=b[i*2+1],W=b1!==b2?w[i]/255:0;f.set([...p,...n,b1,uv?58:59,...(uv?[uv[i*2]/65535,uv[i*2+1]/65535,0]:[q(C[i*3]),q(C[i*3+1]),q(C[i*3+2])]),10,1,el(b1)?canW(c,p,b1):el(b2)?canW(c,p,b2):1,.35+.65*ao[i]/255,W>.02?b2+W*.99:0,...n],i*19)}return{f,I:A(D.i,Uint16Array)}}
// ---- KERBEROS: resimden üretilen gövde (yukarıdaki ağ) + kodla yapılan tasma, zincir ve dişler. Ölçüler TASMA içinde, gövdenin boynundan alınır (tasma2.py)
FIGR.kangal={...FIGR.kerberos,can:CAN.kangal,hazir:l=>kangalAg(l)};
// t.v: 40 + pay. Metal parçalar da iki kemik arasında yumuşak taşınır (shaders.js)
FIG.kangal=(f,q)=>{const S=f.S,T=f.T,ek=(a,b,k)=>a.map((v,i)=>v+b[i]*k),hz=i=>{const v=Math.sin(i*91.7)*4375.5;return v-Math.floor(v)},pay=(n0,w)=>{for(let i=n0;i<T.length;i++)T[i].v=w>.01?40+Math.min(.98,w):0};
 TASMA.boyun.forEach((B,bi)=>{const{b,o,e1,e2,d,r0,r1,h}=B,N=r0.length,n=S(36,18,10),R=(L,a)=>{const x=((a/6.28318)%1+1)%1*N,i=Math.floor(x);return L[i%N]+(L[(i+1)%N]-L[i%N])*(x-i)};
  // a: çevrede açı, s: 0 omuz kenarı, 1 baş kenarı, y: yüzeyden yükseklik
  const P=(a,s,y)=>{const r=R(r0,a)*(1-s)+R(r1,a)*s+y,C=Math.cos(a),Z=Math.sin(a);return o.map((v,i)=>v+(e1[i]*C+e2[i]*Z)*r+d[i]*(s-.5)*h)},yon=a=>o.map((_,i)=>e1[i]*Math.cos(a)+e2[i]*Math.sin(a));
  const K=q>1?[[0,-.03,0],[0,.03,0],[1,.03,0],[1,-.03,0]]:[[0,-.03,0],[-.02,.02,0],[.03,.038,0],[.13,.034,0],[.17,.02,1],[.83,.02,1],[.87,.034,0],[.97,.038,0],[1.02,.02,0],[1.0,.004,0],[.55,-.012,2]];
  f.on(b);const bant=['#a5382a','#ab3b2c','#9d3427'],pas='#93301f',M=(i,j)=>P(j/n*6.28318,K[i][0],K[i][1]);
  for(let i=0;i<K.length-1;i++)for(let j=0;j<n;j++){const A=M(i,j),B_=M(i,j+1),C=M(i+1,j+1),D=M(i+1,j),u=yon((j+.5)/n*6.28318);let g=fN(fX(fS(C,A),fS(D,B_)));const orta=A.map((v,e)=>(v+C[e])/2),dis=i===0?d.map(v=>-v):i===K.length-2?u.map(v=>-v):u;if(fD(g,dis)<0)g=g.map(v=>-v);const pr=K[i][2]===1&&K[i+1][2]===1||q>1&&i===1,k=hz(Math.floor(j/S(3,2,1))+bi*17+i*5),c=fc(K[i+1][2]===2?'#2e211a':pr?(k>.88?pas:bant[Math.floor(k*3.7)%3]):k>.88?'#a87f3c':i%2?'#c99a4c':'#b88a42');
   for(const L of[[A,B_,C],[A,C,D]]){const s=fD(fX(fS(L[1],L[0]),fS(L[2],L[0])),g);T.push({p:s<0?[L[0],L[2],L[1]]:L,n:[g,g,g],b,m:MT[pr?'deri':'metal'],c,v:0})}}
  // altın piramit çiviler
  if(q<2){const m=12;for(let i=0;i<m;i++){const a=(i+.5)/m*6.28318+B.on;if(B.bos.some(k=>Math.abs(Math.atan2(Math.sin(a-k),Math.cos(a-k)))<.2))continue;const y=yon(a),c=P(a,.5,.012),Q=k=>c.map((v,e)=>v+y[e]*k);f.on(b).loft([[...Q(0),.041],[...Q(.012),.041],[...Q(.062),.002]],4,'metal',i%3===1?'#c4954a':'#d1a555')}}});
 // zincirler: oval baklalar sarkarak. w(t): gövdeye (40) bağlı pay, baklanın tamamı aynı payı taşır
 const uz=PT=>{const L=[0];for(let i=1;i<=60;i++)L.push(L[i-1]+Math.hypot(...fS(cAra(PT,i/60),cAra(PT,(i-1)/60))));return L},
 zin=(bk,PT,w,ka,yz)=>{const L=uz(PT),top_=L[60],bak=.074,n=Math.max(2,Math.round(top_/bak)),at=s=>{const x=Math.max(0,Math.min(1,s))*top_;let i=1;while(i<60&&L[i]<x)i++;return cAra(PT,(i-1+(x-L[i-1])/(L[i]-L[i-1]||1))/60)};
  for(let i=0;i<n;i++){const t=(i+.5)/n,a=at(i/n),e=at((i+1)/n),d=fN(fS(e,a)),x=fN(fX(d,yz)),y=i%2?x:fX(d,x),o=a.map((v,k)=>(v+e[k])/2),l=top_/n*.5+.017,k=S(8,6,4),pt=g=>{const C=Math.cos(g),Z=Math.sin(g);return o.map((v,j)=>v+d[j]*Math.sign(C)*Math.pow(Math.abs(C),.8)*l+y[j]*Math.sign(Z)*Math.pow(Math.abs(Z),.8)*.027)},n0=T.length;f.on(bk(t));for(let j=0;j<k;j++)f.tube([pt(j/k*6.28318),pt((j+1.1)/k*6.28318)],ka,S(4,3,3),'metal',['#54565a','#5d5f63','#4b4d51','#64666a'][Math.floor(hz(i+PT[0][0]*9)*4)]);pay(n0,w(t))}};
 if(q<2){for(const h of TASMA.halka){const b=h.b,c=h.c,n=S(20,8,5),x=fN(h.x),z=[0,-1,0];f.on(b);for(let j=0;j<n;j++){const g=[j/n*6.28318,(j+1.08)/n*6.28318].map(a=>c.map((v,e)=>v+x[e]*Math.cos(a)*.062+z[e]*Math.sin(a)*.062));f.tube(g,.0155,S(7,4,3),'metal','#606266')}
   f.tube([h.kok,h.kok.map((v,e)=>v*.45+c[e]*.55+(e===1?.05:0)),c.map((v,e)=>v+(e===1?.05:0))],.02,S(6,4,3),'metal','#56585c')}
  for(const z of TASMA.zincir)zin(t=>z.b2&&t>.5?z.b2:z.b,z.P,z.b2?t=>.98*yG(Math.min(t,1-t),0,.3):()=>z.w||0,.0108,z.yz||[0,0,1])}
 // dişler ve ağız içi
 for(const A of TASMA.agiz){const D=A.dis;if(q<2)for(const[p,l,k,alt]of q?D.filter(x=>x[2]>.012):D){f.on(alt?A.cene:A.bas);const g=alt?1:-1,u=A.on;f.loft([[p[0],p[1]-g*.02,p[2],k],[p[0]+u[0]*.004,p[1]+g*l*.5,p[2]+u[2]*.004,k*.78],[p[0]-u[0]*.003,p[1]+g*l,p[2]-u[2]*.003,.0015]],S(6,4,3),'kemik','#bfae87',{ref:[1,0,0]})}
  if(q<2&&A.ic){f.on(A.bas).loft(A.ic[0],S(9,5,3),'ten','#1f0b0a',{ref:[0,1,0]});f.on(A.cene).loft(A.ic[1],S(9,5,3),'ten','#3a1614',{ref:[0,1,0]})}}};
// iki parçayı tek ağda birleştirir
function kangalAg(l){const a=kangalGovde(l),o={v:[],i:[]};figPart(o,'kangal',l,false);const n=a.f.length/19,f=new Float32Array(a.f.length+o.v.length),I=new Uint16Array(a.I.length+o.i.length);if(n+o.v.length/19>65535)throw Error('Kerberos köşe sayısı');f.set(a.f);f.set(o.v,a.f.length);I.set(a.I);for(let i=0;i<o.i.length;i++)I[a.I.length+i]=o.i[i]+n;return{f,I}}
