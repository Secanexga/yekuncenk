// Düşük poligonlu modeller. Tepe: konum(3) normal(3) kemik malzeme
const B={torso:0,head:1,thL:2,thR:3,armL:4,armR:5,flag:6,shL:7,shR:8,wpn:9,hbody:10,neck:11,hl:12,tail:16,hs:17,rleg:21,cape:22,offh:23,arrow:24};
const M={tunic:0,steel:1,skin:2,wood:3,leather:4,shield:5,emblem:6,coat:7,flag:8,fire:9,gold:10,mane:11,ground:12,tree:13,stone:14,water:15};
let lite=false,kit=false; // kit: yalnız teçhizat, gövde başka modelden gelir
function mb(){const v=[];
  const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},sub=(a,b)=>a.map((x,i)=>x-b[i]),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const pv=(p,n,b,m)=>v.push(...p,...n,b,m);
  const o={v,tri(a,b,c,bn,m){const n=norm(cr(sub(b,a),sub(c,a)));pv(a,n,bn,m);pv(b,n,bn,m);pv(c,n,bn,m);return o},
  quad(a,b,c,d,bn,m){o.tri(a,b,c,bn,m);o.tri(a,c,d,bn,m);return o},
  // a'dan b'ye uzanan konik prizma, sx yan genişlik çarpanı
  limb(a,b,ra,rb,n,bn,m,sx=1){const d=norm(sub(b,a)),up=Math.abs(d[0])>.9?[0,1,0]:[1,0,0],w=norm(cr(d,up)),u=cr(w,d);
    const pt=(c,r,i)=>{const t=i/n*6.28319+.3,x=Math.cos(t)*sx,y=Math.sin(t);return{p:c.map((q,k)=>q+r*(u[k]*x+w[k]*y)),n:norm(u.map((q,k)=>q*Math.cos(t)/sx+w[k]*Math.sin(t)))}};
    for(let i=0;i<n;i++){const A=pt(a,ra,i),C=pt(a,ra,i+1),D=pt(b,rb,i),E=pt(b,rb,i+1);
      for(const q of[A,C,E,A,E,D])pv(q.p,q.n,bn,m);
      const nd=d.map(x=>-x);if(!lite){for(const q of[A.p,C.p,a])pv(q,nd,bn,m);for(const q of[D.p,E.p,b])pv(q,d,bn,m)}}
    return o},
  ell(c,r,n,k,bn,m){const P=(i,j)=>{const a=i/n*6.28319,b=j/k*Math.PI,q=[Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)];return{p:q.map((x,l)=>c[l]+x*r[l]),n:norm(q.map((x,l)=>x/r[l]))}};
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=P(i,j),b=P(i+1,j),e=P(i,j+1),d=P(i+1,j+1);for(const q of[a,b,d,a,d,e])pv(q.p,q.n,bn,m)}return o},
  box(c,s,bn,m){const[x,y,z]=c,[a,b,d]=s.map(q=>q/2),p=(i,j,k)=>[x+i*a,y+j*b,z+k*d];
    o.quad(p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1),bn,m);o.quad(p(1,-1,-1),p(-1,-1,-1),p(-1,1,-1),p(1,1,-1),bn,m);
    o.quad(p(1,-1,1),p(1,-1,-1),p(1,1,-1),p(1,1,1),bn,m);o.quad(p(-1,-1,-1),p(-1,-1,1),p(-1,1,1),p(-1,1,-1),bn,m);
    o.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),bn,m);return o}};
  return o}
function human(o,n,mounted,gen){if(kit)return;
  o.limb([0,.86,0],[0,1.18,0],.2,.17,n,B.torso,M.tunic,1.25);
  o.limb([0,1.18,0],[0,1.5,0],.18,.2,n,B.torso,gen?M.gold:M.steel,1.35);
  o.limb([0,1.5,0],[0,1.56,0],.2,.07,n,B.torso,M.steel,1.3);
  o.ell([0,1.68,0],[.115,.15,.13],n,4,B.head,M.skin);
  o.limb([0,1.7,-.01],[0,1.9,-.01],.15,.03,n,B.head,gen?M.gold:M.steel);
  for(const s of[1,-1]){
    if(!mounted){o.limb([s*.11,.92,0],[s*.11,.48,0],.115,.085,n,s>0?B.thL:B.thR,M.tunic);o.limb([s*.11,.5,0],[s*.11,.04,0],.08,.06,n,s>0?B.shL:B.shR,M.leather);o.box([s*.11,.05,.07],[.11,.1,.27],s>0?B.shL:B.shR,M.leather)}
    else{o.limb([s*.16,.92,0],[s*.36,.72,.32],.13,.1,n,B.rleg,M.tunic);o.limb([s*.36,.74,.32],[s*.38,.25,.18],.09,.06,n,B.rleg,M.leather)}
    const b=s>0?B.armL:B.armR;o.limb([s*.27,1.46,0],[s*.29,.92,0],.085,.055,n,b,M.steel);
  }
}
function shield(o,n){const f=.06,pts=[[0,.42],[.27,.36],[.3,.05],[.18,-.32],[0,-.55],[-.18,-.32],[-.3,.05],[-.27,.36]];
  for(let i=0;i<8;i++){const a=pts[i],b=pts[(i+1)%8];
    o.tri([0,0,f+.07],[b[0]*.86,b[1]*.86,f+.01],[a[0]*.86,a[1]*.86,f+.01],B.offh,M.shield);
    o.quad([a[0]*.86,a[1]*.86,f+.01],[b[0]*.86,b[1]*.86,f+.01],[b[0],b[1],f],[a[0],a[1],f],B.offh,M.emblem);
    o.tri([0,0,f-.02],[a[0],a[1],f-.02],[b[0],b[1],f-.02],B.offh,M.wood)}
  o.box([0,-.03,.12],[.07,.7,.03],B.offh,M.emblem);o.box([0,.08,.125],[.42,.08,.03],B.offh,M.emblem)}
function sword(o){o.box([0,.5,0],[.06,.85,.03],B.wpn,M.steel);o.box([0,.08,0],[.24,.05,.06],B.wpn,M.gold);o.box([0,-.05,0],[.05,.2,.05],B.wpn,M.wood)}
function pole(o,l,back,r){o.limb([0,-back,0],[0,l,0],r,r*.8,4,B.wpn,M.wood);o.limb([0,l,0],[0,l+.32,0],.07,.005,4,B.wpn,M.steel)}
function horse(o,n){
  o.ell([0,1.22,.42],[.3,.36,.5],n+2,5,B.hbody,M.coat);o.ell([0,1.25,-.45],[.32,.37,.52],n+2,5,B.hbody,M.coat);o.limb([0,1.23,.5],[0,1.25,-.5],.32,.33,n,B.hbody,M.flag,.95);
  o.limb([0,1.3,.68],[0,1.95,1.12],.26,.15,n,B.neck,M.coat,.65);o.limb([0,2.02,1.05],[0,1.72,1.55],.15,.085,n,B.neck,M.coat,.75);
  for(const s of[1,-1])o.limb([s*.07,2.05,1.05],[s*.08,2.22,1.04],.04,.005,3,B.neck,M.coat);
  o.limb([0,1.62,.62],[0,2.12,1.0],.09,.07,4,B.neck,M.mane,.5);
  o.limb([0,1.42,-.9],[0,.65,-1.05],.1,.05,4,B.tail,M.mane);
  let i=0;for(const z of[.62,-.68])for(const s of[1,-1]){o.limb([s*.17,1.1,z],[s*.17,.52,z],.13,.07,n,B.hl+i,M.coat);o.limb([s*.17,.54,z],[s*.17,.0,z],.065,.06,n,B.hs+i,M.mane);i++}
}
function cloth(o,bn,m,x0,x1,y0,y1,z,nx,ny){for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=x0+(x1-x0)*i/nx,b=x0+(x1-x0)*(i+1)/nx,c=y0+(y1-y0)*j/ny,d=y0+(y1-y0)*(j+1)/ny;o.quad([a,c,z],[b,c,z],[b,d,z],[a,d,z],bn,m)}}

const BITKI=[];function terrain(sc){const keep=_s;seedRng((S.spec.arazi||S.spec.seed||7)+99);const o=[];const G=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
  // ortada sık, uzakta seyrek ızgara
  const NX=170,NZ=170,xs=G(-1,1,NX).map(t=>200*t+440*t**5),zs=G(-1,1,NZ).map(t=>20+190*t+440*t**5);
  const yuk=(x,z)=>SUR?height(x,z)-surA(x,z):height(x,z),nrm=(x,z)=>{const e=1,a=yuk(x-e,z)-yuk(x+e,z),b=yuk(x,z-e)-yuk(x,z+e),l=Math.hypot(a,2*e,b);return[a/l,2*e/l,b/l]};
  // siperin altındaki seyrek ızgara çöker, yerini aşağıdaki sık şerit alır
  const cok=(x,z)=>HAT.some(h=>{const f=hatF(h,x,z);return!h.araba&&f>-3.4&&f<6.6&&Math.abs(hatL(h,x,z))<h.L-.2})?1.6:0;
  const surA=(x,z)=>{if(!SUR)return 0;const s=surS(z);return s>-4&&s<=16&&Math.abs(x)>=5?surY(x,z):0};
  const VX=[];for(let i=0;i<=NX;i++)for(let j=0;j<=NZ;j++)VX.push([xs[i],height(xs[i],zs[j])-cok(xs[i],zs[j])-surA(xs[i],zs[j]),zs[j],...nrm(xs[i],zs[j]),0,M.ground]);
  const V=(i,j)=>{const a=VX[i*(NZ+1)+j];for(let k=0;k<8;k++)o.push(a[k])};
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){V(i,j);V(i,j+1);V(i+1,j+1);V(i,j);V(i+1,j+1);V(i+1,j)}
  const m=mb(),grass={col:1200,kar:1800,dag:4500,kiyi:3500,gece:7000}[sc]||9000;
  for(let i=0;i<grass;i++){const x=rr(-120,120),z=rr(-95,75),h=height(x,z),s=rr(.12,.4),a=rr(0,3.14),c=Math.cos(a)*.05,q=Math.sin(a)*.05,l=rr(-.12,.12);
    if(IRM&&Math.abs(z-irmZ(x))<IRM.en||SUR&&Math.abs(surS(z)-1)<5)continue;m.v.push(x-c,h,z-q,0,1,0,1,M.ground,x+c,h,z+q,0,1,0,1,M.ground,x+l,h+s,z+l,0,1,0,2,M.ground)}
  const pl=S.spec.place||{},wd=(x,z)=>.5+.5*Math.sin(x*.034+1.7)*Math.cos(z*.041+.4)+.25*Math.sin(x*.09+z*.07),wet=(x,z)=>IRM&&Math.abs(z-irmZ(x))<IRM.en+2||RIV&&Math.abs(x-rivX(z))<22,out=(x,z)=>!((Math.abs(x)<126&&z<115&&z>-128)||(Math.abs(x+20)<46&&z<230&&z>-200)||sc==='kiyi'&&z*SEY>92||wet(x,z));
  const nt=({col:40,orman:950,dag:260,kiyi:150,gece:300}[sc]||330)*(pl.trees!=null?.15+pl.trees*1.7:1)|0,palm=sc==='kiyi'||sc==='col';
  for(let i=0;i<nt;i++){let x,z,n=0;do{x=rr(-300,300);z=rr(-230,330);n++}while(n<60&&(!out(x,z)||wd(x,z)<(sc==='orman'?.35:.8)));
    const h=height(x,z)-.2,s=rr(5,11);BITKI.push([x,h,z,s,palm?7:i%4===3?1:0,(i*.618)%1]);if(palm){for(let k=0;k<7;k++){const a=k*.9;m.limb([x,h+s*.7,z],[x+Math.cos(a)*2.2,h+s*.7-.6,z+Math.sin(a)*2.2],.3,.03,3,0,M.tree)}m.limb([x,h,z],[x,h+s*.7,z],.25,.16,5,0,M.wood)}
    else if(i%4===3){m.limb([x,h,z],[x,h+s*.35,z],.22,.16,4,0,M.wood);for(let k=0;k<3;k++)m.ell([x+rr(-.8,.8),h+s*(.36+k*.1),z+rr(-.8,.8)],[s*.2,s*.17,s*.2],6,4,0,M.tree)}
    else{m.limb([x,h,z],[x,h+s*.3,z],.25,.2,4,0,M.wood);const L_=Math.hypot(x,z)>210?2:4;for(let k=0;k<L_;k++){const q=k/L_;m.limb([x,h+s*(.14+q*.78),z],[x,h+s*(.14+(q+1.5/L_)*.78),z],s*.25*(1-q*.72),.02,6,0,M.tree)}}}
  // çalılar
  const sh=(sc==='col'?90:sc==='kar'?110:260)*(pl.trees!=null?.5+pl.trees:1)|0;for(let i=0;i<sh;i++){let x,z,n=0;do{x=rr(-260,260);z=rr(-200,300);n++}while(n<40&&!out(x,z));const h=height(x,z),s=rr(.7,1.8);BITKI.push([x,h,z,s*1.9,2,(i*.618)%1]);for(let k=0;k<2;k++)m.ell([x+rr(-1,1)*s*.6,h+s*.3,z+rr(-1,1)*s*.6],[s,s*.75,s],5,3,0,M.tree)}
  for(const h of HAT){if(h.araba)continue;
    const F=[-6.4,-3.2,-2.5,-1.8,-1.1,-.4,.3,1,1.7,2.4,3.1,3.8,4.5,5.2,6.4,9.4],n=Math.ceil((h.L*2+6)/1.6),p=(f,l)=>{const[x,z]=hatXZ(h,f,l);return[x,height(x,z)+.02,z,...nrm(x,z),0,M.ground]};
    for(let i=0;i<n;i++)for(let j=0;j<F.length-1;j++){const a=-h.L-3+i*(h.L*2+6)/n,b=a+(h.L*2+6)/n,q=[p(F[j],a),p(F[j+1],a),p(F[j+1],b),p(F[j],b)];for(const k of[0,1,2,0,2,3])o.push(...q[k])}
    // tahta siper yüzü ve öne eğik kazıklar
    const at=(f,l,y)=>{const[x,z]=hatXZ(h,f,l);return[x,height(x,z)+y,z]};
    for(let l=-h.L+4;l<h.L-4;l+=2.4){m.limb(at(1.5,l,-.3),at(1.4,l,.75),.1,.08,4,0,M.wood);for(const y of[.2,.48])m.limb(at(1.55,l-.1,y+rr(-.04,.04)),at(1.55,l+2.5,y+rr(-.04,.04)),.12,.1,4,0,M.wood);
      const t=rr(-.5,.5);m.limb(at(5,l+t,-.2),at(6.4,l+t+rr(-.3,.3),1.25),.1,.02,4,0,M.wood);m.limb(at(5,l+1.2+t,-.2),at(6.3,l+1.2+t+rr(-.3,.3),1.05),.09,.02,4,0,M.wood)}}
  if(IRM){ // su yüzü; ikinci sayı sığlık (geçit)
    const sig=x=>IRM.g.reduce((a,g)=>Math.max(a,1-sst(g.L-2,g.L+3,Math.abs(x-g.x))),0);let p=null;
    for(let x=-620;x<=620;x+=Math.abs(x)<130?2.5:12){const z=irmZ(x),s=sig(x),q=[-1,-.35,.35,1].map(k=>[x,SU_Y,z+k*IRM.en,0,1,0,.02+.98*s,M.water]);if(p)for(let i=0;i<3;i++)for(const v of[p[i],p[i+1],q[i+1],p[i],q[i+1],q[i]])m.v.push(...v);p=q}
    for(const g of IRM.g){for(let i=0;i<26;i++){const x=g.x+rr(-g.L,g.L),z=irmZ(x)+rr(-1,1)*IRM.en,r=rr(.18,.5);m.ell([x,height(x,z)+r*.35,z],[r*rr(.8,1.4),r*.8,r*rr(.8,1.4)],6,4,0,M.stone)}
      for(const s of[-1,1])for(const y of[-1,1]){const x=g.x+s*g.L,z=irmZ(x)+y*(IRM.en+1.2),h=height(x,z);m.limb([x,h-.3,z],[x,h+2.6,z],.09,.06,5,0,M.wood);for(const[a,b,c,d]of[[2.5,2.5,1.75,1.9]])for(const k of[.03,-.03])m.quad([x,h+a,z+k],[x+1.1,h+b-.1,z+k],[x+1,h+d,z+k],[x,h+c,z+k],0,M.flag)}}
    for(let i=0;i<420;i++){const x=rr(-190,190),y=i%2?1:-1,z=irmZ(x)+y*(IRM.en+rr(-1.6,1.2));if(sig(x)>.05)continue;const h=height(x,z),l=rr(.7,1.7),a=rr(-.3,.3);m.v.push(x-.05,h,z,0,1,0,1,M.ground,x+.05,h,z,0,1,0,1,M.ground,x+a,h+l,z+rr(-.2,.2),0,1,0,2,M.ground)}}
  if(RIV){const y=-1.75;let p=null;for(let z=-140;z<610;z+=7){const x=rivX(z),d=(rivX(z+2)-rivX(z-2))/4,l=Math.hypot(1,d),w=(17+z*.012)*l,q=[[x+w,y,z],[x-w,y,z]];if(p)m.quad(p[0],p[1],q[1],q[0],0,M.water);p=q}}
  const ns={dag:90,col:40,kiyi:24}[sc]||12;for(let i=0;i<ns;i++){let x,z;do{x=rr(-200,200);z=rr(-220,210)}while(!out(x,z));const r=rr(1,sc==='dag'?7:3);m.ell([x,height(x,z)+r*.2,z],[r*rr(.7,1.3),r*rr(.5,1.1),r*rr(.7,1.3)],6,4,0,M.stone)}
  if(sc==='kiyi'){const y=-3.2;m.quad([-520*SEY,y,(GEM?92:105)*SEY],[-520*SEY,y,560*SEY],[520*SEY,y,560*SEY],[520*SEY,y,(GEM?92:105)*SEY],0,M.water)}
  if(SUR)sehir(m);
  if((S.spec.walls||SUR)&&S.spec.attacker!=null){const back=S.spec.attacker===1,cx=back?0:sc==='kiyi'&&SEY>0?-70:-20,cz=back?-172:sc==='kiyi'&&SEY>0?96:205,ch=height(cx,cz)-1,t=S.spec.walls||SUR.sv;const bx=(x,y,z,a,b,c)=>m.box([cx+x,ch+y+b/2,cz+z],[a,b,c],0,M.stone),k=.7+t*.15;
  bx(0,0,0,58,11*k,4);for(let i=-9;i<=9;i++)bx(i*3.1,11*k,0,1.6,1.6,4);
  for(const[x,h0,w]of[[-29,19,8],[29,19,8],[-7,17,7],[7,17,7],[2,31,11]]){const h=h0*k;bx(x,0,x===2?(back?-12:12):0,w,h,w);const zz=x===2?(back?-12:12):0;for(const i of[-1,0,1])bx(x+i*w*.4,h,zz,w*.2,1.8,w);m.limb([cx+x,ch+h+1,cz+zz],[cx+x,ch+h+w,cz+zz],w*.42,.05,6,0,M.stone)}}
  _s=keep;const r=new Float32Array(o.length+m.v.length);r.set(o);r.set(m.v,o.length);return r}

// Surun ardındaki evler ve meydanın taşları (duvarın kendisi S.esya içindedir)
function sehir(m){const ev=(x,z)=>{const h=height(x,z)-.4,w=rr(5,8),d=rr(5,8),b=rr(3,5.5),a=x>0?1:-1,p=(i,y,j)=>[x+i*w/2,h+y,z+j*d/2],k=b+rr(1.6,2.6);m.box([x,h+b/2,z],[w,b,d],0,M.stone);
    m.quad(p(-1.12,b-.1,1.12),p(1.12,b-.1,1.12),p(1.12,k,0),p(-1.12,k,0),0,M.wood);m.quad(p(1.12,b-.1,-1.12),p(-1.12,b-.1,-1.12),p(-1.12,k,0),p(1.12,k,0),0,M.wood);m.tri(p(1,b,1),p(1,b,-1),p(1,k-.2,0),0,M.stone);m.tri(p(-1,b,-1),p(-1,b,1),p(-1,k-.2,0),0,M.stone);
    m.box([x+a*w*.2,h+1.1,z-SUR.sd*d/2],[1.1,2.2,.15],0,M.leather)};
  for(let i=0;i<46;i++)ev(rr(-120,120),surZ((SUR.sd>0?90:106)+rr(0,34)));for(let i=0;i<26;i++)ev((i%2?1:-1)*rr(119,146),surZ(rr(24,96)));
  const q=SUR.meydan;for(let i=0;i<16;i++){const a=i*PI/8,x=q.x+Math.sin(a)*q.r,z=q.z+Math.cos(a)*q.r,h=height(x,z);m.limb([x,h-.2,z],[x,h+.8,z],.28,.2,6,0,M.stone)}
  const h=height(q.x,q.z);m.limb([q.x,h-.2,q.z],[q.x,h+.5,q.z],1.7,1.7,10,0,M.stone);m.limb([q.x,h,q.z],[q.x,h+2.6,q.z],.35,.25,7,0,M.stone);m.ell([q.x,h+2.7,q.z],[.6,.3,.6],8,4,0,M.stone)}
// Surun 8 metrelik parçası; dış yüzü +z. Yürüme yolu H yüksekliğinde
function surMesh(kirik){const o=mb(),b=B.rleg,H=SUR.H,T=M.stone,box=(p,s,m=T)=>o.box(p,s,b,m);
  // içteki geniş taş basamaklar (yürüyen eğim boyunca)
  const bas=(x0,x1)=>{const n=Math.round(H*2);for(let i=0;i<n;i++){const y=H*(1-i/n),z=-3-12*i/n,d=12/n,y1=H*(1-(i+1)/n);o.quad([x0,y,z],[x1,y,z],[x1,y,z-d],[x0,y,z-d],b,T);o.quad([x1,y,z-d],[x0,y,z-d],[x0,y1,z-d],[x1,y1,z-d],b,T)}};
  const yan=(x,s)=>{const A=[x,0,-3],C=[x,H,-3],D=[x,0,-15];s>0?o.tri(A,C,D,b,T):o.tri(A,D,C,b,T)};
  if(kirik){const g=GG,w=4-g,n=14,nx=6,yy=(i,j)=>{const lz=8.6-i*17.2/n,x=-g+j*2*g/nx,d=lz>2.5?1-sst(GG-1.1,GG,Math.abs(x)):1;return[x,molozY(-x,1-lz)*d+.03,lz]};
    for(const s of[-1,1]){const cx=s*(g+w/2);box([cx,H/2,-.6],[w,H,6.2]);box([cx,.5,-.4],[w,1,6.9]);box([cx,H+.62,2.15],[w*.8,1.25,.7]);s>0?bas(g,4):bas(-4,-g);yan(s*g,-s);
      for(let i=0;i<Math.round(H*1.1);i++){const y=.7+i*.9,q=.22+.3*Math.abs(Math.sin(i*2.7+s));box([s*(g-q*.35),y,1.2-((i*2.3)%4.4)],[q,.75,1.1+((i*1.7)%1.3)])}}
    for(let i=0;i<n;i++)for(let j=0;j<nx;j++)o.quad(yy(i,j),yy(i,j+1),yy(i+1,j+1),yy(i+1,j),b,T);
    for(let i=0;i<34;i++){const x=Math.sin(i*7.3)*(i%3?2.4:4.6),lz=i%3?7-((i*2.7)%13):3.2+((i*1.7)%4.6),r=.2+(i%4)*.13;if(i%3===0||Math.abs(x)>1.2||i%2)o.ell([x,(Math.abs(x)<g?molozY(-x,1-lz):0)+r*.3,lz],[r*1.4,r*.8,r],5,3,b,T)}return o.v}
  box([0,H/2,-.6],[8,H,6.2]);box([0,.5,-.4],[8,1,6.9]);box([0,H-.35,.1],[8,.28,5.1]);if(H>8)box([0,H*.55,.05],[8,.22,5.1]);bas(-4,4);yan(4,1);yan(-4,-1);
  for(let i=0;i<4;i++)box([-3+i*2,H+.62,2.15],[1.15,1.25,.7]);box([0,H+.2,2.15],[8,.4,.6]);
  for(let i=0;i<Math.round(H*1.4);i++){const x=((i*3.7)%7)-3.4,y=1.3+((i*1.9)%(H-2.2));box([x,y,2.53],[1.1,.5,.12])}
  for(const x of[-2,2])box([x,H-1.7,2.55],[.18,.95,.1],M.leather);return o.v}
// Kapı: iki kule arası kemer. hal: 0 kapalı, 1 açık, 2 kırık
function kapiMesh(hal){const o=mb(),b=B.rleg,H=SUR.H,T=M.stone,box=(p,s,m=T)=>o.box(p,s,b,m),U=H+3.4;
  for(const s of[-1,1]){box([s*6.8,U/2,-4],[3.6,U,16.2]);box([s*6.8,.6,3.6],[4,1.2,1.4]);box([s*6.8,U-.5,-4],[4,.35,16.6]);for(let i=0;i<8;i++)box([s*(i%2?8.3:5.3),U+.5,4-(i>>1)*4.9],[.8,1,1.1]);for(const x of[-1,0,1])box([s*6.8+x*1.35,U+.5,4],[.8,1,.7]);
    for(let y=3;y<U-2;y+=3.2)box([s*6.8,y,4.15],[.22,1.1,.1],M.leather);o.limb([s*6.8,U,3],[s*6.8,U+3.2,3],.08,.05,5,b,M.wood);o.quad([s*6.8,U+3.1,3],[s*6.8+1.9,U+2.8,3.1],[s*6.8+1.7,U+1.9,3.1],[s*6.8,U+2,3],b,M.flag);o.quad([s*6.8,U+3.1,2.98],[s*6.8,U+2,2.98],[s*6.8+1.7,U+1.9,3.08],[s*6.8+1.9,U+2.8,3.08],b,M.flag)}
  for(const s of[-1,1]){const y=H*.25,[p,q]=s>0?[5,8.6]:[-8.6,-5];o.quad([p,y,-12],[q,y,-12],[q,0,-15],[p,0,-15],b,T);for(const x of[p,q])for(const f of[0,1])f?o.tri([x,0,-12],[x,y,-12],[x,0,-15],b,T):o.tri([x,0,-12],[x,0,-15],[x,y,-12],b,T)}
  const A=4.4;box([0,(A+H+.6)/2+.4,.2],[10.2,H+.6-A+.2,4.8]);for(let i=0;i<5;i++)box([-4+i*2,H+1.6,2.2],[1.15,1.2,.7]);
  for(const s of[-1,1]){o.quad([s*5,A-1.4,2.55],[s*5,A+.6,2.55],[s*2.4,A+.6,2.55],[s*3.6,A-.1,2.55],b,T);o.quad([s*3.6,A-.1,2.55],[s*2.4,A+.6,2.55],[s*5,A+.6,2.55],[s*5,A-1.4,2.55],b,T)}
  if(hal===2){for(let i=0;i<12;i++){const x=Math.sin(i*5.1)*4,z=2+Math.cos(i*3.3)*3.4,a=i*.9;o.limb([x,.12,z],[x+Math.cos(a)*1.9,.2+(i%3)*.12,z+Math.sin(a)*1.9],.16,.1,4,b,M.wood)}return o.v}
  for(const s of[-1,1]){if(hal){box([s*4.75,2.2,-.4],[.3,4.3,4.7],M.wood);for(const y of[.9,2.2,3.5])box([s*4.57,y,-.4],[.08,.22,4.7],M.steel)}
    else{box([s*2.5,2.2,2.05],[4.94,4.4,.34],M.wood);for(const y of[.8,2.1,3.4])box([s*2.5,y,2.27],[4.8,.26,.1],M.steel);for(let i=0;i<4;i++)box([s*(.7+i*1.2),2.2,2.25],[.08,4.2,.05],M.leather)}}
  if(!hal)box([0,2.1,1.7],[8.4,.34,.3],M.wood);return o.v}
// Çıkarma kayığı ve açıkta demirli yelkenli; burun +z yönünde, y=0 su yüzeyi
function tekne(o,L,W,H,b,d=.5){const K=[[-1,.62],[-.8,.9],[-.3,1],[.35,.96],[.75,.62],[1,.06]];for(let i=0;i<5;i++){const[a,p]=K[i],[c,q]=K[i+1],y=k=>H*(1+.5*k*k);for(const s of[-1,1]){const A=[s*p*W,y(a),a*L],B_=[s*q*W,y(c),c*L],C=[s*q*W*.55,-d,c*L*.92],D=[s*p*W*.55,-d,a*L*.92];o.quad(A,B_,C,D,b,M.wood);o.quad(D,C,B_,A,b,M.wood);o.limb(A,B_,.09*L/6,.09*L/6,4,b,M.leather)}o.quad([-p*W*.8,.08,a*L],[-q*W*.8,.08,c*L],[q*W*.8,.08,c*L],[p*W*.8,.08,a*L],b,M.wood)}
  o.quad([-.62*W,H*1.5,-L],[.62*W,H*1.5,-L],[.34*W,-d,-L*.92],[-.34*W,-d,-L*.92],b,M.wood);o.quad([-.34*W,-d,-L*.92],[.34*W,-d,-L*.92],[.62*W,H*1.5,-L],[-.62*W,H*1.5,-L],b,M.wood)}
function kayikMesh(){const o=mb(),b=B.rleg;tekne(o,6.6,2.15,.62,b);for(const z of[-3.4,-1.2,1,3])for(const s of[-1,1]){o.limb([s*1.7,.8,z],[s*3.9,-.15,z-1.1],.05,.05,4,b,M.wood);o.box([s*4.1,-.2,z-1.2],[.5,.06,.3],b,M.wood)}return o.v}
function gemiMesh(){const o=mb(),b=B.rleg;tekne(o,15,3.9,2.3,b,1.2);o.box([0,2.9,-11.5],[5,2,5.4],b,M.wood);o.box([0,2.3,0],[6.4,.3,20],b,M.leather);
  for(const[z,h]of[[-7,13],[1.5,17],[9,12]]){o.limb([0,1,z],[0,h,z],.28,.16,7,b,M.wood);o.limb([-4.6,h*.86,z],[4.6,h*.86,z],.13,.13,5,b,M.wood);const n=5,y0=h*.85,y1=h*.36;for(let i=0;i<n;i++){const p=k=>[Math.sin(k/n*Math.PI)*1.5,y0+(y1-y0)*k/n,4.3+.5*k/n],[a,c,w]=p(i),[d,e,q]=p(i+1),A=[-w,c,z+a],B_=[w,c,z+a],C=[q,e,z+d],D=[-q,e,z+d];o.quad(A,B_,C,D,b,M.flag);o.quad(D,C,B_,A,b,M.flag)}}
  o.limb([0,3,14],[0,5.4,20],.2,.1,5,b,M.wood);return o.v}
// Merdiven (hal 0: omuzda, 1: surda, 2: devrik) ve koçbaşı
function merdMesh(hal){const o=mb(),b=B.rleg,H=SUR.H+.9,W=M.wood,p=hal===1?(t,x)=>[x,t*H,.2*SUR.H*(1-t)+.25]:hal?(t,x)=>[x+t*1.5,.12,1+t*H]:(t,x)=>[x,1.45,(t-.5)*H];
  for(const s of[-.42,.42])o.limb(p(0,s),p(1,s),.085,.075,5,b,W);const n=Math.round(H*1.4);for(let i=1;i<n;i++)o.limb(p(i/n,-.42),p(i/n,.42),.05,.05,4,b,W);return o.v}
function kocMesh(yanik){const o=mb(),b=B.rleg,W=yanik?M.leather:M.wood,D=M.leather,box=(p,s,m=W)=>o.box(p,s,b,m);
  for(const x of[-1.35,1.35])for(const z of[-1.9,1.9]){o.limb([x-.1,.6,z],[x+.1,.6,z],.6,.6,9,b,D);box([x*.92,1.7,z],[.2,2.4,.2])}
  box([-1.25,.75,0],[.22,.22,5]);box([1.25,.75,0],[.22,.22,5]);o.limb([0,1.45,-2.7],[0,1.45,3.1],.34,.34,9,b,W);o.limb([0,1.45,3],[0,1.45,3.7],.4,.2,8,b,M.steel);for(const z of[-1.5,1.5])o.limb([0,1.5,z],[0,2.9,z],.05,.05,4,b,D);
  if(!yanik)for(const s of[-1,1]){o.quad([s*1.75,2.5,-2.7],[s*1.75,2.5,2.7],[0,3.6,2.7],[0,3.6,-2.7],b,D);o.quad([0,3.6,-2.7],[0,3.6,2.7],[s*1.75,2.5,2.7],[s*1.75,2.5,-2.7],b,D)}return o.v}
function kuleMesh(){const o=mb(),b=B.rleg,H=SUR.H+4.4,T=M.stone;o.limb([0,0,4.6],[0,H,4.6],3.5,3.1,12,b,T);o.limb([0,H,4.6],[0,H+.7,4.6],3.7,3.7,12,b,T);
  for(let i=0;i<9;i++){const a=i*.698;o.box([Math.sin(a)*3.25,H+1.2,4.6+Math.cos(a)*3.25],[.95,1.1,.95],b,T)}for(let i=0;i<5;i++){const a=(i-2)*.7;o.box([Math.sin(a)*3.32,H-2,4.6+Math.cos(a)*3.32],[.2,1.1,.2],b,M.leather)}
  o.limb([0,H+.6,4.6],[0,H+5.4,4.6],.1,.06,5,b,M.wood);for(const k of[.02,-.02])o.quad([0,H+5.2,4.6+k],[2.1,H+4.8,4.7+k],[1.9,H+3.8,4.7+k],[0,H+3.9,4.6+k],b,M.flag);return o.v}

// Zincirli savaş arabası; uzun yanı düşmana (+z) bakar. kirik: devrilmiş enkazı
function arabaMesh(kirik){
  const o=mb(),b=B.rleg,w=M.wood,d=M.leather,box=(p,s,m=w)=>o.box(p,s,b,m),rod=(a,z,r,m=w,n=5)=>o.limb(a,z,r,r,n,b,m);
  const teker=(x,y,z,yat)=>{const q=yat?[0,.1,0]:[0,0,.09];rod([x-q[0],y-q[1],z-q[2]],[x+q[0],y+q[1],z+q[2]],.62,d,9);rod([x-q[0]*1.4,y-q[1]*1.4,z-q[2]*1.4],[x+q[0]*1.4,y+q[1]*1.4,z+q[2]*1.4],.47,w,8);rod([x-q[0]*2,y-q[1]*2,z-q[2]*2],[x+q[0]*2,y+q[1]*2,z+q[2]*2],.13,M.steel,5)};
  if(kirik){teker(-1.3,.12,.5,1);teker(1.6,.12,-.7,1);
    rod([-2,.15,-.4],[1.1,.35,.6],.12);rod([-1,.1,.9],[1.9,.5,-.2],.1);rod([.2,.1,-1.1],[.5,1.1,.2],.1);
    box([.3,.22,.1],[2.2,.12,1]);box([-1.4,.3,-.6],[1,.1,.5]);return o.v}
  for(const x of[-1.35,1.35])for(const z of[-.72,.72])teker(x,.62,z);
  for(const x of[-1.35,1.35])rod([x,.62,-.7],[x,.62,.7],.09,d);
  box([0,.95,0],[4.1,.16,1.25]);
  for(const z of[-.6,.6]){for(let i=0;i<3;i++)box([0,1.2+i*.27,z],[4.1,.23,.09]);for(const x of[-1.95,-.65,.65,1.95])box([x,1.4,z+.07*Math.sign(z)],[.12,1.05,.08],d)}
  for(const x of[-2,2])box([x,1.4,0],[.09,.75,1.2]);
  // düşmana bakan yüksek kalkan tahtası ve sancak renginde bez
  for(let i=0;i<5;i++)box([-1.66+i*.83,1.75,.82],[.74,1.5,.1]);box([0,1.95,.89],[4.1,.13,.07],M.steel);box([0,1.45,.89],[4.1,.13,.07],M.steel);
  for(const x of[-1.25,1.25])box([x,1.72,.9],[.62,.7,.05],M.flag);
  // komşu arabaya giden zincir
  let p=[2,1,.6];for(let i=1;i<=4;i++){const q=[2+i*.32,1-.32*Math.sin(i/4*Math.PI),.6];rod(p,q,.05,M.steel,3);p=q}
  return o.v}
// İki tekerlekli tunç top ve dört tekerlekli ahşap mancınık. Ön yön +z.
function gunMesh(high){
  const o=mb(),wood=M.wood,iron=M.leather,bronze=M.gold,b=B.rleg;
  const box=(p,s,m=wood)=>o.box(p,s,b,m),rod=(a,z,r,m=wood,n=5)=>o.limb(a,z,r,r,n,b,m);
  for(const side of [-1,1]){
    const x=side*.9,r=high?.43:.69;
    for(const z of high?[-1.1,1.1]:[0]){
      rod([x-.12,r,z],[x+.12,r,z],r,iron,high?6:8);
      if(!high)rod([x-.14,r,z],[x+.14,r,z],r*.83,wood,7);
      rod([x-.19,r,z],[x+.19,r,z],.14,bronze,4);
      if(!high)for(let i=0;i<3;i++){
        const a=Math.PI*i/3,y=Math.sin(a)*.57,d=Math.cos(a)*.57;
        rod([side*1.05,r-y,z-d],[side*1.05,r+y,z+d],.049,iron,3)}}
    if(high){
      box([side*.65,.63,0],[.25,.28,3.55]);box([side*.65,1.43,.35],[.24,1.8,.24]);
      rod([side*.65,.7,-1.42],[side*.65,2.12,.35],.13,wood,4)}
    else rod([side*.5,1,.62],[side*.34,.17,-2.15],.22,wood,4)}
  if(high){
    for(const z of [-1.1,1.1])box([0,.48,z],[1.85,.22,.24],iron);
    rod([-.9,1.93,.35],[.9,1.93,.35],.18,iron);
    rod([0,1.15,1.45],[0,3.45,-1.58],.18,wood,4);
    box([0,1.1,1.3],[.88,.65,.68]);box([0,3.43,-1.58],[.95,.23,.88],iron);
    o.ell([0,3.72,-1.58],[.37,.35,.37],6,3,b,M.steel)}
  else{
    box([0,.73,0],[1.95,.24,.26],iron);box([0,.3,-1.65],[1,.22,.36]);
    o.limb([0,1.09,-1.15],[0,1.49,1.86],.49,.34,8,b,bronze);
    for(const z of [-.94,1.74]){
      const y=1.24+z*.133;rod([0,y,z-.09],[0,y+.025,z+.09],z>0?.416:.52,iron,8)}
    rod([0,1.48,1.83],[0,1.5,1.91],.26,iron,7)}
  rod([-.63,.5,-1],[-.63,2.75,-1],.044,wood,4);
  o.tri([-.63,2.7,-1],[-.63,2.08,-1],[-.66,2.35,-2.23],b,M.flag);
  o.tri([-.63,2.7,-1],[-.66,2.35,-2.23],[-.63,2.08,-1],b,M.flag);
  return o.v}
// Uçanların yüksekliği (FLY cinsinden): herkes kendi katında ağır ağır süzülür, kalkış ve iniş alaya yayılır. Yalnız görüntü, kurallara karışmaz
let ucT=0;
function ucus(m,u,dt){const s=m.seed,s2=(s*7.31+.13)%1,say=u.solo?0:(m.slot/Math.max(1,u.n0)*.6+s*.4)*.42,a=u.solo?(u.dive?u.fa:u.fa*u.fa*(3-2*u.fa)):sst(say,say+.58,u.fa),t=time,k=u.solo?.45:1;
  const w1=.5+.3*s2,w2=1.1+.5*s,p1=s*31,p2=s2*47,h=1+(u.solo?0:(s2-.5)*.38)+k*(.12*Math.sin(t*w1+p1)+.05*Math.sin(t*w2+p2)),vh=k*(.12*w1*Math.cos(t*w1+p1)+.05*w2*Math.cos(t*w2+p2))*a,y=a*h;
  // tırmanırken burun kalkar, inerken eğilir, dönerken yana yatar; hepsi yumuşatılır
  const da=m.fa==null||dt<=0?0:clamp((a-m.fa)/dt,-2,2);m.fa=a;const pt=clamp((da*.55+vh)*FLY/Math.max(5,m.sp+3),-.5,.5)*Math.min(1,a*4),rl=clamp(wrap(m.yaw-m.pyaw)/DT*.32,-.5,.5)*Math.min(1,a*2)+k*.05*Math.sin(t*w1*.8+p2)*a,q=1-Math.exp(-3*dt);
  m.fp+=(pt-m.fp)*q;m.fr+=(rl-m.fr)*q;return y}
