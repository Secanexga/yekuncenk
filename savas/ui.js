// Savaş arayüzü: çerçeveler ve kartlar HTML, sancaklar aynı ara karede tuvale çizilir (askerlerle birlikte akar)
const clampN=(v)=>Math.max(0,Math.min(1,v)),hpOf=u=>u.solo?(u.alive?u.men[0].hp/u.hp0:0):u.alive/u.n0;
const moral=u=>u.rout?['Kaçıyor','r']:u.crumble?['Dağılıyor','r']:u.morale>.7?['Kararlı','g']:u.morale>.45?['Sarsıldı','y']:['Bocalıyor','r'];
const stateOf=u=>u.gem?(u.gem.yol?"Kürek çekiyor":"Denizde bekliyor"):u.feint?"Sahte kaçış":u.counter?"Karşı hücum":u.panic?"Ürktü":u.wait?"Takviye":!u.alive?'Öldü':u.gone?'Kaçtı':u.rout?'Kaçıyor':u.air>.3?'Uçuyor':u.eng>.06?'Dövüşüyor':u.gun&&u.vel<.12?(u.ammo||u.gun.abandoned?gunState(u.gun):'Gülle bitti'):u.order?(u.order.type==='attack'?'Saldırıyor':u.order.run?'Koşuyor':'Yürüyor'):u.type==='okcu'&&u.aim?'Atış yapıyor':u.siper&&u.siper.taraf===u.team?(u.siper.araba?'Arabaların arkasında':'Siperde'):'Bekliyor';
// simgeler (24x24): f dolgu, s çizgi
const gunIcon=u=>u.gun.high?'mancinik':'top';
const gunState=g=>g.abandoned?'Terk edildi':g.setup<3?'Kuruluyor':g.reload>0?'Doluyor · '+Math.ceil(g.reload)+' sn':g.aim?'Nişan alıyor':'Hazır';
const IC={top:{s:'M3 13L20 5L22 9L6 16M4 14L2 19H6M14 16L19 20M8 17A4 4 0 1 0 16 17A4 4 0 1 0 8 17Z'},mancinik:{s:'M3 17H21M6 17L12 8L17 17M17 14L5 3M2 4Q5 8 8 3M6 18V21M18 18V21'},swords:{f:'M4 3l10 10-1.5 1.5L3 5V3zM20 3L10 13l1.5 1.5L21 5V3zM6 14l4 4-1 1-1.5-1L4 21.5 2.5 20 6 16.500 5 15zM18 14l-4 4 1 1 1.500-1 3.500 3.500 1.500-1.500-3.500-3.500 1-1.500z'},spear:{f:'M12 1l3 6-2 3v13h-2V10L9 7zM7 12h10v1.500H7z'},bow:{s:'M7 3c9 2 11 13 0 18M7 3v18M3 12h17M17 9l3 3-3 3'},shoe:{s:'M7 20H4C3 11 5 4 12 4s9 7 8 16h-3c1-7 0-12-5-12S6 13 7 20z'},star:{s:'M6 6h12v12H6zM12 3.500L20.500 12 12 20.500 3.500 12z'},claw:{f:'M5 4c3 5 3 10 1 16 5-5 5-11-1-16zM11 3c3 6 3 11 1 18 5-6 5-12-1-18zM17 4c3 5 3 10 1 16 5-5 5-11-1-16z'},crown:{f:'M3 7l5 5 4-8 4 8 5-5-2 11H5zM5 19.500h14v2H5z'},
bat:{f:'M12 8l1.500-2 .5 3c3-3 6-3 9-2-2 2-2 4-2 6-2-1-4-1-5 1-1-1-2-1-2.500 0L12 18l-1.500-4c-.5-1-1.500-1-2.500 0-1-2-3-2-5-1 0-2 0-4-2-6 3-1 6-1 9 2l.5-3z'},drop:{f:'M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z'},mist:{s:'M3 7c3-2 5 2 9 0s6-2 9 0M3 12c3-2 5 2 9 0s6-2 9 0M3 17c3-2 5 2 9 0s6-2 9 0'},wind:{s:'M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8a2.500 2.500 0 1 1-2.500 3'},skull:{f:'M12 2a8 8 0 0 0-8 8c0 3 1 5 3 6v4h10v-4c2-1 3-3 3-6a8 8 0 0 0-8-8zM8.500 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM15.500 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM12 13l1 3h-2z'},shield:{f:'M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5z'},snow:{s:'M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9 3.500l3 3 3-3M9 20.500l3-3 3 3'},flame:{f:'M13 2c1 5 6 7 6 13a7 7 0 0 1-14 0c0-3 2-4 2-7 2 1 3 2 3 4 2-3 3-6 3-10z'},coin:{s:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7l1.500 3.500L17 12l-3.500 1.500L12 17l-1.500-3.500L7 12l3.500-1.500z'},roar:{s:'M3 9v6l5 2V7zM12 8c2 2 2 6 0 8M15 5c4 4 4 10 0 14M18.500 3c5 5 5 13 0 18'},wave:{s:'M2 17c4 0 4-12 11-12 5 0 7 5 4 7-2 1-4-1-3-3M2 21c3-2 5 1 8 0s5-2 12 0'},heart:{f:'M12 21C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 21z'},horn:{f:'M3 8c4 1 9 0 15-5l3 8c-5 0-8 2-10 6-3 4-7 2-8-1 3 1 5 0 6-3-3 0-5-2-6-5z'},wing:{f:'M2 20C3 10 9 4 22 3c-2 3-4 4-6 5h4c-2 3-4 4-7 4h3c-2 3-5 4-8 4-3 0-4 2-6 4z'},sun:{s:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'},rock:{f:'M5 20l-3-6 4-8 7-3 7 5 2 7-5 5zM11 7l-3 5 4 2-1 4 3-5-4-2z'},quake:{s:'M13 2L9 9l5 3-5 4 3 6M2 20h5M17 20h5'},leg:{f:'M14 3a6 6 0 0 1 6 9c-2 3-6 4-9 3l-4 4c1 2-1 3-2 2s-1-2-2-2 0-3 2-2l4-4c-1-4 1-9 5-10z'},horse:{f:'M9 2l2 3c5 1 8 5 8 11l1 6H9c0-4 3-5 3-8-2 1-4 1-5 3l-3-1-1-3 4-7z'}};
const CLI={kilic:'swords',mizrak:'spear',okcu:'bow',suvari:'shoe',seckin:'star',canavar:'claw',lider:'crown'},PWI={vampir:['bat','drop','mist'],iskelet:['skull','shield','snow'],ejder:['flame','coin','roar'],deniz:['wave','heart','horn'],pegasus:['wing','sun','wind'],yigit:['horse','horn','swords'],dev:['rock','quake','leg']};
const svgI=k=>{const i=IC[k];return`<svg viewBox="0 0 24 24">${i.f?`<path fill="currentColor" fill-rule="evenodd" d="${i.f}"/>`:`<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" d="${i.s}"/>`}</svg>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
let RECTS=[];
// --- sancak dokusu
const BW=136,BH=288,AW=S.toplar.length?BW*19:2048,AH=768,BCL=['kilic','mizrak','okcu','suvari','seckin','canavar','lider'];
const BCOL=(t,c)=>t?({suvari:['#6d3a8c','#3c1c56'],okcu:['#96602e','#573214'],canavar:['#5c2a34','#2c1018'],lider:['#a81c26','#4c0a12']}[c]||['#a83326','#5e1a14']):c==='lider'?['#d09a34','#80540f']:c==='seckin'?['#2f7fb0','#123f63']:['#3a9a8c','#1d5552'];
let TBAN=null;
function paintBanners(){const c=document.createElement('canvas');c.width=AW;c.height=AH;const x=c.getContext('2d');const gold='#f0c766',gd='#8d6426';
 const flagAt=(X,cl,co,ic)=>{x.save();x.translate(X,0);const w=BW,l=14,r=w-14,top=34,bot=BH-6,sh=226;const g=x.createLinearGradient(l,0,r,0);g.addColorStop(0,co[1]);g.addColorStop(.28,co[0]);g.addColorStop(.72,co[0]);g.addColorStop(1,co[1]);
  const P=(d)=>{x.beginPath();x.moveTo(l+d,top);x.lineTo(r-d,top);x.lineTo(r-d,sh-d*.4);x.lineTo(w/2,bot-d*1.5);x.lineTo(l+d,sh-d*.4);x.closePath()};
  P(0);x.fillStyle=g;x.fill();x.lineWidth=5;x.strokeStyle=gd;P(3);x.stroke();x.lineWidth=2.500;x.strokeStyle=gold;P(4);x.stroke();P(12);x.lineWidth=1.500;x.globalAlpha=.7;x.stroke();x.globalAlpha=1;
  // boya dokusu
  x.save();P(4);x.clip();for(let i=0;i<40;i++){x.fillStyle=i%2?'#ffffff0a':'#0000000f';x.fillRect(l+(i*37%100),top+(i*53%250),3+(i*7%5),30+(i*11%60))}x.restore();
  if(ic){const cy=128,R=38;x.save();x.translate(w/2,cy);x.strokeStyle=gold;x.lineWidth=2.600;for(let k=0;k<2;k++){x.save();x.rotate(k*Math.PI/4);x.strokeRect(-R*.78,-R*.78,R*1.56,R*1.56);x.restore()}x.beginPath();x.arc(0,0,R*.74,0,7);x.fillStyle=co[1];x.fill();x.stroke();x.scale(1.85,1.85);x.translate(-12,-12);const p=new Path2D(IC[ic].f||IC[ic].s);if(IC[ic].f){x.fillStyle=gold;x.fill(p,'evenodd')}else{x.strokeStyle=gold;x.lineWidth=2.100;x.lineCap=x.lineJoin='round';x.stroke(p)}x.restore();
   x.fillStyle=gold;x.beginPath();x.moveTo(w/2,206);x.lineTo(w/2+8,218);x.lineTo(w/2,230);x.lineTo(w/2-8,218);x.fill();x.fillRect(l+16,64,w-60,2)}
  // askı çubuğu ve tepelik
  x.fillStyle=gd;x.fillRect(3,27,w-6,9);x.fillStyle=gold;x.fillRect(3,28,w-6,4);for(const q of[5,w-5]){x.beginPath();x.arc(q,31,5,0,7);x.fill()}x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2+8,16);x.lineTo(w/2+3,27);x.lineTo(w/2-3,27);x.lineTo(w/2-8,16);x.fill();x.restore()};
 for(const t of[0,1])BCL.forEach((cl,i)=>flagAt((t*7+i)*BW,cl,BCOL(t,cl),CLI[cl]));flagAt(14*BW,'',['#e8e2d2','#a59c8c'],null);
 if(S.toplar.length)for(const t of [0,1])for(const h of [0,1])flagAt((15+t*2+h)*BW,'',BCOL(t,'okcu'),h?'mancinik':'top');
 S.units.forEach((u,i)=>{const X=(i%4)*512,Y=BH+4+(i>>2)*46;if(Y+44>AH)return;x.font='700 31px "Alegreya Sans","Segoe UI",sans-serif';const w=Math.min(500,x.measureText(u.name).width+30);u.nw=w;x.fillStyle=u.team?'#3a0f14e6':'#0f2036e6';x.beginPath();x.roundRect(X+2,Y+2,w,40,7);x.fill();x.lineWidth=2;x.strokeStyle='#c49a55';x.stroke();x.fillStyle='#f4ead2';x.textBaseline='middle';x.textAlign='center';x.fillText(u.name,X+2+w/2,Y+23,w-20)});
 if(TBAN)gl.deleteTexture(TBAN);TBAN=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TBAN);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)}
// köşe: x y u v | renk(ön çarpımlı) a | doku payı
let LB=new Float32Array(1<<17),ln=0;
const lv_=(x,y,u,v,r,g,b,a,k)=>{LB[ln]=x;LB[ln+1]=y;LB[ln+2]=u;LB[ln+3]=v;LB[ln+4]=r;LB[ln+5]=g;LB[ln+6]=b;LB[ln+7]=a;LB[ln+8]=k;ln+=9};
const lq=(x,y,w,h,c,a)=>{if(ln+54>LB.length)return;const r=c[0]/255*a,g=c[1]/255*a,b=c[2]/255*a;lv_(x,y,0,0,r,g,b,a,0);lv_(x+w,y,0,0,r,g,b,a,0);lv_(x+w,y+h,0,0,r,g,b,a,0);lv_(x,y,0,0,r,g,b,a,0);lv_(x+w,y+h,0,0,r,g,b,a,0);lv_(x,y+h,0,0,r,g,b,a,0)};
const FRI=[84,225,203],FOE=[226,64,58],GLD=[255,207,114];
const order_=[];
function labels(sel,hover,al,dt){ln=0;RECTS=[];order_.length=0;const U_=G.H/900,f=G.H/(2*cam.tan[1]);
 for(const u of S.units){if(!u.alive||u.gone)continue;const bx=u.cx??u.x,bz=u.cz??u.z,x=(u.pcx??bx)+(bx-(u.pcx??bx))*al,z=(u.pcz??bz)+(bz-(u.pcz??bz))*al,y=height(x,z)+(u.solo?u.vis*2+.6:u.vis>1.3?2.9:2)+(u.pair+(u.air-u.pair)*al)*FLY,p=proj(x,y,z);if(!p)continue;const d=(x-cam.p[0])*cam.f[0]+(y-cam.p[1])*cam.f[1]+(z-cam.p[2])*cam.f[2];if(d<3)continue;u._x=p[0]*G.W;u._y=p[1]*G.H;u._d=d;order_.push(u)}
 order_.sort((a,b)=>b._d-a._d);
 // üst üste binen sancaklar yana açılır, yumuşakça
 for(const u of order_){u._w=clamp(f/u._d*5.6,54*U_,150*U_)*(u.lord?1.12:1)*BW/BH;u._t=0}for(let k=0;k<4;k++)for(let i=0;i<order_.length;i++)for(let j=i+1;j<order_.length;j++){const a=order_[i],b=order_[j],w=(a._w+b._w)*.54,dx=(b._x+b._t)-(a._x+a._t);if(Math.abs(dx)<w&&Math.abs(a._y-b._y)<(a._w+b._w)*1.1){const q=(w-Math.abs(dx))*.3*(dx>0||dx===0&&b.id>a.id?1:-1);a._t-=q;b._t+=q}}
 for(const u of order_){const e=u._t/U_;u._o=u._o==null?e:u._o+(e-u._o)*(1-Math.exp(-5*dt))}
 for(const u of order_){const s=sel.has(u),h=hover===u,H_=clamp(f/u._d*5.6,54*U_,150*U_)*(u.lord?1.12:1),W=H_*BW/BH,pl=H_*.42,X=u._x+(u._o||0)*U_,Yb=u._y,Yt=Yb-pl-H_;if(X<-W||X>G.W+W||Yb<0||Yt>G.H)continue;
  const near=clamp((u._d-9)/8,0,1),A=near*(u.rout?.6+.4*Math.sin(S.t*9):1);if(A<=.02)continue;RECTS.push([X-W/2,Yt,W,H_,u]);
  const pw=Math.max(1.5,W*.045);lq(X-pw/2,Yt+H_*.09,pw,pl+H_*.91,[74,50,26],A);lq(X-pw/2,Yt+H_*.09,pw*.4,pl+H_*.91,[176,128,66],A);
  const i=u.rout?14:u.gun?15+u.team*2+Number(u.gun.high):u.team*7+BCL.indexOf(u.type),u0=i*BW/AW,uw=BW/AW,N=7,ph=time*2.1+u.id*1.9,run=Math.min(1,u.vel/6),am=W*(.05+.10*run),g=s?1.22:h?1.14:1;
  if(ln+N*2*54+200>LB.length)continue;let px=[],q=null;for(let j=0;j<=N;j++){const v=j/N,k=Math.max(0,v-.12),o=Math.sin(ph-v*4.2)*am*k*1.6,sq=1-.05*k*Math.cos(ph-v*4.2),li=(1+.22*Math.cos(ph-v*4.2)*Math.min(1,k*3))*g,li2=(1-.16*Math.cos(ph-v*4.2+1)*Math.min(1,k*3))*g;const e=[X+o,Yt+v*H_,v*BH/AH,W/2*sq,li,li2];if(q)for(const m of[0,1]){const L=(r,sd)=>{const l=sd<0?r[4]:sd>0?r[5]:(r[4]+r[5])/2;lv_(r[0]+r[3]*sd,r[1],u0+uw*(sd*.5+.5),r[2],l*A,l*A,l*A,A,1)};const a=m-1,b=m;L(q,a);L(q,b);L(e,b);L(q,a);L(e,b);L(e,a)}q=e}
  // can çubuğu
  const bw=W*1.12,bh=Math.max(3,3.6*U_),by=Yt-bh*1.2;lq(X-bw/2-1,by-1,bw+2,bh+2,[12,18,30],.85*A);lq(X-bw/2,by,bw*hpOf(u),bh,u.team?FOE:FRI,A);if(s)lq(X-bw/2-1,by-bh*.8,bw+2,Math.max(1.5,bh*.45),GLD,A);
  if((s||h||u.rout||keys.has('Space'))&&u.nw){const nh=22*U_*(h?1.12:1),nw=u.nw/40*nh,nx=X-nw/2,ny=by-nh-3*U_,uu=((u.id%4)*512+2)/AW,vv=(BH+4+(u.id>>2)*46+2)/AH,ue=uu+u.nw/AW,ve=vv+40/AH;lv_(nx,ny,uu,vv,A,A,A,A,1);lv_(nx+nw,ny,ue,vv,A,A,A,A,1);lv_(nx+nw,ny+nh,ue,ve,A,A,A,A,1);lv_(nx,ny,uu,vv,A,A,A,A,1);lv_(nx+nw,ny+nh,ue,ve,A,A,A,A,1);lv_(nx,ny+nh,uu,ve,A,A,A,A,1)}}
}
// --- HTML parçaları
const SCNAME={cayir:'Bozkır',orman:'Orman Kıyısı',dag:'Dağ Geçidi',col:'Çorak Ova',kar:'Karlı Yayla',kiyi:'Sahil',gece:'Gece Baskını'},UI={cards:[],pow:[],t:0,mt:0,tip:null,hov:null,log:''};
const set=(o,k,el,v)=>{if(o[k]!==v){o[k]=v;return true}return false};
function buildCards(){
 UI.revision=S.revision;UI.cards=[];$('.cards').textContent='';UI.hov=UI.tip=null;
 const box=$('.cards');S.reds.forEach((u,i)=>{if(u.lord)return;const d=document.createElement('div');d.className='kart';d.innerHTML=`<i class="res"></i><b class="no">${i<9?i+1:''}</b><em class="yl">${'★'.repeat(u.stars||0)}</em><span class="ad">${esc(u.name)}</span><span class="sy"></span><i class="cb"><u></u></i><i class="mb"><u></u></i><i class="yb"><u></u></i>`;
 // komut düğmeleri kartın üstünde kendi yerinde durur
 const roz=document.createElement('div');roz.className='rozet';const dug=(k,ic,t,f)=>{const g=document.createElement('button');g.className=k;g.innerHTML=ic;g.title=t;g.onmousedown=e=>e.stopPropagation();g.onclick=f;roz.append(g);d.append(roz)};
 if(u.bow)dug('yay',svgI('bow')+'G','Uzaktan vur / Hücum (G)',()=>toggleBow([u]));
 if(u.bow||u.lure)dug('kacis','↩ B','Sahte kaçış (B)',()=>feint(u));
 if(beceri(u)&&beceri(u).tur!=='kul')dug('bec',svgI('star')+'V',beceri(u).ad+' (V)',()=>beceriKullan([u]));
 if(u.gun){const r=d.querySelector('.res');r.classList.add('makine');r.innerHTML=svgI(gunIcon(u))}
 d._u=u;box.append(d);UI.cards.push({d,u,res:d.querySelector('.res'),sy:d.querySelector('.sy'),cb:d.querySelector('.cb u'),mb:d.querySelector('.mb u'),yb:d.querySelector('.yb u'),c:{}})});
 const todo=[...new Set(S.reds.filter(u=>!u.lord&&!u.gun).map(u=>u.uid))];const nx=()=>{const id=todo.shift();if(!id||dead)return;const p=PICS(id,150);for(const c of UI.cards)if(!c.u.gun&&c.u.uid===id)c.res.style.backgroundImage=`url(${p})`;setTimeout(nx,TEST?0:30)};setTimeout(nx,60);
}
function buildHud(){
 if(S.units.some(u=>u.bow||u.lure))$('#menu dl').insertAdjacentHTML('beforeend','<dt>B</dt><dd>Sahte kaçış ve karşı hücum (bir kez)</dd>');
 if(S.reds.some(u=>beceri(u)&&beceri(u).tur!=='kul'))$('#menu dl').insertAdjacentHTML('beforeend','<dt>V</dt><dd>Canavarın becerisi</dd>');
 if(S.units.some(u=>u.bow))$('#menu dl').insertAdjacentHTML('beforeend','<dt>G</dt><dd>Atlı okçu, uzaktan vur veya hücum et</dd>');
 const s=innerWidth,L=S.lords[0];const y=S.spec.yer,pl=S.spec.place;$('.plate b').textContent=(y&&y.ad)||(pl&&pl.name)||SCNAME[S.spec.scene]||'Savaş Alanı';
 // Tarihi meydan: küçük haritanın üstünde adı ve yılı
 $('.meydan').hidden=!y;if(y){$('.meydan b').textContent=y.ad+(y.yil?' · '+y.yil:'');$('.meydan small').textContent=y.tarih!==y.yil?y.tarih:''}
 for(const i of[0,1])$('.n'+i).textContent=S.spec.sides[i].ad||FACT[i].name;
 $('.lead .yz').innerHTML=face(FACT[0].id)||`<img alt="" src="${PICS(FACT[0].id+'_lider',200)}">`;$('.lead .ad').textContent=L?L.name:FACT[0].name;$('.lead').classList.toggle('uzun',(L?L.name:FACT[0].name).length>12);
 buildCards();
 const pw=$('.pows');if(L){LEGD.factions[L.fac].lord.powers.forEach((p,i)=>{const d=document.createElement('div');d.className='guc g'+i;d.innerHTML=`<i class="hl"></i><i class="ic">${svgI(PWI[soy(L.fac)][i])}</i><b class="sn"></b><kbd>${'TYU'[i]}</kbd>`;d._p=i;pw.append(d);UI.pow.push({d,sn:d.querySelector('.sn'),p,c:{}})})}
 // resimler kare kare çizilir, açılış takılmaz
 const mc=$('.mini canvas');mc.width=mc.height=256;UI.mc=mc;UI.mx=mc.getContext('2d');UI.base=mapPic();sizeHud();
 $('.sag').addEventListener('mousedown',e=>e.preventDefault());
 on(root,'mousedown',e=>{if(!started||S.over||!$('#menu').hidden)return;const k=e.target.closest('.kart,.guc,.mini,.lead');if(!k)return;e.preventDefault();window.focus();setPtr(e);if(k._p!=null){if(e.button===0)usePow(k._p);return}if(k.classList.contains('mini')){UI.mr=UI.mc.getBoundingClientRect();if(e.button===0){drag={k:'map'};mapGo(e)}else if(e.button===2)drag={k:'ord',map:true,mp:fromMap(e),x:ptr.x,y:ptr.y};return}
  const u=k._u||(k.classList.contains('lead')&&S.lords[0]);if(u&&!u.wait&&e.button===0){pick(u,e.shiftKey||e.ctrlKey);if(e.detail===2){goal.x=u.cx;goal.z=u.cz}}else if(u&&e.button===2);});
 on(root,'mouseover',e=>{const k=e.target.closest?.('.kart,.guc,.lead');UI.hov=k?k._u||(k.classList.contains('lead')?S.lords[0]:null):null;UI.tip=k||null;tipShow();degerShow(null)});}
function sizeHud(){const u=clamp(Math.min(innerWidth/1600,innerHeight/900),.6,1.7);root.style.setProperty('--u',u+'px');const n=UI.cards.length||1,av=innerWidth-(260+300+70)*u;root.style.setProperty('--k',Math.max(50,Math.min(104*u,av/n-7*u))+'px')}
on(window,'resize',()=>sizeHud());
function tipShow(){const t=$('.ipucu'),k=UI.tip;if(!k||!started){t.hidden=true;return}let h='';if(k._p!=null){const p=UI.pow[k._p].p,cd=S.cd[0][k._p];h=`<b>${esc(p.name)}</b><p>${esc(p.tr)}.</p><small>${cd>0?Math.ceil(cd)+' sn sonra hazır':'Hazır'} · ${'TYU'[k._p]} tuşu</small>`}else{t.hidden=true;return}
 if(t._h!==h){t.innerHTML=h;t._h=h}t.hidden=false;const r=k.getBoundingClientRect(),w=t.offsetWidth;t.style.left=clamp(r.left+r.width/2-w/2,8,innerWidth-w-8)+'px';t.style.top=Math.max(8,r.top-t.offsetHeight-12)+'px'}
// --- değer paneli: fare kartta, sancakta ya da alayın üstündeyken alayın o andaki durumu
const SINIF={kilic:'Kılıçlı piyade',mizrak:'Mızraklı piyade',okcu:'Okçu',suvari:'Süvari',seckin:'Seçkin birlik',canavar:'Canavar',lider:'Lider'};
function degerHtml(u){
 const D=u.lord?{}:LEGD.units[u.uid]||{},M=S.spec.sides[u.origin].mods||{},st=u.stars||0,B=u.b,F=LEGD.factions[u.fac],hp=hpOf(u),[mt]=moral(u),lv=u.lord?1+.05*((S.spec.sides[u.origin].lord.level||1)-1):1;
 const L=F&&F.lord&&F.lord.st||[100,100,100],a0=(D.atk||L[0])*(1+.08*st)*(M.atk||1)*lv,d0=(D.dur||L[1])*(1+.06*st)*(M.hp||1)*lv,h0=(D.spd||L[2])*(M.speed||1);
 const sat=(ad,now,base)=>{const v=Math.round(now),q=Math.round(base);return`<span>${ad}</span><i><u style="width:${clamp(now/2,3,100)}%"></u></i><b class="${v<q-1?'az':v>q+1?'cok':''}">${v}</b>`};
 const yuz=(ad,q,yazi)=>`<span>${ad}</span><i><u class="${ad==='Moral'?'':'cz'}" style="width:${Math.round(clampN(q)*100)}%"></u></i><b>${yazi}</b>`;
 let h=`<h3>${esc(u.name)}<em>${u.team?'Düşman':'Bizim'}${st?' · '+'★'.repeat(st):''}</em></h3><p>${SINIF[u.type]||''}${u.lord||!D.tr?'':' · '+esc(D.tr)}</p><div class="st">`;
 h+=yuz(u.solo?'Can':'Asker',hp,u.solo?Math.min(100,Math.ceil(hp*100-.05))+'%':u.alive+' / '+u.n0)+yuz('Moral',u.rout?0:u.morale,mt)+yuz('Dinçlik',1-u.yor,yorAd(u));
 h+=sat('Saldırı',a0*B.atk*(.6+.4*u.morale),a0)+sat('Savunma',d0/B.def,d0)+sat('Hız',h0*B.spd,h0);
 if(D.huc)h+=sat('Hücum',D.huc,D.huc);if(D.zrh)h+=sat('Oka karşı zırh',D.zrh/B.arrow,D.zrh);if(D.mor&&!u.solo)h+=sat('Cesaret',D.mor,D.mor);h+='</div><ul>';
 const li=(s,c='')=>h+=`<li class="${c}">${s}</li>`,tus=(k,s)=>li(`<kbd>${k}</kbd> ${s}`);
 li(stateOf(u)+(u.kills?' · düşürdüğü: '+u.kills:''));
 if(u.type==='okcu'||u.bow)li(`Menzil ${Math.round(u.range)} m · ${u.gun?'gülle':'ok'} ${u.ammo}`+(u.gun&&u.gun.min?` · en yakın ${u.gun.min} m`:''));
 if(u.gun)li(`${u.gun.pieces.length} silah, ${u.gun.high?13:9} sn doldurma. Durunca 3 sn'de kurulur, dostu da vurur`);
 // o andaki etkiler
 if(SUR){if(u.ust&&u.team===SUR.D)li('Surun üstünde: oklar üçte bir isabet eder','iyi');if(u.mrd)li('Merdiven taşıyor: sura yürüt, dayayıp çıkar');if(SUR.koc&&SUR.koc.u===u)li('Koçbaşı taşıyor: kapıya yürüt');const z=sizar(u);if(z)li(z===1?'Sura merdivensiz tırmanır':'Surun altından geçer')}
 if(TEP.length&&u.air<.3&&fighting(u)){if(u.dty>2)li('Yüksekte: sert vurur, morali sağlam, oku uzağa gider','iyi');else if(u.dty<-2)li('Düşman yüksekte: vuruşu ve morali zayıf','kotu');if(u.vel>.5&&u.egim>.08)li('Yokuş yukarı: yavaş','kotu');else if(u.vel>.5&&u.egim<-.08)li('Yokuş aşağı: hızlı','iyi')}
 if(u.gem)li('Kayıkta: sağ tıkla karaya çıkacağı yeri seç');
 {const q=yorEt(u);if(q>.08)li(`${yorAd(u)}: hızı %${Math.round(q*20)}, vuruşu %${Math.round(q*24)} düşük, morali zayıf`,'kotu');if(YOR.hizip[u.fac]!=null)li('Yarı hızla yorulur','iyi')}
 if(u.su>.15)li('Suda: yavaş ve savunmasız','kotu');
 if(u.siper&&u.siper.taraf===u.team)li(u.siper.araba?'Arabalar önden koruyor':'Siper önden koruyor','iyi');
 if(u.genNear)li('Lideri yakında, daha kararlı','iyi');
 if(u.flank>.08)li('Yandan ya da arkadan vuruluyor','kotu');
 if(u.siren>S.t)li('Siren şarkısı: vuruşu ve morali düşüyor','kotu');
 for(const f of S.fx)if(f.mods&&(f.u===u||f.army&&f.team===u.team||f.r&&f.team===u.team&&Math.hypot(u.cx-f.x,u.cz-f.z)<f.r)){const m=f.mods,iyi=(m.atk||1)>1||(m.def||1)<1||(m.tgt||0)>0||(m.spd||1)>1||(m.arrow||1)<1||(m.leech||1)>1;li((iyi?'Bir güçle destekleniyor':'Düşman gücünün etkisinde')+' · '+Math.ceil(f.dur-f.t)+' sn',iyi?'iyi':'kotu')}
 // özellikler ve tuşlar
 {const q=beceri(u);if(q){const w=Math.ceil(u.canT-S.t);if(q.tur==='kul')li(`${q.ad}: ${q.tr}${u.kulT===-1?' (kullanıldı)':''}`);else tus('V',`${q.ad}: ${q.tr}${w>0?' · '+w+' sn sonra':''}`)}}
 if(u.type==='mizrak')li('Süvari hücumunu karşılar');else if(u.big&&!u.solo)li('Koşarak çarpınca çok sert vurur, mızraktan sakın');
 if(u.fly)li('Uçar, hatların üstünden geçer');
 if(F&&F.passive&&!u.gun)li(`${esc(F.passive.name)}: ${esc(F.passive.tr)}`);
 if(!u.team){if(u.bow)tus('G',u.ranged?'Uzaktan vuruyor, hücuma geçir':'Hücumda, uzaktan vursun');if((u.bow||u.lure)&&!u.spent)tus('B','Sahte kaçış, bir kez')}
 return h+'</ul>'}
function degerShow(hover,dt=0){const t=$('.deger'),kart=UI.tip&&UI.tip._p==null?UI.hov:null,u=kart||(started&&ptr.in&&!ptr.ui&&!drag?hover:null);
 if(!u||!started||!u.alive&&!kart){t.hidden=true;UI.du=null;return}
 if(UI.du!==u){UI.du=u;UI.dt=kart?1:0}UI.dt+=dt;if(UI.dt<.25){t.hidden=true;return}
 const h=degerHtml(u);if(t._h!==h){t.innerHTML=h;t._h=h;t.classList.toggle('dus',!!u.team)}t.hidden=false;
 const w=t.offsetWidth,H=t.offsetHeight;
 if(kart){const r=UI.tip.getBoundingClientRect(),roz=UI.tip.querySelector('.rozet'),y=roz?Math.min(r.top,roz.getBoundingClientRect().top):r.top;t.style.left=clamp(r.left+r.width/2-w/2,8,innerWidth-w-8)+'px';t.style.top=Math.max(8,y-H-14)+'px'}
 else{const s=$('.sag').getBoundingClientRect();t.style.left=innerWidth-w-Math.min(20,innerWidth-s.right)+'px';t.style.top=s.bottom+8+'px'}}
// --- küçük harita: boyanan zeminin kendisi
const M2=256,toMap=(x,z)=>[(.5-x/(2*MAPR))*M2,(1-(z-MZ0)/(MZ1-MZ0))*M2];
function fromMap(e){const r=UI.mr||UI.mc.getBoundingClientRect(),a=clampN((e.clientX-r.left)/r.width),b=clampN((e.clientY-r.top)/r.height);return[(.5-a)*2*MAPR,MZ0+(1-b)*(MZ1-MZ0)]}
function mapPic(){const c=document.createElement('canvas');c.width=c.height=M2;const x=c.getContext('2d'),d=x.createImageData(M2,M2);const hs=(X,Z)=>height(X,Z);for(let j=0;j<M2;j++)for(let i=0;i<M2;i++){const s=((M2-1-j)*M2+(M2-1-i))*4,o=(j*M2+i)*4,X=(.5-i/M2)*2*MAPR,Z=MZ0+(1-j/M2)*(MZ1-MZ0),h=hs(X,Z),sl=clamp(1+(hs(X+3,Z-3)-h)*.10,.7,1.3);const ct=Math.abs(h/2.5-Math.round(h/2.5))<Math.min(.2,.05+Math.hypot(hs(X+1,Z)-h,hs(X,Z+1)-h)*.25)&&Math.abs(h)>3?.86:1;
  for(let k=0;k<3;k++){const v=MAPPX[s+k]/255;let q=Math.pow(1-Math.exp(-v/1.4*GK[k]*2.5),.8);if(S.spec.scene!=='gece')q=q*.9+.04;d.data[o+k]=clamp(q*sl*ct,0,1)*255}d.data[o+3]=255}x.putImageData(d,0,0);
 x.fillStyle='#3c4a2e';if(RIV||S.spec.scene!=='col'){seedRng(9);for(let i=0;i<220;i++){const X=rr(-178,178),Z=rr(-158,198);if(Math.abs(X)<125&&Math.abs(Z)<112||RIV&&Math.abs(X-rivX(Z))<24||GEM&&Z*SEY>95)continue;const p=toMap(X,Z);x.globalAlpha=.5;x.beginPath();x.arc(p[0],p[1],rr(1.5,3.6),0,7);x.fill()}}x.globalAlpha=1;hatCiz(x);return c}
// Kuşatma satırı: kapı, gedik, meydan
function surDurum(){const d=$('.surd');if(!SUR){d.hidden=true;return}d.hidden=false;const k=SUR.kapi,D=SUR.D,M=SUR.meydan,yz=(c,h,s)=>{const e=$(c);if(e._h!==h+s){e._h=h+s;e.innerHTML=h;e.className=c.slice(1)+' '+s}};
 yz('.sk',`Kapı <b>${k.hp<=0?'kırık':k.acik?'açık':'%'+Math.ceil(k.hp/k.hp0*100)}</b>`,(k.hp<=0)===!D?'kotu':'');yz('.sg',`Gedik <b>${SUR.gedik.length}</b>`,'');
 yz('.sm',M.dustu?'Meydan <b>düştü</b>':`Meydan <b>${Math.floor(M.say)} / 45</b>`,M.say>0?D?'iyi':'kotu':'');const b=$('.kapib');b.hidden=!!D||k.hp<=0;const y=k.acik?'Kapıyı kapat (J)':'Kapıyı aç (J)';if(b.textContent!==y)b.textContent=y}
function hatCiz(x){
 if(SUR){const k=Math.abs(toMap(1,0)[0]-toMap(0,0)[0]),dik=(X,s,w,h,c)=>{const p=toMap(X,surZ(s));x.fillStyle=c;x.fillRect(p[0]-w*k/2,p[1]-h*k/2,w*k,h*k)};dik(0,1.5,MAPR*2,6,'#4a3a26');dik(0,1.5,MAPR*2,3.4,'#cbb487');for(const e of SUR.kule)dik(e.x,-3,8,8,'#cbb487');dik(0,2,17,12,'#cbb487');dik(0,2,9,12,'#7a4a1c');
  const p=toMap(SUR.meydan.x,SUR.meydan.z);x.strokeStyle='#f0dcae';x.lineWidth=2;x.beginPath();x.arc(p[0],p[1],SUR.meydan.r*k,0,7);x.stroke()}
 for(const q of TEP){const p=toMap(q.x,q.z),k=Math.abs(toMap(1,0)[0]-toMap(0,0)[0]);for(const[a,c]of[[.92,.34],[.68,.42],[.42,.5]]){if(a<.5&&q.h<7)continue;x.lineWidth=2;x.strokeStyle=`rgba(74,44,18,${c+.2})`;x.fillStyle='rgba(255,226,160,.13)';x.beginPath();x.arc(p[0],p[1],q.r*k*a,0,7);x.fill();x.stroke()}}
 if(IRM){const cz=(w,c,a,b)=>{x.lineWidth=w;x.strokeStyle=c;x.beginPath();for(let X=a;X<=b;X+=2){const p=toMap(X,irmZ(X));X===a?x.moveTo(...p):x.lineTo(...p)}x.stroke()},k=Math.abs(toMap(0,0)[1]-toMap(0,IRM.en*2)[1]);x.lineCap='butt';cz(k+2,'#22414b',-MAPR,MAPR);cz(k,'#3f7f92',-MAPR,MAPR);for(const g of IRM.g)cz(k+3,'#d9bd84',g.x-g.L,g.x+g.L)}
 for(const h of HAT){x.lineWidth=h.araba?4:3;x.strokeStyle=h.araba?'#4a2f18':'#33261a';x.setLineDash(h.araba?[5,3]:[]);x.beginPath();x.moveTo(...toMap(...hatXZ(h,0,-h.L)));x.lineTo(...toMap(...hatXZ(h,0,h.L)));x.stroke()}x.setLineDash([])}
function drawMap(sel){const x=UI.mx;x.drawImage(UI.base,0,0);if(SUR){const g=(X,c,w)=>{const p=toMap(X,surZ(1)),k=Math.abs(toMap(1,0)[0]-toMap(0,0)[0]);x.fillStyle=c;x.fillRect(p[0]-w*k/2,p[1]-3*k,w*k,6*k)};if(kapiAcik())g(0,SUR.kapi.hp>0?'#79ccbc':'#e8543a',9);for(const p of SUR.gedik)g(p.x,'#e8543a',8)}
 if((S.t*4|0)%2===0)for(const u of S.units)if(u.ping&&S.t-u.ping.t<5){x.strokeStyle='#ffe08b';x.lineWidth=3;x.beginPath();x.arc(...toMap(u.ping.x,u.ping.z),10,0,2*PI);x.stroke()}
 // kameranın gördüğü alan
 const c=[[0,1],[1,1],[1,.22],[0,.22]].map(([a,b])=>{const g=ground(a,b);return toMap(clamp(g[0],-260,260),clamp(g[1],-260,260))});x.beginPath();c.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();x.fillStyle='#f4ead21c';x.fill();x.lineWidth=1.500;x.strokeStyle='#f4ead2a0';x.stroke();
 for(const t of[1,0])for(const u of S.units){if(u.team!==t||!u.alive||u.gone)continue;x.fillStyle=u.rout||u.feint?'#ddd6c8':t?'#b8392a':sel.has(u)?'#ffffff':'#5cc0ae';x.strokeStyle='#1c1410';x.lineWidth=1;const st=u.solo?1:u.big?5:9;for(let i=0;i<u.men.length;i+=st){const m=u.men[i];if(!m.alive||m.gone)continue;const p=toMap(m.x,m.z),r=u.lord?4.500:u.solo?3.600:2.100;if(u.lord){x.save();x.translate(...p);x.rotate(.785);x.strokeRect(-r,-r,2*r,2*r);x.fillStyle=t?'#ff7a4a':'#e9c47a';x.fillRect(-r,-r,2*r,2*r);x.restore()}else{x.fillRect(p[0]-r-.7,p[1]-r-.7,0,0);x.strokeRect(p[0]-r,p[1]-r,2*r,2*r);x.fillRect(p[0]-r,p[1]-r,2*r,2*r)}}}}
// 10 kez/sn: yalnız değişen yazılır
function hudFrame(sel,hover,paused,al,dt){if(UI.revision!==S.revision){buildCards();sizeHud();tipShow()}labels(sel,hover,al,dt);UI.t+=dt;UI.mt+=dt;if(UI.t<.1&&!TEST&&UI.once)return;UI.t=0;UI.once=1;const C=UI.c||(UI.c={}),count=k=>k.reduce((a,u)=>a+(u.gone?0:u.alive),0);
 const rp=S.left?S.left[0]*S.size[0]:1,bp=S.left?S.left[1]*S.size[1]:1,q=Math.round(rp/(rp+bp||1)*1000)/10;if(set(C,'q',0,q))$('.denge').style.setProperty('--q',q+'%');const a=count(S.reds),b=count(S.blues);if(set(C,'a',0,a))$('.c0').textContent=a;if(set(C,'b',0,b))$('.c1').textContent=b;
 surDurum();const mm=paused&&started?'DURAKLATILDI':String(S.t/60|0).padStart(2,'0')+':'+String((S.t|0)%60).padStart(2,'0');const clock=S.end?mm+' · '+Math.max(0,Math.ceil(S.end.an-S.t-1e-8))+' sn':mm;if(set(C,'m',0,clock))$('.saat').textContent=clock;
 if(S.end&&S.end.tur==='baris'&&S.end.karart&&S.end.an-S.t<40)cv.style.filter='brightness('+(1-.72*sst(S.end.an-40,S.end.an,S.t))+')';
 for(const k of UI.cards){const u=k.u,c=k.c,off=!u.alive||u.gone,cls='kart'+(sel.has(u)?' sec':'')+(hover===u?' ust':'')+(off?' yok':'')+(u.rout||u.panic?' kac':'')+(!off&&u.eng>.06&&fighting(u)?' dov':'');if(set(c,'k',0,cls))k.d.className=cls;
   if(k.bec===undefined)k.bec=k.d.querySelector('.bec');if(k.bec){const w=Math.ceil(u.canT-S.t),on=canHazir(u),t=w>0&&!off?w+' sn':'V';if(set(c,'bk',0,t))k.bec.lastChild.nodeValue=t;if(set(c,'bd',0,on))k.bec.disabled=!on}
   if(u.bow||u.lure)k.d.querySelector('.kacis').disabled=!canFeint(u);
   if(u.bow){const g=k.d.querySelector('.yay');g.disabled=off||u.rout||!u.ammo;g.setAttribute('aria-pressed',u.ranged);g.title=u.ranged?'Hücuma geç (G)':u.ammo?'Uzaktan vur (G)':'Ok kalmadı'}const t=u.feint?'Çekiliyor':u.counter?'Hücum':u.panic?'Ürktü':u.gem?Math.ceil(Math.max(0,u.gem.yol?0:u.gem.an-S.t)+(u.gem.z-KAYZ)/4.4)+' sn':u.wait?Math.ceil(Math.max(0,(u.wait.an??60)-S.t-1e-8))+' sn':off?(u.alive?'Kaçtı':'Öldü'):u.gun&&u.ammo?u.ammo+' gülle':u.solo?Math.min(100,Math.ceil(hpOf(u)*100-.05))+'%':u.type==='okcu'||u.bow?u.alive+' ➶'+u.ammo:''+u.alive;if(set(c,'t',0,t)){const q=/^(\d+) ➶(\d+)$/.exec(t);k.sy.innerHTML=q?`${q[1]}<small>➶${q[2]}</small>`:esc(t)}const h=Math.round((off?0:hpOf(u))*100);if(set(c,'h',0,h))k.cb.style.width=h+'%';const m=off||u.rout?0:Math.round(clampN(u.morale)*100);if(set(c,'mo',0,m))k.mb.style.width=m+'%';const g=off?0:Math.round((1-clampN(u.yor))*25)*4;if(set(c,'yo',0,g)){k.yb.style.width=g+'%';k.yb.className=g<25?'bit':g<50?'yrg':''}}
 const L=S.lords[0];if(L){const h=Math.round(clampN(hpOf(L))*100);if(set(C,'l',0,h))$('.lead .cr').style.setProperty('--p',h+'%');const lc='lead'+(L.name.length>12?' uzun':'')+(sel.has(L)?' sec':'')+(fighting(L)?'':' yok');if(set(C,'lc',0,lc))$('.lead').className=lc;
  UI.pow.forEach((p,i)=>{const cd=S.cd[0][i],on=canCast(0,i),cl='guc g'+i+(aimP===i?' nis':on?' haz':' bek');if(set(p.c,'k',0,cl))p.d.className=cl;const s=cd>0&&fighting(L)?Math.ceil(cd):'';if(set(p.c,'s',0,s))p.sn.textContent=s;const v=Math.round((1-cd/(p.p.cd||1))*100);if(set(p.c,'v',0,v))p.d.style.setProperty('--v',v+'%')})}
 const lg=S.log.filter(m=>S.t-m.t<8).map(m=>`<p class="lg-${m.c}">${esc(m.s)}</p>`).join('');if(set(UI,'log',0,lg))$('.olay').innerHTML=lg;
 const ip=aimP>=0?(POW[L.fac][aimP].t==='unit'?'Düşman alayı seç, sol tıkla':'Yer seç, sol tıkla'):'',bl=talk&&time-talk.t<4?(talk.f&&talk.f!==FACT[0].id?face(talk.f):'')+'<span>'+esc(talk.s)+'</span>':'';if(set(C,'bl',0,bl)){const b=$('.balon');b.hidden=true;b.innerHTML=bl;void b.offsetWidth;b.hidden=!bl}if(set(C,'ip',0,ip)){$('.soz').textContent=ip;$('.soz').hidden=!ip}
 if(UI.tip)tipShow();degerShow(hover,.1);drawMap(sel)}
