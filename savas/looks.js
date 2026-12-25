// Görünüşler: hazır modeller + kodla çizilen teçhizat ve ekler (balık kuyruğu, tüylü kanat, tek göz, kabuk kalkan...)
B.wl=26;B.wr=27;B.fish=28;
const PAL=[],pc=(r,g,b)=>{PAL.push([r,g,b]);return 99+PAL.length};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const cSea=pc(.12,.5,.52),cSea2=pc(.2,.68,.62),cFin=pc(.95,.55,.42),cWhite=pc(.62,.62,.62),cGrey=pc(.45,.47,.53),cEye=pc(.97,.95,.86),cIris=pc(.75,.4,.05),cBlack=pc(.05,.04,.04),cShell=pc(.68,.52,.45),cShell2=pc(.58,.3,.28),cBone=pc(.85,.8,.66),cRed=pc(.72,.14,.1),cStone=pc(.42,.4,.38),cGlow=pc(.3,1,.85);
const K={
 shield(o,l){l?o.quad([-.28,-.5,.08],[.28,-.5,.08],[.28,.4,.08],[-.28,.4,.08],B.offh,M.shield):shield(o)},
 round(o,l){const n=l?5:10,r=.45;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283,p=(t,q,z)=>[Math.cos(t)*q,Math.sin(t)*q-.02,z];o.tri([0,-.02,.19],p(a,r*.82,.1),p(b,r*.82,.1),B.offh,M.shield);if(!l){o.quad(p(a,r*.82,.1),p(a,r,.07),p(b,r,.07),p(b,r*.82,.1),B.offh,M.gold);o.tri([0,-.02,.05],p(b,r,.07),p(a,r,.07),B.offh,M.wood)}}if(!l)o.ell([0,-.02,.17],[.1,.1,.06],6,4,B.offh,M.gold)},
 shell(o,l){const n=l?5:11,c=[0,-.5,.1];for(let i=0;i<n;i++){const f=t=>{const a=-.25+t/n*(Math.PI+.5);return[Math.cos(a)*.58,-.42+Math.max(-.1,Math.sin(a))*1.0,.1+.1*Math.sin(a)]},a=f(i),b=f(i+1),m=f(i+.5);m[2]+=.12;o.tri(c,a,m,B.offh,i%2?cShell:cShell2);o.tri(c,m,b,B.offh,i%2?cShell2:cShell)}},
 sword(o,l){l?o.limb([0,-.1,0],[0,.95,0],.035,.03,3,B.wpn,M.steel):sword(o)},
 blade(o,l){let p=null;const n=l?2:6;for(let i=0;i<=n;i++){const t=i/n,q=[0,.05+t*.88,Math.sin(t*2.2)*.2-.02+t*-.06];if(p)o.limb(p,q,.05*(1-t*.4)+.01,.045*(1-t*.6)+.004,4,B.wpn,M.steel,.35);p=q}if(!l){o.box([0,.05,0],[.05,.05,.2],B.wpn,M.gold);o.box([0,-.06,0],[.05,.18,.05],B.wpn,M.wood)}},
 spear(o,l){l?o.limb([0,-.9,0],[0,2,0],.03,.03,3,B.wpn,M.wood):pole(o,1.7,.9,.026)},
 pike(o,l){l?o.limb([0,-1,0],[0,3,0],.03,.03,3,B.wpn,M.wood):pole(o,2.7,1,.028)},
 lance(o,l){if(l){o.limb([0,-.8,0],[0,2.4,0],.035,.03,3,B.wpn,M.wood);cloth(o,B.flag,M.flag,.02,.5,1.55,1.95,0,1,1)}else{pole(o,2.1,.8,.03);cloth(o,B.flag,M.flag,.02,.5,1.55,1.95,0,3,1)}},
 trident(o,l){if(l){o.limb([0,-.9,0],[0,1.9,0],.03,.03,3,B.wpn,M.gold);o.box([0,1.7,0],[.34,.05,.04],B.wpn,M.gold);return}o.limb([0,-.95,0],[0,1.55,0],.026,.024,5,B.wpn,M.wood);o.box([0,1.55,0],[.38,.05,.05],B.wpn,M.gold);for(const x of[-.17,0,.17])o.limb([x,1.55,0],[x,x?1.98:2.1,0],.028,.004,4,B.wpn,M.gold)},
 bow(o,l){if(l){o.limb([0,-.7,0],[0,0,.2],.03,.03,3,B.offh,M.wood);o.limb([0,0,.2],[0,.7,0],.03,.03,3,B.offh,M.wood);return}let p=null;for(let i=0;i<=6;i++){const a=-1.15+i*2.3/6,q=[0,Math.sin(a)*.78,Math.cos(a)*.42-.25];if(p)o.limb(p,q,.028,.028,3,B.offh,M.wood);p=q}o.limb([0,0,-.55],[0,0,.38],.018,.018,3,B.arrow,M.wood);o.limb([-.12,1.05,-.2],[.12,1.5,-.22],.07,.08,4,B.torso,M.leather)},
 ember(o,l){o.ell([0,0,.4],[.08,.09,.1],l?3:5,3,B.arrow,M.fire)},
 sling(o,l){o.limb([0,0,0],[0,-.45,.1],.02,.02,3,B.wpn,M.leather);o.ell([0,-.5,.1],[.12,.12,.12],l?3:6,l?2:4,B.wpn,cStone)},
 club(o,l){o.limb([0,-.25,0],[0,.55,0],.05,.09,l?3:6,B.wpn,M.wood);o.limb([0,.5,0],[0,1.05,0],.1,.17,l?3:6,B.wpn,M.wood);if(!l)for(let i=0;i<7;i++){const a=i*2.4,y=.6+i*.06;o.limb([Math.cos(a)*.12,y,Math.sin(a)*.12],[Math.cos(a)*.25,y+.03,Math.sin(a)*.25],.03,.003,3,B.wpn,M.steel)}},
 log(o,l){o.limb([0,-.8,0],[0,1.75,0],.09,.12,l?3:7,B.wpn,M.wood);o.limb([0,1.75,0],[0,2.15,0],.13,.01,l?3:7,B.wpn,M.wood);if(!l){o.limb([0,.9,.08],[.05,1.1,.3],.04,.02,4,B.wpn,M.wood);o.limb([0,.3,-.08],[-.05,.5,-.28],.04,.02,4,B.wpn,M.wood)}},
 hammer(o,l){o.limb([0,-.5,0],[0,1.0,0],.03,.03,l?3:5,B.wpn,M.wood);o.box([0,1.0,0],[.26,.26,.5],B.wpn,M.steel);if(!l)o.box([0,1.0,0],[.29,.1,.53],B.wpn,M.gold)},
 axe(o,l){o.limb([0,-.4,0],[0,.95,0],.028,.026,l?3:5,B.wpn,M.wood);for(const s of l?[1]:[1,-1]){o.quad([.015,.62,s*.03],[.015,.95,s*.03],[.0,1.05,s*.32],[.0,.5,s*.32],B.wpn,M.steel);o.quad([-.015,.95,s*.03],[-.015,.62,s*.03],[.0,.5,s*.32],[.0,1.05,s*.32],B.wpn,M.steel)}},
 cape(o,l){cloth(o,B.cape,M.flag,-.33,.33,.35,1.5,-.24,l?2:5,l?3:7)},
 crown(o,l,D){const y=D.H-.12,r=.15;if(l){o.limb([0,y,0],[0,y+.16,0],r,r*1.1,4,B.head,M.gold);return}for(let i=0;i<8;i++){const p=(t,h,q=r)=>[Math.cos(t*.7854)*q,y+h,Math.sin(t*.7854)*q+.02];o.quad(p(i,0),p(i,.09),p(i+1,.09),p(i+1,0),B.head,M.gold);o.quad(p(i+1,0),p(i+1,.09),p(i,.09),p(i,0),B.head,M.gold);o.tri(p(i,.09),p(i+.5,.24,r*1.15),p(i+1,.09),B.head,M.gold);o.tri(p(i+1,.09),p(i+.5,.24,r*1.15),p(i,.09),B.head,M.gold)}},
 turban(o,l,D){const y=D.H-.09;o.ell([0,y,.0],[.17,.11,.18],l?4:9,l?3:5,B.head,M.emblem);if(!l){o.limb([0,y+.06,0],[0,y+.2,0],.08,.02,6,B.head,M.shield);o.limb([.1,y-.02,-.12],[.13,y-.35,-.17],.045,.02,4,B.head,M.emblem)}},
 crest(o,l,D){const y=D.H-.03;o.limb([0,y,.1],[0,y+.02,-.2],.04,.05,l?3:5,B.head,M.flag);if(!l)for(let i=0;i<4;i++)o.box([0,y+.08-.012*i*i,.1-i*.09],[.045,.17,.085],B.head,M.flag)},
 flagp(o,l){if(l){o.limb([0,-1,0],[0,3.1,0],.04,.03,3,B.wpn,M.wood);cloth(o,B.flag,M.flag,.03,1.45,1.75,2.85,0,4,2);cloth(o,B.flag,M.emblem,.5,.72,1.75,2.85,.015,1,2)}else{pole(o,2.9,1,.035);cloth(o,B.flag,M.flag,.03,1.45,1.75,2.85,0,7,4);cloth(o,B.flag,M.emblem,.5,.72,1.75,2.85,.015,1,4)}},
 staff(o,l){o.limb([-.75,0,.5],[-.75,3.3,.45],.05,.04,l?3:6,B.hbody,M.wood);o.ell([-.75,3.45,.45],[.17,.2,.17],l?4:7,l?3:5,B.hbody,cGlow)},
 // tek göz: Tepegöz'ün alnı
 eye(o,l,D){const[x,y,z]=D.eye||[0,4.05,.75],n=l?5:10;o.ell([x,y,z],[.33,.3,.2],n,6,B.hbody,cEye);if(!l){o.ell([x,y-.02,z+.14],[.16,.17,.09],8,5,B.hbody,cIris);o.ell([x,y-.02,z+.2],[.08,.09,.05],6,4,B.hbody,cBlack)}else o.ell([x,y,z+.14],[.12,.13,.09],4,3,B.hbody,cBlack);o.limb([x-.36,y+.3,z+.02],[x+.36,y+.3,z+.02],.09,.09,l?3:6,B.hbody,cBlack)},
 // deniz halkı kuyruğu: belden aşağı iner, yerde geriye kıvrılır
 fish(o,l,D){const P=[[0,1.02,0,.2],[0,.72,.03,.205],[0,.42,.02,.17],[0,.2,-.12,.135],[0,.12,-.42,.1],[0,.13,-.74,.065],[0,.22,-1.0,.04]],n=l?4:9;tube(o,l?[P[0],P[2],P[4],P[6]]:P,n,B.fish,[cSea,cSea2]);
   const f=(a,b,c)=>{o.tri(a,b,c,B.fish,cFin);o.tri(c,b,a,B.fish,cFin)};for(const s of[1,-1])f([0,.2,-.95],[s*.34,.42,-1.42],[s*.03,.27,-1.2]);if(!l)f([0,.62,-.17],[0,.3,-.42],[0,.2,-.14])},
 // hipokamp arkası
 hippo(o,l){const P=[[0,1.2,.3,.27],[0,1.2,-.1,.34],[0,1.1,-.6,.3],[0,.8,-1.05,.22],[0,.45,-1.4,.15],[0,.4,-1.8,.1],[0,.75,-2.1,.06]],n=l?5:10;tube(o,l?[P[0],P[2],P[4],P[6]]:P,n,B.hbody,[cSea,cSea2]);const f=(a,b,c)=>{o.tri(a,b,c,B.hbody,cFin);o.tri(c,b,a,B.hbody,cFin)};for(const s of[1,-1])f([0,.65,-2.05],[s*.5,1.3,-2.35],[s*.04,.95,-2.2]);if(!l)f([0,1.4,-.6],[0,1.35,-1.25],[0,.95,-1.1]);f([0,1.5,.55],[0,2.35,.75],[0,1.9,.35])},
 // tüylü kanatlar: w2 uca doğru artar, gölgelendirici çırpar
 wings(o,l){for(const s of[1,-1]){const b=s>0?B.wl:B.wr,N=l?3:11,r=[.22,1.55,.3];for(let i=0;i<N;i++){const t=i/(N-1),x=.3+t*2.0,z0=.42+Math.sin(t*2.4)*.35,len=1.35-.3*t+(t>.8?.15:0),w=(l?1.1:.46);const a=[s*x,1.55+t*.12,z0],c=[s*(x+w*.9),1.5+t*.1,z0-len*(.8)+.0],d=[s*(x+w*.25),1.5+t*.1,z0-len],e=[s*(x-w*.45),1.52+t*.1,z0-len*.72];
    for(const[p,q,u]of[[a,c,d],[a,d,e]]){o.tri(p,q,u,b,i%2||l?cWhite:cGrey);o.tri(u,q,p,b,i%2||l?cWhite:cGrey)}}
    let p=r.map((v,k)=>k?v:v*s);for(let i=1;i<=(l?1:5);i++){const t=i/(l?1:5),q=[s*(.22+t*2.15),1.57+t*.12,.42+Math.sin(t*2.4)*.35];o.limb(p,q,.1*(1.2-t),.09*(1.05-t),l?3:5,b,cWhite);p=q}}}
};
function tube(o,P,n,bn,cs){const R=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dy,dz)||1,u=[0,-dz/l,dy/l];return Array.from({length:n},(_,k)=>{const t=k/n*6.283,c=Math.cos(t),s=Math.sin(t);return{p:[p[0]+c*p[3],p[1]+u[1]*s*p[3],p[2]+u[2]*s*p[3]],n:[c,u[1]*s,u[2]*s]}})});
  for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const a=R[i][k],b=R[i][(k+1)%n],c=R[i+1][(k+1)%n],d=R[i+1][k];for(const q of[a,b,c,a,c,d])o.v.push(...q.p,...q.n,bn,cs[(i+k)%cs.length])}}
const HBLK={m:'horse',t:[.1,.09,.11,.85]},HWHT={m:'horse',t:[.6,.6,.64,.85]},HGRY={m:'horse',t:[.36,.38,.43,.85]},HBON={m:'horse',t:[.5,.48,.4,.85]};
// w: 0 kılıç 1 mızrak 2 yay 4 at üstü mızrak 5 lider 6 pençe. s: boy, t: [r,g,b,oran,parlaklık koru]
const LOOK={
 vampir_kilic:{m:'vampire',w:0,kit:['shield','sword']},vampir_mizrak:{m:'vampire',w:1,kit:['spear']},vampir_okcu:{m:'rogue',w:2,kit:['bow']},vampir_suvari:{m:'vampire',w:4,mt:HBLK,kit:['lance']},vampir_seckin:{m:'werewolf',w:6,s:1.14,t:[.24,.2,.18,.72],kit:[]},vampir_canavar:{b:'cerberus'},vampir_lider:{m:'vampire',w:5,s:1.55,kit:['sword','cape','crown']},
 iskelet_kilic:{m:'skeleton',w:0,kit:['round','sword']},iskelet_mizrak:{m:'skeleton',w:1,kit:['shield','spear']},iskelet_okcu:{m:'skeleton',w:2,kit:['bow']},iskelet_suvari:{m:'skeleton',w:4,mt:HBON,kit:['lance']},iskelet_seckin:{m:'mummy',w:0,s:1.12,kit:['axe']},iskelet_canavar:{b:'bonedragon'},iskelet_lider:{b:'lich',s:1.12,kit:['staff']},
 ejder_kilic:{m:'dragonkin',w:0,kit:['shield','sword']},ejder_mizrak:{m:'dragonkin',w:1,kit:['shield','spear']},ejder_okcu:{m:'dragonkin',w:2,kit:['bow','ember']},ejder_suvari:{m:'dragonkin',w:4,mt:{m:'raptor',s:1.25,t:[.33,.36,.17,.6]},kit:['lance']},ejder_seckin:{m:'dragonkin',w:0,s:1.24,t:[.42,.1,.07,.6],kit:['hammer']},ejder_canavar:{b:'wyvern'},ejder_lider:{b:'dragon',s:.95},
 deniz_kilic:{m:'woman',w:0,mer:1,kit:['round','blade','fish']},deniz_mizrak:{m:'man',w:1,mer:1,kit:['trident','fish']},deniz_okcu:{m:'woman',w:2,mer:1,kit:['bow','fish']},deniz_suvari:{m:'fknight',w:4,t:[.25,.6,.6,.45],mt:{m:'horse',t:[.13,.45,.47,.8],hip:1},kit:['trident']},deniz_seckin:{m:'knight',w:1,s:1.16,mer:1,t:[.35,.65,.65,.4],kit:['shell','trident','fish']},deniz_canavar:{b:'kraken'},deniz_lider:{m:'man',w:1,mer:1,s:1.75,kit:['trident','crown','cape','fish']},
 pegasus_kilic:{m:'knight',w:0,kit:['round','sword','crest']},pegasus_mizrak:{m:'fknight',w:1,kit:['round','pike']},pegasus_okcu:{m:'elf',w:2,kit:['bow']},pegasus_suvari:{m:'fknight',w:4,mt:HWHT,wg:1,kit:['lance']},pegasus_seckin:{b:'centaur'},pegasus_canavar:{b:'griffin'},pegasus_lider:{m:'knight',w:5,s:1.3,mt:HWHT,wg:1,kit:['sword','cape','crest']},
 yigit_kilic:{m:'leather',w:0,kit:['round','blade','turban']},yigit_mizrak:{m:'villager',w:1,kit:['spear','turban']},yigit_okcu:{m:'villager',w:2,kit:['bow']},yigit_suvari:{m:'leather',w:4,mt:{m:'horse',t:[.36,.21,.12,.8]},kit:['lance','turban']},yigit_seckin:{m:'barbarian',w:0,s:1.12,kit:['axe']},yigit_canavar:{b:'phoenix'},yigit_lider:{m:'leather',w:5,s:1.3,mt:HGRY,kit:['blade','cape','turban']},
 dev_kilic:{m:'troll',w:0,s:1.62,t:[.3,.37,.24,.55],kit:['club']},dev_mizrak:{m:'troll',w:1,s:1.62,t:[.36,.3,.24,.6],kit:['log']},dev_okcu:{m:'goblin',w:7,s:.74,t:[.26,.34,.17,.35],kit:['sling']},dev_suvari:{m:'goblin',w:4,rs:.72,mt:{m:'boar',t:[.24,.17,.13,.6]},kit:['lance']},dev_seckin:{m:'golem',w:6,s:1.85,t:[.33,.34,.33,.6],kit:[]},dev_canavar:{b:'minotaur'},dev_lider:{b:'ogre',s:1.18,kit:['eye']},
 harami_kilic:{m:'villager',w:0,t:[.42,.33,.2,.45],kit:['round','blade','turban']},harami_mizrak:{m:'leather',w:1,t:[.36,.26,.16,.4],kit:['spear','turban']},harami_okcu:{m:'rogue',w:2,t:[.36,.28,.2,.45],kit:['bow','turban']},harami_suvari:{m:'leather',w:4,t:[.36,.26,.16,.4],mt:{m:'horse',t:[.27,.18,.12,.8]},kit:['lance','turban']}};
for(const id in clans)for(const k of ['kilic','mizrak','okcu','suvari','seckin','canavar','lider'])LOOK[id+'_'+k]=LOOK[soy(id)+'_'+k];
LOOK.bogaz_lider={m:'woman',w:0,s:1.42,kit:['crown','cape','sword'],t:[.53,.11,.36,.39]};
LOOK.sis_lider={b:'ogre',s:1.22,t:[.26,.46,.59,.44]};
LOOK.sis_seckin={m:'troll',w:0,s:1.9,kit:['axe'],t:[.2,.45,.58,.5]};
LOOK.mahzen_lider={m:'skeleton',w:0,s:1.5,kit:['crown','cape','sword'],t:[.12,.68,.44,.38]};
const SEATY={horse:1.5,raptor:1.32,boar:1.18};
const decCache={};
function dec(name){if(decCache[name])return decCache[name];const D=LEGM[name],s=atob(D.b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);let o=0;const rd=(T_,n)=>{const a=new T_(u.buffer,o,n);o+=n*T_.BYTES_PER_ELEMENT;return a};
  return decCache[name]={p:D.p,q:D.q,l:D.m.map(([n,ni])=>{const P=[rd(Int16Array,n*3)];if(D.r)P.push(rd(Int16Array,n*3));const I=rd(Uint16Array,ni),N=[rd(Int8Array,n*3)];if(D.r)N.push(rd(Int8Array,n*3));const C=rd(Uint8Array,n*3),m=rd(Uint8Array,n),b=rd(Uint8Array,n),w=rd(Int8Array,n),v=rd(Int8Array,n);o=o+3&~3;return{n,P,I,N,C,m,b,w,v}})}}
// Parçaları tek tepe dizisinde birleştir
function part(out,name,l,{ride,tint,cut,scale=1}={}){const D=dec(name),d=D.l[l],k=ride&&d.P[1]?1:0,P=d.P[k],N=d.N[k],q=scale/D.q,base=out.v.length/14;let avg=0;{for(let i=0;i<d.n;i++)avg+=(d.C[i*3]*.35+d.C[i*3+1]*.5+d.C[i*3+2]*.15)/255;avg/=d.n}const gn=Math.min(1.2,Math.pow(.3/avg,.75));avg*=gn;
  for(let i=0;i<d.n;i++){let c=[d.C[i*3]/255*gn,d.C[i*3+1]/255*gn,d.C[i*3+2]/255*gn];if(tint){const y=(c[0]*.35+c[1]*.5+c[2]*.15),g=.62+.38*Math.min(1.8,y/avg);c=c.map((v,j)=>v+(tint[j]*g-v)*tint[3])}const b=d.b[i],leg=b===7||b===8;
    out.v.push(P[i*3]*q,P[i*3+1]*q,P[i*3+2]*q,N[i*3]/127,N[i*3+1]/127,N[i*3+2]/127,k&&leg?B.rleg:b,2,c[0],c[1],c[2],d.m[i]/255,d.w[i]/127,d.v[i]/127)}
  for(let i=0;i<d.I.length;i+=3){const t=[d.I[i],d.I[i+1],d.I[i+2]];if(cut&&t.some(j=>cut(d.b[j],P[j*3+1]/D.q,P[j*3+2]/D.q)))continue;out.i.push(base+t[0],base+t[1],base+t[2])}return D.p}
function kits(out,list,l,H){const o=mb();lite=l===2;kit=true;for(const k of list)K[k](o,l===2,H);lite=false;kit=false;const v=o.v;
  for(let i=0;i<v.length;i+=8){const m=v[i+7],b=v[i+6],x=v[i],p=m>=100?PAL[m-100]:null;let w2=1;if(b===B.wl||b===B.wr)w2=Math.min(1,Math.max(0,(Math.abs(x)-.2)/2.2))**.8;if(b===B.fish)w2=clamp((1-v[i+1])*.5+Math.max(0,-v[i+2])*.6,0,1.3);
    out.i.push(out.v.length/14);out.v.push(x,v[i+1],v[i+2],v[i+3],v[i+4],v[i+5],b,p?2:m,...(p||[0,0,0]),p?0:-1,1,w2)}}
const PH={arm:.55,hx:.29,hip:.92,knee:.49,sho:1.46,H:1.9},PB={hip:1.1,knee:.59,zf:.62,zr:-.62,ny:1.36,nz:.63,ty:1.45,tz:-.84,wx:.22,wy:1.5};
const CBIG={};const BOYALI={yigit_kilic:{f:'yigit',ga:1,s:1},iskelet_kilic:{f:'iskelet',ga:2,s:1},dev_kilic:{f:'dev',ga:3,s:1.78},yigit_suvari:{f:'atli',ga:1,s:1,at:1},
 yigit_mizrak:{f:'y_mizrak',p:'mizrak',ga:1,s:1},yigit_okcu:{f:'y_okcu',p:'okcu',ga:1,s:1,yay:1},
 harami_kilic:{f:'h_kilic',p:'yigit',ga:1,s:1},harami_mizrak:{f:'h_mizrak',p:'mizrak',ga:1,s:1},harami_okcu:{f:'h_okcu',p:'okcu',ga:1,s:1,yay:1},
 iskelet_mizrak:{f:'i_mizrak',p:'mizrakT',ga:2,s:1},iskelet_okcu:{f:'i_okcu',p:'okcu',ga:2,s:1,yay:1},
 yigit_seckin:{f:'y_seckin',p:'balta',ga:1,s:1.12},iskelet_seckin:{f:'i_seckin',p:'balta',ga:2,s:1.12},
 vampir_kilic:{f:'v_kilic',p:'yigit',ga:1,s:1},vampir_mizrak:{f:'v_mizrak',p:'mizrak',ga:1,s:1},vampir_okcu:{f:'v_okcu',p:'okcu',ga:1,s:1,yay:1},vampir_seckin:{f:'v_seckin',p:'pence',ga:1,s:1.16},
 pegasus_kilic:{f:'p_kilic',p:'yigit',ga:1,s:1},pegasus_mizrak:{f:'p_mizrak',p:'mizrak',ga:1,s:1},pegasus_okcu:{f:'p_okcu',p:'okcu',ga:1,s:.97,yay:1},
 ejder_kilic:{f:'e_kilic',p:'yigit',ga:1,s:1.05},ejder_mizrak:{f:'e_mizrak',p:'mizrakT',ga:1,s:1.05},ejder_okcu:{f:'e_okcu',p:'okcu',ga:1,s:1.03,yay:1},ejder_seckin:{f:'e_seckin',p:'balta',ga:1,s:1.24},
 deniz_kilic:{f:'m_kilic',p:'yigit',ga:1,s:1},deniz_mizrak:{f:'m_mizrak',p:'mizrak',ga:1,s:1},deniz_okcu:{f:'m_okcu',p:'okcu',ga:1,s:1,yay:1},deniz_seckin:{f:'m_seckin',p:'mizrakT',ga:1,s:1.16},
 vampir_suvari:{f:'v_atli',p:'atli',ga:1,s:1.02,at:1},iskelet_suvari:{f:'i_atli',p:'atli',ga:2,s:1,at:1},harami_suvari:{f:'h_atli',p:'atli',ga:1,s:.96,at:1},pegasus_suvari:{f:'p_atli',p:'atliM',ga:1,s:1,at:1},deniz_suvari:{f:'m_atli',p:'atliM',ga:1,s:1,at:1},ejder_suvari:{f:'e_atli',p:'atliM',ga:1,s:1,at:1},dev_suvari:{f:'d_atli',p:'atli',ga:1,s:.84,at:1},
 vampir_canavar:{f:'kangal',can:1,s:1.95,ga:1},iskelet_canavar:{f:'kejder',can:1,s:1.95,ga:1},ejder_canavar:{f:'zmey',can:1,s:2,ga:1},pegasus_canavar:{f:'grifon',can:1,s:1.9,ga:1},yigit_canavar:{f:'anka',can:1,s:1.9,ga:1},deniz_canavar:{f:'kraken',can:1,s:2.1,ga:1},
 pegasus_seckin:{f:'p_seckin',p:'atliM',ga:1,s:1.12,at:1},
 dev_canavar:{f:'boga',p:'boynuz',ga:3,s:2.1,bg:2.3},
 dev_mizrak:{f:'d_mizrak',p:'dev',ga:3,s:1.78},dev_okcu:{f:'d_okcu',p:'sapan',ga:3,s:.8},dev_seckin:{f:'d_seckin',p:'pence',ga:3,s:1.95}};
for(const id in clans)for(const k of ['kilic','mizrak','okcu','suvari','seckin','canavar'])if(BOYALI[soy(id)+'_'+k])BOYALI[id+'_'+k]=BOYALI[soy(id)+'_'+k];
// kardeş soyların kendi figürleri
for(const[id,h,o]of[['bogaz','b',{canavar:{f:'tazi',s:1.95}}],['derin','t',{seckin:{p:'balta'},canavar:{f:'dip',s:2.1}}],['mahzen','k',{canavar:{f:'kumbetE',s:1.95}}],['sis','s',{seckin:{p:'boynuz',s:1.9},canavar:{f:'yak'}}]])for(const k of['kilic','mizrak','okcu','suvari','seckin','canavar'])BOYALI[id+'_'+k]={...BOYALI[id+'_'+k],...(k==='canavar'?{}:{f:h+'_'+(k==='suvari'?'atli':k)}),...(o[k]||{})};
// beyler
Object.assign(BOYALI,{vampir_lider:{f:'v_bey',p:'yigit',ga:1,s:1.55,bg:1.55},iskelet_lider:{f:'i_bey',p:'mizrakT',ga:2,s:1.6,bg:1.6},ejder_lider:{f:'fafnir',can:1,s:2.5,ga:1},deniz_lider:{f:'m_bey',p:'mizrakT',ga:1,s:1.75,bg:1.75},pegasus_lider:{f:'p_bey',p:'atliM',ga:1,s:1.3,at:1,bg:1.56},yigit_lider:{f:'y_bey',p:'atli',ga:1,s:1.3,at:1,bg:1.56},dev_lider:{f:'d_bey',p:'dev',ga:3,s:2.7,bg:2.6},
 bogaz_lider:{f:'b_bey',p:'yigit',ga:1,s:1.5,bg:1.5},derin_lider:{f:'t_bey',p:'mizrakT',ga:1,s:1.75,bg:1.75},mahzen_lider:{f:'k_bey',p:'iskelet',ga:2,s:1.55,bg:1.55},sis_lider:{f:'s_bey',p:'dev',ga:3,s:2.7,bg:2.6}});
BOYALI.mahzen_kilic.p='iskelet';BOYALI.sis_kilic.p='dev';BOYALI.bogaz_seckin.p='balta';BOYALI.bogaz_seckin.s=1.12;
function makeFig(uid,flag,only,bow,top){const L=LOOK[uid],F=BOYALI[uid],lod=[];FIG_YAY=!!bow;FIG_TOP=!!top;for(let l=0;l<only;l++){const ham=only===1&&FIGR[F.f].hazir&&!(DOKU.complete&&DOKU.naturalWidth),ck=[F.f+(ham?'-dokusuz':''),l,+!!flag,+FIG_YAY,FIG_TOP?1:0].join('|');let g=FIGONB.get(ck);if(g)FIGONB.delete(ck);else if(FIGR[F.f].hazir)g=FIGR[F.f].hazir(ham?1:l);else{const o={v:[],i:[]};figPart(o,F.f,l,flag);g={f:new Float32Array(o.v),I:new Uint16Array(o.i)}}FIGONB.set(ck,g);if(FIGONB.size>150)FIGONB.delete(FIGONB.keys().next().value);if(only===3&&!g.c){if(!F.can){if(l){g=hfSade(g,.6,l>1?.01:.004,l>1?.06:.03);g.az=l===1?hfSade(g,.42,.03,.06):hfSade(g,.42,.06,.13);g.az.c=hfCizgi(g.az,l===1?.07:.1);if(l===1){g.uz=hfSade(g.az,.55,.05,.09);g.uz.c=hfCizgi(g.uz,.09)}}}g.c=hfCizgi(g,F.can?0:[.03,.05,.09][l]);FIGONB.set(ck,g)}lod.push(vaoFig(g));if(only===3&&l){lod.push(g.az?vaoFig(g.az):lod[lod.length-1]);if(l===1)lod.push(g.uz?vaoFig(g.uz):lod[lod.length-1])}}
 if(F.can)return{fig:3,can:canU(FIGR[F.f].can),ga:1,r:FIGR[F.f].r,pz:{a:new Float32Array(320),n:1,t:1},bk:0,fl:0,lod,hp:PH,bp:PB,w:8,s:F.s,rs:1,seat:0,sz:0,mo:false,beast:true,biped:0,mer:0,big:CBIG[uid]||F.s*1.1};
 return{dik:(top?'mizrak':F.p||'').startsWith('mizrak'),fig:F.at?2:1,ga:F.ga,kd:KDN[F.f]?.k||0,r:FIGR[F.f].r,bk:FIGR[F.f].bk||0,pz:pozU(top?'mizrak':bow&&F.at?'atli':F.p||F.f),fl:(flag?1:0)+(F.yay&&!flag&&!top?2:0),lod,hp:PH,bp:PB,w:flag?3:L.w??(F.at?4:0),s:F.s,rs:1,seat:0,sz:0,mo:false,beast:false,biped:0,mer:0,big:F.bg||L.s||1}}
function makeLook(uid,flag,only=3,bow=false,eski=false,top=false){if(BOYALI[uid]&&!eski)return makeFig(uid,flag,only,bow,top);const base=LOOK[uid],L=bow?{...base,w:2,kit:['bow',...base.kit.filter(k=>k==='turban'||k==='crest')]}:base,lod=[];let hp=PH,bp=PB;for(let l=0;l<only;l++){const o={v:[],i:[]};
    if(L.b)bp={...PB,...part(o,L.b,l,{tint:L.t})};
    if(L.mt){const sc=L.mt.s||1;bp={...PB,...part(o,L.mt.m,l,{tint:L.mt.t,scale:sc,cut:L.mt.hip?(b,y,z)=>b===19||b===20||b===16||z<-.3&&b===10:null})};for(const k of['hip','knee','zf','zr','ny','nz','ty','tz'])bp[k]*=sc;if(L.mt.hip)kits(o,['hippo'],l);if(L.wg){bp.wx=.22;bp.wy=1.5;kits(o,['wings'],l)}}
    if(L.m)hp={...PH,...part(o,L.m,l,{ride:!!L.mt,tint:L.t,cut:L.mer?(b,y)=>(b===7||b===8)&&y<.93||b===0&&y<.8:null})};
    kits(o,flag?[...(L.kit||[]).filter(k=>['fish','turban','crest'].includes(k)),'flagp']:L.kit||[],l,{H:hp.H,eye:LEGM.ogre&&L.b==='ogre'?[0,0,0].map((_,i)=>EYE[i]):0});lod.push(vaoDr({f:new Float32Array(o.v),I:new Uint16Array(o.i)}))}
  const rs=L.rs||1,seat=L.mt?SEATY[L.mt.m]*(L.mt.s||1)-.95*rs:0;
  return{lod,hp,bp,w:flag?3:L.b?8:L.w,s:L.s||1,rs,seat,sz:L.mt&&L.mt.m==='raptor'?-.12:0,mo:!!L.mt,beast:!!L.b,biped:['raptor','wyvern','phoenix','minotaur','ogre'].includes(L.mt?L.mt.m:L.b)?1:0,mer:L.mer?1:0,big:L.b?(bp.H||2)*(L.s||1)/2:(L.s||1)*(L.mt?1.2:1)}}
const EYE=[.08,3.98,.33];
