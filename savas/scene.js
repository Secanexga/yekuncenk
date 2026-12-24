// Sahne: renkler, boyanmış gökyüzü ve zemin. Gök ve zemin savaş başında bir kez dokuya boyanır; oynarken yalnızca okunur, bu yüzden zayıf ekran kartını yormaz.
// Renkler ekranda görünecek hâliyle yazılır, inv() ton eğrisinin tersini alır.
const inv=(h,k=1)=>[1,3,5].map(i=>{const t=Math.min(.985,Math.pow(parseInt(h.substr(i,2),16)/255,1.25));return-Math.log(1-t)/2.5*k});
// g: zemin koyu, açık, ot ucu, toprak | sis, güneş yönünde sis | ışık, gölge ışığı | ağaç | gök tepe, orta | bulut ışık, gölge | dağ ışık, gölge | kar 0-1, dağ boyu, yıldız, bulut
const PAINT={
 cayir:{g:['#7e6638','#bb9550','#cfab5c','#8f7048'],fog:'#c99a72',fogS:'#f6c987',li:[1.62,1.2,.78],am:[.36,.32,.38],tr:'#565628',top:'#84748a',mid:'#dca47c',cl:'#f2b07c',cs:'#8a6272',mt:['#c38a66','#6f5668'],p:[.85,1,0,1]},
 orman:{g:['#5f6a30','#9a9044','#b5a450','#7d6638'],fog:'#b0a078',fogS:'#f0cc88',li:[1.5,1.22,.8],am:[.34,.35,.36],tr:'#3f5426',top:'#6f7580',mid:'#cda678',cl:'#f2c488',cs:'#8c7c80',mt:['#9a8a66','#565c60'],p:[.4,.75,0,.9]},
 dag:{g:['#7a6850','#aa9068','#a8985c','#84705c'],fog:'#b498a0',fogS:'#f2c498',li:[1.5,1.2,.92],am:[.36,.35,.44],tr:'#46502e',top:'#66688c',mid:'#c99a96',cl:'#f6ba94',cs:'#84708c',mt:['#b48a78','#5c5270'],p:[1.25,1.5,0,1]},
 col:{g:['#b0803e','#dfb068','#cda55c','#c08a50'],fog:'#e0ae78',fogS:'#ffdc98',li:[1.62,1.26,.8],am:[.4,.34,.34],tr:'#6e6e34',top:'#8c8290',mid:'#e6ae78',cl:'#fcca90',cs:'#b48c84',mt:['#d09a68','#8a6258'],p:[0,.7,0,.45]},
 kar:{g:['#a8a4b4','#e2d8d8','#b8a684','#94867e'],fog:'#c4b0bc',fogS:'#fad4b4',li:[1.35,1.14,.96],am:[.42,.44,.56],tr:'#4e5e58',top:'#6c7494',mid:'#d4a8a8',cl:'#fac8ac',cs:'#8e84a0',mt:['#c8a8a0','#6c6888'],p:[2.6,1.2,0,1]},
 kiyi:{g:['#94784a','#d0ac6c','#b4a45c','#b89460'],fog:'#cca488',fogS:'#fcd094',li:[1.6,1.22,.82],am:[.36,.35,.42],tr:'#56622e',top:'#6e7694',mid:'#dca47c',cl:'#fabc84',cs:'#98788a',mt:['#bc8e74','#6c5c74'],p:[.6,.55,0,1]},
 gece:{g:['#2c3a3e','#4c5c5c','#5a7064','#3c4244'],fog:'#3c4866',fogS:'#7484ac',li:[.6,.7,1.0],am:[.2,.23,.36],tr:'#2a3c38',top:'#0e1630',mid:'#324064',cl:'#7886a8',cs:'#1e2844',mt:['#5a6a8c','#1e2640'],p:[1,1,1,.7]}};
const PT=PAINT[S.spec.scene]||PAINT.cayir,GK=PT.li.map((v,i)=>v*.55+PT.am[i]+.03),alb=h=>inv(h).map((v,i)=>v/GK[i]);
const SCU=new Float32Array([...PT.g.slice(0,3).map(alb),inv(PT.fog),inv(PT.fogS),PT.li,PT.am,alb(PT.tr)].flat()),DUST=inv(PT.fogS).map((v,i)=>v*.62+inv(PT.fog)[i]*.5);
const SKYF=`vec2 skuv(vec3 d){float x=max(asin(clamp(d.y,-1.,1.))+.04,0.);return vec2(atan(d.x,d.z)*.1591549+.5,min(x/(x+.45)*1.28,.999));}`;
const FBM=`const mat2 RT=mat2(.8,.6,-.6,.8);float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*ns(p);p=RT*p*2.03+17.;a*=.5;}return s;}
float rg(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){float n=1.-abs(ns(p)*2.-1.);s+=a*n*n;p=RT*p*2.1+9.;a*=.5;}return s;}`;
function paintSky(){const W=Math.min(innerWidth*(devicePixelRatio||1)>1400?6144:4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),H_=640,t=tex(W,H_,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,null,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);const f=fbo(t);
 const P=prog(QV,COMMON+FBM+`in vec2 q;uniform vec3 uK[9];uniform vec4 uP;out vec4 o;
// dağ sırtı: açı -> yükseklik; güneş yönünde vadi açık kalır
float env(float a){float b=abs(atan(sin(a+.12),cos(a+.12)));return smoothstep(.02,.62,b);}
float crest(float a,int k){vec2 c=vec2(cos(a),sin(a));float f=k==0?2.6:k==1?2.1:3.4;vec2 s=c*f+float(k)*13.7;float r=rg(s)*.75+rg(s*3.1)*.2+ns(c*46.+float(k)*5.)*.05+ns(c*120.)*.018;
 return k==0?.018+r*.085*(.5+.5*env(a)):k==1?.012+r*(.035+.15*env(a)):.004+r*.055*(.25+.75*env(a));}
void main(){float a=(q.x-.5)*6.2831853,tt=q.y/1.28,e=.45*tt/(1.-tt)-.04;vec3 d=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));float su=max(dot(d,SUN),0.),hz=max(e,0.);
 // gök: ufukta altın, yukarı doğru morarır
 vec3 c=mix(mix(uSc[3],uK[1],smoothstep(0.,.13,hz)),uK[0],smoothstep(.1,.75,hz));float near=exp(-pow(acos(min(su,1.))*1.5,1.6));c=mix(c,uSc[4],near*.85*smoothstep(.7,.0,hz));
 c+=uSc[4]*(pow(su,60.)*.55+pow(su,700.)*1.1);
 // bulutlar: alttan ışık alan boyalı kümeler
 vec2 w=d.xz/(hz+.16);w=vec2(w.x*.75,w.y*1.0);vec2 wp=w+vec2(fb(w*.7+3.),fb(w*.7+11.))*1.3;float n=fb(wp*.9),n2=fb((wp-normalize(SUN.xz)*.22)*.9);
 float dn=smoothstep(.43,.56,n+.07*fb(w*7.)-.035),lt=clamp(.3+(n-n2)*8.+near*.35,0.,1.);lt=floor(lt*5.)/5.*.6+lt*.4;
 vec3 cc=mix(uK[3],uK[2],lt);cc=mix(cc,uSc[4]*1.25,near*lt*.8);c=mix(c,cc,dn*uP.w*smoothstep(-.0,.09,hz)*(.94-.5*smoothstep(.5,1.4,hz)));
 // ince şeritler
 float st=smoothstep(.56,.8,fb(vec2(a*2.2+sin(a)*2.,e*34.)));c=mix(c,mix(uK[2],uSc[4],near),st*.55*smoothstep(.34,.12,hz)*smoothstep(.0,.03,hz)*uP.w);
 float mask=1.;
 for(int k=0;k<3;k++){float r=crest(a,k)*uP.y;if(e<r){float dl=.0035,h=r-e,q1=a*9.;
   vec2 s=vec2(a*30.,e*44.)+float(k)*7.;s.x+=h*70.*(ns(vec2(a*11.,float(k)))-.5);s+=(ns(s*.7)-.5)*.8;float g=rg(s*.6)-rg((s+vec2(.42,-.2))*.6);float slope=(crest(a+dl,k)-crest(a-dl,k))*uP.y/(2.*dl);
   float l=clamp(.48+g*1.7+slope*.22*sign(sin(-.2-a)+.0001),0.,1.);l=smoothstep(.2,.8,l);l=floor(l*5.)/5.*.4+l*.6;
   vec3 m=mix(uK[5],uK[4],l);float sn=smoothstep(.0,.014,e-.098+.03*uP.x-.075*(ns(s*vec2(1.1,.35)+3.)-.5)-.045*(ns(s*2.3)-.5)-.034*(1.-l)+(uP.x-1.)*.04);if(k==2)sn*=step(2.,uP.x)*.8;sn*=step(.05,uP.x);
   m=mix(m,mix(uK[5]*1.45+.05,uK[6],l),sn);if(k==2)m=mix(m,mix(uSc[0],uSc[1],l)*1.1,.65);
   float hzf=(k==0?.62:k==1?.3:.3)+.55*exp(-max(e,0.)*(k==2?60.:26.));vec3 fg=mix(uSc[3],uSc[4],pow(su,5.));c=mix(m,fg,clamp(hzf,0.,1.));mask=0.;}}
 if(e<.004)c=mix(c,mix(uSc[3],uSc[4],pow(su,5.)),smoothstep(.02,-.01,e));
 c+=(hs(gl_FragCoord.xy)-.5)*.004;o=vec4(clamp(c*.5,0.,1.),mask);}`);
 gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,W,H_);gl.disable(gl.DEPTH_TEST);gl.useProgram(P.p);gl.uniform1f(P.u.uSm,1);gl.uniform3fv(P.u['uSc[0]'],SCU);
 const sn=inv(S.spec.scene==='gece'?'#a8b8dc':'#fff0dc');gl.uniform3fv(P.u['uK[0]'],new Float32Array([inv(PT.top),inv(PT.mid),inv(PT.cl),inv(PT.cs),inv(PT.mt[0]),inv(PT.mt[1]),sn,sn,sn].flat()));gl.uniform4f(P.u.uP,PT.p[0],PT.p[1],PT.p[2],PT.p[3]);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);gl.deleteFramebuffer(f);gl.deleteProgram(P.p);return t}
// Zemin boyası: x -300..300, z -160..440. Küçük harita da bunu kullanır.
const GR=[-300,-160,600];
function paintGround(){const N=2048,t=tex(N,N,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,null,gl.LINEAR);const f=fbo(t),P=prog(QV,COMMON+FBM+`in vec2 q;uniform vec3 uK[2];uniform float uRv[48];uniform float uRon,uSea;uniform vec4 uHa[6];uniform float uHl[6];uniform vec3 uIr;uniform vec2 uIg[4];out vec4 o;
void main(){vec2 p=vec2(${GR[0]}.,${GR[1]}.)+q*${GR[2]}.;float big=fb(p*.011+4.),m=fb(p*.045+vec2(big*3.)),fi=fb(p*.4);
 float str=ns(vec2(p.x*.35+m*6.,p.y*1.9))*.5+ns(vec2(p.x*.9-m*4.,p.y*3.6))*.5; // yatay fırça darbeleri
 float v=smoothstep(.28,.7,big*.55+m*.45);v=floor(v*6.)/6.*.35+v*.65;vec3 c=mix(uSc[0],uSc[1],v);c=mix(c,uSc[2],smoothstep(.45,.8,m)*.45);c*=.8+.24*str+.22*fi;
 float field=smoothstep(120.,60.,abs(p.x))*smoothstep(130.,60.,abs(p.y+5.));float dirt=smoothstep(.5,.62,fb(p*.03+21.)+.07*field+.06*(fi-.5));c=mix(c,uK[0]*(.86+.3*str),dirt*(.35+.35*field));
 c*=1.-.3*smoothstep(.62,.72,fb(p*.07+40.));
 if(uRon>.5){float z=(p.y+80.)/16.;int i=int(clamp(floor(z),0.,46.));float k=smoothstep(0.,1.,clamp(z-float(i),0.,1.)),rx=mix(uRv[i],uRv[i+1],k),sl=(uRv[i+1]-uRv[i])/16.,D=abs(p.x-rx)/sqrt(1.+sl*sl);D+=5.*(fb(p*.08)-.5);
  c=mix(c,mix(uSc[2],uSc[7]*1.8,.45)*(.8+.4*fi),smoothstep(48.,20.,D)*.6);c=mix(c,uK[0]*1.25,smoothstep(19.,14.,D));c=mix(c,uK[1],smoothstep(10.5,9.,D));}
 if(uIr.z>.5){float d=abs(p.y-uIr.x-3.*sin(p.x*.035+1.))-uIr.y+4.*(fb(p*.13)-.5),g=0.;for(int i=0;i<4;i++)if(uIg[i].y>0.)g=max(g,1.-smoothstep(uIg[i].y-2.,uIg[i].y+4.,abs(p.x-uIg[i].x)));c=mix(c,mix(uSc[2],uSc[7]*1.8,.45)*(.8+.4*fi),smoothstep(22.,3.,d)*.6*(1.-g));c=mix(c,uK[0]*(1.05+.4*fi),max(smoothstep(3.5,.5,d),g*smoothstep(16.,2.,d+3.*str)*.8));c=mix(c,mix(uK[1]*.7,uK[0]*(1.1+.7*(fi-.5)),g),smoothstep(-1.,-3.,d));}
 for(int i=0;i<6;i++)if(uHl[i]!=0.){vec2 d=p-uHa[i].xy;float f=dot(d,uHa[i].zw),l=abs(d.x*uHa[i].w-d.y*uHa[i].z),n=5.*(fi-.5),L=abs(uHl[i]);bool ar=uHl[i]<0.;
  float k=smoothstep(L+2.,L-1.5,l+n)*(ar?smoothstep(4.,1.,abs(f)+n)*.6:smoothstep(-6.,-2.5,f+n)*smoothstep(8.5,5.,f+n));c=mix(c,uK[0]*(ar?1.:.72+.5*smoothstep(1.2,3.6,f))*(.8+.4*fi),k);}
 if(abs(uSea)>.5){c=mix(c,uK[0]*1.2,smoothstep(78.,100.,p.y*sign(uSea)+8.*(m-.5)));c=mix(c,uK[1],smoothstep(106.,112.,p.y*sign(uSea)));}
 o=vec4(clamp(c*1.4,0.,1.),1);}`);
 gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,N,N);gl.disable(gl.DEPTH_TEST);gl.useProgram(P.p);gl.uniform1f(P.u.uSm,1);gl.uniform3fv(P.u['uSc[0]'],SCU);gl.uniform3fv(P.u['uK[0]'],new Float32Array([alb(PT.g[3]),alb(PT.mid).map((v,i)=>v*.45+alb('#5c8c94')[i]*.4)].flat()));
 gl.uniform1fv(P.u['uRv[0]'],Float32Array.from({length:48},(_,i)=>rivX(i*16-80)));gl.uniform1f(P.u.uRon,RIV?1:0);gl.uniform3f(P.u.uIr,IRM?IRM.z:0,IRM?IRM.en:0,IRM?1:0);if(IRM){const a=new Float32Array(8);IRM.g.forEach((g,i)=>a.set([g.x,g.L],i*2));gl.uniform2fv(P.u['uIg[0]'],a)}if(HAT.length){const a=new Float32Array(24),l=new Float32Array(6);HAT.forEach((h,i)=>{a.set([h.x,h.z,h.s,h.c],i*4);l[i]=h.araba?-h.L:h.L});gl.uniform4fv(P.u['uHa[0]'],a);gl.uniform1fv(P.u['uHl[0]'],l)}gl.uniform1f(P.u.uSea,SEA?SEY:0);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
 // küçük harita resmi
 const n=256,s=rgba(n,n);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,s.f);const m=v=>(v-GR[0])/GR[2]*N,mz=v=>(v-GR[1])/GR[2]*N;gl.blitFramebuffer(m(-MAPR),mz(MZ0),m(MAPR),mz(MZ1),0,0,n,n,gl.COLOR_BUFFER_BIT,gl.LINEAR);MAPPX=new Uint8Array(n*n*4);gl.bindFramebuffer(gl.FRAMEBUFFER,s.f);gl.readPixels(0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,MAPPX);gl.deleteFramebuffer(s.f);gl.deleteTexture(s.t);
 gl.bindTexture(gl.TEXTURE_2D,t);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(2,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.MIRRORED_REPEAT);gl.deleteFramebuffer(f);gl.deleteProgram(P.p);return t}
const MAPR=178,MZ0=-158,MZ1=198;let MAPPX=null;const TSKY=paintSky(),TGND=paintGround();
