// Bekleme hareketlerini oynatır (havuz ve gölgelendirici parçaları hareket.js'te). Durum S.men sırasıyla ayrı dizilerde durur, adamlara dokunmaz.
const BOS={n:0,no:new Int16Array(0),bas:new Float32Array(0),son:new Float32Array(0),g:new Float32Array(0),w:0,e:0,zor:-1,ze:0};
function bosDizi(n){if(n<=BOS.no.length)return;const N=n+256,B=(q,T)=>{const a=new T(N);a.set(q);return a};BOS.no=B(BOS.no,Int16Array);BOS.g=B(BOS.g,Float32Array);BOS.bas=B(BOS.bas,Float32Array);BOS.son=B(BOS.son,Float32Array)}
// Duruyor mu: emirsiz, dövüşsüz, nişansız, yerinde. Yay hep hazır tutulduğu için okçuda action 2, act 0 da durmaktır
const bosta=(m,u)=>m.alive&&!u.rout&&!u.order&&!u.target&&!u.aim&&u.eng<.02&&u.air<.05&&m.sp<.25&&!m.hit&&!(m.tir>0)&&!m.bin&&(m.action===0||m.action===2&&m.act===0)&&!(m.stun>S.t)&&!(m.yh>0)&&!(u.gun&&u.gun.reload>0);
const ARA_=(a,r)=>a[0]+(a[1]-a[0])*r;
// Sonuç BOS.w (iB.z için, 0 ise hareket yok) ve BOS.e (ilerleme). no: -1 bekliyor, -2 daha sırası gelmedi
function bosAdim(j,m,u,k,time,dt){BOS.w=0;if(BOS.zor>=0){const h=HAVUZ[BOS.zor],kim=bosKim(u,k);if((h.kim.split(' ').includes(kim))&&(!h.kos||h.kos(k))){BOS.w=(m.action===2?60:20)+BOS.zor+.45;BOS.e=BOS.ze}return} // sınama: tek hareketi dondurur
  const g=BOS.g[j],dur=bosta(m,u);
  if(!dur){if(g<=0){BOS.no[j]=0;return}if(BOS.g[j]=Math.max(0,g-dt/BOS_KES),BOS.g[j]<=0){BOS.no[j]=0;return}}
  else if(BOS.no[j]<=0){const kim=bosKim(u,k);if(!kim)return;if(!BOS.no[j]){BOS.no[j]=-1;BOS.bas[j]=time+ARA_(BOS_ILK,Math.random());return}if(time<BOS.bas[j])return;
    const h=bosHavuz(kim,u.uid,k);if(!h.length){BOS.bas[j]=time+9;return}const r=Math.random()*h.t;let no=h[0][0];for(const q of h)if(r<q[1]){no=q[0];break}
    BOS.no[j]=no+1;BOS.g[j]=1;BOS.bas[j]=time;BOS.son[j]=ARA_(HAVUZ[no].sure,Math.random())}
  const no=BOS.no[j]-1,e=(time-BOS.bas[j])/BOS.son[j];if(e>=1){const a=BOS_ARA[bosKim(u,k)]||BOS_ARA.canavar;BOS.no[j]=-1;BOS.g[j]=0;BOS.bas[j]=time+ARA_(a,Math.random());return}
  BOS.w=(m.action===2?60:20)+no+.45*BOS.g[j];BOS.e=Math.max(0,e)}
