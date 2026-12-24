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

function terrain(sc){const keep=_s;seedRng((S.spec.arazi||S.spec.seed||7)+99);const o=[];const G=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
  // ortada sık, uzakta seyrek ızgara
  const NX=170,NZ=170,xs=G(-1,1,NX).map(t=>200*t+440*t**5),zs=G(-1,1,NZ).map(t=>20+190*t+440*t**5);
  const nrm=(x,z)=>{const e=1,a=height(x-e,z)-height(x+e,z),b=height(x,z-e)-height(x,z+e),l=Math.hypot(a,2*e,b);return[a/l,2*e/l,b/l]};
  // siperin altındaki seyrek ızgara çöker, yerini aşağıdaki sık şerit alır
  const cok=(x,z)=>HAT.some(h=>{const f=hatF(h,x,z);return!h.araba&&f>-3.4&&f<6.6&&Math.abs(hatL(h,x,z))<h.L-.2})?1.6:0;
  const VX=[];for(let i=0;i<=NX;i++)for(let j=0;j<=NZ;j++)VX.push([xs[i],height(xs[i],zs[j])-cok(xs[i],zs[j]),zs[j],...nrm(xs[i],zs[j]),0,M.ground]);
  const V=(i,j)=>{const a=VX[i*(NZ+1)+j];for(let k=0;k<8;k++)o.push(a[k])};
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){V(i,j);V(i,j+1);V(i+1,j+1);V(i,j);V(i+1,j+1);V(i+1,j)}
  const m=mb(),grass={col:1200,kar:1800,dag:4500,kiyi:3500,gece:7000}[sc]||9000;
  for(let i=0;i<grass;i++){const x=rr(-120,120),z=rr(-95,75),h=height(x,z),s=rr(.12,.4),a=rr(0,3.14),c=Math.cos(a)*.05,q=Math.sin(a)*.05,l=rr(-.12,.12);
    if(IRM&&Math.abs(z-irmZ(x))<IRM.en)continue;m.v.push(x-c,h,z-q,0,1,0,1,M.ground,x+c,h,z+q,0,1,0,1,M.ground,x+l,h+s,z+l,0,1,0,2,M.ground)}
  const pl=S.spec.place||{},wd=(x,z)=>.5+.5*Math.sin(x*.034+1.7)*Math.cos(z*.041+.4)+.25*Math.sin(x*.09+z*.07),wet=(x,z)=>IRM&&Math.abs(z-irmZ(x))<IRM.en+2||RIV&&Math.abs(x-rivX(z))<22,out=(x,z)=>!((Math.abs(x)<126&&z<115&&z>-128)||(Math.abs(x+20)<46&&z<230&&z>-200)||sc==='kiyi'&&z>92||wet(x,z));
  const nt=({col:40,orman:950,dag:260,kiyi:150,gece:300}[sc]||330)*(pl.trees!=null?.15+pl.trees*1.7:1)|0,palm=sc==='kiyi'||sc==='col';
  for(let i=0;i<nt;i++){let x,z,n=0;do{x=rr(-300,300);z=rr(-230,330);n++}while(n<60&&(!out(x,z)||wd(x,z)<(sc==='orman'?.35:.8)));
    const h=height(x,z)-.2,s=rr(5,11);if(palm){for(let k=0;k<7;k++){const a=k*.9;m.limb([x,h+s*.7,z],[x+Math.cos(a)*2.2,h+s*.7-.6,z+Math.sin(a)*2.2],.3,.03,3,0,M.tree)}m.limb([x,h,z],[x,h+s*.7,z],.25,.16,5,0,M.wood)}
    else if(i%4===3){m.limb([x,h,z],[x,h+s*.35,z],.22,.16,4,0,M.wood);for(let k=0;k<3;k++)m.ell([x+rr(-.8,.8),h+s*(.36+k*.1),z+rr(-.8,.8)],[s*.2,s*.17,s*.2],6,4,0,M.tree)}
    else{m.limb([x,h,z],[x,h+s*.3,z],.25,.2,4,0,M.wood);const L_=Math.hypot(x,z)>210?2:4;for(let k=0;k<L_;k++){const q=k/L_;m.limb([x,h+s*(.14+q*.78),z],[x,h+s*(.14+(q+1.5/L_)*.78),z],s*.25*(1-q*.72),.02,6,0,M.tree)}}}
  // çalılar
  const sh=(sc==='col'?90:sc==='kar'?110:260)*(pl.trees!=null?.5+pl.trees:1)|0;for(let i=0;i<sh;i++){let x,z,n=0;do{x=rr(-260,260);z=rr(-200,300);n++}while(n<40&&!out(x,z));const h=height(x,z),s=rr(.7,1.8);for(let k=0;k<2;k++)m.ell([x+rr(-1,1)*s*.6,h+s*.3,z+rr(-1,1)*s*.6],[s,s*.75,s],5,3,0,M.tree)}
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
  if(sc==='kiyi'){const y=-3.2;m.quad([-520,y,105],[-520,y,560],[520,y,560],[520,y,105],0,M.water)}
  if(S.spec.walls&&S.spec.attacker!=null){const back=S.spec.attacker===1,cx=back?0:sc==='kiyi'?-70:-20,cz=back?-172:sc==='kiyi'?96:205,ch=height(cx,cz)-1,t=S.spec.walls;const bx=(x,y,z,a,b,c)=>m.box([cx+x,ch+y+b/2,cz+z],[a,b,c],0,M.stone),k=.7+t*.15;
  bx(0,0,0,58,11*k,4);for(let i=-9;i<=9;i++)bx(i*3.1,11*k,0,1.6,1.6,4);
  for(const[x,h0,w]of[[-29,19,8],[29,19,8],[-7,17,7],[7,17,7],[2,31,11]]){const h=h0*k;bx(x,0,x===2?(back?-12:12):0,w,h,w);const zz=x===2?(back?-12:12):0;for(const i of[-1,0,1])bx(x+i*w*.4,h,zz,w*.2,1.8,w);m.limb([cx+x,ch+h+1,cz+zz],[cx+x,ch+h+w,cz+zz],w*.42,.05,6,0,M.stone)}}
  _s=keep;const r=new Float32Array(o.length+m.v.length);r.set(o);r.set(m.v,o.length);return r}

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
