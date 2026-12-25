// Sahne gölgelendiricileri
// Matrakami: düz boya, ince mürekkep. MT tanımlı derlemede kullanılır.
const MT_LIT=`void main(){vec3 d=vW-uEye;float l=length(d);vec3 n=normalize(vN);if(dot(n,d)>0.)n=-n;vec4 g4=texture(uGT,(vW.xz-vec2(-300.,-160.))/600.);vec3 g=g4.rgb/1.4;
 if(uSh>.5){o=vec4(fog(g*duz()*vec3(.74,.66,.66),d,l),1);return;}
 vec3 c=vC;if(vA.y>12.5&&vA.y<13.5)discard; // ağaçların yerine çizilmiş bitkiler gelir
 if(vA.y>11.5&&vA.y<12.5){if(vA.x>.05)discard;float yk=1.-smoothstep(12.,60.,l);
  c=g*(1.+yk*(.13*(ns(vW.xz*vec2(2.6,.9))-.5)+.15*(ns(vW.xz*vec2(7.,19.))-.5)));{ // yere saçılmış ufak taş ve kesek: dünyaya sabit, uzakta kendiliğinden söner
   float fv=length(fwidth(vW.xz));if(fv<.18)for(int i=0;i<2;i++){float G=i==0?1.9:4.3;vec2 P=vW.xz*G+float(i)*37.,ce=floor(P),r2=vec2(hs(ce+.5),hs(ce+17.5));float fw=fv*G,gor=1.-smoothstep(.10,.34,fw);float za=hs(ce+31.5);if(gor<=0.||za>.35)continue;float yo=smoothstep(.40,.66,ns(vW.xz*.23+float(i)*9.));if(za>.05+.30*yo)continue;
    vec2 q=fract(P)-.5-(r2-.5)*.5;float an=r2.x*6.28;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;float R=mix(.09,.21,r2.y),e=length(q*vec2(1.,1.45))-R,w=fw*.6+.004;vec2 qs=fract(P)-.5-(r2-.5)*.5;
    c=mix(c,c*vec3(.60,.52,.48),smoothstep(w,-w,length((qs-vec2(.05,-.05))*vec2(1.,1.2))-R*1.02)*gor*.8);vec3 ta=mix(g*1.12,vec3(.34,.275,.215),.35+r2.x*.6);ta*=mix(1.18,.70,smoothstep(-.06,.10,dot(qs,vec2(.8,-.6))));c=mix(c,ta,smoothstep(w,-w,e)*gor);c=mix(c,vec3(.09,.05,.035),smoothstep(.016+w,.016-w*.5,abs(e))*gor*.5*smoothstep(-.08,.08,dot(qs,vec2(.8,-.6))));}}
  o=vec4(fog(c*duz(),d,l),1);return;}
 if(vA.y>14.5&&vA.y<15.5){float q1=vW.z*.42+sin(vW.x*.16+uT*.35)*1.1+sin(vW.x*.05)*2.,w=fwidth(q1),k=abs(fract(q1)-.5);c=isi()*mix(vec3(.075,.17,.25),vec3(.42,.52,.55),smoothstep(.08+w,.08-w,k)*(1.-smoothstep(.2,.6,w))*.75);if(vA.x>.01)c=mix(c,g,.35*(vA.x-.02));o=vec4(fog(c,d,l),1);return;}
 bool du=false;
 if(vA.y>13.5&&vA.y<14.5){vec3 an=abs(n);if(max(an.x,max(an.y,an.z))>.995){du=true;c=mix(vec3(.42,.335,.235),c*1.3,.2);if(an.y<.5){ // kesme taş: dünyaya yapışık sıralar, uzakta söner
   vec2 q=vec2(an.x>.5?vW.z:vW.x,vW.y)*vec2(.62,1.55);vec2 w=fwidth(q);float si=floor(q.y);q.x+=.5*mod(si,2.);vec2 f=abs(fract(q)-.5);float gr=1.-smoothstep(.12,.42,max(w.x,w.y));c*=1.+.20*(hs(vec2(floor(q.x),si))-.5)*gr;c=mix(c,c*vec3(.50,.40,.36),max(smoothstep(.485-w.x,.485+w.x*.3,f.x),smoothstep(.475-w.y,.475+w.y*.3,f.y))*gr*.75);}}}
#ifdef KENT
 if(vA.y>13.5&&vA.y<14.5&&!du&&n.y>.12&&length(vW.xz-KENT)<52.)c=vec3(.10,.19,.27)*(1.+.25*step(.5,fract(vW.y*.9))); // kule külahları: kurşun
 if(vA.y>2.5&&vA.y<3.5&&n.y>.3&&n.y<.97){float r=vW.y*3.2,w=fwidth(r),gr=1.-smoothstep(.2,.6,w);c=mix(vec3(.36,.115,.065),vec3(.27,.085,.055),step(.5,fract(r))*gr+.5*(1.-gr));}   // kiremit
#endif
 float a=smoothstep(-.02,.06,dot(n,L));if(vA.y<11.5)c=c*1.25+.02;c*=isi();o=vec4(fog(c*mix(du?vec3(.80,.72,.74):vec3(.66,.58,.66),vec3(1.12),a),d,l),1);}`;
const MT_FIG=` {vec3 q=c;float lu=dot(q,vec3(.35,.5,.15));q=max(mix(vec3(lu),q,1.13),0.)*1.42+.012; // toprak ve kök boya: doygun, düz
  float t=dot(n,normalize(L+vec3(0.,.55,-.25)))*.5+.5,w=max(fwidth(t)*1.6,.03),a=smoothstep(.40-w,.40+w,t);
  q*=mix(vec3(.60,.50,.55),vec3(1.),a);                       // tek, keskin gölge
  q*=mix(vec3(.42,.34,.34),vec3(1.),smoothstep(.10,.34,vK));   // çukurlarda mürekkep
  if(me){float y=reflect(v,n).y,e=max(fwidth(y)*1.6,.05);q=mix(q,q*1.5+.05,smoothstep(.42-e,.42+e,y)*a);} // madende tek açık şerit
  if(uFar>.5)q*=mix(1.,.72,smoothstep(.55,.9,1.-max(dot(n,-v),0.)));
  q*=isi();if(isk>.0)q+=vec3(.09,.85,.7)*isk;if(m==35)q=vC*1.2;
  o=vec4(fog(q,d,l),1);return;}`;
const COMMON=`
uniform vec3 uSc[8];const vec3 L=${V3(L)};const vec3 SUN=${V3(SUN)};
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
#ifdef MT
vec3 fog(vec3 c,vec3 d,float l){return mix(uSc[3],c,mix(.62,1.,exp(-l*l*.000012)));}
vec3 duz(){return uSc[5]*.55+uSc[6]+.03;}
vec3 isi(){return uSc[5]/vec3(1.,.97,.92);}
#else
vec3 fog(vec3 c,vec3 d,float l){float s=max(dot(d,SUN)/length(d),0.);vec3 h=mix(uSc[3],uSc[4],pow(s,5.));return mix(h,c,exp(-l*l*.0000088));}
#endif
`;
// uSc: 0 zemin koyu, 1 zemin açık, 2 ot, 3 sis, 4 güneş yönünde sis, 5 ışık, 6 gölge ışığı, 7 ağaç
const FRAG_LIT=COMMON+`in vec3 vC,vN,vW;in vec2 vA;uniform vec3 uEye;uniform float uSh,uT;uniform sampler2D uGT;out vec4 o;
#ifdef MT
${MT_LIT}
#else
void main(){vec3 d=vW-uEye;float l=length(d);vec3 v=d/l,n=normalize(vN);if(dot(n,v)>0.)n=-n;
 vec3 c=vC;float ao=1.;
 if(vA.y>11.5&&vA.y<12.5){vec3 g=texture(uGT,(vW.xz-vec2(-300.,-160.))/600.).rgb/1.4;c=g*(.86+.28*ns(vW.xz*1.7)*(1.-smoothstep(30.,110.,l))+.14*smoothstep(30.,110.,l));if(vA.x>.05)c=mix(c*.8,uSc[2]*1.12,smoothstep(.9,2.,vA.x));}
 if(vA.y>12.5&&vA.y<13.5){c*=.62+.75*hs(floor(vW.xz*.16))+.25*ns(vW.xz*2.+vW.y);}
 if(vA.y>14.5&&vA.y<15.5){float w=ns(vec2(vW.x*.10,vW.z*.42)+uT*.25)*.5+ns(vec2(vW.x*.35,vW.z*1.3)-uT*.4)*.5,fr=pow(1.-clamp(-v.y,0.,1.),4.),su=max(dot(normalize(vec3(v.x,-v.y,v.z)),SUN),0.);vec3 rf=mix(uSc[3],uSc[4],pow(su,4.))*(.8+.3*w);c=mix(vec3(.05,.11,.13)+uSc[3]*.25,rf,.25+.7*fr);c+=uSc[4]*smoothstep(.62,.74,w)*(.12+pow(su,24.)*.9);if(vA.x>.01){float sg=(vA.x-.02)/.98;c=mix(c,vec3(.035,.17,.23)*(.7+.9*w)*(uSc[5]*.45+uSc[6]*1.1),.68);float k=ns(vW.xz*1.3+uT*vec2(1.1,.2)),t=ns(vW.xz*2.6);c=mix(c,texture(uGT,(vW.xz-vec2(-300.,-160.))/600.).rgb/1.4*(uSc[5]*.55+uSc[6])*(.6+.5*t),sg*.5);c+=(uSc[5]*.3+uSc[6]*.5)*smoothstep(.6,.8,k)*(.12+sg*.5);}o=vec4(fog(c,d,l*.8),1);return;}
 if(uSh>.5){o=vec4(fog((uSc[0]*.42),d,l),1);return;}
 float df=max(dot(n,L),0.);if(vA.y<11.5)df=(smoothstep(.05,.4,df)*.8);vec3 k=uSc[5]*df*.92+uSc[6]+vec3(.12)*n.y;
 float rim=pow(1.-max(dot(n,-v),0.),2.5)*max(dot(v,normalize(vec3(SUN.x,0,SUN.z))),0.);
 if(vA.y<11.5)ao=vA.y>8.5&&vA.y<9.5?1.:vA.x;
 vec3 q=c*k*ao;if(vA.y>7.5&&vA.y<8.5)q+=c*.12;if(vA.y<11.5)q+=vec3(1.,.72,.48)*uSc[5].r*rim*.34*ao;
 if(vA.y>8.5&&vA.y<9.5)q=c*2.6;
 o=vec4(fog(q,d,l),1);}
#endif
`;
const MEN_V=COMMON+`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aB;layout(location=3)in vec4 iA;layout(location=4)in vec4 iB;layout(location=5)in vec4 iC;layout(location=6)in vec4 aC;layout(location=7)in vec2 aW;
uniform mat4 uVP;uniform vec3 uEye;uniform float uT,uSh;uniform int uK;out vec3 vC,vN,vW;out vec2 vA;
uniform vec4 uH,uB1,uB2,uWg,uSt;uniform vec4 uFl;uniform vec3 uCo[4];
// uH: kalça, diz, kol boyu, el x | uB1: hayvan kalça, diz, zf, zr | uB2: boyun y z, kuyruk y z | uWg: kanat x y, binici boyu, solo | uSt: eyer y z, boy, iri
// uFl: binekli, hayvan gövdeli, iki ayaklı, deniz halkı
${BOS_BIL}vec3 p,n;
void rx(float y,float z,float a){float c=cos(a),s=sin(a);p.yz-=vec2(y,z);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c)+vec2(y,z);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rz(float x,float y,float a){float c=cos(a),s=sin(a);p.xy-=vec2(x,y);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c)+vec2(x,y);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void main(){p=aP;n=aN;int b=int(aB.x+.5),m=int(aB.y+.5);
 float ph=iB.x,sp=iB.y,act=iB.w,sd=iC.y,air=iC.w;${BOS_COZ}int ac=int(iB.z+.5);if(hno>=0){ac=hYay?2:0;act=0.;}bool mo=uFl.x>.5,bst=uFl.y>.5,bip=uFl.z>.5,mer=uFl.w>.5,solo=uWg.w>.5;
 float am=clamp(sp*.2,0.,.95)*(1.-clamp(air*1.5,0.,1.)),br=sin(uT*1.6+sd*40.)*.02,sw=uT*(4.+sd*3.)+sd*50.;
 float aL=.75,aR=.45,wR=.02,lean=mo?0.:sp*.035,lz=0.,tw=0.;
 if(!mo&&sp>.3){aR+=sin(ph)*am*.4;}
 if(uK==0){wR=.35;aR=.55+sin(ph)*am*.4;}
 if(uK==6){aL=.25-sin(ph)*am*.6;aR=.25+sin(ph)*am*.6;}
 if(uK==5){aR=2.35+.12*sin(uT*2.);wR=.25;aL=.9;}
 if(solo){ // lider vuruşu: act 1'den 0'a iner
  if(act>0.){float k=1.-act;aR=k<.3?mix(aR,2.9,k/.3):mix(2.9,.3,smoothstep(.3,.6,k));if(uK==1){aR=.9;lz=k<.3?-.3*k/.3:mix(-.3,.6,smoothstep(.3,.5,k))*(1.-smoothstep(.7,1.,k));wR=1.45;}else wR=k<.3?-.4:1.2;lean+=.25*sin(k*3.14);}else if(uK==1&&(ac==1||ac==3))wR=.9;}
 else{
 if(ac==3||ac==1){float a=clamp(act,0.,1.);if(uK==0){aR=mix(aR,1.5,a);wR=mix(wR,.5,a);}else if(uK==1||uK==4){aR=mix(aR,mo?.75:.85,a);wR=mix(wR,1.42+sd*.12,a);}else if(uK==6){aR=mix(aR,1.2,a);aL=mix(aL,1.2,a);}if(uK!=6)aL=mix(aL,1.15,a);lean+=.1*a;}
 if(ac==1&&uK!=2&&uK!=7){float s=sin(sw);if(uK==0||uK==5){aR=1.55+.95*s;wR=.75-1.05*s+.5;}else if(uK==6){aR=1.5+1.0*s;aL=1.5-1.0*s;}else{aR=.85+.35*s;lz=.28*s;}lean+=.1+.08*s;}}
 if(ac==4){aL=.5+sin(ph)*.6;aR=.5-sin(ph)*.6;wR=.9;lean+=.12;}
 ${BOS_OYNA('eski')}
 bool arch=uK==2;float el=.62;
 if(arch&&ac==2){float d=max(act,0.),up=act<0.?-act:smoothstep(0.,.3,act);aL=mix(.5,1.57+el,up);aR=mix(.5,1.45+el*.8,up);lean-=.12*up;tw=d;}
 if(uK==7){wR=.1;if(ac==2){float d=max(act,0.);aR=mix(.5,2.7,d);wR=d*sin(uT*14.)*2.;lean-=.1*d;}}
 float S0=1.46;vec2 hL=vec2(S0-uH.z*cos(aL),uH.z*sin(aL)),hR=vec2(S0-uH.z*cos(aR),uH.z*sin(aR)+lz);
 bool hide=false,hb=b>=10&&b<=20||b==26||b==27;
 if(hb){
  float at=0.;if(bst){if(solo)at=act>0.?sin((1.-act)*6.283)*.5*act*1.6:0.;else if(ac==1)at=.12+.16*sin(sw);}
  if(b==11)rx(uB2.x,uB2.y,((mo?sin(ph+.6)*am*.13:0.)+sin(uT*.7+sd*30.)*.05+am*.15+at*1.1)*aW.y);
  if(b>=17){int k=b-17;float o=bip?(k==2?0.:3.14):k<2?float(k)*.55:2.7+float(k-2)*.45;if(solo&&!bip)o=float(k)*1.571*2.;float s=sin(ph+o),c=cos(ph+o);float Z=k<2?uB1.z:uB1.w;
   float A=solo?.55:.85;rx(uB1.y,Z,max(0.,c)*am*(solo?.9:1.4)*aW.x+air*.7*aW.x);rx(uB1.x,Z,-s*am*A*aW.y+air*.35*aW.y);}
  if(b==16){float q=aW.y;rx(uB2.z,uB2.w,(.05+am*.35+sin(ph*.5+uT*2.)*.1)*q);p.x+=(sin(uT*1.5+sd*40.-q*2.5)*.22+sin(ph)*am*.1)*q*q*uB1.x;}
  if(b==26||b==27){float sg=b==26?1.:-1.,q=aW.y,f=sin(uT*(solo?6.5:9.)+sd*20.-q*.9);rz(sg*uWg.x,uWg.y,sg*(mix(mo?.75:.12,.25,min(air*2.,1.))+mix(.05*sin(uT*1.3+sd*9.),.75*f,min(air*2.,1.))+max(at,0.)*.5)*q);}
  if(!bst||b<17){if(bst&&b!=11||b==11)rx(uB1.x,0.,bst?at*.6:0.);}
  if(uK==8&&uB1.z==.5)p.xz+=vec2(sin(uT*1.1+p.y*1.3+sd*9.),cos(uT*.9+p.y*1.7))*.05*p.y; // kraken, lich
  rx(uB1.x,0.,-cos(ph)*am*(solo?.03:.09));p.y+=sin(ph+.8)*am*(solo?.05:.13);
 }else{
 if(b==7)rx(uH.y,0.,max(0.,cos(ph))*am*1.4*aW.x);if(b==8)rx(uH.y,0.,max(0.,-cos(ph))*am*1.4*aW.x);
 if(b==2||b==7)rx(uH.x,0.,(-sin(ph)*am*.8+(ac==1?-.3:0.))*aW.y);if(b==3||b==8)rx(uH.x,0.,(sin(ph)*am*.8+(ac==1?.3:0.))*aW.y);
 bool up=b==0||b==1||b==4||b==5||b==6||b==9||b>=22&&b<28;
 if(b==4)rx(S0,0.,-aL*aW.y);
 if(b==5){rx(S0,0.,-aR*aW.y);if(arch)p.z-=aW.y*tw*.42*clamp((S0-p.y)*2.+1.,0.,1.);else p.z+=lz*smoothstep(1.45,1.,aP.y);}
 if(b==6||b==9){if(b==6){float q=aP.x;float w=sin(q*4.5-uT*7.+sd*9.)*.16*q+sin(q*8.-uT*11.)*.05*q;p.z+=w;p.y-=q*.12+.05*sin(uT*3.+q*3.)*q;n=normalize(vec3(-cos(q*4.5-uT*7.+sd*9.)*.75,.1,1.));}
  rx(0.,0.,wR);p+=vec3(-uH.w,hR);}
 if(b==23){if(arch){rx(0.,0.,-(aL-1.57)*1.);}p+=vec3(arch?uH.w:uH.w*.7,hL);}
 if(b==24){p.z-=tw*.35;rx(0.,0.,-(aL-1.57));p+=vec3(uH.w,hL);hide=!(ac==2&&act>.05);}
 if(b==22){float q=1.5-aP.y;p.z-=q*.05;p.x*=1.+q*.35;rx(1.5,-.24,.12+min(sp,10.)*.085+.06*sin(uT*2.3));p.z+=sin(q*5.-uT*5.+aP.x*5.)*.09*q;n=normalize(vec3(.5*cos(aP.x*14.+uT*2.),.15,-1.));}
 if(b==1){rx(1.55,0.,(-lean*.7+br)*aW.y);if(hno>=0){float c=cos(kb.x*aW.y),s=sin(kb.x*aW.y);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}}
 if(b==25){rx(.97,-.14,((mo?1.2:.1)+am*.35+.08*sin(uT*1.9+sd*40.))*aW.y);p.x+=(sin(uT*1.7+sd*50.-aW.y*2.)*.1+sin(ph)*am*.12)*aW.y*aW.y;}
 if(b==28){float q=aW.y;p.x+=sin(uT*2.+ph*.5+sd*50.-q*4.)*(.05+.16*min(am*1.6,1.))*q;}
 if(up)rx(.95,0.,lean+br);
 if(up&&mo&&arch&&ac==2){float a=(iC.x>5.?0.:iC.x)*smoothstep(0.,.45,abs(act)),c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
 if(mer)p.x+=sin(uT*2.+ph*.5+sd*50.)*.05*min(am*1.6,1.);
 if(!mo&&!mer)p.y+=abs(sin(ph))*am*.09;
 if(mo){p*=uWg.z;p+=vec3(0.,uSt.xy);rx(uB1.x,0.,-cos(ph)*am*.09);p.y+=sin(ph+.8)*am*.13;}
 }
 float hgt=(mo||bst)?1.5:1.25,ly=p.y*(bst?.55:1.);
 if(iC.z>0.){float e=iC.z*iC.z;if(mo||bst){float a=1.45*e*(sd>.5?1.:-1.);rz(0.,0.,a);p.y+=.35*e*(bst?1.6:1.);}else{rx(0.,0.,(sd>.4?-1.5:1.5)*e);p.y+=.16*e;}}
 p*=uSt.z*(mo||bst?1.:.95+sd*.1);if(iC.x>5.){float q=iC.x-10.,rl=floor(q)/1000.*1.4-.7,pt=fract(q)*1.4-.7,y0=1.3*uSt.z*smoothstep(.1,.35,iC.w);mat2 A=mat2(cos(pt),sin(pt),-sin(pt),cos(pt)),B=mat2(cos(rl),-sin(rl),sin(rl),cos(rl));p.y-=y0;p.zy=A*p.zy;n.zy=A*n.zy;p.xy=B*p.xy;n.xy=B*n.xy;p.y+=y0;}
 float c=cos(iA.w),s=sin(iA.w);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);
 if(uSh>.5){float h=max(p.y,0.)+air*${7.5.toFixed(1)};p.xz-=L.xz/L.y*h*.75;p.y=.05-air*${7.5.toFixed(1)};}
 p+=iA.xyz;
 vec3 T=uCo[0],SF=uCo[0];
 vec3 k=vec3(.5);bool dr=aC.w>=0.;
 if(m==0)k=T*.75;else if(m==1)k=vec3(.74,.76,.8);else if(m==2)k=vec3(.75,.55,.42);else if(m==3)k=vec3(.42,.3,.18);else if(m==4)k=vec3(.2,.16,.13);
 else if(m==5)k=SF;else if(m==6)k=uCo[3];else if(m==8)k=SF;else if(m==9)k=vec3(1.,.42,.08);
 else if(m==10)k=mix(vec3(1.,.72,.25),uCo[3],.3);else if(m==11)k=vec3(.24,.19,.16);
 if(dr){k=pow(aC.rgb,vec3(1.12))*1.75;float lu=dot(k,vec3(.35,.5,.15));k=max(mix(vec3(lu),k,1.12),0.);k=mix(k,T*(.45+1.5*lu),aC.w);}
 float di=length(iA.xyz-uEye);{float g=dot(k,vec3(.3,.55,.15));k=mix(vec3(g)*vec3(1.05,1.,.93),k,(solo?.92:.68))*(solo?.95:.8);}
 if(!solo&&m<5)k=mix(k,SF*.95,((m==1?.22:0.)+(dr?.3+.2*aC.w:.38))*smoothstep(18.,75.,di));
 k*=(.8+.34*fract(sd*13.))*(1.+.18*smoothstep(22.,75.,di));if(iC.z>0.)k*=mix(1.,.45,min(iC.z,1.));
 if(uK==9){if(m==8)k=vec3(iB.x,iB.w,(iC.x>5.?0.:iC.x));else if(m==10)k=vec3(.61,.37,.13);else if(m==4)k=vec3(.11,.09,.075);else if(m==1)k=vec3(.34,.32,.29);else if(m==14){float n=hs(floor(vec2((aP.x+aP.z)*1.1+iA.x,aP.y*1.7)));k=vec3(.37,.31,.235)*(.68+.55*n);}}
 vC=k;vN=n;vW=p;vA=vec2(mix(.3,1.,smoothstep(.1,hgt,ly)),float(m));gl_Position=hide?vec4(2,2,2,1):uVP*vec4(p,1);}`;
//@men
const pMen=prog(MEN_V,FRAG_LIT);
// Atlı parçaları: AT_G at gövdesi ve binicinin kalçası, AT_Y yay kiriş ok dizgin, AT_B at ve binici bacakları
const AT_G=`
 int bk=int(uBk+.5);vec3 PB=vec3(0.,1.25,.5),PK=vec3(0.,1.9,1.04);vec2 AG=vec2(1.5,1.36);float BX=bk==2?.43:.335;if(bk==1){PK=vec3(0.,1.88,.98);AG=vec2(1.88,1.3);}if(bk==2){PB=vec3(0.,1.1,.45);PK=vec3(0.,1.02,.6);AG=vec2(.86,1.12);}
 float gs0=smoothstep(.2,1.2,sp),gal=smoothstep(3.4,6.5,sp),cy=ph/6.28319,sah=q3.z*(1.-dd),ge=gs0*(1.-dd);
 float du=mix(.55,.3,gal),W=5.+sp*.75,AA=min(.5*du*sp*6.28319/W,.62)*ge/S;
 float pit=(mix(.012*sin(ph*2.),.085*sin(ph-.6),gal)*ge)*(1.-sah)-sah*.62;vec3 pvt=mix(vec3(0.,1.1,0.),vec3(0.,.6,-.66),sah),boun=vec3(0.,(mix(.022*sin(ph*2.),.075*sin(ph+1.1),gal)*ge+br*.005-.015-.03*gal*ge),0.);
 mat3 Mb=rx(pit);
 #define ATB(q) (pvt+boun+Mb*((q)-pvt))
 pv=ATB(vec3(0.,1.535+.035*gal*ge,-.07));if(bk==5)pv=ATB(vec3(0.,1.4,.53));Mp=Mb;Mc=ry(q0.w)*rz(q3.y)*rx(q1.w+pit*.35+gal*ge*.18*(1.-A)+(ac==4?.35:0.)+br*.012);
 float bas=sah*.35+gal*ge*.3-.17*sin(ph-.2)*gal*ge+.07*sin(ph*2.+1.)*ge*(1.-gal)+(1.-ge)*(.1*sin(uT*.6+sd*50.)+.45*smoothstep(.75,.95,sin(uT*.21+sd*77.))*(ac==0&&hno<0?1.:0.))+dd*.3+hBa;if(bk==2)bas*=.35;if(bk==1)bas*=.7;
 mat3 Bs=ry(hBs)*rx(.12*sin(uT*1.1+sd*31.)*(1.-ge)-bas*.55+dd*.2);
 #define BOYUN(q,w) (PB+rx(bas*(w))*((q)-PB))
 #define BASP(q) ATB(BOYUN(PK+Bs*((q)-PK),1.))
`;
const AT_D=`if(b==27){vec3 bs=BASP(vec3(aP.x,AG)),hL=bel+Mc*(vec3(uR2.y*om,uR2.x-uR3.y,0.))+Mc*(q2.xyz*al),en=yay>.5?(ew0>.3?ATB(vec3(0.,1.58,.3)):hR):hL;float t=aW.y;p=mix(bs,en,t)+vec3(sign(aP.x)*.09*sin(t*3.14159),-.1*sin(t*3.14159),0.)+vec3(0.,aP.y-1.5,0.);n=normalize(vec3(sign(aP.x),.6,0.));if(dd>.3)hide=true;}
   else `;
const YAY_V=at=>`if(b>=23&&b<=25${at?'':'&&okc'}){vec3 sL=bel+Mc*(vec3(uR2.y*om,uR2.x-uR3.y,0.)),hL=sL+Mc*(q2.xyz*al);ik(sL,hL,uR2.z,uR2.w,Mc*vec3(.75,-.7,-.45));vec3 hr=hR;vec3 Z=normalize(mix(Mc*vec3(.35,-.35,1.),hL-hr,clamp(ew0*1.5,0.,1.))),Y=normalize(mix(Mc*vec3(.35,.8,-.45),vec3(0.,1.,0.)+Mc*vec3(-.15,0.,0.),ew0));Y=normalize(Y-Z*dot(Y,Z));mat3 R=mat3(cross(Y,Z),Y,Z);
    if(b==25){p=hr+Z*.02+R*p;n=R*n;if(okv<.5)hide=true;}else{vec3 o0=p;p=hL+R*p;n=R*n;if(b==24)p=mix(p,hr+R*vec3(o0.x,o0.y,0.),aW.y*cek);}if(yay<.5||dd>.5)hide=true;}
   else `;
// 36 balık kuyruğu (bacak yerine), 37 sürüngen kuyruğu
const KUY_V=`if(b==36||b==37){float w=clamp(aW.y,0.,1.),a=w*(.22*sin(uT*1.8+sd*25.-w*2.5)*(1.-am)+.55*sin(ph-w*2.6)*am);vec3 d=p-vec3(0.,hy,0.);float yk=b==36?smoothstep(.0,.55,w):0.;mat3 R=ry(a);p=vec3(pv.x*(1.-w),mix(pv.y,hy+(b==36?0.:-.05*w),yk),pv.z*(1.-w))+R*(Mp*d);if(b==36)p.y+=yk*.04*max(0.,sin(ph))*am;n=R*Mp*n;if(b==37&&dd<.01)p.y=max(p.y,.03);}
  if(b!=36&&b!=37){`;
const AT_B=`if(b>=40){
   if(b==40){p=ATB(p);n=Mb*n;}
   else if(b==41){float w=aW.y;w=w*w*(3.-2.*w);p=ATB(BOYUN(p,w));if(aX.y<.5&&int(aB.y+.5)==47&&aP.x>.05)p+=vec3(.02,.05,-.07)*(1.+sin(ph*1.+aP.y*9.))*gal*ge*(aP.x-.05)*8.;n=Mb*rx(bas*w)*n;}
   else if(b==42){p=BASP(p);n=Mb*rx(bas)*Bs*n;}
   else if(b==43&&(bk==1||bk==3)){float w=aW.y;vec3 p0=p,r=bk==1?vec3(0.,1.28,-.7):vec3(0.,1.1,-.5);mat3 R=ry(w*(.16*sin(uT*1.4+sd*20.-w*1.8)*(1.-ge)+(bk==1?.22:.5)*sin(ph*(bk==1?1.:.5)-w*2.6)*ge))*rx(bk==1?w*(.08*sin(uT*1.1+sd*9.)+.1*sin(ph*2.-w*2.)*ge-dd*.5):0.);vec3 a=ATB(r+R*(p-r));p=bk==1?a:mix(a,r+R*(p0-r)+vec3(0.,.12*gal*ge*sin(ph-w*2.)*w,0.),smoothstep(0.,.7,w));n=(bk==1?Mb:mat3(1.))*R*n;}
   else if(b==44){float sg=sign(p.x),w=aW.y,o=max(smoothstep(.05,1.,iC.w),gal*ge*.75)*(1.-dd);vec3 r=vec3(sg*.2,1.42,-.28),d=p-r;float fl=(.22+.55*sin(uT*6.5+sd*20.-w*1.3))*o+.12*(1.-o);mat3 R=ry(sg*(1.42*(1.-o)))*rz(sg*fl)*rx(-1.25*(1.-o));d*=mix(.68,1.,o);p=ATB(r+vec3(sg*.13*(1.-o),.05*(1.-o),0.)+R*d);n=Mb*R*n;}
   else if(b==43){float w=aW.y;vec3 r=vec3(0.,1.36,-.88);mat3 R=rx(w*(.12*ge+.95*gal*ge+.12*sin(ph-w*2.)*ge))*rz(w*(.16*sin(uT*1.6+sd*20.+w*1.5)*(1.-ge*.6)+.12*sin(ph*.5-w*2.)*ge));p=ATB(r+R*(p-r));n=Mb*R*n;}
   else{int li=(b-50)/3,j=(b-50)-li*3;bool on=li<2;float sg=(li==0||li==2)?1.:-1.,x=sg*(bk==1||bk==2?.2:.145);
    float of=on?mix(sg>0.?0.:.5,sg>0.?.38:.52,gal):mix(sg>0.?.5:0.,sg>0.?.0:.13,gal);
    vec3 T0=vec3(x,1.02,on?.462:-.5),K0=on?vec3(x,.5,.462):vec3(x,.58,-.765),F0=vec3(x,.14,on?.458:-.69);if(bk==1){T0=vec3(x,1.12,-.12);K0=vec3(x,.74,.2);F0=vec3(x,.14,-.1);of=sg>0.?0.:.5;}if(bk==2){T0=vec3(x,on?.86:.9,on?.42:-.5);K0=vec3(x,on?.48:.56,on?.45:-.625);F0=vec3(x,.14,on?.42:-.6);}
    float f=fract(cy-of),st=f<du?1.:0.,t=f<du?f/du:(f-du)/(1.-du);float zz=st>.5?mix(1.,-1.,t):mix(-1.,1.,t*t*(3.-2.*t)),ly2=st>.5?0.:sin(t*3.14159)*mix(.13,on?.34:.24,gal)*ge;
    vec3 F=F0+vec3(-sg*.03*ge,ly2,zz*AA+(on?.05:.1)*gal*ge);float hp=st>.5?smoothstep(.75,1.,t)*.45:mix(.45,-.25,smoothstep(.55,1.,t))+sin(t*3.14159)*1.0;hp*=ge;
    if(on&&sg>0.&&hEs>0.){float a=hu*30.;F+=hEs*vec3(0.,.04+.2*max(0.,sin(a)),.1+.26*cos(a));}
    if(on&&sah>.01){F=mix(F,ATB(vec3(x,.62+.12*sin(uT*7.+sg),.72+.1*sin(uT*6.+sg*2.))),sah);hp=mix(hp,1.2,sah);}
    if(dd>0.)F=mix(F,F0+vec3(0.,.1*s1,(on?.35:.2)*(s2-.2)),dd);
    vec3 T1=ATB(T0),K=ik(T1,F,length(K0-T0),length(F0-K0),vec3(0.,0.,on||bk==1?1.:-1.)),XX=vec3(1.,0.,0.);
    if(bk==1&&on){vec3 r=vec3(sg*.17,1.2,.5);mat3 R=rx(.25*sin(ph*2.+sg)*ge+.12*sin(uT*1.7+sd*30.+sg));p=ATB(r+R*(p-r));n=Mb*R*n;}
    else if(j==0){mat3 R=seg(K-T1,XX)*transpose(seg(K0-T0,XX));p=T1+R*(p-T0);n=R*n;}
    else if(j==1){mat3 R=seg(F-K,XX)*transpose(seg(F0-K0,XX));p=K+R*(p-K0);n=R*n;}
    else{mat3 R=rx(hp);p=F+R*(p-F0);n=R*n;}}
  }else if(b==32){p=pv+Mp*(p-vec3(0.,hy,0.));n=Mp*n;}
  else{bool lf=b==2||b==7||b==34;float sg=lf?1.:-1.;vec3 h0=pv+Mp*vec3(sg*(uR1.y+.02),-.02,0.),an=ATB(vec3(sg*BX,.77+uR3.x+.02,.13)),kn=ik(h0,an,uR1.z,uR1.w,vec3(sg*.75,.35,1.)),X=normalize(cross(kn-h0,an-kn));if(dot(X,vec3(1,0,0))<0.)X=-X;
   if(b==2||b==3){mat3 R=seg(kn-h0,X);p=h0+R*(p-vec3(sg*uR1.y,hy,0.));n=R*n;}
   else if(b==7||b==8){mat3 R=seg(an-kn,X);p=kn+R*(p-vec3(sg*uR1.y,hy-uR1.z,0.));n=R*n;}
   else{mat3 R=Mb*ry(sg*.25)*rx(-.12);p=an+R*(p-vec3(sg*uR1.y,uR3.x,0.));n=R*n;}}
 }if(false){`;
const FIG_BAS=`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aB;layout(location=3)in vec4 iA;layout(location=4)in vec4 iB;layout(location=5)in vec4 iC;layout(location=6)in vec4 aC;layout(location=7)in vec2 aW;layout(location=8)in vec2 aX;layout(location=9)in vec3 aO;
uniform mat4 uVP;uniform vec3 uEye;uniform float uT,uSh,uGa,uPx;uniform vec4 uSt,uR1,uR2,uR3;uniform vec4 uPz[80];uniform vec4 uAt;uniform vec3 uCo[4];uniform float uBk,uKd;
out vec3 vC,vN,vW,vM;out vec2 vA;out float vK;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
// a'dan t'ye iki kemik; k: eklemin büküldüğü yön
vec3 ik(vec3 a,inout vec3 t,float l1,float l2,vec3 k){vec3 d=t-a;float l=clamp(length(d),abs(l1-l2)+.02,(l1+l2)*.992);d=normalize(d);t=a+d*l;float x=(l1*l1-l2*l2+l*l)/(2.*l),h=sqrt(max(l1*l1-x*x,0.));k=normalize(k-d*dot(k,d));return a+d*x+k*h;}
mat3 seg(vec3 d,vec3 x){vec3 y=-normalize(d);x=normalize(x-y*dot(x,y));return mat3(x,y,cross(x,y));}
`;
// Canavar iskeleti: uRg 0 tip,saldırı sayısı,kuyruk salınımı,kanat kapalılığı | 1 boyun kökü, baş kökü (y,z) | 2 çene, kuyruk kökü | 3 kanat kökü, yan baş x | 4-5 ön bacak | 6-7 arka bacak | 8 bilek, yan boyun x
const CAN_V=hull=>COMMON+FIG_BAS+`uniform vec4 uRg[10];${BOS_BIL}float kwu,khi,kge,kcy,kAA,kdd;int kk;
vec3 kol(float s,int i,float sd){float th=(float(i)+.5)*.785398,w=smoothstep(.05,.6,s);vec3 d=vec3(sin(th),0.,cos(th));float u=clamp((s-.7)/.3,0.,1.),r=.22+.98*sin(min(s/.68,1.)*1.45)+.16*sin(u*3.6)*(1.-.4*u),h=.13+1.0*(1.-smoothstep(.1,.66,s))+.12*sin(min(s/.42,1.)*3.14159)+.42*u*u*(1.-.25*u);
 float ds=fract(float(i)*.618+sd);h+=.05*u*sin(uT*1.6+ds*20.);r+=.05*u*sin(uT*1.1+ds*31.);
 float f=fract(kcy-(i%2==0?0.:.5)-float(i)*.06),st=f<.6?1.:0.,t=f<.6?f/.6:(f-.6)/.4,zz=st>.5?mix(1.,-1.,t):mix(-1.,1.,t*t*(3.-2.*t));vec3 c=d*r+vec3(0.,h,.05);c.z+=zz*kAA*w;c.y+=(1.-st)*sin(t*3.14159)*.3*w*kge;
 bool on=i==0||i==7,v=on&&(kk==0||kk==3||(kk==1&&i==0)||(kk==2&&i==7));if(v){c.y+=w*kwu*(1.5-.5*u);c-=d*w*kwu*.35;c+=vec3(0.,0.,1.)*w*khi*.75+vec3(d.x*-.35,0.,0.)*w*khi;c.y+=w*khi*.05;}
 if(kdd>0.){c=mix(c,d*(.3+1.25*s)+vec3(0.,.1+.5*(1.-smoothstep(0.,.4,s)),0.),kdd);}return c;}
void kemik(int b,out vec3 p,out vec3 n){int m=int(aB.y+.5);p=aP;n=${hull?'aO':'aN'};float ph=iB.x,sp=iB.y,sd=iC.y,e=iC.z,s1=fract(sd*7.31+.13),s2=fract(sd*17.7+.4);${BOS_COZ}int ac=hno>=0?0:int(iB.z+.5),tip=int(uRg[0].x+.5);
 float S=uSt.z,dd=clamp(e*1.6,0.,1.),hv=smoothstep(.05,.9,iC.w)*(1.-dd),ge=smoothstep(.2,1.2,sp)*(1.-dd)*(1.-hv),gal=smoothstep(3.2,6.5,sp),cy=ph/6.28319,br=sin(uT*(1.2+s1*.3)+sd*40.);
 float du=mix(.58,.36,gal),W=1.5+sp*.75,AA=min(.5*du*sp*6.28319/W/S,.62)*ge;
 // saldırılar: 0 ısırma, 1 sol pençe, 2 sağ pençe, 3 şahlanıp çökme
 float u=0.,wu=0.,hi=0.;int k=9;if(ac==1){float T0=2.15*(.9+.2*s1),c=uT/T0+s2*7.,N=floor(c);u=c-N;k=int(min(hs(vec2(N*.37+sd*91.,sd*53.+N))*uRg[0].y,uRg[0].y-.01));if(uAt.z>.5){k=int(uAt.z+.5)-1;u=sd;}float a=smoothstep(0.,1.,iB.w);wu=smoothstep(0.,.33,u)*(1.-smoothstep(.36,.46,u))*a;hi=smoothstep(.36,.46,u)*(1.-smoothstep(.6,.95,u))*a;}
 float wo=ac==1?smoothstep(0.,1.,iB.w):0.;float is=k==0?1.:0.,sl=k==1?1.:0.,sr=k==2?1.:0.,cok=k==3?1.:0.,kac=ac==4?1.:0.;
 ${BOS_OYNA('canavar')}
 kwu=max(wu,cKol);khi=hi;kge=ge;kcy=cy;kAA=AA;kdd=dd;kk=cKol>0.?0:k;
 vec2 yB=uRg[1].xy,yK=uRg[1].zw,yC=uRg[2].xy,yQ=uRg[2].zw;
 float sah=max(cok*wu,cSah),pit=(mix(.015*sin(ph*2.),.09*sin(ph-.6),gal)*ge)*(1.-sah)-sah*.6+cok*hi*.1-is*wu*.07+is*hi*.09+cGer*.17,yb=(sl-sr)*(.28*wu-.38*hi)+cSil*.16;
 vec3 pvt=mix(vec3(0.,1.,0.),vec3(0.,.55,uRg[6].y),clamp(sah+cok*hi,0.,1.)),boun=vec3(0.,(mix(.02*sin(ph*2.),.08*sin(ph+1.1),gal)*ge+br*.008-.012-.05*(wu+hi)*(1.-cok))*(1.-dd)+hv*.12*sin(uT*5.+sd*20.),(-.16*wu+.34*hi)*(is+.5*cok+.5*(sl+sr))+.1*cGer);boun.y-=.1*cGer;
 if(tip==1){pit=-sah*.35+cok*hi*.35-is*wu*.2+is*hi*.45+hv*.42+.06*sin(ph*2.)*ge+.12*gal*ge;boun.y+=sah*.55;yb*=.5;}if(tip==2){pit=.05*sin(uT*.9+sd*20.)+.14*hi-.12*wu;boun.y=.04*br+.05*sin(ph*2.)*ge-.35*dd;boun.z*=.5;}
 mat3 Mb=ry(yb)*rx(pit)*rz(cSil*.13);
 #define ATB(q) (pvt+boun+Mb*((q)-pvt))
 int hb=-1,hd=0;if(b==41||b==42||b==45)hb=b==45?2:b-41;else if(b>=62&&b<=67){hd=b<65?1:2;hb=b<65?b-62:b-65;}
 if(hb>=0){float o=float(hd),sg=hd==1?1.:hd==2?-1.:0.,x0=sg*uRg[8].w,x1=sg*uRg[3].w,u2=clamp(u-o*.05,0.,1.),w2=smoothstep(0.,.33,u2)*(1.-smoothstep(.36,.46,u2))*wo,h2=smoothstep(.36,.46,u2)*(1.-smoothstep(.6,.95,u2))*wo;
  float bak=(.42*sin(uT*(.45+.07*o)+sd*50.+o*2.3)*smoothstep(-.2,.6,sin(uT*.23+o*1.9+sd*9.)))*(1.-max(w2,h2))*(1.-.6*ge)*(1.-dd)*(hno<0?1.:.3)+kb.x,eg=(.07*sin(uT*(.8+.1*o)+o*1.7+sd*31.))*(1.-ge)-.1*sin(ph-.2)*gal*ge+is*(-.42*w2+.5*h2)+cok*(-.3*w2+.5*h2)+(sl+sr)*(.12*h2)+kac*.25+dd*.5+hv*.15+kb.y;
  float ag=.05+.04*sin(uT*2.3+o*2.+sd*7.)*(1.-dd)+is*.62*smoothstep(.08,.33,u2)*(1.-smoothstep(.43,.49,u2))*wo+cok*.5*w2+dd*.3+cAg;
  vec3 PB=vec3(x0,yB),PK=vec3(x1,yK),PC=vec3(x1,yC);float w=hb==0?aW.y:1.;w=w*w*(3.-2.*w);mat3 Rn=ry(bak*.5*w)*rx(eg*w);
  if(hb==2){mat3 J=rx(ag);p=PC+J*(p-PC);n=J*n;}if(hb>0){mat3 H=ry(bak*.7)*rx(-eg*.55+.05*sin(uT*.7+o*3.)+dd*.2)*rz(.12*sin(uT*.37+o*2.2+sd*5.)*(1.-ge)*(1.-dd));p=PK+H*(p-PK);n=H*n;}
  p=PB+Rn*(p-PB);n=Rn*n;p=ATB(p);n=Mb*n;}
 else if(b==40){if(tip==2)p.xz*=1.+.07*cGer+.018*sin(uT*1.4+sd*9.+p.z*3.);p=ATB(p);n=Mb*n;}
 else if(b==43){float w=aW.y;vec3 r=vec3(0.,yQ);float am=uRg[0].z;mat3 R=ry(w*am*(sin(uT*1.3+sd*20.-w*2.2)*(1.-ge*.5)+sin(ph-w*2.4)*ge*.8)+w*(sl-sr)*(hi-wu)*.7)*rx(w*(.07*sin(uT*.9+sd*7.-w*2.)+.28*gal*ge+hv*.25-sah*.5-dd*.15));p=ATB(r+R*(p-r));n=Mb*R*n;if(dd<.01&&hv<.01)p.y=max(p.y,.05);}
 else if(b==44){float sg=sign(p.x);vec3 r=uRg[3].xyz,d=vec3(abs(p.x)-r.x,p.yz-r.yz),B=uRg[8].xyz;n.x*=sg;float ak=max(max(hv,.85*cKan),max(.55*wu,.3*hi)*(1.-dd)),f=uRg[0].w*(1.-ak)+.35*dd;f+=.03*sin(uT*1.1+sd*20.)*(1.-ak);
  float fl=hv*(.12+.62*sin(uT*5.+sd*20.))+(1.-hv)*(.25*wu-.2*hi+cKan*.34*sin(hu*30.)),fk=hv*.45*sin(uT*5.+sd*20.-1.1);mat3 Ri=rz(f*1.12)*rx(-f*.9),Rh=rz(fk)*rx(-f*uRg[9].x)*ry(f*1.3)*rx(-f*1.35);float w=smoothstep(B.x*.93,B.x*1.02,d.x);vec3 q=mix(Ri*d,Ri*B+Rh*(d-B),w),nn=mix(Ri*n,Rh*n,w);mat3 F=rz(fl)*ry(f*.12);q=F*q;nn=F*nn;p=ATB(vec3(sg*(r.x+q.x),r.yz+q.yz));n=Mb*vec3(sg*nn.x,nn.yz);}
 else if(b>=70){int i=b-70;float s=aP.y,th=(float(i)+.5)*.785398;vec3 d=vec3(sin(th),0.,cos(th)),X=vec3(d.z,0.,-d.x),C=kol(s,i,sd),T=normalize(kol(min(s+.02,1.),i,sd)-kol(max(s-.02,0.),i,sd)),Z=normalize(cross(X,T));X=normalize(cross(T,Z));p=C+X*aP.x+Z*aP.z;p.y=max(p.y,.02);n=normalize(X*n.x+T*n.y*.3+Z*n.z);}
 else{int li=(b-50)/3,j=(b-50)-li*3;bool on=li<2;float sg=(li==0||li==2)?1.:-1.;vec4 g0=on?uRg[4]:uRg[6],g1=on?uRg[5]:uRg[7];float x=sg*g1.z;
  float of=tip==1?(sg>0.?0.:.5):on?mix(sg>0.?0.:.5,sg>0.?.42:.52,gal):mix(sg>0.?.5:0.,sg>0.?.0:.1,gal);
  vec3 T0=vec3(x,g0.xy),K0=vec3(x,g0.zw),F0=vec3(x,g1.xy);float f=fract(cy-of),st=f<du?1.:0.,t=f<du?f/du:(f-du)/(1.-du),zz=st>.5?mix(1.,-1.,t):mix(-1.,1.,t*t*(3.-2.*t)),ly=st>.5?0.:sin(t*3.14159)*mix(.16,.3,gal)*ge;
  vec3 F=F0+vec3(-sg*.02*ge,ly,zz*AA);float hp=(st>.5?smoothstep(.75,1.,t)*.45:mix(.45,-.2,smoothstep(.55,1.,t))+sin(t*3.14159)*.7)*ge;
  if(on&&sg>0.&&cEs>0.){float a=hu*28.;F+=cEs*g0.x*vec3(0.,.04+.2*max(0.,sin(a)),.08+.26*cos(a));}
  if(on){float v=sg>0.?sl:sr;F+=v*(wu*vec3(sg*.3,g0.x*.75,.12)+hi*vec3(-sg*.42,g0.x*.32,g0.x*.62));hp+=v*(.5*wu-.5*hi);if(sah>.01){F=mix(F,ATB(vec3(x*1.1,g0.x*(tip==1?.4:.55)+.08*sin(uT*8.+sg),g0.y+g0.x*.42)),sah);hp=mix(hp,.7,sah);}F.z+=cok*hi*.28;}
  if(hv>.01){F=mix(F,ATB(tip==1?vec3(x,g0.x*.52,g0.y-.38):vec3(x,g0.x*.52+.04*sin(uT*5.+sg+sd*20.),g0.y-g0.x*.42)),hv);hp=mix(hp,1.1,hv);}
  if(dd>0.)F=mix(F,F0+vec3(0.,.12*s1,(on?.3:.2)*(s2-.2)),dd);
  vec3 T1=ATB(T0),K=ik(T1,F,length(K0-T0),length(F0-K0),vec3(sg*.12,0.,g1.w)),XX=vec3(1.,0.,0.);
  if(j==0){mat3 R=seg(K-T1,XX)*transpose(seg(K0-T0,XX));p=T1+R*(p-T0);n=R*n;}else if(j==1){mat3 R=seg(F-K,XX)*transpose(seg(F0-K0,XX));p=K+R*(p-K0);n=R*n;}else{mat3 R=ry(yb*.5)*rx(hp);p=F+R*(p-F0);n=R*n;}}
 }
// yumuşak birleşen köşe: ikinci kemik ve payı aX.y içinde (kemik + pay)
void main(){vec3 p,n;int m=int(aB.y+.5);float ph=iB.x,sp=iB.y,sd=iC.y,e=iC.z,s1=fract(sd*7.31+.13),S=uSt.z;int tip=int(uRg[0].x+.5);kemik(int(aB.x+.5),p,n);if(aX.y>40.005){vec3 p2,n2;float w=fract(aX.y);kemik(int(aX.y),p2,n2);p=mix(p,p2,w);n=normalize(mix(n,n2,w));}
 float ly=p.y;if(e>0.&&tip!=2){float g=e*e,sg=sd>.5?1.:-1.;mat3 R=rz(sg*1.4*g);p=R*p;n=R*n;p.y+=.32*g;}
 p*=S;if(iC.x>5.){float q=iC.x-10.,rl=floor(q)/1000.*1.4-.7,pt=fract(q)*1.4-.7,y0=1.3*uSt.z*smoothstep(.1,.35,iC.w);mat2 A=mat2(cos(pt),sin(pt),-sin(pt),cos(pt)),B=mat2(cos(rl),-sin(rl),sin(rl),cos(rl));p.y-=y0;p.zy=A*p.zy;n.zy=A*n.zy;p.xy=B*p.xy;n.xy=B*n.xy;p.y+=y0;} mat3 Y=ry(iA.w);p=Y*p;n=Y*n;if(uSh>.5){float H=iC.w*7.5,h=max(p.y,0.)+H;p.xz-=L.xz/L.y*h*.75;p.y=.05-H;}p+=iA.xyz;
 ${hull?'float dw=(uVP*vec4(p,1)).w;p+=normalize(n)*min(uPx*dw*1.0,.03);':''}
 int tc=int(aC.w+.5)-11;vec3 c=tc<0?aC.rgb:uCo[min(tc,3)]*aC.rgb;c*=mix(.92,1.08,s1);if(e>0.)c*=mix(1.,.5,min(e,1.));vM=aP;vK=aX.x*mix(.5,1.,smoothstep(-.05,.5,ly));
 vC=m==58?aC.rgb:c;vN=n;vW=p;vA=vec2(max(0.,1.-ly*1.6),float(m));gl_Position=uVP*vec4(p,1);}`;
// Figür iskeleti: iki parçalı kol ve bacak, bel, etek. Ayaklar yere basar (ters kinematik), saldırılar pozlar.js'ten gelir.
const FIG_V=(hull,at)=>COMMON+(at?DON_GL():'')+`
${FIG_BAS}${BOS_BIL}vec3 SAC(float a){return a<.24?vec3(.018,.013,.012):a<.46?vec3(.045,.026,.016):a<.64?vec3(.095,.045,.022):a<.76?vec3(.17,.05,.02):a<.88?vec3(.27,.17,.075):vec3(.2,.19,.18);}void main(){float ew0=0.;int b=int(aB.x+.5),m=int(aB.y+.5);vec3 p=aP,n=${hull?'aO':'aN'};bool hide=false;
 // kadın mı, ne kadar enli: her askerin kendi sayısından
 float kz=fract(iC.y*41.7+.23);bool kdn=uKd>0.?kz<uKd:uKd<0.?kz>=-uKd:false;float kf=uKd>0.&&kdn?1.:uKd<0.&&!kdn?-.9:0.,en=uKd==0.?1.:(1.-.14*kf)*mix(.93,1.1,fract(iC.y*11.9+.6)),om=uKd==0.?1.:1.-.09*kf;
 if(uKd!=0.){if(b==0){float bl=exp(-pow((p.y-1.17)/.1,2.));if(p.z>0.)p.z+=kf*.026*exp(-pow((p.y-1.365)/.055,2.)-pow((abs(p.x)-.45*uR2.y)/(.28*uR2.y),2.));p.x*=en*(1.-.09*kf*bl);p.z*=mix(1.,en,.7);}
  else if(b==4||b==5){float c=b==4?uR2.y:-uR2.y;p.x=c+(p.x-c)*en;p.z*=en;}else if(b==30||b==31)p.xz*=en;
  else if(b==2||b==3||b==7||b==8){float c=p.x>0.?uR1.y:-uR1.y;p.x=c+(p.x-c)*mix(1.,en,.8);p.z*=mix(1.,en,.8);}else if(b==32||b==33)p.xz*=mix(1.,en,.6);
  if(b==1){if(kdn&&(m==41||m==44||m==45))m=49;else if(!kdn&&m==49)m=44;else if(aX.y<.5&&(m==41||m==44)){float y3=fract(iC.y*23.1+.17);m=y3<.5?m:y3<.75?85-m:45;}}}
 // bu askerde olmayan parça (öteki saç, sakal, takı) burada biter
 {float sd=iC.y,cs=floor(aX.y/100.+.001),va=aX.y-cs*100.,g=floor(va/10.+.01);if(cs>.5&&(cs<1.5)==kdn||va>.5&&abs(floor(fract(sd*(5.3+g*2.7)+g*.37)*3.)+1.-va+g*10.)>.5){vC=vN=vW=vM=vec3(0.);vA=vec2(0.);vK=0.;gl_Position=vec4(2,2,2,1);return;}}
 ${BOS_COZ}vec4 jB=iB;if(hno>=0)jB.zw=vec2(hYay?2.:0.,0.);
#define iB jB
 float ph=iB.x,sp=iB.y,sd=iC.y,e=iC.z,s1=fract(sd*7.31+.13),s2=fract(sd*17.7+.4);int ac=int(iB.z+.5);
 float am=${at?'0.':'clamp(sp*.8,0.,1.)'},run=${at?'0.':'smoothstep(2.6,4.6,sp)'},A=(ac==3||ac==1${at?'||ac==2':''})?smoothstep(0.,1.,clamp(iB.w,0.,1.)):0.;bool okc=uAt.w>1.5,flg=!okc&&uAt.w>.5;
 // saldırı seçimi: her askerin kendi temposu ve sırası
 float tik=0.;vec4 q0,q1,q2,q3;vec3 E=vec3(0.,-.25,1.);float ew=0.;
 #define PZ(i,j) uPz[(i)*4+(j)]
 q0=mix(PZ(0,0),PZ(1,0),A);q1=mix(PZ(0,1),PZ(1,1),A);q2=mix(PZ(0,2),PZ(1,2),A);q3=mix(PZ(0,3),PZ(1,3),A);
 float br=sin(uT*(1.3+s1*.5)+sd*40.);
 float yay=${at?'flg||ac==1||ac==3?0.:ac==2?1.:step(.5,fract(sd*5.7+.2))':'okc?1.:0.'},cek=0.,okv=0.;
 if(ac==2&&!flg&&uAt.z<.5){ // yay: iB.w 0..1 gerer, eksi değer bırakış
  int k=${at?'hs(vec2(floor(uT*.12+sd*9.),sd))<.5?14:17':'2'};float g=iB.w>0.?smoothstep(0.,.55,iB.w):0.,bi=iB.w<0.?clamp(-iB.w*1.4,0.,1.):0.;cek=iB.w>0.?smoothstep(.2,.95,iB.w):0.;okv=step(.12,iB.w);
  ew0=max(g,smoothstep(0.,.5,bi));q0=mix(q0,mix(PZ(k,0),PZ(k+2,0),step(.001,bi)),ew0);q0.xyz+=vec3(.55,-.05,.6)*(1.-cek)*g*(1.-step(.001,bi))*.8;q1=mix(q1,PZ(k,1),ew0);q2=mix(q2,mix(PZ(k,2),PZ(k+2,2),step(.001,bi)),ew0);q3=mix(q3,PZ(k,3),ew0);}
 if(ac==1&&!flg){float T0=uAt.y*(.82+.42*s1),c=uT/T0+s2*7.,N=floor(c),u=c-N;
  ${at?'float hk=hs(vec2(N*.37+sd*91.,sd*53.+N));int k=2+3*int(min(hk*4.,3.99));':'float o0=okc?1.:0.;int k=2+3*int(o0+min(hs(vec2(N*.37+sd*91.,sd*53.+N))*(uAt.x-o0),uAt.x-o0-.01));'}
  if(uAt.z>.5){k=2+3*(int(uAt.z+.5)-1);u=sd;}
  int i0,i1;float s;float a1=.34,a2=.47,a3=.6,a4=.88;
  if(u<a1){i0=1;i1=k;s=u/a1;s=s*s*(3.-2.*s);}else if(u<a2){i0=k;i1=k+1;s=(u-a1)/(a2-a1);s*=s;}else if(u<a3){i0=k+1;i1=k+2;s=(u-a2)/(a3-a2);s=1.-(1.-s)*(1.-s);}else{i0=k+2;i1=1;s=clamp((u-a3)/(a4-a3),0.,1.);s=s*s*(3.-2.*s);}
  q0=mix(q0,mix(PZ(i0,0),PZ(i1,0),s),A);q1=mix(q1,mix(PZ(i0,1),PZ(i1,1),s),A);q2=mix(q2,mix(PZ(i0,2),PZ(i1,2),s),A);q3=mix(q3,mix(PZ(i0,3),PZ(i1,3),s),A);
  if(u>a2)tik=.16*sin((u-a2)*26.)*exp(-(u-a2)*9.)*A;ew=smoothstep(.05,a1,u)*(1.-smoothstep(a3,a4,u))*A;E=mix(E,normalize(PZ(k+2,1).xyz-PZ(k,1).xyz+vec3(0.,-.15,.05)),ew);}
${at?' if(ac==2&&!flg)q0.w+=clamp((iC.x>5.?0.:iC.x),-2.6,2.6)*smoothstep(0.,.45,abs(iB.w));':''}
 if(flg){q0=vec4(-.12,-.42,.55,0.);q1=vec4(.0,1.,.06,.04+.1*A);q2.xyz=mix(vec3(.1,-.85,.3),q2.xyz,.3);q3=vec4(0.);E=vec3(0,0,1);}
${at?` if(yay>.5&&ac!=2){q0=vec4(.3,-.55,.62,-.05);q1=vec4(0.,1.,.2,.05);q2.xyz=vec3(.25,-.62,.5);}`:''}
 // kişisel duruş farkı
 q0.xyz+=vec3(s1-.5,s2-.5,0.)*.12*(1.-ew);q1.xyz+=(vec3(s2,s1,fract(sd*31.))-.5)*.3*(1.-ew)*(flg?.1:1.);q0.w+=(s2-.5)*.22;q2.w+=.02*s1;
 // koşu ve kaçış: kollar bacakla salınır
 float sw=sin(ph);q0.z+=sw*am*.22*(1.-A);q2.z-=sw*am*.22*(1.-A);q0.w+=-sw*am*.16;q1.w+=run*.2+am*.05;
 if(ac==4){q0=vec4(-.2,-.45+.1*sw,.35+.45*sw,-sw*.25);q1=vec4(-.2,.3,1.,.42);q2.xyz=vec3(.2,-.45-.1*sw,.35-.45*sw);q3.w=0.;}
 ${BOS_OYNA('insan')}
 // ölü: gevşer
 float dd=clamp(e*1.6,0.,1.);if(dd>0.){q0=mix(q0,vec4(-.7,-.3+.6*s1,.1,.35*(s2-.5)),dd);q1=mix(q1,vec4(-.6,.5-s2,.4,.1),dd);q2=mix(q2,vec4(.75,-.4+.7*s2,.0,.0),dd);q3=mix(q3,vec4(0.),dd);am*=1.-dd;}
 // kalça
 float hy=uR1.x,S=uSt.z,rate=(2.5+sp*2.1)/uR3.w,st=min(sp*3.14159/(2.*max(rate,.1)*S),hy*.62)*am,gu=max(A,.35)*(1.-am)*(1.-dd);
 float cr=q2.w*(1.-am*.6)+am*.025+run*.03+br*.004+.012;
 vec3 pv=vec3(sin(ph)*(uGa>2.5?.05:.012)*am,hy-cr*1.0+abs(cos(ph))*am*.03,q3.x*.42*(1.-am*.7));float pyaw=q0.w*.32+sw*am*.1;
 mat3 Mp=ry(pyaw)*rz(sin(ph)*am*(uGa>2.5?.07:.025)),Mc=ry(q0.w)*rz(q3.y+(uGa>2.5?sin(ph)*am*.08:0.)+(s1-.5)*.05)*rx(q1.w+br*.012);
${at?AT_G:''} float by=uR3.y-hy;vec3 bel=pv+Mp*vec3(0.,by,0.);
 if(b<=1||b==4||b==5||b==30||b==31||b==9||b==6||b==23||b==24||b==25${at?'||b==27':''}){
  float al=uR2.z+uR2.w;
  if(b==0){p=bel+Mc*(p-vec3(0.,uR3.y,0.));n=Mc*n;}
  else if(b==1){vec3 nk=bel+Mc*vec3(0.,uR3.z-uR3.y,-.0);mat3 H=ry(kb.x)*rx(kb.y)*rz(kb.z)*ry(mix(q0.w*.25,q0.w+1.15,yay>.5?ew0:0.)+(s1-.5)*.35*(1.-A)+sin(uT*.5+sd*60.)*.12*(1.-A))*rz((s2-.5)*.08+(uGa>1.5&&uGa<2.5?sin(ph*2.+sd*9.)*.05*am+tik:0.))*rx(q1.w*.3+(uGa>2.5?.1:.0)+dd*.3);p=nk+H*(p-vec3(0.,uR3.z,0.));n=H*n;}
  else{
   vec3 sR=bel+Mc*(vec3(-uR2.y*om,uR2.x-uR3.y,0.)),hR=sR+Mc*(q0.xyz*al),D=normalize(Mc*normalize(q1.xyz)),kR=ik(sR,hR,uR2.z,uR2.w,Mc*vec3(-.75,-.7,-.45));
   bool left=b==4||b==30||b==23;
   ${at?AT_D:''}${YAY_V(at)}if(left){vec3 sL=bel+Mc*(vec3(uR2.y*om,uR2.x-uR3.y,0.)),hL=mix(sL+Mc*(q2.xyz*al),hR+D*(q3.w>1.02?.44:-.24),clamp(q3.w,0.,1.)),kL=ik(sL,hL,uR2.z,uR2.w,Mc*vec3(.75,-.7,-.45));vec3 X=normalize(cross(hL-kL,kL-sL)+Mc*vec3(1e-4,0.,0.));
    if(b==4){mat3 R=seg(kL-sL,X);p=sL+R*(p-vec3(uR2.y,uR2.x,0.));n=R*n;}else if(b==30){mat3 R=seg(hL-kL,X);p=kL+R*p;n=R*n;}
    else{vec3 Z=normalize(Mc*normalize(vec3(q2.x*.7+.12,.05,1.))),Y=normalize(vec3(0,1,0)+Mc*vec3(.15,.6,0.));Y=normalize(Y-Z*dot(Y,Z));mat3 R=mat3(cross(Y,Z),Y,Z);p=hL+R*(p+vec3(0.,0.,.05));n=R*n;}}
   else{vec3 X=normalize(cross(hR-kR,kR-sR)+Mc*vec3(1e-4,0.,0.));
    if(b==5){mat3 R=seg(kR-sR,X);p=sR+R*(p-vec3(-uR2.y,uR2.x,0.));n=R*n;}else if(b==31){mat3 R=seg(hR-kR,X);p=kR+R*p;n=R*n;}
    else{if(b==6){float q=aP.x;p.z+=sin(q*4.5-uT*6.+sd*9.)*.12*q+sin(q*8.-uT*10.)*.04*q;p.y-=q*.1+.04*sin(uT*3.+q*3.)*q;n=normalize(vec3(-cos(q*4.5-uT*6.+sd*9.)*.6,.1,1.))*sign(aN.z);${hull?'hide=true;':''}}
     vec3 e0=Mc*E;vec3 Z=normalize(e0-D*dot(e0,D)+vec3(1e-4,0.,1e-4));if(b==6)Z=normalize(vec3(-.35,0.,1.));mat3 R=mat3(cross(D,Z),D,Z);p=hR+R*p;n=R*n;}}}
 }else{
  ${at?AT_B:KUY_V}// bacaklar: ayak hedefi, sonra diz
  bool lf=b==2||b==7||b==34||b==33&&p.x>0.;float sg=lf?1.:-1.;vec3 h0=pv+Mp*vec3(sg*uR1.y,0.,0.);float f=ph+(lf?0.:3.14159);
  vec3 F0=vec3(sg*(uR1.y*(1.05+gu*.75)+.02*s1),0.,sg*(.05+gu*.17)+(lf?q3.x*.55:-.08*q3.x)),F1=vec3(sg*uR1.y*(uGa>2.5?1.25:.85),0.,0.);
  float gy=max(0.,-sin(f))*(.1+.12*run);F1.z=cos(f)*st;F1.y=gy;vec3 F=mix(F0,F1,am);if(!lf){F.y+=q3.z*.55*(1.-am);F.z+=q3.z*.7;}
  if(dd>0.)F=mix(F,vec3(sg*(uR1.y+.12*s2),0.02,sg*.12*(s1-.3)),dd);
  vec3 an=F+vec3(0.,uR3.x+(max(0.,-sin(f))*.05*am),0.);float toe=ry(0.)[0][0];vec3 kp=vec3(sg*(.18+gu*.22),0.,1.),kn=ik(h0,an,uR1.z,uR1.w,kp);
  if(b==32){p=pv+Mp*(p-vec3(0.,hy,0.));n=Mp*n;}
  else if(b==33){vec3 d=kn-h0;float a0=atan(d.z,-d.y),w=clamp(aW.y,0.,1.2)*smoothstep(.0,.12,abs(aP.x)+.03);float a=aP.z>0.?max(a0,-.05):min(a0,.12);float ax=atan(d.x*sg,-d.y);p-=vec3(0.,hy,0.);mat3 R=Mp*rx(-a*w*.92)*rz(sg*max(ax,0.)*w*.8);p=pv+R*p;n=R*n;p.z+=sin(uT*2.+aP.x*9.+ph)*.02*w*(.3+am);}
  else{vec3 X=normalize(cross(kn-h0,an-kn));if(dot(X,vec3(1,0,0))<0.)X=-X;
   if(b==2||b==3){mat3 R=seg(kn-h0,X);p=h0+R*(p-vec3(sg*uR1.y,hy,0.));n=R*n;}
   else if(b==7||b==8){mat3 R=seg(an-kn,X);p=kn+R*(p-vec3(sg*uR1.y,hy-uR1.z,0.));n=R*n;}
   else{mat3 R=ry(sg*(.12+gu*.3))*rx(am*(max(0.,-sin(f))*.75*(cos(f)<0.?1.:-.35)));p=an+R*(p-vec3(sg*uR1.y,uR3.x,0.));n=R*n;}}${at?'':'}'}
 }
 if(b==9&&yay>.5&&ac!=1)hide=true;float ly=p.y;
 if(e>0.){float g=e*e;${at?'if(b<40)p+=vec3((sd>.5?-.5:.5),-.35,-.2)*g;mat3 R=rz((sd>.5?1.45:-1.45)*g);p.y-=.0;p=R*p;n=R*n;p.y+=.3*g;}if(false){float g=0.;':''}mat3 R=ry((s1-.5)*2.4*g)*rx((sd>.4?-1.5:1.5)*g)*rz((s2-.5)*.7*g);p=R*p;n=R*n;p.y+=.15*g;}
 p*=S*(.95+sd*.1)*(uKd==0.?1.:${at?'1.':'(1.-.055*kf)*mix(.97,1.03,fract(sd*31.7))'});if(iC.x>5.){float q=iC.x-10.,rl=floor(q)/1000.*1.4-.7,pt=fract(q)*1.4-.7;mat2 A=mat2(cos(pt),sin(pt),-sin(pt),cos(pt)),B=mat2(cos(rl),-sin(rl),sin(rl),cos(rl));p.zy=A*p.zy;n.zy=A*n.zy;p.xy=B*p.xy;n.xy=B*n.xy;}mat3 Y=ry(iA.w);p=Y*p;n=Y*n;
 if(uSh>.5){float H=iC.w*7.5,h=max(p.y,0.)+H;p.xz-=L.xz/L.y*h*.75;p.y=.05-H;}
 p+=iA.xyz;
 ${hull?'float dw=(uVP*vec4(p,1)).w;p+=normalize(n)*min(uPx*dw*1.0,.016);':''}
 int tc=int(aC.w+.5)-11;vec3 k=tc<0?aC.rgb:tc>15?SAC(fract(sd*19.3+.41))*aC.rgb:${at?'tc>3?DON[int(fract(sd*11.3+.07)*8.)*3+tc-4]*aC.rgb:':''}uCo[tc]*aC.rgb;float r1=fract(sd*13.7),r2=fract(sd*29.3);
 if(m==32||m==41||m==42||m==44||m==45||m==49||m==50)k*=mix(vec3(.74,.72,.72),vec3(1.12,1.1,1.08),r1);else if(m==30||m==38||m==33)k*=mix(vec3(.74,.76,.82),vec3(1.16,1.1,1.02),r2);else if(m==34||m==43)k*=mix(vec3(.82,.79,.72),vec3(1.08),r1);${at?'else if(m==46)k*=mix(vec3(.86),vec3(1.12),r2);':''}else if(m==31||m==39||m==40)k*=mix(vec3(.8,.76,.7),vec3(1.08),s2);
 if(e>0.)k*=mix(1.,.5,min(e,1.));vM=aP;vK=aX.x*mix(.5,1.,smoothstep(-.05,.5,ly));
 vC=k;vN=n;vW=p;vA=vec2(max(0.,1.-ly*1.6),float(m));gl_Position=hide?vec4(2,2,2,1):uVP*vec4(p,1);}`;
const YAYA_Y=`if(b==40){float w=aW.y;vec3 r=vec3(0.,1.34,-.09),rr=bel+Mc*(r-vec3(0.,uR3.y,0.));float sa=(1.-dd)*(w*(.05+.05*sin(uT*1.5+sd*25.-w*2.2)+.30*am+.28*run+.06*sin(ph*2.-w*2.)*am)+.10*A*w);mat3 R=ry(q0.w*mix(1.,.72,w))*rz(.05*sin(ph-w*2.)*am*w+.03*sin(uT*1.1+sd*9.)*w)*rx(q1.w*mix(1.,.55,w)-.03+sa);p=rr+R*(p-r-vec3(0.,0.,.02));n=R*n;tg=R*tg;if(dd<.01)p.y=max(p.y,.03);}else if(b==36||b==37){float w=clamp(aW.y,0.,1.),a=w*(.22*sin(uT*1.8+sd*25.-w*2.5)*(1.-am)+.55*sin(ph-w*2.6)*am);vec3 d=p-vec3(0.,hy,0.);float yk=b==36?smoothstep(.0,.55,w):0.;mat3 R=ry(a);p=vec3(pv.x*(1.-w),mix(pv.y,hy+(b==36?0.:-.05*w),yk),pv.z*(1.-w))+R*(Mp*d);if(b==36)p.y+=yk*.04*max(0.,sin(ph))*am;n=R*(Mp*n);tg=R*(Mp*tg);if(b==37&&dd<.01)p.y=max(p.y,.03);}else{`,AT_Y=AT_B.replace(/n=([^;]{1,40}?)\*n;/g,'n=$1*n;tg=$1*tg;');
const YEN_V0=(hull,at)=>{return COMMON+`
${FIG_BAS}${BOS_BIL}out vec3 vT;out vec3 vU;flat out vec2 vZ;vec3 SAC(float a){return a<.24?vec3(.018,.013,.012):a<.46?vec3(.045,.026,.016):a<.64?vec3(.095,.045,.022):a<.76?vec3(.17,.05,.02):a<.88?vec3(.27,.17,.075):vec3(.2,.19,.18);}const vec3 EC=vec3(0.18961,0.81704,-0.00725),EB=vec3(-0.00000,-0.02341,-0.09663);const mat3 EM=mat3(0.98791,-0.15503,-0.00310,-0.04448,-0.30248,0.95212,-0.14854,-0.94046,-0.30572);const float EL_=0.2680;
void bilek(vec3 s,inout vec3 h,vec3 D,float la,vec3 pole,bool sag,inout vec3 k,out mat3 R,out vec3 w){vec3 F=normalize(h-k),Z=normalize(F-D*dot(F,D)+vec3(1e-4,2e-4,1e-4));R=mat3(cross(D,Z),D,Z);w=h+R*vec3(sag?-EB.x:EB.x,EB.yz);k=ik(s,w,la,EL_,pole);vec3 w2=k+normalize(w-k)*EL_;h+=w2-w;w=w2;}
uniform float uKm;
vec3 kisit(vec3 D,vec3 F,vec3 y){float c=dot(D,F);vec3 q=normalize(D-F*c+y*1e-3);c=clamp(c,uKm>.9?-.75:-.30,uKm);return normalize(F*c+q*sqrt(1.-c*c));}
void main(){float ew0=0.;int b=int(aB.x+.5),m=int(aB.y+.5),b2=int(floor(aW.x+.001))-1;float w2=fract(aW.x+.001);vec3 p=aP,n=aN;bool hide=false;vT=aO;vU=vec3(aC.xy,aC.z);int tn=int(aC.w+.5);
 // kadın mı, ne kadar enli: her askerin kendi sayısından
 float kz=fract(iC.y*41.7+.23);bool kdn=uKd>0.?kz<uKd:uKd<0.?kz>=-uKd:false;float kf=uKd>0.&&kdn?1.:uKd<0.&&!kdn?-.9:0.,en=uKd==0.?1.:(1.-.14*kf)*mix(.93,1.1,fract(iC.y*11.9+.6)),om=uKd==0.?1.:1.-.09*kf;
 en=mix(-.014,.030,pow(fract(iC.y*11.9+.6),1.5))-(kdn?.006:0.);om=kdn?.93:1.;if(m==34||m==50)en=0.;if(b>=50)p+=n*en*.10;else if(b!=9&&b!=23&&b!=1&&b!=30&&b!=31||(b==30||b==31)&&aP.y>.93)p+=(m==53?-n:n)*en*(b==0&&aP.y>1.5?.3:(b==2||b==3)&&aP.y>.5?.1:1.);
 {float sg=sign(aP.x);if(b==4||b==5||b==30||b==31||b==0){float k=b==0?smoothstep(1.2,1.42,aP.y):1.;if(b==0)p.x*=mix(1.,om,k);else p.x-=sg*uR2.y*(1.-om);}
  if(kdn&&m!=34&&(b==0||b==32)){float bl=exp(-pow((aP.y-1.13)/.09,2.));p.x*=1.-.10*bl;p.z*=1.-.05*bl;if(p.z>0.)p.z+=.024*exp(-pow((aP.y-1.335)/.06,2.)-pow((abs(aP.x)-.085)/.06,2.));}}
 // bu askerde olmayan parça (öteki saç, sakal, takı) burada biter
 {float sd=iC.y,cs=floor(aX.y/100.+.001),va=aX.y-cs*100.,g=floor(va/10.+.01);if(cs>.5&&(cs<1.5)==kdn||va>.5&&abs(floor(fract(sd*(5.3+g*2.7)+g*.37)*3.)+1.-va+g*10.)>.5){vC=vN=vW=vM=vT=vU=vec3(0.);vZ=vec2(0.);vA=vec2(0.);vK=0.;gl_Position=vec4(2,2,2,1);return;}}
 ${BOS_COZ}vec4 jB=iB;if(hno>=0)jB.zw=vec2(hYay?2.:0.,0.);
#define iB jB
 float ph=iB.x,sp=iB.y,sd=iC.y,e=iC.z,s1=fract(sd*7.31+.13),s2=fract(sd*17.7+.4);int ac=int(iB.z+.5);
 float am=${at?'0.':'clamp(sp*.8,0.,1.)'},run=${at?'0.':'smoothstep(2.6,4.6,sp)'},A=(ac==3||ac==1${at?'||ac==2':''})?smoothstep(0.,1.,clamp(iB.w,0.,1.)):0.;bool okc=uAt.w>1.5,flg=!okc&&uAt.w>.5;
 // saldırı seçimi: her askerin kendi temposu ve sırası
 float tik=0.;vec4 q0,q1,q2,q3;vec3 E=vec3(0.,-.25,1.);float ew=0.;
 #define PZ(i,j) uPz[(i)*4+(j)]
 q0=mix(PZ(0,0),PZ(1,0),A);q1=mix(PZ(0,1),PZ(1,1),A);q2=mix(PZ(0,2),PZ(1,2),A);q3=mix(PZ(0,3),PZ(1,3),A);
 float br=sin(uT*(1.3+s1*.5)+sd*40.);
 float yay=${at?'flg||ac==1||ac==3?0.:ac==2?1.:step(.5,fract(sd*5.7+.2))':'okc?1.:0.'},cek=0.,okv=0.;
 if(ac==2&&!flg&&uAt.z<.5){ // yay: iB.w 0..1 gerer, eksi değer bırakış
  int k=${at?'hs(vec2(floor(uT*.12+sd*9.),sd))<.5?14:17':'2'};float g=iB.w>0.?smoothstep(0.,.55,iB.w):0.,bi=iB.w<0.?clamp(-iB.w*1.4,0.,1.):0.;cek=iB.w>0.?smoothstep(.2,.95,iB.w):0.;okv=step(.12,iB.w);
  ew0=max(g,smoothstep(0.,.5,bi));q0=mix(q0,mix(PZ(k,0),PZ(k+2,0),step(.001,bi)),ew0);q0.xyz+=vec3(.55,-.05,.6)*(1.-cek)*g*(1.-step(.001,bi))*.8;q1=mix(q1,PZ(k,1),ew0);q2=mix(q2,mix(PZ(k,2),PZ(k+2,2),step(.001,bi)),ew0);q3=mix(q3,PZ(k,3),ew0);}
 if(ac==1&&!flg){float T0=uAt.y*(.82+.42*s1),c=uT/T0+s2*7.,N=floor(c),u=c-N;
  ${at?'float hk=hs(vec2(N*.37+sd*91.,sd*53.+N));int k=2+3*int(min(hk*4.,3.99));':'float o0=okc?1.:0.;int k=2+3*int(o0+min(hs(vec2(N*.37+sd*91.,sd*53.+N))*(uAt.x-o0),uAt.x-o0-.01));'}
  if(uAt.z>.5){k=2+3*(int(uAt.z+.5)-1);u=sd;}
  int i0,i1;float s;float a1=.34,a2=.47,a3=.6,a4=.88;
  if(u<a1){i0=1;i1=k;s=u/a1;s=s*s*(3.-2.*s);}else if(u<a2){i0=k;i1=k+1;s=(u-a1)/(a2-a1);s*=s;}else if(u<a3){i0=k+1;i1=k+2;s=(u-a2)/(a3-a2);s=1.-(1.-s)*(1.-s);}else{i0=k+2;i1=1;s=clamp((u-a3)/(a4-a3),0.,1.);s=s*s*(3.-2.*s);}
  q0=mix(q0,mix(PZ(i0,0),PZ(i1,0),s),A);q1=mix(q1,mix(PZ(i0,1),PZ(i1,1),s),A);q2=mix(q2,mix(PZ(i0,2),PZ(i1,2),s),A);q3=mix(q3,mix(PZ(i0,3),PZ(i1,3),s),A);
  if(u>a2)tik=.16*sin((u-a2)*26.)*exp(-(u-a2)*9.)*A;ew=smoothstep(.05,a1,u)*(1.-smoothstep(a3,a4,u))*A;E=mix(E,normalize(PZ(k+2,1).xyz-PZ(k,1).xyz+vec3(0.,-.15,.05)),ew);}
${at?' if(ac==2&&!flg)q0.w+=clamp((iC.x>5.?0.:iC.x),-2.6,2.6)*smoothstep(0.,.45,abs(iB.w));':''}
 if(flg){q0=vec4(-.12,-.42,.55,0.);q1=vec4(.0,1.,.06,.04+.1*A);q2.xyz=mix(vec3(.1,-.85,.3),q2.xyz,.3);q3=vec4(0.);E=vec3(0,0,1);}
${at?` if(yay>.5&&ac!=2){q0=vec4(.3,-.55,.62,-.05);q1=vec4(0.,1.,.2,.05);q2.xyz=vec3(.25,-.62,.5);}`:''}
 // kişisel duruş farkı
 q0.xyz+=vec3(s1-.5,s2-.5,0.)*.12*(1.-ew);q1.xyz+=(vec3(s2,s1,fract(sd*31.))-.5)*.3*(1.-ew)*(flg?.1:1.);q0.w+=(s2-.5)*.22;q2.w+=.02*s1;
 // koşu ve kaçış: kollar bacakla salınır
 float sw=sin(ph);q0.z+=sw*am*.22*(1.-A);q2.z-=sw*am*.22*(1.-A);q0.w+=-sw*am*.16;q1.w+=run*.2+am*.05;
 if(ac==4){q0=vec4(-.2,-.45+.1*sw,.35+.45*sw,-sw*.25);q1=vec4(-.2,.3,1.,.42);q2.xyz=vec3(.2,-.45-.1*sw,.35-.45*sw);q3.w=0.;}
 ${BOS_OYNA('insan')}
 // ölü: gevşer
 float dd=clamp(e*1.6,0.,1.);if(dd>0.){q0=mix(q0,vec4(-.7,-.3+.6*s1,.1,.35*(s2-.5)),dd);q1=mix(q1,vec4(-.6,.5-s2,.4,.1),dd);q2=mix(q2,vec4(.75,-.4+.7*s2,.0,.0),dd);q3=mix(q3,vec4(0.),dd);am*=1.-dd;}
 // kalça
 float hy=uR1.x,S=uSt.z,rate=(2.5+sp*2.1)/uR3.w,st=min(sp*3.14159/(2.*max(rate,.1)*S),hy*.62)*am,gu=max(A,.35)*(1.-am)*(1.-dd);
 float cr=q2.w*(1.-am*.6)+am*.025+run*.03+br*.004+.012;
 vec3 pv=vec3(sin(ph)*(uGa>2.5?.05:.012)*am,hy-cr*1.0+abs(cos(ph))*am*.03,q3.x*.42*(1.-am*.7));float pyaw=q0.w*.32+sw*am*.1;
 mat3 Mp=ry(pyaw)*rz(sin(ph)*am*(uGa>2.5?.07:.025)),Mc=ry(q0.w)*rz(q3.y+(uGa>2.5?sin(ph)*am*.08:0.)+(s1-.5)*.05)*rx(q1.w+br*.012);
${at?AT_G:''} float by=uR3.y-hy;vec3 bel=pv+Mp*vec3(0.,by,0.);
 vec3 P0=p,N0=n,T0=vT,Pa,Na,tg=vT;for(int it=0;it<2;it++){if(it==1){if(w2<.004)break;Pa=p;Na=n;vT=tg;p=P0;n=N0;tg=T0;b=b2;}
 if(b<=1||b>=50||b==4||b==5||b==30||b==31||b==9||b==6||b==23||b==24||b==25${at?'||b==27':''}){
  float al=uR2.z+uR2.w;
  if(b==0){p=bel+Mc*(p-vec3(0.,uR3.y,0.));n=Mc*n;tg=Mc*tg;}
  else if(b==1){vec3 nk=bel+Mc*vec3(0.,uR3.z-uR3.y,-.0);mat3 H=ry(kb.x)*rx(kb.y)*rz(kb.z)*ry(mix(q0.w*.25,q0.w+1.15,yay>.5?ew0:0.)+(s1-.5)*.35*(1.-A)+sin(uT*.5+sd*60.)*.12*(1.-A))*rz((s2-.5)*.08+(uGa>1.5&&uGa<2.5?sin(ph*2.+sd*9.)*.05*am+tik:0.))*rx(q1.w*.3+(uGa>2.5?.1:.0)+dd*.3);p=nk+H*(p-vec3(0.,uR3.z,0.));n=H*n;tg=H*tg;}
  else{
   vec3 sR=bel+Mc*(vec3(-uR2.y*om,uR2.x-uR3.y,0.)),hR=sR+Mc*(q0.xyz*al),D=normalize(Mc*normalize(q1.xyz)),pR=Mc*vec3(-.75,-.7,-.45),kR=ik(sR,hR,uR2.z,EL_+.09,pR),wR,wL;mat3 RR,RL;
   bool left=b==4||b==30||b==23||b==50||b==52;vec3 Yb=normalize(mix(Mc*vec3(.35,.8,-.45),vec3(0.,1.,0.)+Mc*vec3(-.15,0.,0.),ew0));if(yay>.5&&!left){vec3 F0=normalize(hR-kR);bilek(sR,hR,normalize(Yb-F0*dot(Yb,F0)*.7),uR2.z,pR,true,kR,RR,wR);}if(yay<.5&&(!left||q3.w>.01)){if(q3.w<.5)D=kisit(D,normalize(hR-kR),Mc*vec3(0.,1.,0.));bilek(sR,hR,D,uR2.z,pR,true,kR,RR,wR);}
   ${at?AT_D:''}${YAY_V(at)}if(left){vec3 sL=bel+Mc*(vec3(uR2.y*om,uR2.x-uR3.y,0.)),hL=mix(sL+Mc*(q2.xyz*al),hR+D*(q3.w>1.02?.44:-.24),clamp(q3.w,0.,1.)),pL=Mc*vec3(.75,-.7,-.45),kL=ik(sL,hL,uR2.z,EL_+.09,pL);vec3 Zs=normalize(Mc*normalize(vec3(q2.x*.7+.12,.05,1.))),FL=normalize(hL-kL),BL=yay>.5?Yb:q3.w>.5?D:normalize(cross(FL,Zs)+vec3(0.,.35,0.));if(q3.w<.5)BL=normalize(BL-FL*dot(BL,FL)*(yay>.5?.55:.8));bilek(sL,hL,BL,uR2.z,pL,false,kL,RL,wL);vec3 X=normalize(cross(wL-kL,kL-sL)+Mc*vec3(1e-4,0.,0.));
    if(b==4){mat3 R=seg(kL-sL,X);p=sL+R*(p-vec3(uR2.y*om,uR2.x,0.));n=R*n;tg=R*tg;}else if(b==50){p=(p-EC)*EM;p=hL+RL*p;n=RL*(n*EM);tg=RL*(tg*EM);}else if(b==52){mat3 R=seg(wL-kL,RL*(vec3(1.,0.,0.)*EM));p=kL+R*(p-vec3(.205,uR2.x-uR2.z,0.));n=R*n;tg=R*tg;}else if(b==30){mat3 R=seg(wL-kL,X);p=kL+R*(p-vec3(uR2.y*om,uR2.x-uR2.z,0.));n=R*n;tg=R*tg;}
    else{vec3 Z=normalize(Mc*normalize(vec3(q2.x*.7+.12,.05,1.))),Y=normalize(vec3(0,1,0)+Mc*vec3(.15,.6,0.));Y=normalize(Y-Z*dot(Y,Z));mat3 R=mat3(cross(Y,Z),Y,Z);p=hL+R*(p+vec3(0.,0.,.03));n=R*n;tg=R*tg;}}
   else{vec3 X=normalize(cross(wR-kR,kR-sR)+Mc*vec3(1e-4,0.,0.));
    if(b==5){mat3 R=seg(kR-sR,X);p=sR+R*(p-vec3(-uR2.y*om,uR2.x,0.));n=R*n;tg=R*tg;}else if(b==51){vec3 a=vec3(-1.,1.,1.);p=((p*a-EC)*EM)*a;p=hR+RR*p;n=RR*(((n*a)*EM)*a);tg=RR*(((tg*a)*EM)*a);}else if(b==53){mat3 R=seg(wR-kR,RR*((vec3(1.,0.,0.)*EM)*vec3(-1.,1.,1.))*-1.);p=kR+R*(p-vec3(-.205,uR2.x-uR2.z,0.));n=R*n;tg=R*tg;}else if(b==31){mat3 R=seg(wR-kR,X);p=kR+R*(p-vec3(-uR2.y*om,uR2.x-uR2.z,0.));n=R*n;tg=R*tg;}
    else{if(b==6){float q=aP.x;p.z+=sin(q*4.5-uT*6.+sd*9.)*.12*q+sin(q*8.-uT*10.)*.04*q;p.y-=q*.1+.04*sin(uT*3.+q*3.)*q;n=normalize(vec3(-cos(q*4.5-uT*6.+sd*9.)*.6,.1,1.))*sign(aN.z);${hull?'hide=true;':''}}
     vec3 e0=Mc*E;vec3 Z=normalize(e0-D*dot(e0,D)+vec3(1e-4,0.,1e-4));if(b==6)Z=normalize(vec3(-.35,0.,1.));mat3 R=b==9?RR:mat3(cross(D,Z),D,Z);p=hR+R*p;n=R*n;tg=R*tg;}}}
 }else{
  ${at?AT_Y:YAYA_Y}// bacaklar: ayak hedefi, sonra diz
  bool lf=b==2||b==7||b==34||b==33&&p.x>0.;float sg=lf?1.:-1.;vec3 h0=pv+Mp*vec3(sg*uR1.y,0.,0.);float f=ph+(lf?0.:3.14159);
  vec3 F0=vec3(sg*(uR1.y*(1.05+gu*.75)+.02*s1),0.,sg*(.05+gu*.17)+(lf?q3.x*.55:-.08*q3.x)),F1=vec3(sg*uR1.y*(uGa>2.5?1.25:.85),0.,0.);
  float gy=max(0.,-sin(f))*(.1+.12*run);F1.z=cos(f)*st;F1.y=gy;vec3 F=mix(F0,F1,am);if(!lf){F.y+=q3.z*.55*(1.-am);F.z+=q3.z*.7;}
  if(dd>0.)F=mix(F,vec3(sg*(uR1.y+.12*s2),0.02,sg*.12*(s1-.3)),dd);
  vec3 an=F+vec3(0.,uR3.x+(max(0.,-sin(f))*.05*am),0.);float toe=ry(0.)[0][0];vec3 kp=vec3(sg*(.18+gu*.22),0.,1.),kn=ik(h0,an,uR1.z,uR1.w,kp);
  if(b==32){p=pv+Mp*(p-vec3(0.,hy,0.));n=Mp*n;tg=Mp*tg;}
  else if(b==33){vec3 d=kn-h0;float a0=atan(d.z,-d.y),w=clamp(aW.y,0.,1.2)*smoothstep(.0,.12,abs(aP.x)+.03);float a=aP.z>0.?max(a0,-.05):min(a0,.12);float ax=atan(d.x*sg,-d.y);p-=vec3(0.,hy,0.);mat3 R=Mp*rx(-a*w*.92)*rz(sg*max(ax,0.)*w*.8);p=pv+R*p;n=R*n;tg=R*tg;p.z+=sin(uT*2.+aP.x*9.+ph)*.02*w*(.3+am);}
  else{vec3 X=normalize(cross(kn-h0,an-kn));if(dot(X,vec3(1,0,0))<0.)X=-X;
   if(b==2||b==3){mat3 R=seg(kn-h0,X);p=h0+R*(p-vec3(sg*uR1.y,hy,0.));n=R*n;tg=R*tg;}
   else if(b==7||b==8){mat3 R=seg(an-kn,X);p=kn+R*(p-vec3(sg*uR1.y,hy-uR1.z,0.));n=R*n;tg=R*tg;}
   else{mat3 R=ry(sg*(.12+gu*.3))*rx(am*(max(0.,-sin(f))*.75*(cos(f)<0.?1.:-.35)));p=an+R*(p-vec3(sg*uR1.y,uR3.x,0.));n=R*n;tg=R*tg;}}${at?'':'}'}
 }
 if(it==1){p=mix(Pa,p,w2);n=normalize(mix(Na,n,w2));tg=mix(vT,tg,w2);}}b=int(aB.x+.5);
 if(b==9&&yay>.5&&ac!=1)hide=true;float ly=p.y;
 if(e>0.){float g=e*e;${at?'if(b<40)p+=vec3((sd>.5?-.5:.5),-.35,-.2)*g;mat3 R=rz((sd>.5?1.45:-1.45)*g);p.y-=.0;p=R*p;n=R*n;p.y+=.3*g;}if(false){float g=0.;':''}mat3 R=ry((s1-.5)*2.4*g)*rx((sd>.4?-1.5:1.5)*g)*rz((s2-.5)*.7*g);p=R*p;n=R*n;tg=R*tg;p.y+=.15*g;}
 p*=S*(.95+sd*.1)*(kdn?.93:1.)*mix(.955,1.05,fract(sd*31.7));if(iC.x>5.){float q=iC.x-10.,rl=floor(q)/1000.*1.4-.7,pt=fract(q)*1.4-.7;mat2 A=mat2(cos(pt),sin(pt),-sin(pt),cos(pt)),B=mat2(cos(rl),-sin(rl),sin(rl),cos(rl));p.zy=A*p.zy;n.zy=A*n.zy;p.xy=B*p.xy;n.xy=B*n.xy;}mat3 Y=ry(iA.w);p=Y*p;n=Y*n;tg=Y*tg;
 if(uSh>.5){float H=iC.w*7.5,h=max(p.y,0.)+H;p.xz-=L.xz/L.y*h*.75;p.y=.05-H;}
 p+=iA.xyz;
 ${hull?'float dw=(uVP*vec4(p,1)).w;p+=normalize(n)*min(uPx*dw*1.0,.016);':''}
 vec3 k=vec3(1.);float r1=fract(sd*13.7),r2=fract(sd*29.3),r3=fract(sd*57.1);
 if(tn==5){float q=fract(sd*11.3+.07);k=q<.36?vec3(1.):q<.58?vec3(.60,.53,.50):q<.80?vec3(1.22,1.02,.84):vec3(.86,.86,.92);}else if(tn==6)k=mix(vec3(.75),vec3(1.5,1.3,1.1),r2);else if(tn==7)k=mix(vec3(.80,.82,.84),vec3(1.12,1.08,1.02),r2);else if(tn==1)k=r2<.34?vec3(1.,.96,.94):r2<.6?vec3(.72,.62,1.05):r2<.8?vec3(.62,.70,.72):vec3(1.12,1.25,1.05);else if(tn==4)k=mix(vec3(.85,.85,.95),vec3(1.35,1.15,1.1),r3);else if(tn==2)k=mix(vec3(.86,.88,.92),vec3(1.06,1.01,.97),r1);else if(tn==3)k=r1<.55?vec3(1.):r1<.72?vec3(2.1,1.5,1.15):r1<.86?vec3(5.5,5.4,5.6):vec3(2.6,1.35,1.05);else k=mix(vec3(.84,.82,.8),vec3(1.12,1.08,1.02),s2);
 k*=mix(.9,1.08,r3);if(e>0.)k*=mix(1.,.5,min(e,1.));vM=aP;vK=mix(.5,1.,smoothstep(-.05,.5,ly));vZ=vec2(iB.z>.5?1.:0.,sd);
 vT=tg;vC=k;vN=n;vW=p;vA=vec2(max(0.,1.-ly*1.6),float(m));gl_Position=hide?vec4(2,2,2,1):uVP*vec4(p,1);}`};
const YEN_V=(hull,at=0)=>{let s=YEN_V0(hull,at);if(!at)return s;const d=(a,b)=>{if(!s.includes(a))throw Error('atlı gölgelendirici: '+a);s=s.replaceAll(a,b)};d('if(b>=50)p+=n*en*.10;','if(b>=40&&b<70)en=0.;if(b>=70)p+=n*en*.10;');d('if(b<=1||b>=50||','if(b<=1||b>=70||');d('step(.5,fract(sd*5.7+.2))','(uBk>4.5?0.:step(.5,fract(sd*5.7+.2)))');for(const i of[0,1,2,3])d('b==5'+i,'b==7'+i);d('if(b<40)p+=','if(b<40||b>=70)p+=');return s};
const FIG_F=COMMON+`uniform sampler2D uDk;in vec3 vC,vN,vW,vM;in vec2 vA;in float vK;uniform float uFar;uniform vec3 uEye;uniform float uSh,uT;out vec4 o;
#ifdef MT
uniform sampler2D uGT;
#endif
void main(){vec3 d=vW-uEye;float l=length(d);vec3 v=d/l;
 if(uSh>.5){
#ifdef MT
 o=vec4(fog(texture(uGT,(vW.xz-vec2(-300.,-160.))/600.).rgb/1.4*duz()*vec3(.74,.66,.66),d,l),1);return;
#endif
 o=vec4(fog((uSc[0]*.42),d,l),1);return;}
 vec3 n=normalize(vN),c=vC;if(dot(n,v)>0.)n=-n;int m=int(vA.y+.5);if(m==58){vec3 t=texture(uDk,vC.xy).rgb;c=-log(1.-min(vec3(.985),pow(t,vec3(1.25))))/2.5;}
 float nr=m>52?1.-smoothstep(26.,60.,l):1.-smoothstep(9.,24.,l),n1=ns(vM.xy*34.+vM.z*21.),n2=ns(vM.zy*9.+vM.x*6.),dk=1.,yu=atan(vM.x,vM.z);bool me=m==31||m==36||m==39||m==40;
 // malzeme dokusu: yalnız yakında okunur, uzakta ortalamaya döner
 if(nr>.01){
  if(m==39){vec2 g=vec2(yu*26.,vM.y*95.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-.5;float r=length(f);dk=mix(1.,.45+.95*smoothstep(.5,.3,r)*smoothstep(.08,.26,r),nr);}
  else if(m==40){vec2 g=vec2(yu*7.,vM.y*24.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g);float ed=min(min(f.x,1.-f.x)*1.6,min(f.y,(1.-f.y))*1.);dk=mix(1.,mix(.28,1.,smoothstep(.03,.13,ed))*(.82+.3*f.y)*(.88+.24*hs(floor(g))),nr);n=normalize(n+vec3(0.,(f.y-.5)*.5*nr,0.));}
  else if(m==38){float h=ns(vec2(yu*24.+vM.x*30.,vM.y*9.+n2*3.));dk=mix(1.,.55+.85*h,nr);}
  else if(m==37){float h=ns(vec2(vM.x*70.+vM.z*70.,vM.y*5.));dk=mix(1.,.68+.6*h,nr);}
  else if(m==30){dk=mix(1.,.9+.2*ns(vec2(vM.x*150.,vM.y*24.)),nr);}
  else if(m==47){float h=ns(vec2(vM.z*85.+vM.x*50.,vM.y*7.));dk=mix(1.,.5+1.*h,nr);}
  else if(m==46)dk=mix(1.,.93+.14*ns(vec2(vM.z*60.,vM.y*22.)),nr);
  else if(m==50){vec2 g=vec2(vM.x*30.+vM.z*30.,vM.y*42.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-vec2(.5,.95);float r=length(f*vec2(1.,.85));dk=mix(1.,.6+.62*smoothstep(.78,.35,r),nr);}
  else if(m==51){float w=vM.y*26.+vM.x*6.*sin(vM.y*9.)+n2*1.6;float f=fract(w);dk=mix(1.,(.5+.55*smoothstep(.0,.18,f))*(.84+.32*hs(vec2(floor(w),3.))),nr);}
  else if(m==52){float h=ns(vM.xy*13.+vM.z*11.),e=abs(ns(vM.zy*7.+vM.x*9.+4.)-.5);dk=mix(1.,.72+.5*h-.4*smoothstep(.035,.0,e),nr);}
  else if(m==53){float g=vM.z*17.+vM.y*5.+ns(vM.zy*5.)*5.+ns(vM.xy*11.)*1.5,h=ns(vec2(vM.z*60.+vM.x*40.,vM.y*16.));dk=mix(1.,(.62+.5*smoothstep(-.45,.35,sin(g)))*(.72+.5*h),nr);}
  else if(m==54){vec2 g=vec2(vM.x*13.+vM.z*13.,vM.y*11.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-vec2(.5,1.);float r=length(f*vec2(1.2,1.)),E=smoothstep(1.,1.09,r);dk=mix(1.,mix(.72+.45*r*r,.55,E)*(.84+.3*ns(vec2(vM.x*90.+vM.z*90.,vM.y*12.)))*(1.-.22*smoothstep(.05,.0,abs(f.x))),nr);}
  else if(m==55){vec2 g=vec2(vM.x*12.+vM.z*12.,vM.y*11.);g.x+=mod(floor(g.y),2.)*.5;vec2 f=fract(g)-vec2(.5,1.);float r=length(f*vec2(1.2,1.)),E=smoothstep(1.,1.09,r);dk=mix(1.,mix(.72+.45*r*r,.42,E)*(.84+.3*hs(floor(g))),nr);}
  else if(m>=58){dk=mix(1.,.9+.2*ns(vec2(vM.z*60.+vM.x*50.,vM.y*18.)),nr);}
  else if(m==56){dk=mix(1.,.78+.42*ns(vec2(vM.x*14.,vM.z*5.)),nr);}
  else dk=mix(1.,.84+.32*n1,nr);}
 c*=dk;float isk=0.;
 // yüzler: göz, kaş, ağız ve sakal piksel piksel boyanır
 if((m==41||m==44||m==45)&&vM.z<.035){float sc=(ns(vM.xy*vec2(150.,60.))-.5)*.02;c=mix(c,(m==45?vec3(.13,.12,.11):vec3(.03,.02,.015))*(.65+.7*ns(vec2(vM.x*200.,vM.y*30.))),smoothstep(.03,.02,vM.z+sc)*smoothstep(1.615,1.63,vM.y+sc));}
 if((m>=41&&m<=45||m==49)&&vM.z>.0){float X=abs(vM.x),y=vM.y,z=vM.z,fw=1.+1.5*smoothstep(7.,20.,l);
  if(m==42){float so=exp(-pow((X-.052)/.03,2.)-pow((y-1.674)/.018,2.));c*=1.-.72*so;float ey=length(vec2((X-.052)/.0145,(y-1.671-(X-.052)*.12)/.0068));vec3 ec=vec3(.42,.27,.06);ec=mix(ec,vec3(.02),smoothstep(.0042,.0034,length(vec2(X-.051,y-1.671))));c=mix(c,ec,smoothstep(1.1,.85,ey));
   c*=1.-.45*exp(-pow((y-(1.69-(X-.05)*-.25))/.006,2.))*smoothstep(.095,.075,X)*step(.012,X);float mo=exp(-pow((y-1.587-X*X*1.6)/.0055,2.))*smoothstep(.085,.07,X);c=mix(c,vec3(.035,.015,.012),mo);c=mix(c,c*vec3(1.2,.82,.72),exp(-pow(vM.x/.032,2.)-pow((y-1.63)/.024,2.))*.8);
   float sc=smoothstep(.0045,.002,abs(vM.x-.075+(y-1.66)*.45))*step(1.6,y)*step(y,1.75);c=mix(c,vec3(.36,.2,.16),sc*.75);c*=1.-.3*smoothstep(.72,.85,ns(vM.xy*90.));}
  else if(m==43){float so=length(vec2((X-.034)/.0195,(y-1.728+(X-.034)*.18)/.0165));c=mix(c,vec3(.012,.009,.008),smoothstep(1.12,.82,so));float g=length(vec2(X-.034,y-1.727));isk=smoothstep(.0062,.0035,g)+.28*exp(-g*g/.00012);
   c=mix(c,vec3(.02,.013,.01),smoothstep(.0,.004,.0115-X-max(0.,y-1.684)*.42)*smoothstep(1.674,1.679,y)*smoothstep(1.712,1.704,y));float tm=smoothstep(.047,.041,X)*smoothstep(1.633,1.637,y)*smoothstep(1.671,1.667,y);c*=1.-tm*.82*max(smoothstep(.0016,.0007,abs(y-1.652)),smoothstep(.0018,.0008,abs(fract(vM.x*112.)-.5)*.0089));c*=1.-.45*exp(-pow((X-.058)/.013,2.)-pow((y-1.668)/.016,2.));c*=1.-.35*smoothstep(.62,.7,ns(vM.xy*vec2(60.,35.)+3.));}
  else{vec3 hr=m==45?vec3(.13,.12,.11):vec3(.022,.014,.011);float so=exp(-pow((X-.034)/.021,2.)-pow((y-1.731)/.0135,2.));c*=1.-.5*so;float ey=length(vec2((X-.035)/(.0128*mix(1.,fw,.25)),(y-1.7275-(X-.035)*.06)/(.0047*fw)));vec3 ec=mix(vec3(.3,.27,.24),vec3(.025,.015,.01),smoothstep(.0052*fw,.0042*fw,length(vec2(X-.034,y-1.7275))));c=mix(c,ec,smoothstep(1.08,.86,ey));
   c=mix(c,vec3(.03,.018,.014),exp(-pow((y-1.7335+pow((X-.035)*7.,2.)*.1)/.0016,2.))*smoothstep(.0175,.0145,abs(X-.035)));
   float br=1.7515+.006*(fw-1.)+(X-.03)*.16-pow(max(X-.04,0.),2.)*9.;c=mix(c,vec3(.022,.014,.011),smoothstep(.0052*fw,.003*fw,abs(y-br)-.0008)*smoothstep(.01,.015,X)*smoothstep(.066,.055,X)*.92);
   c=mix(c,c*vec3(1.12,.78,.72),exp(-pow((X-.045)/.02,2.)-pow((y-1.697)/.014,2.))*.55);c=mix(c,vec3(.2,.075,.055),smoothstep(.006,.0035,abs(y-1.664))*smoothstep(.026,.018,X)*.8);c*=1.-.6*exp(-pow((y-1.6645)/.0013,2.))*smoothstep(.028,.022,X);
   if(m==49)c=mix(c,vec3(.3,.05,.05),smoothstep(.0075,.005,abs(y-1.6635))*smoothstep(.022,.016,X)*.75);else if(m!=44){float ed=(ns(vM.xy*160.)-.5)*.012,bl=1.668+smoothstep(.03,.075,X)*.045+ed;float bd=smoothstep(.003,-.003,y-bl)*max(smoothstep(.024,.03,X+ed*.5),smoothstep(1.656,1.65,y));bd=max(bd,smoothstep(.0065*fw,.004*fw,abs(y-1.6775+X*.12+ed*.4))*smoothstep(.05,.04,X));c=mix(c,hr*(.7+.7*ns(vM.xy*vec2(210.,40.))),bd*.94);}
   else c*=1.-.22*smoothstep(1.675,1.655,y+(ns(vM.xy*200.)-.5)*.02);}}

#ifdef MT
${MT_FIG}
#endif
 // yıpranma: metalde pas, kumaşta toz, ayaklarda çamur
 float ki=smoothstep(.5,.78,n2);if(me)c=mix(c,vec3(.17,.085,.045)*1.1,ki*.42);else if(m!=35)c*=1.-.22*ki;
 c=mix(c,uSc[0]*.62,smoothstep(.45,1.,vA.x+n2*.35-.1)*.6);
 float nd=dot(n,normalize(L+vec3(0.,.55,-.25))),t=(nd*.5+.5)*mix(.38,1.,smoothstep(.15,.95,vK))+(n1-.5)*.05*nr;
 float a=smoothstep(.30,.50,t),b=smoothstep(.62,.86,t);a=mix(a,smoothstep(.37,.43,t),.45);
 vec3 lt=mix(vec3(1.),uSc[5]/1.5,.55),q=mix(c*vec3(.36,.32,.4)*uSc[5].r/1.5,c*lt,a);q=mix(q,(c*1.28+.03)*lt,b*.8);
 q*=mix(vec3(.36,.3,.32),vec3(1),smoothstep(.1,.66,vK));
 if(me){vec3 r=reflect(v,n);float y=r.y+.12*r.x,k2=smoothstep(-.05,.1,y)*(1.-smoothstep(.2,.45,y)),k3=smoothstep(.55,.85,y),g=(m==39?.35:m==40?.7:1.)*(1.-ki*.6);q*=mix(1.,.72,g*(1.-smoothstep(-.25,.05,y)));q+=(c*.75+.09)*(k2*.8+k3*.4)*g*mix(.35,1.,a)*smoothstep(.1,.6,vK);}
 else{float e=pow(1.-max(dot(n,-v),0.),3.5);q+=(c*.8+.02)*uSc[4]*e*max(n.y+.3,0.)*.6*smoothstep(.3,.8,vK);if(m==46)q+=.035*pow(max(dot(reflect(v,n),normalize(L)),0.),7.)*a*uSc[5];if(m==48)q+=.5*pow(max(dot(reflect(v,n),normalize(L+vec3(0.,1.,0.))),0.),20.);if(m==32||m==33)q+=.05*pow(max(dot(reflect(v,n),normalize(L)),0.),12.)*a*uSc[5];}
 {float fr=smoothstep(15.,45.,l);float g=dot(q,vec3(.35,.5,.15));q=max(mix(vec3(g),q,1.+.4*fr),0.)*(1.+fr*(m==34||m==43||m==41||m==42||m==44||m==45||m==32?.6:me?.45:.3));}
 if(uFar>.5)q*=mix(1.,.5,smoothstep(.66,.95,1.-max(dot(n,-v),0.)));
 if(isk>.0)q+=vec3(.09,.85,.7)*isk*1.1;
 if(m==35)q=vC*(1.15+.3*sin(uT*3.+vM.y*9.));
 o=vec4(fog(q,d,l),1);}`;
const HUL_F=COMMON+`in vec3 vC,vN,vW,vM;in vec2 vA;in float vK;uniform vec3 uEye;out vec4 o;void main(){vec3 d=vW-uEye;float l=length(d);int m=int(vA.y+.5);if(m==35)discard;vec3 k=m==58?vec3(.06):vC;
#ifdef MT
 o=vec4(fog(mix(k*.05+vec3(.030,.012,.010),(m==58?vec3(.3,.2,.11):vC)*.4,smoothstep(28.,56.,l)),d,l),1);return;
#endif
o=vec4(fog(k*.09+vec3(.008,.005,.006),d,l),1);}`,pFig=prog(FIG_V(false),FIG_F),pHul=prog(FIG_V(true),HUL_F),pAtl=S.units.some(u=>BOYALI[u.uid]?.at)?prog(FIG_V(false,1),FIG_F):null,pAth=pAtl?prog(FIG_V(true,1),HUL_F):null,pCan=S.units.some(u=>BOYALI[u.uid]?.can)?prog(CAN_V(false),FIG_F):null,pCah=pCan?prog(CAN_V(true),HUL_F):null;
const YEN_F=COMMON+`uniform mediump sampler2DArray uYd;uniform vec3 uCo[4];in vec3 vC,vN,vW,vM,vT,vU;in vec2 vA;in float vK;flat in vec2 vZ;uniform float uFar;uniform vec3 uEye;uniform float uSh,uT;out vec4 o;
void main(){vec3 d=vW-uEye;float l=length(d);vec3 v=d/l;if(uSh>.5){o=vec4(fog((uSc[0]*.42),d,l),1);return;}
 vec4 A=texture(uYd,vec3(vU.xy,0.)),Bz=texture(uYd,vec3(vU.xy,1.));float ao=Bz.z,me=Bz.w;
 vec3 N=normalize(vN),T=normalize(vT-N*dot(vT,N)),Bi=cross(N,T)*(vU.z>.5?1.:-1.);vec2 q2=(Bz.xy*2.-1.)*1.15;vec3 n=normalize(T*q2.x+Bi*q2.y+N*sqrt(max(.05,1.-dot(q2,q2))));
 vec3 c=-log(1.-min(vec3(.985),pow(A.rgb,vec3(1.25))))/2.5;c*=mix(vec3(1.),vC,A.a);
 c=mix(c,uSc[0]*.55,smoothstep(.55,1.,vA.x+(fract(vZ.y*7.7)-.5)*.35)*.45);
 if(vA.y>60.5){float u=smoothstep(2.99,3.01,vM.y);c=mix(vec3(.105,.058,.03)*(.8+.4*ns(vec2(vM.y*5.,vM.x*60.))),vec3(.42,.25,.075),u);n=N;ao=1.;me=u*.8;} // gönder ve pirinç uç
 else if(vA.y>59.5){ // sancak: zemin, kenar şeridi ve sekiz uçlu yıldız hizbin renklerinden; vU 0..1 kumaş yeri
  vec2 u=vU.xy,p=(u-vec2(.44,.5))*vec2(1.3,1.02);float kn=min(min(u.x,1.-u.x)*1.3,min(u.y,1.-u.y)*1.02);float aa=atan(p.y,p.x),fa=abs(mod(aa+.3927,.7854)-.3927),r=length(p);vec2 e=r*vec2(cos(fa),sin(fa)),a0=vec2(.31,0.),b0=.125*vec2(.9239,.3827),t=b0-a0;float y=(t.x*(e.y-a0.y)-t.y*(e.x-a0.x))/length(t),w=max(fwidth(r),.002),wk=max(fwidth(kn),.002);
  c=mix(uCo[3]*.7,uCo[0]*.8,smoothstep(-wk,wk,kn-.085));c=mix(c,uCo[1]*.9,smoothstep(-w,w,y));c*=.93+.14*ns(u*vec2(9.,5.));n=N;ao=1.;me=0.;}
 bool ten=vA.y>31.5&&vA.y<32.5;if(ten)n=normalize(mix(N,n,.45));vec3 Ld=normalize(L+vec3(0.,.30,0.));float nd=dot(n,Ld),h=nd*.5+.5,g=mix(.55,1.,vK);
 // üç ton yerine yumuşak ama belirgin ışık: gravür gibi koyu gölge, sıcak yüz
 float a=mix(smoothstep(.36,.72,h),smoothstep(.46,.60,h),.45)*mix(.45,1.,smoothstep(.25,.8,ao)),hi=smoothstep(.74,.98,h)*ao;if(ten){a=smoothstep(.22,.86,h)*mix(.5,1.,smoothstep(.2,.8,ao));hi*=.35;}
 vec3 sun=mix(vec3(1.),uSc[5]/1.5,.55),gk=mix(vec3(.30,.29,.36),vec3(.47,.47,.55),n.y*.5+.5)*uSc[5].r/1.5;
 vec3 q=c*mix(gk*mix(.30,1.,ao),sun*1.10,a);q+=(c*.22+.006)*hi*sun;q*=g;
 vec3 r=reflect(v,n);float sp=max(dot(r,normalize(L)),0.);
 if(me>.05){float y=r.y+.12*r.x,k2=smoothstep(-.1,.15,y)*(1.-smoothstep(.2,.6,y)),k3=smoothstep(.5,.95,y);vec3 m0=c*(.55+.62*a)*mix(.45,1.,ao);m0+=(c*1.1+.05)*(k2*.45+k3*.42)*mix(.3,1.,a)*ao+vec3(1.,.93,.8)*pow(sp,22.)*.55*a*ao;q=mix(q,m0*g,me);}
 else q+=vec3(.05,.047,.045)*pow(sp,9.)*a*ao;
 float fr=pow(1.-max(dot(n,-v),0.),3.);q+=(c*.55+.012)*uSc[4]*fr*max(n.y+.35,0.)*.55*ao;
 {float f2=smoothstep(15.,45.,l),s=dot(q,vec3(.35,.5,.15));q=max(mix(vec3(s),q,1.+.32*f2),0.)*(1.+f2*.38);}
 if(uFar>.5)q*=mix(1.,.55,smoothstep(.66,.95,1.-max(dot(N,-v),0.)));
 o=vec4(fog(q,d,l),1);}`,YEN_H=COMMON+`in vec3 vC,vN,vW,vM;in vec2 vA;uniform vec3 uEye;out vec4 o;void main(){vec3 d=vW-uEye;float l=length(d);o=vec4(fog(vec3(.0105,.007,.0065),d,l),1);}`,YENI=S.units.some(u=>BOYALI[u.uid]?.yeni),pYen=YENI?prog(YEN_V(false),YEN_F):null,pYeh=YENI?prog(YEN_V(true),YEN_H):null,YENA=S.units.some(u=>BOYALI[u.uid]?.yeni&&BOYALI[u.uid].at),pYat=YENA?prog(YEN_V(false,1),YEN_F):null,pYah=YENA?prog(YEN_V(true,1),YEN_H):null;
const STAT_V=COMMON+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aB;uniform mat4 uVP;out vec3 vC,vN,vW;out vec2 vA;
void main(){int m=int(aB.y+.5);vC=m==13?uSc[7]:m==14?vec3(.3,.29,.29):m==8?vec3(.05,.22,.62):vec3(.15,.11,.08);vN=aN;vW=aP;vA=aB;gl_Position=uVP*vec4(aP,1);}`,pStat=prog(STAT_V,FRAG_LIT);
const QV=`out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,.99999,1);}`;
const pSky=prog(QV,COMMON+SKYF+`in vec2 q;uniform vec3 uF,uR,uU;uniform vec2 uTan;uniform float uT,uNight;uniform sampler2D uTS;out vec4 o;
void main(){vec2 s=q*2.-1.;vec3 d=normalize(uF+uR*s.x*uTan.x+uU*s.y*uTan.y);float su=max(dot(d,SUN),0.);vec2 u=skuv(d);vec4 t=textureLod(uTS,u,0.);vec3 c=t.rgb*2.;
 c+=vec3(1.5,1.12,.78)*uSc[5]*t.a*smoothstep(.99935,.9997,su)*.8;
 if(uNight>.5&&d.y>.1){vec2 g=vec2(u.x*900.*sqrt(1.-d.y*d.y),d.y*150.),k=floor(g);float st=hs(k);vec2 w=fract(g)-.5-(vec2(hs(k+7.),hs(k+13.))-.5)*.6;if(st>.985)c+=vec3(.75,.85,1.)*(st-.98)*45.*t.a*smoothstep(.2,.03,length(w));}
 o=vec4(c,1);}`);
const pQuad=prog(`layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in vec3 aU;uniform mat4 uVP;out vec4 c;out vec3 u;void main(){c=aC;u=aU;gl_Position=uVP*vec4(aP,1);}`,
`in vec4 c;in vec3 u;out vec4 o;void main(){float a=1.,r=length(u.xy);if(u.z>.5&&u.z<1.5)a=smoothstep(1.,.1,r);if(u.z>1.5&&u.z<2.5)a=smoothstep(1.,.9,r)*smoothstep(.5,.62,r);if(u.z>3.5){float an=atan(u.y,u.x),R=.80+.13*abs(sin(an*2.5+u.z*20.))+.05*sin(an*3.+u.z*9.);a=smoothstep(R,R-.42,r)*mix(.8,1.,smoothstep(R*.55,R*.9,r))*smoothstep(-1.,-.45,u.y);}else if(u.z>2.5)a=smoothstep(1.,.97,r)*(.12+.88*smoothstep(.9,.96,r));if(a<=.01)discard;o=vec4(c.rgb*a*(c.a<0.?1.:c.a),c.a<0.?0.:c.a*a);}`);
