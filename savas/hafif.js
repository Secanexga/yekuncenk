// Figürlerin uzak halleri: aynı ağdan, köşeleri kümeleyerek. Köşe başına 19 sayı (bkz. figPart): 0 yer, 3 yön, 6 kemik, 7 malzeme, 14 seçenek, 16 kontur yönü
// Birbirine değen parçaları ayırır; her parçanın ölçüsü bilinir
function hfParca({f,I}){const N=f.length/19,at=new Map(),kok=new Int32Array(N),K=new Int32Array(N);
  for(let i=0;i<N;i++){const o=i*19,k=Math.round(f[o]*400)+'|'+Math.round(f[o+1]*400)+'|'+Math.round(f[o+2]*400)+'|'+f[o+6]+'|'+f[o+15];let j=at.get(k);if(j==null)at.set(k,j=i);kok[i]=j;K[i]=j}
  const bul=i=>{while(K[i]!==i)i=K[i]=K[K[i]];return i};
  for(let t=0;t<I.length;t+=3){const a=bul(kok[I[t]]),b=bul(kok[I[t+1]]),c=bul(kok[I[t+2]]);K[b]=a;K[bul(c)]=a}
  const kutu=new Map(),id=new Int32Array(N);for(let i=0;i<N;i++){const r=id[i]=bul(kok[i]),o=i*19;let q=kutu.get(r);if(!q)kutu.set(r,q=[1e9,1e9,1e9,-1e9,-1e9,-1e9]);for(let j=0;j<3;j++){q[j]=Math.min(q[j],f[o+j]);q[j+3]=Math.max(q[j+3],f[o+j])}}
  for(const q of kutu.values()){const e=[q[3]-q[0],q[4]-q[1],q[5]-q[2]].sort((a,b)=>b-a);q.boy=Math.hypot(...e);q.orta=e[1]}
  return{id,kutu,kok}}
// Sancak bezi ile ince uzun parçalar (kargı, yay, kılıç) sadeleşmez.
// Kenar kapatarak sadeleştirme: en az şekil bozan kenardan başlar, oran'a ya da hata sınırına (metre) gelince durur; ufak'tan küçük parçalar atılır
function hfSade(g,oran,hata,ufak){const{f,I}=g,{id,kutu,kok}=hfParca(g),N=f.length/19,T=[],Q=new Float64Array(N*10),kf=Array(N),kar=new Uint8Array(N),ilk=new Int32Array(N).fill(-1);
  const X=i=>f[i*19],Y=i=>f[i*19+1],Z=i=>f[i*19+2],yon=(a,b,c)=>{const ux=X(b)-X(a),uy=Y(b)-Y(a),uz=Z(b)-Z(a),vx=X(c)-X(a),vy=Y(c)-Y(a),vz=Z(c)-Z(a);return[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx]};
  const duz=(i,n,a,w)=>{const d=-(n[0]*X(a)+n[1]*Y(a)+n[2]*Z(a)),p=[n[0],n[1],n[2],d];let k=i*10;for(let r=0;r<4;r++)for(let s=r;s<4;s++)Q[k++]+=p[r]*p[s]*w};
  const kn=new Map(),kk=(a,b)=>a<b?a*65536+b:b*65536+a;
  for(let t=0;t<I.length;t+=3){const c=[I[t],I[t+1],I[t+2]];if(kutu.get(id[c[0]]).boy<ufak)continue;const p=c.map(i=>kok[i]);if(p[0]===p[1]||p[1]===p[2]||p[0]===p[2])continue;
    const n=yon(...p),l=Math.hypot(...n);if(l<1e-12)continue;n[0]/=l;n[1]/=l;n[2]/=l;const j=T.length;T.push({p,c,ok:true});
    for(let q=0;q<3;q++){const i=p[q];(kf[i]||(kf[i]=[])).push(j);duz(i,n,i,1);const r=f[c[q]*19+7]*4096+Math.round(f[c[q]*19+8]*15)*256+Math.round(f[c[q]*19+9]*15)*16+Math.round(f[c[q]*19+10]*15);if(ilk[i]<0)ilk[i]=r;else if(ilk[i]!==r)kar[i]=1;const e=kk(i,p[(q+1)%3]),o=kn.get(e);if(o)o.n++;else kn.set(e,{n:1,a:i,b:p[(q+1)%3],y:n})}}
  // açık kenarlar (etek ucu, pelerin) ve boya sınırları yerinde kalsın
  for(const e of kn.values())if(e.n===1){const d=[X(e.b)-X(e.a),Y(e.b)-Y(e.a),Z(e.b)-Z(e.a)],l=Math.hypot(...d)||1,y=e.y,n=[(d[1]*y[2]-d[2]*y[1])/l,(d[2]*y[0]-d[0]*y[2])/l,(d[0]*y[1]-d[1]*y[0])/l];duz(e.a,n,e.a,3);duz(e.b,n,e.a,3)}
  const bed=(u,v)=>{const x=X(v),y=Y(v),z=Z(v);let s=0;for(const i of[u,v]){const k=i*10;s+=Q[k]*x*x+2*Q[k+1]*x*y+2*Q[k+2]*x*z+2*Q[k+3]*x+Q[k+4]*y*y+2*Q[k+5]*y*z+2*Q[k+6]*y+Q[k+7]*z*z+2*Q[k+8]*z+Q[k+9]}const d=(X(u)-x)**2+(Y(u)-y)**2+(Z(u)-z)**2;return Math.max(0,s)+d*.004+(kar[u]&&!kar[v]?.0004:kar[u]?d*.05:0)};
  let kalan=T.length;const sabit=i=>{const q=kutu.get(id[i]);return f[i*19+6]===6||q.orta<.09&&q.boy>.4};const hedef=kalan*oran,sinir=hata*hata,yer=Int32Array.from({length:N},(_,i)=>i);
  for(let tur=0;tur<14&&kalan>hedef;tur++){const A=[];const gor=new Set();for(const t of T)if(t.ok)for(let q=0;q<3;q++){const a=t.p[q],b=t.p[(q+1)%3],e=kk(a,b);if(gor.has(e)||sabit(a))continue;gor.add(e);const x=bed(a,b),y=bed(b,a);if(Math.min(x,y)<sinir)A.push(x<y?[x,a,b]:[y,b,a])}
    if(!A.length)break;A.sort((a,b)=>a[0]-b[0]);const dok=new Uint8Array(N);let is=0;
    for(const[,u,v]of A){if(kalan<=hedef)break;if(dok[u]||dok[v])continue;let ol=true;const sil=[];for(const j of kf[u]){const t=T[j];if(!t.ok)continue;if(t.p.includes(v)){sil.push(j);continue}const a=yon(...t.p),b=yon(...t.p.map(i=>i===u?v:i)),m=Math.hypot(...a)*Math.hypot(...b);if(m<1e-14||a[0]*b[0]+a[1]*b[1]+a[2]*b[2]<.35*m){ol=false;break}}
      if(!ol)continue;for(const j of sil){T[j].ok=false;kalan--}for(const j of kf[u])if(T[j].ok){T[j].p=T[j].p.map(i=>i===u?v:i);kf[v].push(j);for(const i of T[j].p)dok[i]=1}for(let k=0;k<10;k++)Q[v*10+k]+=Q[u*10+k];kar[v]|=kar[u];dok[u]=dok[v]=1;is++}
    if(!is)break}
  // köşeler: yer ve bükülme ağırlığı yeni köşeden, renk, malzeme ve ışık eskisinden
  const m=new Map(),v=[],nI=[];for(const t of T)if(t.ok)for(let q=0;q<3;q++){const o=t.c[q]*19,r=t.p[q]*19,k=t.p[q]+'|'+f[o+7]+'|'+[3,4,5].map(j=>Math.round(f[o+j]*3)).join()+'|'+[8,9,10,11].map(j=>Math.round(f[o+j]*30)).join();let j=m.get(k);if(j==null){m.set(k,j=v.length/19);for(let s=0;s<19;s++)v.push(f[(s<3||s===13||s>15?r:o)+s])}nI.push(j)}
  return{f:new Float32Array(v),I:new Uint16Array(nI)}}
// Kontur ve gölge için ortak köşeli dizin: renk ve yüz yönü gerekmez, parıltılar ve kırıntılar çizilmez
function hfCizgi(g,ufak){const{f,I}=g,{id,kutu}=hfParca(g),m=new Map(),J=new Int32Array(f.length/19),o2=[];
  for(let i=0;i<J.length;i++){const o=i*19;if(f[o+7]===35||kutu.get(id[i]).boy<ufak){J[i]=-1;continue}const k=[0,1,2].map(j=>Math.round(f[o+j]*400)).join()+'|'+f[o+6]+'|'+f[o+15]+'|'+[16,17,18].map(j=>Math.round(f[o+j]*4)).join();let j=m.get(k);if(j==null)m.set(k,j=i);J[i]=j}
  for(let t=0;t<I.length;t+=3){const a=J[I[t]],b=J[I[t+1]],c=J[I[t+2]];if(a<0||b<0||c<0||a===b||b===c||a===c)continue;o2.push(a,b,c)}return new Uint16Array(o2)}
