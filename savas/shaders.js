// Sahne gölgelendiricileri
const COMMON=`
uniform float uSm;uniform vec3 uSc[8];const vec3 L=${V3(L)};const vec3 SUN=${V3(SUN)};
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 fog(vec3 c,vec3 d,float l){float s=max(dot(d,SUN)/length(d),0.);vec3 h=mix(uSc[3],uSc[4],pow(s,5.));h*=mix(.32,1.,uSm);return mix(h,c,mix(exp(-l*.004),exp(-l*l*.0000088),uSm));}`;
// uSc: 0 zemin koyu, 1 zemin açık, 2 ot, 3 sis, 4 güneş yönünde sis, 5 ışık, 6 gölge ışığı, 7 ağaç
const FRAG_LIT=COMMON+`in vec3 vC,vN,vW;in vec2 vA;uniform vec3 uEye;uniform float uSh,uT;uniform sampler2D uGT;out vec4 o;
void main(){vec3 d=vW-uEye;float l=length(d);vec3 v=d/l,n=normalize(vN);if(dot(n,v)>0.)n=-n;
 vec3 c=vC;float ao=1.;
 if(vA.y>11.5&&vA.y<12.5){vec3 g=texture(uGT,(vW.xz-vec2(-300.,-160.))/600.).rgb/1.4;c=g*(.86+.28*ns(vW.xz*1.7)*(1.-smoothstep(30.,110.,l))+.14*smoothstep(30.,110.,l));if(vA.x>.05)c=mix(c*.8,uSc[2]*1.12,smoothstep(.9,2.,vA.x));
  if(uSm<.5){float g=ns(vW.xz*.09)*.55+ns(vW.xz*.45)*.35+ns(vW.xz*2.1)*.35;if(vA.x<.5)c*=.25+.6*g*g;else if(vA.x>1.5)c*=1.2;else c*=.4;}}
 if(vA.y>12.5&&vA.y<13.5){c*=.62+.75*hs(floor(vW.xz*.16))+.25*ns(vW.xz*2.+vW.y);}
 if(vA.y>14.5&&vA.y<15.5){float w=ns(vec2(vW.x*.10,vW.z*.42)+uT*.25)*.5+ns(vec2(vW.x*.35,vW.z*1.3)-uT*.4)*.5,fr=pow(1.-clamp(-v.y,0.,1.),4.),su=max(dot(normalize(vec3(v.x,-v.y,v.z)),SUN),0.);vec3 rf=mix(uSc[3],uSc[4],pow(su,4.))*(.8+.3*w);c=mix(vec3(.05,.11,.13)+uSc[3]*.25,rf,.25+.7*fr);c+=uSc[4]*smoothstep(.62,.74,w)*(.12+pow(su,24.)*.9);o=vec4(fog(c*mix(.6,1.,uSm),d,l*.8),1);return;}
 if(uSh>.5){o=vec4(fog(mix(uSc[0]*.12,uSc[0]*.42,uSm),d,l),1);return;}
 float df=max(dot(n,L),0.);if(vA.y<11.5)df=mix(df,smoothstep(.05,.4,df)*.8,uSm);vec3 k=uSc[5]*df*.92+uSc[6]+vec3(.12)*n.y;
 float rim=pow(1.-max(dot(n,-v),0.),2.5)*max(dot(v,normalize(vec3(SUN.x,0,SUN.z))),0.);
 if(vA.y<11.5)ao=vA.y>8.5&&vA.y<9.5?1.:vA.x;
 vec3 q=c*k*ao;if(vA.y>7.5&&vA.y<8.5)q+=c*.12;if(vA.y<11.5)q+=vec3(1.,.72,.48)*uSc[5].r*rim*.34*ao;
 if(vA.y>8.5&&vA.y<9.5)q=c*2.6;
 o=vec4(fog(q,d,l),1);}`;
const MEN_V=COMMON+`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aB;layout(location=3)in vec4 iA;layout(location=4)in vec4 iB;layout(location=5)in vec4 iC;layout(location=6)in vec4 aC;layout(location=7)in vec2 aW;
uniform mat4 uVP;uniform vec3 uEye;uniform float uT,uSh;uniform int uK;out vec3 vC,vN,vW;out vec2 vA;
uniform vec4 uH,uB1,uB2,uWg,uSt;uniform vec4 uFl;uniform vec3 uCo[4];
// uH: kalça, diz, kol boyu, el x | uB1: hayvan kalça, diz, zf, zr | uB2: boyun y z, kuyruk y z | uWg: kanat x y, binici boyu, solo | uSt: eyer y z, boy, iri
// uFl: binekli, hayvan gövdeli, iki ayaklı, deniz halkı
vec3 p,n;
void rx(float y,float z,float a){float c=cos(a),s=sin(a);p.yz-=vec2(y,z);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c)+vec2(y,z);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rz(float x,float y,float a){float c=cos(a),s=sin(a);p.xy-=vec2(x,y);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c)+vec2(x,y);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void main(){p=aP;n=aN;int b=int(aB.x+.5),m=int(aB.y+.5);
 float ph=iB.x,sp=iB.y,act=iB.w,sd=iC.y,air=iC.w;int ac=int(iB.z+.5);bool mo=uFl.x>.5,bst=uFl.y>.5,bip=uFl.z>.5,mer=uFl.w>.5,solo=uWg.w>.5;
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
 if(b==1)rx(1.55,0.,(-lean*.7+br)*aW.y);
 if(b==25){rx(.97,-.14,((mo?1.2:.1)+am*.35+.08*sin(uT*1.9+sd*40.))*aW.y);p.x+=(sin(uT*1.7+sd*50.-aW.y*2.)*.1+sin(ph)*am*.12)*aW.y*aW.y;}
 if(b==28){float q=aW.y;p.x+=sin(uT*2.+ph*.5+sd*50.-q*4.)*(.05+.16*min(am*1.6,1.))*q;}
 if(up)rx(.95,0.,lean+br);
 if(up&&mo&&arch&&ac==2){float a=iC.x*smoothstep(0.,.45,abs(act)),c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
 if(mer)p.x+=sin(uT*2.+ph*.5+sd*50.)*.05*min(am*1.6,1.);
 if(!mo&&!mer)p.y+=abs(sin(ph))*am*.09;
 if(mo){p*=uWg.z;p+=vec3(0.,uSt.xy);rx(uB1.x,0.,-cos(ph)*am*.09);p.y+=sin(ph+.8)*am*.13;}
 }
 float hgt=(mo||bst)?1.5:1.25,ly=p.y*(bst?.55:1.);
 if(iC.z>0.){float e=iC.z*iC.z;if(mo||bst){float a=1.45*e*(sd>.5?1.:-1.);rz(0.,0.,a);p.y+=.35*e*(bst?1.6:1.);}else{rx(0.,0.,(sd>.4?-1.5:1.5)*e);p.y+=.16*e;}}
 p*=uSt.z*(mo||bst?1.:.95+sd*.1);
 float c=cos(iA.w),s=sin(iA.w);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);
 if(uSh>.5){float h=max(p.y,0.)+air*${7.5.toFixed(1)};p.xz-=L.xz/L.y*h*.75;p.y=.05-air*${7.5.toFixed(1)};}
 p+=iA.xyz;
 vec3 T=uCo[0],SF=uCo[0];
 vec3 k=vec3(.5);bool dr=aC.w>=0.;
 if(m==0)k=T*.75;else if(m==1)k=vec3(.74,.76,.8);else if(m==2)k=vec3(.75,.55,.42);else if(m==3)k=vec3(.42,.3,.18);else if(m==4)k=vec3(.2,.16,.13);
 else if(m==5)k=SF;else if(m==6)k=uCo[3];else if(m==8)k=SF;else if(m==9)k=vec3(1.,.42,.08);
 else if(m==10)k=mix(vec3(1.,.72,.25),uCo[3],.3);else if(m==11)k=vec3(.24,.19,.16);
 if(dr){k=pow(aC.rgb,vec3(1.12))*1.75;float lu=dot(k,vec3(.35,.5,.15));k=max(mix(vec3(lu),k,1.12),0.);k=mix(k,T*(.45+1.5*lu),aC.w);}
 float di=length(iA.xyz-uEye);{float g=dot(k,vec3(.3,.55,.15));k=mix(vec3(g)*vec3(1.05,1.,.93),k,mix(1.,solo?.92:.68,uSm))*mix(1.,solo?.95:.8,uSm);}
 if(!solo&&m<5)k=mix(k,SF*.95,((m==1?.22:0.)+(dr?.3+.2*aC.w:mix(.6,.38,uSm)))*smoothstep(18.,75.,di));
 k*=(.8+.34*fract(sd*13.))*(1.+mix(1.5,.18,uSm)*smoothstep(22.,75.,di));if(iC.z>0.)k*=mix(1.,.45,min(iC.z,1.));
 if(uK==9){if(m==8)k=vec3(iB.x,iB.w,iC.x);else if(m==10)k=vec3(.61,.37,.13);else if(m==4)k=vec3(.11,.09,.075);else if(m==1)k=vec3(.34,.32,.29);}
 vC=k;vN=n;vW=p;vA=vec2(mix(.3,1.,smoothstep(.1,hgt,ly)),float(m));gl_Position=hide?vec4(2,2,2,1):uVP*vec4(p,1);}`;
//@men
const pMen=prog(MEN_V,FRAG_LIT);
const pStat=prog(COMMON+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aB;uniform mat4 uVP;out vec3 vC,vN,vW;out vec2 vA;
void main(){int m=int(aB.y+.5);vC=m==13?uSc[7]:m==14?vec3(.3,.29,.29):vec3(.15,.11,.08);vN=aN;vW=aP;vA=aB;gl_Position=uVP*vec4(aP,1);}`,FRAG_LIT);
const QV=`out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,.99999,1);}`;
const pSky=prog(QV,COMMON+SKYF+`in vec2 q;uniform vec3 uF,uR,uU;uniform vec2 uTan;uniform float uT,uNight;uniform sampler2D uTS;out vec4 o;
void main(){vec2 s=q*2.-1.;vec3 d=normalize(uF+uR*s.x*uTan.x+uU*s.y*uTan.y);float su=max(dot(d,SUN),0.);vec2 u=skuv(d);vec4 t=textureLod(uTS,u,0.);vec3 c=t.rgb*2.;
 c+=vec3(1.5,1.12,.78)*uSc[5]*t.a*smoothstep(.99935,.9997,su)*.8;
 if(uNight>.5&&d.y>.1){vec2 g=vec2(u.x*900.*sqrt(1.-d.y*d.y),d.y*150.),k=floor(g);float st=hs(k);vec2 w=fract(g)-.5-(vec2(hs(k+7.),hs(k+13.))-.5)*.6;if(st>.985)c+=vec3(.75,.85,1.)*(st-.98)*45.*t.a*smoothstep(.2,.03,length(w));}
 o=vec4(c*mix(.32,1.,uSm),1);}`);
const pQuad=prog(`layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in vec3 aU;uniform mat4 uVP;out vec4 c;out vec3 u;void main(){c=aC;u=aU;gl_Position=uVP*vec4(aP,1);}`,
`in vec4 c;in vec3 u;out vec4 o;void main(){float a=1.,r=length(u.xy);if(u.z>.5&&u.z<1.5)a=smoothstep(1.,.1,r);if(u.z>1.5&&u.z<2.5)a=smoothstep(1.,.9,r)*smoothstep(.5,.62,r);if(u.z>2.5)a=smoothstep(1.,.97,r)*(.12+.88*smoothstep(.9,.96,r));if(a<=.01)discard;o=vec4(c.rgb*a*(c.a<0.?1.:c.a),c.a<0.?0.:c.a*a);}`);
