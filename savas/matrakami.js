// Matrakami görünümü: Matrakçı Nasuh'un menzil resimlerinden esinle. Kâğıt ve desen dünyaya yapışıktır (ekrana değil), o yüzden kamera kayarken titremez.
const STD={pMen,pFig,pHul,pAtl,pAth,pCan,pCah,pStat,pSky,SCU,TSKY,TGND};
const pSmM=prog(QV,LD+`in vec2 q;uniform sampler2D uC;out vec4 o; // derinlikten kontur yok: figürün kendi konturu var, uzakta karıncalanmaz
void main(){vec3 c=texture(uC,q).rgb;
 c=pow(1.-exp(-c*2.5),vec3(.8));
 o=vec4(c,1);}`);
const PBIT=`layout(location=0)in vec4 iP;layout(location=1)in vec2 iT;uniform mat4 uVP;uniform vec3 uRr,uEye;out vec2 u;out vec3 vW;flat out vec2 T;
void main(){vec2 k=vec2[6](vec2(-1,0),vec2(1,0),vec2(1,1),vec2(-1,0),vec2(1,1),vec2(-1,1))[gl_VertexID];float t=iT.x;vec2 b=t<.5?vec2(.19,1.12):t<1.5?vec2(.36,.95):t<2.5?vec2(.62,.62):t<3.5?vec2(.6,1.):t<4.5?vec2(1.1,.5):t<5.5?vec2(.85,.8):t<6.5?vec2(1.7,.42):vec2(.46,1.02);
 u=k;T=iT;vec3 p=iP.xyz;float ku=t<2.5||t>4.5&&t<5.5||t>6.5?1.:1.-smoothstep(85.,118.,distance(uEye,p));b*=ku;vec3 f=normalize(vec3(uEye.x-p.x,0.,uEye.z-p.z));p+=normalize(vec3(uRr.x,0.,uRr.z))*k.x*b.x*iP.w+vec3(0.,k.y*b.y*iP.w,0.)+f*(t<2.5||t>6.5?.35:.02);vW=p;gl_Position=uVP*vec4(p,1);}`;
const FBIT=`in vec2 u;in vec3 vW;flat in vec2 T;uniform vec3 uEye;uniform float uKa;uniform sampler2D uGT;out vec4 o;
float ln(float d,float w,float k){return smoothstep(w+k,w-k,abs(d));}
void main(){vec2 p=u;int t=int(T.x+.5);float k=length(vec2(dFdx(u.x),dFdy(u.y)))*.75+.0005,S=T.y,A=0.;vec3 c=vec3(0),mur=vec3(.030,.018,.012);float ince=1.-smoothstep(.05,.16,k);
 if(t==0){ // servi
  float y=p.y,w=.93*pow(sin(3.14159*pow(clamp((y-.09)/.91,0.,1.),.62)),.75)*(1.+.035*sin(y*46.));float d=y>.09?abs(p.x)-w:9.;A=smoothstep(k,-k,d);
  c=mix(vec3(.030,.085,.040),vec3(.055,.13,.05),step(.5,S));vec2 g=vec2(p.x*3.2,y*17.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-vec2(.5,.35);float r=length(f*vec2(1.,.8));c=mix(c,c*2.3+vec3(.02,.03,0.),smoothstep(.34,.26,r)*ince*.8);
  c=mix(c,mur,smoothstep(-.10-k,-.10+k,d)*step(.09,y));float tr=smoothstep(.13+k,.13-k,abs(p.x))*step(y,.13);c=mix(c,vec3(.10,.045,.025),tr*(1.-A));A=max(A,tr);}
 else if(t==1){ // yuvarlak taçlı çınar, çiçekli
  vec2 q=(p-vec2(0.,.62))*vec2(1.,2.45);float an=atan(q.y,q.x),r=length(q),d=r-.86-.055*abs(sin(an*7.));A=smoothstep(k,-k,d);
  c=mix(vec3(.10,.17,.05),vec3(.19,.21,.055),step(.6,S));vec2 g=p*vec2(5.,6.2);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-.5;float fl=smoothstep(.27,.2,length(f));c=mix(c,S<.35?vec3(.62,.13,.10):S<.6?vec3(.72,.52,.42):c*.45,fl*ince);
  c=mix(c,mur,smoothstep(-.065-k,-.065+k,d));float tr=smoothstep(.07+k,.07-k,abs(p.x-.03*sin(p.y*20.)))*step(p.y,.4);c=mix(c,vec3(.11,.05,.03),tr*(1.-A));A=max(A,tr);}
 else if(t==2){ // çalı: üç yaprak kümesi
  float d=9.;for(int i=0;i<3;i++){float x=float(i-1)*.46;d=min(d,length((p-vec2(x,.34+(i==1?.2:0.)))*vec2(1.,1.25))-.40);}d=max(d,-p.y);A=smoothstep(k,-k,d);c=mix(vec3(.13,.17,.055),vec3(.20,.17,.07),S);
  vec2 g=p*vec2(4.,5.);g.x+=mod(floor(g.y),2.)*.5;c=mix(c,c*1.9,smoothstep(.3,.2,length(fract(g)-.5))*ince*.7);c=mix(c,mur,smoothstep(-.07-k,-.07+k,d));}
 else if(t==4){ // çakıl öbeği
  float d=9.,yz=0.;for(int i=0;i<4;i++){float f=float(i),h=fract(S*7.3+f*.37),R=mix(.15,.34,h);vec2 m=vec2(-.62+f*.41+.12*sin(S*40.+f*3.),R*.75);vec2 q=(p-m)*vec2(1.,.62);float e=length(q)-R*.8;if(e<d){d=e;yz=dot(q,vec2(-.6,.8))/R;}}
  d=max(d,-p.y);A=smoothstep(k,-k,d);c=mix(vec3(.20,.165,.13),vec3(.30,.215,.14),fract(S*3.7));c*=mix(.62,1.25,smoothstep(-.18-k*3.,.05+k*3.,yz));c=mix(c,mur,smoothstep(-.045-k,-.045+k,d)*ince);}
 else if(t==5){ // yontulmuş kaya
  float s1=fract(S*5.1)-.5,s2=fract(S*9.7)-.5;vec2 q=vec2(p.x*(S>.5?1.:-1.),p.y);float d=max(max(q.x*.95+q.y*(.42+.2*s1)-.86,-q.x*.9+q.y*(.30+.3*s2)-.80),max(q.y*.92+q.x*(.30+.4*s1)-.72,q.y*.9-q.x*(.42+.3*s2)-.80));d=max(d,.17*q.x*q.x+.02*sin(q.x*23.)-q.y+.02);A=smoothstep(k,-k,d);
  float yr=q.x-.12-s1*.4+(q.y-.35)*(.55+s2*.6);c=mix(vec3(.27,.215,.18),vec3(.24,.20,.21),fract(S*2.9));c=mix(c*1.28,c*.66,smoothstep(-k,k,yr));c*=mix(1.,1.18,smoothstep(.50,.50+2.*k,q.y+q.x*.15));
  c=mix(c,mur,max(smoothstep(-.055-k,-.055+k,d),ln(yr,.014,k)*.8*ince));c=mix(c,vec3(.12,.15,.05),smoothstep(.62,.72,ns(p*6.+S*30.))*step(yr,0.)*.6*ince);}
 else if(t==6){ // tümsek: toprağın kendi renginde kabartı; dibi zemine karışır, sırtında kırık bir fırça çizgisi
  float x=p.x/.97,tp=x+.25*(S-.5),yy=.86*pow(max(1.-tp*tp*(1.+.25*abs(S-.5)),0.),1.25)*(1.+.10*sin(x*6.+S*20.)+.05*sin(x*17.+S*9.)),e=p.y-yy;A=smoothstep(k,-k,e)*step(.02,yy);
  vec3 g=textureLod(uGT,(vW.xz-vec2(-300.,-160.))/600.,2.5).rgb/1.4*duz()/1.25;float sirt=smoothstep(0.,.55,p.y),yan=smoothstep(-.15,.75,tp+.35*(ns(vec2(x*5.,p.y*4.)+S*30.)-.5));
  c=g*mix(1.,mix(1.13,.70,yan),sirt);float kir=smoothstep(.34,.5,ns(vec2(x*7.+S*50.,2.)));c=mix(c,vec3(.10,.055,.032),smoothstep(-.05-k,-.05+k*.5,e)*kir*.7*smoothstep(.12,.35,yy));
  float n=x*13.+S*5.+p.y*.8,f=abs(fract(n)-.5),bo=.10+.30*hs(vec2(floor(n),S));c=mix(c,vec3(.12,.065,.038),smoothstep(.09+k*9.,.09-k*2.,f)*step(-e,bo)*yan*step(hs(vec2(floor(n),S+4.)),.6)*.6*ince);}
 else if(t==7){ // hurma: halkalı gövde, iki yana sarkan dilimli yapraklar
  float yc=.72,gx=p.x-.05*sin(p.y*2.4+S*6.),tr=smoothstep(.075+k,.075-k,abs(gx)-.02*(1.-p.y))*step(p.y,yc);c=mix(vec3(.24,.13,.065),vec3(.13,.065,.035),step(.5,fract(p.y*17.+abs(gx)*2.))*ince);c=mix(c,mur,smoothstep(.055-k,.055+k,abs(gx)-.02*(1.-p.y))*.8);A=tr;
  vec2 q=vec2(gx,(p.y-yc)*2.2);float d=9.,di=0.;for(int i=0;i<4;i++){float f=float(i),sg=q.x<0.?-1.:1.,h=fract(S*5.3+f*.37+sg*.21),L=.97-.16*f-.07*h,x=abs(q.x)/L,y=(.24+.36*f)*x*1.25-(.95-.16*f)*x*x+.03*f;float w=.115*sqrt(max(x*(1.-x)*4.,0.))+.012,e=abs(q.y-y)-w*(1.-.28*step(.5,fract(x*13.))*ince);if(x>1.)e=9.;if(e<d){d=e;di=q.y-y;}}
  float ya=smoothstep(k*1.5,-k*1.5,d);vec3 yc3=mix(vec3(.075,.15,.05),vec3(.16,.21,.06),step(0.,di));yc3=mix(yc3,mur,max(smoothstep(-.04-k*1.5,-.04+k*1.5,d)*.85,ln(di,.012,k*1.5)*.7*ince));c=mix(c,yc3,ya);A=max(A,ya);
  float hr=length((p-vec2(.05*sin(yc*2.4+S*6.),yc-.03))*vec2(1.,2.2)-vec2(.09,0.))-.07;if(S>.5){float a=smoothstep(k,-k,hr);c=mix(c,vec3(.45,.19,.04),a);A=max(A,a);}}
 else{ // ot öbeği ve çiçek
  float y=p.y,h=9.;for(int i=-3;i<=3;i++){float f=float(i),H=(.70-.085*abs(f))*(.72+.5*hs(vec2(f,S*31.))),v=clamp(y/H,0.,1.);h=min(h,abs(p.x-f*.07-f*.17*v*v*(.7+.7*hs(vec2(S*17.,f))))-.075*(1.-v)-.010+step(H,y)*9.);}h=max(h,2.2*p.x*p.x+.015*sin(p.x*60.)-y+.01);A=smoothstep(k,-k,h);c=mix(mix(vec3(.10,.14,.045),vec3(.30,.225,.075),S<.45?smoothstep(.12,.40,S):.15),mur,smoothstep(-.022-k,-.022+k,h)*ince*.6);
  if(S>.45){float st=smoothstep(.034+k,.034-k,abs(p.x-.05*sin(y*3.)))*step(y,.84);A=max(A,st);vec2 q=(p-vec2(.03,.84))*vec2(1.,1.65);float an=atan(q.y,q.x),r=length(q),R=.17+.05*cos(an*5.);float f=smoothstep(R+k,R-k,r);vec3 fc=S<.63?vec3(.55,.05,.045):S<.8?vec3(.85,.72,.6):S<.92?vec3(.10,.16,.42):vec3(.75,.33,.05);fc=mix(fc,vec3(.8,.5,.1),smoothstep(.06+k,.06-k,r));c=mix(c,fc,f);A=max(A,f);}
  A*=1.-smoothstep(.10,.27,k);}
 if(uKa>0.&&(t<3||t==5||t==7)){float kr=smoothstep(.60,.66,ns(p*vec2(3.5,9.)+S*40.)*.55+p.y*.36-.16*p.x+.08*sin(p.x*9.+S*7.));c=mix(c,mix(vec3(.80,.82,.88),vec3(.55,.60,.72),smoothstep(.0,.8,p.x)),kr*uKa*step(.06,min(min(c.r,c.g)*9.,1.))*step(.12,p.y));}
 if(A<.02)discard;if(t!=6)c*=isi();vec3 d=vW-uEye;o=vec4(fog(c*1.25,d,length(d)),A);}`;
const pBit=prog(PBIT,COMMON+FBIT,'#define MT\n');let bitN=0,bitV=null,bitB=null;const bitH=[],bitS={toplam:0,cizilen:0,cagri:0};const bitYap=()=>{const a=[];for(const b of BITKI)a.push(...b);const keep=_s;seedRng((S.spec.arazi||S.spec.seed||7)+41);
 const su=(x,z)=>RIV&&Math.abs(x-rivX(z))<24||IRM&&Math.abs(z-irmZ(x))<IRM.en+2||SUR&&Math.abs(surS(z)-1)<6||SEA&&z*SEY>86,ko=(x,z,s,t,k,b=.03)=>{if(!su(x,z))a.push(x,height(x,z)-b,z,s,t,k)};
 const yer=(g=0)=>rnd()<.72?[rr(-120,120),rr(-112,100)]:[rr(-215,215),rr(-160,215)];
 for(let i=0;i<15000*PM.ot;i++){const[x,z]=yer(),y=ns2(x*.05,z*.05);if(rnd()>.06+1.25*Math.max(0,y-.36))continue;ko(x,z,rr(.38,.95)*(.7+.5*y),3,Math.min(.44,Math.max(PM.kuru||0,rr(0,.5)-(y-.5)*.35)))}   // ot: sıklığı zeminin yeşiliyle aynı
 for(let i=0;i<230*PM.cicek;i++){const[X,Z]=yer(),tur=[.54,.54,.54,.7,.7,.86,.96][rnd()*7|0],R=rr(1.5,6),n=rr(6,20)|0;for(let j=0;j<n;j++){const q=rr(0,6.283),r=R*Math.sqrt(rnd());ko(X+Math.cos(q)*r,Z+Math.sin(q)*r*.8,rr(.5,.95),3,rnd()<.25?rr(0,.3):tur)}} // çiçek öbekleri: gelincik, papatya, peygamber çiçeği
 for(let i=0;i<1500*PM.tas;i++){const[x,z]=yer();ko(x,z,rr(.22,.62),4,rnd(),.02)}                                                                       // çakıl
 for(let i=0;i<330*PM.tas;i++){const[x,z]=yer(),ic=Math.abs(x)<112&&z>-108&&z<92,s=ic?rr(.35,.8):rr(.8,2.6);ko(x,z,s,5,rnd(),.05);for(let j=0;j<3;j++)ko(x+rr(-1.4,1.4)*s,z+rr(-1,1)*s,s*rr(.3,.55),j?4:5,rnd(),.03);if(rnd()<.6)ko(x+rr(-1,1)*s,z-.2,rr(.5,.9),3,rr(0,.4))}           // kaya, kırıkları ve dibindeki ot
 for(let i=0;i<620;i++){const[x,z]=yer();ko(x,z,rr(.7,1.7),6,rnd(),.05)}                                                                         // tümsek
 _s=keep;
 // 42 metrelik hücreler: her hücrenin süsleri tamponda art arda durur (önce uzaktan görünen iri parçalar, sonra ufaklar)
 bitN=a.length/6;const H=new Map();for(let i=0;i<a.length;i+=6){const kx=Math.floor(a[i]/42),kz=Math.floor(a[i+2]/42),k=kx+'_'+kz;if(!H.has(k))H.set(k,{x:kx*42+21,z:kz*42+21,y0:1e9,y1:-1e9,iri:[],ufak:[]});const h=H.get(k),t=a[i+4];h.y0=Math.min(h.y0,a[i+1]);h.y1=Math.max(h.y1,a[i+1]+a[i+3]*1.15);(t<3||t===5||t===7?h.iri:h.ufak).push(...a.slice(i,i+6))}
 const D=new Float32Array(a.length);let n0=0;for(const h of H.values()){h.b=n0/6;D.set(h.iri,n0);n0+=h.iri.length;D.set(h.ufak,n0);n0+=h.ufak.length;h.ni=h.iri.length/6;h.n=h.ni+h.ufak.length/6;h.y=(h.y0+h.y1)/2;h.r=Math.hypot(29.8,(h.y1-h.y0)/2)+2.5;delete h.iri;delete h.ufak;bitH.push(h)}
 const v=gl.createVertexArray();gl.bindVertexArray(v);bitB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bitB);gl.bufferData(gl.ARRAY_BUFFER,D,gl.STATIC_DRAW);for(const i of[0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);return v};
function ns2(x,y){return .5+.25*Math.sin(x*2.1+Math.sin(y*1.7)*1.4)+.25*Math.sin(y*2.6+Math.sin(x*1.3)*1.9)}
function bitkiler(C){const u=pBit.u;gl.useProgram(pBit.p);gl.uniformMatrix4fv(u.uVP,false,C.m);gl.uniform3fv(u.uRr,C.r);gl.uniform3fv(u.uEye,C.p);gl.uniform3fv(u['uSc[0]'],MTR().SCU);gl.uniform1f(u.uKa,PM.kar||0);bindT(pBit,'uGT',MTR().TGND,3);gl.bindVertexArray(bitV||(bitV=bitYap()));
 if(G.ms)gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);else{gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)}
 // görüş alanı elemesi: kameranın görmediği hücre ekran kartına hiç gönderilmez; süsler bellekte durduğu için dönünce yeniden kurulmaz
 gl.bindBuffer(gl.ARRAY_BUFFER,bitB);const m=C.m,kx=Math.hypot(1,1/C.tan[0]),ky=Math.hypot(1,1/C.tan[1]);let B=-1,N=0;bitS.toplam=bitN;bitS.cizilen=bitS.cagri=0;
 const ciz=()=>{if(N){gl.vertexAttribPointer(0,4,gl.FLOAT,false,24,B*24);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,B*24+16);gl.drawArraysInstanced(gl.TRIANGLES,0,6,N);bitS.cizilen+=N;bitS.cagri++}N=0};
 for(const h of bitH){const X=m[0]*h.x+m[4]*h.y+m[8]*h.z+m[12],Y=m[1]*h.x+m[5]*h.y+m[9]*h.z+m[13],w=m[3]*h.x+m[7]*h.y+m[11]*h.z+m[15],R=h.r;if(w<-R||w+X<-R*kx||w-X<-R*kx||w+Y<-R*ky||w-Y<-R*ky)continue;
  const n=Math.hypot(h.x-C.p[0],h.y-C.p[1],h.z-C.p[2])-R>118?h.ni:h.n;if(!n)continue;if(N&&B+N===h.b)N+=n;else{ciz();B=h.b;N=n}}ciz();gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.disable(gl.BLEND)}
// Boya takımı: kök boyalar, ezme altın, kâğıt
// g: kum, açık toprak, ot, uzak yamaç | y: su, çıplak toprak | gok: tepe, ufuk, bulut ışık-gölge, mürekkep, dağ iki boya, sırtlar iki, kar, ön sırt, ot işareti | isi: gece her şeyi soğutur
const BOYA={
 cayir:{g:['#caa76d','#ddbf86','#b2ab78','#c2a176'],y:['#7fa6b5','#aa7a4b'],fog:'#e0c18c',fogS:'#f2d18b',tr:'#5f6e3f',gok:['#c8a158','#dec081','#f1e5ca','#beccd1','#3f5e73','#b27863','#88929d','#c18f6c','#919e64','#f1e8d6','#d1b47e','#46532c'],ot:1,cicek:1,tas:1,toz:'#ecd6ae'},
 orman:{g:['#b8a164','#cdb578','#8e9c5e','#8c9b65'],y:['#7a9fa6','#946a3e'],fog:'#d2bf8a',fogS:'#edd38e',tr:'#536437',gok:['#c5a059','#ddc386','#f0e5ca','#bccbcd','#3e5f6c','#ac8060','#849597','#b29267','#87995e','#ece6d2','#c7b37a','#36482a'],ot:1.25,cicek:1.1,tas:.7,toz:'#d8cba0'},
 dag:{g:['#b99f82','#cfb898','#a09a78','#a88e94'],y:['#7c9cb2','#8c6c54'],fog:'#d2bcae',fogS:'#f0cf97',tr:'#59653e',gok:['#c6a05a','#dfc287','#f1e6cc','#bdcad2','#3e5d73','#b17767','#85909f','#bd8d73','#8f9b69','#f4eee2','#ccb182','#4a5038'],ot:.65,cicek:.55,tas:2.2,toz:'#dcc8ae'},
 col:{g:['#d8b373','#edca8c','#d0b477','#cd956f'],y:['#7fa8b0','#ba8352'],fog:'#eeca8f',fogS:'#fada95',tr:'#747a49',gok:['#cba359','#e2c485','#f2e6c9','#c4ccca','#4a5f6f','#bb7d60','#939298','#c7936c','#9ea064','#f0e0c0','#d5b67f','#7a6a38'],ot:.16,cicek:.1,tas:.8,kuru:.34,toz:'#f2dcae'},
 kar:{g:['#dcd8d6','#ece6dc','#cfc8b4','#c3c6d4'],y:['#8aa6bc','#b0a290'],fog:'#dcd6d4',fogS:'#f0e0c4',tr:'#4c5e54',gok:['#b4a488','#d9c9a6','#f2ead9','#bcc9d5','#465e7a','#ad8d93','#8993ac','#baa8a5','#b3bcad','#f8f4ec','#d9ccb7','#7c7c74'],ot:.22,cicek:0,tas:.6,kuru:.36,kar:1,toz:'#f6f2ee'},
 kiyi:{g:['#d5b479','#ebcb91','#afab79','#c6a378'],y:['#6fa4b4','#b78756'],fog:'#e3c794',fogS:'#f7d693',tr:'#606e3f',gok:['#c9a259','#e0c283','#f1e6cb','#bccdd1','#3c6174','#b57a62','#86939f','#c2916d','#929f64','#f1e8d6','#d3b781','#485830'],ot:.5,cicek:.6,tas:.8,toz:'#f0dcb4'},
 gece:{g:['#4c5a68','#5c6a74','#4a6460','#46506e'],y:['#345972','#3c4450'],fog:'#405986',fogS:'#647ea1',tr:'#2a4038',gok:['#181f48','#303e70','#86a1c7','#456094','#bcb27c','#445b8f','#34497d','#3f5985','#3e5a5e','#b8c4dc','#4a5e74','#24383a'],ot:.8,cicek:.45,tas:1,isi:[.50,.60,.86],toz:'#8490a8',ay:1}};
const PM=BOYA[S.spec.scene]||BOYA.cayir,li=PM.isi||[1.0,.97,.92];PM.li=li;PM.am=li.map(v=>.97-v*.55);
const skM=[...PM.g.slice(0,3),PM.fog,PM.fogS].map(h=>inv(h)),SCM=new Float32Array([...skM,PM.li,PM.am,inv(PM.tr)].flat());
let MTS_=null;function MTR(){if(MTS_)return MTS_;const on=S.spec.attacker!=null&&(S.spec.walls||SUR),ka=S.spec.attacker===1,D='#define MT\n',KD=on?D+`#define KENT vec2(${ka?0:S.spec.scene==='kiyi'&&SEY>0?-70:-20}.,${ka?-172:S.spec.scene==='kiyi'&&SEY>0?96:205}.)\n`:D;return MTS_={SCU:SCM,TSKY:gokM(),TGND:zeminM(),
 pMen:prog(MEN_V,FRAG_LIT,D),pFig:prog(FIG_V(false),FIG_F,D),pHul:prog(FIG_V(true),HUL_F,D),pAtl:pAtl&&prog(FIG_V(false,1),FIG_F,D),pAth:pAtl&&prog(FIG_V(true,1),HUL_F,D),pCan:pCan&&prog(CAN_V(false),FIG_F,D),pCah:pCan&&prog(CAN_V(true),HUL_F,D),
 pStat:prog(STAT_V,FRAG_LIT,KD),pSky:prog(QV,COMMON+SKYF+`in vec2 q;uniform vec3 uF,uR,uU;uniform vec2 uTan;uniform sampler2D uTS;out vec4 o;void main(){vec2 s=q*2.-1.;vec3 d=normalize(uF+uR*s.x*uTan.x+uU*s.y*uTan.y);o=vec4(textureLod(uTS,skuv(d),0.).rgb*2.,1);}`,D)}}
// Gök: ezme altın, Çin bulutları; dağlar bugünkü sırtların aynısı, düz boya ve konturla
function gokM(){const W=Math.min(8192,gl.getParameter(gl.MAX_TEXTURE_SIZE)),H_=1024,t=tex(W,H_,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,null,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);const f=fbo(t);
 const P=prog(QV,COMMON+FBM+`in vec2 q;uniform vec3 uK[12];uniform float uBoy,uAy;out vec4 o;
float env(float a){float b=abs(atan(sin(a+.12),cos(a+.12)));return smoothstep(.02,.62,b);}
float crest(float a,int k){vec2 c=vec2(cos(a),sin(a));float f=k==0?2.6:2.1;vec2 s=c*f+float(k)*13.7;float r=rg(s)*.75+rg(s*3.1)*.2;return (k==0?.018+r*.085*(.5+.5*env(a)):.012+r*(.035+.15*env(a)))*uBoy;}
// tepe sırası: yan yana kemerler
float tepe(float a,float N,float h,float s){float x=a*N/6.2831853+s,i=floor(x),b=-1.;for(int j=-1;j<=1;j++){float I=mod(i+float(j),N),r=hs(vec2(I,s)),m=i+float(j)+.5+(r-.5)*.3,w=.54+.2*hs(vec2(I,s+3.)),u=(x-m)/w;if(abs(u)<1.)b=max(b,sqrt(1.-u*u)*(.55+.6*r)*h);}return b;}
float al(float d,float w,float px){return smoothstep(w+px,w-px,abs(d));}
void main(){float a=(q.x-.5)*6.2831853,tt=q.y/1.28,e=.45*tt/(1.-tt)-.04,px=.0011;vec3 mur=vec3(.045,.022,.018);
 vec3 c=mix(uK[1],uK[0],smoothstep(.03,.5,e));c*=1.+.10*(ns(vec2(a*60.,e*150.))-.5)+.06*(ns(vec2(a*300.,e*300.))-.5);
 // bulut: uzun, kıvrımlı kümeler; içinde ikinci çizgi
 vec2 w=vec2(cos(a),sin(a))*3.2;float n=fb(w+vec2(e*9.,-e*7.))*.6+.4*(.5+.5*sin(e*46.+4.*ns(w*1.7)))+.05*sin(a*70.+sin(e*90.)*2.)*sin(e*110.),b=n-.60-.12*smoothstep(.2,.0,e)-.1*smoothstep(.32,.6,e);float g=max(fwidth(b),.0004)*1.1;
 c=mix(c,mix(uK[2],uK[3],smoothstep(.02,.10,b)),smoothstep(-g,g,b));c=mix(c,uK[4],al(b,g*1.1,g)*.9);c=mix(c,uK[4],al(b-.035,g*.6,g)*.55);
 // gece: ezme altından yıldızlar, hilal
 if(uAy>.5){for(int j=0;j<2;j++){vec2 g3=vec2(a,e)*(j==0?34.:61.)+float(j)*9.;vec2 ce=floor(g3),r2=vec2(hs(ce+3.5),hs(ce+21.5)),ff=fract(g3)-.5-(r2-.5)*.6;float an=atan(ff.y,ff.x),R=(j==0?.085:.06)*(.6+.6*r2.y)*(.72+.28*cos(an*6.)),px2=px*(j==0?34.:61.);c=mix(c,vec3(1.15,.86,.40),smoothstep(R+px2,R-px2,length(ff))*step(.45,hs(ce+40.5))*smoothstep(.05,.12,e)*(1.-smoothstep(-.02,.01,b)));}
  vec3 dv=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)),X=normalize(cross(SUN,vec3(0,1,0))),Y=cross(X,SUN);vec2 g2=vec2(dot(dv,X),dot(dv,Y));if(dot(dv,SUN)>0.){float d1=length(g2)-.046,d2=.038-length(g2-vec2(.019,.012)),d=max(d1,d2);c=mix(c,vec3(1.35,1.2,.82),smoothstep(px,-px,d));c=mix(c,vec3(.02,.025,.06),al(d,px*.5,px*.7)*.8);}}
 // güneş: yassı altın kurs, ince ışınlar
 else{vec3 dv=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)),X=normalize(cross(SUN,vec3(0,1,0))),Y=cross(X,SUN);vec2 g2=vec2(dot(dv,X),dot(dv,Y));if(dot(dv,SUN)>0.){float r=length(g2),an=atan(g2.y,g2.x);float is=al(fract(an*24./6.2831853)-.5,.10,.10)*step(.056,r)*smoothstep(.092,.088,r);c=mix(c,uK[1]*1.9,is*.9);c=mix(c,vec3(1.6,1.25,.62),smoothstep(.0485,.0475,r));c=mix(c,mur,al(r-.048,px*.55,px*.7)*.85);c=mix(c,vec3(.55,.24,.06),al(r-.041,px*.4,px*.6)*.7);}}
 // dağlar: üst üste binen yuvarlak kaya sıraları, her sıra kendi boyasında; en üst sıra kar
 for(int k=0;k<2;k++){float r0=crest(a,k),dl=.0015,R=r0,s0=(crest(a+dl,k)-crest(a-dl,k))/(2.*dl);float hb=.036*smoothstep(.01,.09,r0);if(e<r0+.004)for(int j=0;j<6;j++){float J=float(j);if(j>0&&r0*.155<.004)break;float N=k==0?70.:58.+J*7.;
   float al0=k==1?1.-smoothstep(.09,.14,r0)*.35:1.,rj=j==0?r0:r0*(1.-J*.155)*(j==1?mix(1.,.93,smoothstep(.09,.13,r0)):1.)-.018*step(.5,J)+tepe(a,N,hb,J*3.+float(k)*11.),rl=j==0?r0-s0*dl:crest(a-dl,k)*(1.-J*.155)*(j==1?mix(1.,.93,smoothstep(.09,.13,r0)):1.)-.018*step(.5,J)+tepe(a-dl,N,hb,J*3.+float(k)*11.);
   rj=min(rj,r0);float sl=clamp((rj-rl)/dl,-4.,4.),D=(rj-e)/sqrt(1.+sl*sl);if(D>-px){int ci=(j+k*2)%4;vec3 m=ci==0?uK[6]:ci==1?uK[5]:ci==2?(uAy>.5?uK[5]*.62:uK[4]*1.25):uK[8]*.8;if(k==1&&j==0)m=mix(m,uK[9],smoothstep(.085,.10,r0));m=mix(m*.70,m,smoothstep(.0,.009,D));m=mix(m,m*.72,al(D-.0062,px*.35,px*.6)*.8);
    c=mix(c,mix(m,mur,al(D-px*.8,px*(j==0?.9:.5),px*.7)*(j==0?1.:.85)),smoothstep(-px,0.,D));}}}
 for(int k=0;k<3;k++){float N=k==0?46.:k==1?38.:30.,h=k==0?.040:k==1?.030:.021,b0=k==0?.004:k==1?-.002:-.008,r=b0+tepe(a,N,h,float(k)*5.+1.),dl=.0015,r2=b0+tepe(a+dl,N,h,float(k)*5.+1.),sl=clamp((r2-r)/dl,-3.,3.),D=(r-e)/sqrt(1.+sl*sl);if(D>-px){vec3 m=k==0?uK[7]:k==1?uK[8]:uK[10];m=mix(m*.80,m,smoothstep(.0,.010,D));
   vec2 gr=vec2(a*150.,e*170.);gr.x+=mod(floor(gr.y),2.)*.5;vec2 cl=floor(gr);vec2 ff=fract(gr)-.5-(vec2(hs(cl),hs(cl+9.))-.5)*.4;float ot=max(al(ff.x-ff.y*.5,.05,.05),al(ff.x+ff.y*.5,.05,.05))*step(-.22,ff.y)*step(ff.y,.2)*step(.55,hs(cl+3.));m=mix(m,uK[11],ot*.75*smoothstep(.005,.009,D));
   c=mix(c,mix(m,mur,al(D-px*.8,px*.7,px*.8)*.9),smoothstep(-px,0.,D));}}
 if(e<-.004)c=mix(c,uSc[3],smoothstep(-.004,-.016,e));o=vec4(clamp(c*.5,0.,1.),1);}`);
 gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,W,H_);gl.disable(gl.DEPTH_TEST);gl.useProgram(P.p);gl.uniform3fv(P.u['uSc[0]'],SCM);gl.uniform1f(P.u.uBoy,PT.p[1]);gl.uniform1f(P.u.uAy,PM.ay||0);
 gl.uniform3fv(P.u['uK[0]'],new Float32Array(PM.gok.flatMap(h=>inv(h))));gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);gl.deleteFramebuffer(f);gl.deleteProgram(P.p);return t}
// Zemin: birkaç düz boya bölgesi, dilimli kenar, kâğıt lifi. Bir kez dokuya boyanır.
function zeminM(){const N=4096,t=tex(N,N,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,null,gl.LINEAR);const f=fbo(t),P=prog(QV,COMMON+FBM+`in vec2 q;uniform vec3 uK[4];uniform float uRv[48];uniform float uRon,uSea;uniform vec4 uHa[6];uniform float uHl[6];uniform vec3 uIr;uniform vec2 uIg[4];out vec4 o;
float fb3(vec2 p){return .6*ns(p)+.28*ns(RT*p*2.03+17.)+.12*ns(p*4.1+5.);}
float cim(vec2 p){p*=.05;return .5+.25*sin(p.x*2.1+sin(p.y*1.7)*1.4)+.25*sin(p.y*2.6+sin(p.x*1.3)*1.9);}
float kab(vec2 p){return fb(p*.13+vec2(fb(p*.05)*3.))*1.+.35*fb(p*.55+9.);}            // tümsek ve çukur
void main(){vec2 p=vec2(${GR[0]}.,${GR[1]}.)+q*${GR[2]}.;float uz=smoothstep(105.,190.,max(abs(p.x),abs(p.y+5.)*1.05));
 vec2 w=p+vec2(fb(p*.06+3.),fb(p*.06+19.))*14.-7.;float fi=fb(p*.9+5.),me=fb(w*.045+4.),ge=fb(w*.016+31.);
 vec3 c=mix(uSc[0],uSc[1],smoothstep(.36,.62,me+.22*(fi-.5)));                              // kum ve kuru toprak
 c=mix(c,uK[2],smoothstep(.52,.68,fb(w*.07+50.)+.25*(fi-.5))*.55);                          // koyu, çıplak toprak
 float ot=smoothstep(.46,.78,cim(p)+.5*(fi-.5)+.35*(me-.5));c=mix(c,uSc[2],ot*.62);          // otun sık olduğu yerde yeşerir
 c=mix(c,mix(uK[0],uSc[2],smoothstep(.45,.58,ge)),uz*.6);                                    // uzak yamaçlar kendi boyasını korur
 vec2 L2=vec2(-.79,.61);float h0=kab(p),hx=kab(p+L2*.9)-h0;float is=clamp(hx*5.5,-1.,1.);is=mix(is,floor(is*2.5+.5)/2.5,.55);c*=1.-.21*is*(1.-.5*uz); // ışık yumruların bir yüzünde
 float cz=abs(ns(vec2(p.x*.42+me*7.,p.y*1.25))-.5);c=mix(c,c*vec3(.66,.56,.48),smoothstep(.045,.0,cz)*smoothstep(.5,.62,fb(p*.11+77.))*.6);       // kırık fırça çizgileri: yarık, eski iz
 float yo=abs(p.y-14.*sin(p.x*.021+.6)-5.*sin(p.x*.057)+18.+2.*(fi-.5)),yl=smoothstep(3.2,1.6,yo);c=mix(c,mix(uSc[1]*1.06,uK[2],smoothstep(.5,.0,abs(yo-1.1))*.55),yl*.55);   // eski bir araba yolu
 if(uRon>.5){float z=(p.y+80.)/16.;int i=int(clamp(floor(z),0.,46.));float k=smoothstep(0.,1.,clamp(z-float(i),0.,1.)),rx=mix(uRv[i],uRv[i+1],k),sl=(uRv[i+1]-uRv[i])/16.,D=abs(p.x-rx)/sqrt(1.+sl*sl)+3.*(fi-.5);c=mix(c,uSc[2],smoothstep(40.,18.,D)*.7);c=mix(c,uK[2],smoothstep(17.,13.,D)*.8);c=mix(c,uK[1],smoothstep(12.,11.,D));}
  // ırmak: yeşil kıyı, çamurlu dudak, geçitte sığ kum
 if(uIr.z>.5){float d=abs(p.y-uIr.x-3.*sin(p.x*.035+1.))-uIr.y+3.*(fi-.5),g=0.;for(int i=0;i<4;i++)if(uIg[i].y>0.)g=max(g,1.-smoothstep(uIg[i].y-2.,uIg[i].y+4.,abs(p.x-uIg[i].x)));c=mix(c,uSc[2]*.92,smoothstep(20.,4.,d)*.75*(1.-g));c=mix(c,uSc[1],g*smoothstep(15.,2.,d)*.85);c=mix(c,uK[2],smoothstep(3.6,1.2,d)*(1.-.6*g));c=mix(c,mix(uK[1],uSc[1],g*.7),smoothstep(-1.,-3.,d));}
 // siper ve araba hattı: kazılmış, ezilmiş toprak
 for(int i=0;i<6;i++)if(uHl[i]!=0.){vec2 d=p-uHa[i].xy;float f=dot(d,uHa[i].zw),l=abs(d.x*uHa[i].w-d.y*uHa[i].z),n=3.*(fi-.5),L=abs(uHl[i]);bool ar=uHl[i]<0.;float k=smoothstep(L+2.,L-1.5,l+n)*(ar?smoothstep(4.,1.,abs(f)+n)*.6:smoothstep(-6.,-2.5,f+n)*smoothstep(8.5,5.,f+n));c=mix(c,uK[2]*(ar?1.:.80+.35*smoothstep(1.2,3.6,f)),k*.9);}
 if(abs(uSea)>.5){float z=p.y*sign(uSea)+6.*(me-.5);c=mix(c,uSc[1],smoothstep(74.,96.,z)*.9);c=mix(c,uK[2],smoothstep(97.,101.,z)*.55);c=mix(c,uK[1],smoothstep(106.,112.,p.y*sign(uSea)));}
 c*=1.+.20*(fi-.5)+.12*(ns(p*vec2(.9,2.6))-.5);
 o=vec4(clamp(c*1.4,0.,1.),1.);}`);
 gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,N,N);gl.disable(gl.DEPTH_TEST);gl.useProgram(P.p);gl.uniform3fv(P.u['uSc[0]'],SCM);gl.uniform3fv(P.u['uK[0]'],new Float32Array([inv(PM.g[3]),inv(PM.y[0]),inv(PM.y[1]),[0,0,0]].flat()));gl.uniform1fv(P.u['uRv[0]'],Float32Array.from({length:48},(_,i)=>rivX(i*16-80)));gl.uniform1f(P.u.uRon,RIV?1:0);gl.uniform1f(P.u.uSea,SEA?SEY:0);gl.uniform3f(P.u.uIr,IRM?IRM.z:0,IRM?IRM.en:0,IRM?1:0);if(IRM){const a=new Float32Array(8);IRM.g.forEach((g,i)=>a.set([g.x,g.L],i*2));gl.uniform2fv(P.u['uIg[0]'],a)}if(HAT.length){const a=new Float32Array(24),l=new Float32Array(6);HAT.forEach((h,i)=>{a.set([h.x,h.z,h.s,h.c],i*4);l[i]=h.araba?-h.L:h.L});gl.uniform4fv(P.u['uHa[0]'],a);gl.uniform1fv(P.u['uHl[0]'],l)}gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.MIRRORED_REPEAT);gl.deleteFramebuffer(f);gl.deleteProgram(P.p);return t}
// Koşanların ardında kalkan toz: yalnız görüntü, savaşın hesabına ve rastgele sayılarına dokunmaz
const TOZ=[];let tozT=0,tozR=7;const tr0=()=>(tozR=(tozR*16807)%2147483647)/2147483647,TOZC=inv(PM.toz);
function tozAdim(d){if(d>0)for(const m of S.men){if(!m.alive||m.gone||m.sp<1.6)continue;const u=m.u,at=mounted(u)||u.huge||u.solo;if(u.air>.2)continue;const hiz=at?(m.sp>4?2.6:.5):m.sp>2.9?.62:.06;if(TOZ.length<1100&&tr0()<hiz*d&&(m.x-cam.p[0])**2+(m.z-cam.p[2])**2<32000){const y=height(m.x,m.z);if(RIV&&Math.abs(m.x-rivX(m.z))<14||IRM&&Math.abs(m.z-irmZ(m.x))<IRM.en)continue;
  TOZ.push({x:m.x-Math.sin(m.yaw)*.5+tr0()*.5-.25,y:y+.12,z:m.z-Math.cos(m.yaw)*.5+tr0()*.5-.25,vx:.35+tr0()*.5-Math.sin(m.yaw)*.4,vz:tr0()*.5-.25-Math.cos(m.yaw)*.4,s:(at?.75:.42)*(.7+tr0()*.7),o:.9+tr0()*.9,t:0,k:tr0()})}}
 let w=0;for(const p of TOZ){p.t+=d;if(p.t<p.o)TOZ[w++]=p}TOZ.length=w}
function tozlar(al){const t=S.t+(al-1)*DT,d=Math.min(.1,Math.max(0,t-tozT));if(t<tozT)TOZ.length=0;tozT=t;tozAdim(d);
 for(const p of TOZ){const f=p.t/p.o,s=p.s*(.45+1.15*Math.sqrt(f)),a=.62*Math.min(1,f*9)*(1-f)*(1-f*.3);const X=p.x+p.vx*p.t,Z=p.z+p.vz*p.t,D=(X-cam.p[0])*cam.f[0]+(p.y-cam.p[1])*cam.f[1]+(Z-cam.p[2])*cam.f[2];if(D<2)continue;bill(X,p.y+s*.55+f*.35,Z,s,[TOZC[0],TOZC[1],TOZC[2],a],4+p.k*.9,s*.8)}}
if(TEST){G.tozAdim=tozAdim;G.bitS=bitS;G.TOZ=TOZ}
