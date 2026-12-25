// Çizim: sahne -> (pürüzsüz | ASCII) -> isteğe bağlı CRT -> arayüz
const cv=root.querySelector(':scope>canvas'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:TEST});if(!gl)throw new Error('webgl2');
gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
const L=(()=>{const a=[-.62,.62,.48],l=Math.hypot(...a);return a.map(x=>x/l)})(),SUN=(()=>{const a=[-.2,.085,1],l=Math.hypot(...a);return a.map(x=>x/l)})();
const V3=a=>`vec3(${a.map(x=>x.toFixed(4))})`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}}
//@shaders
const RAMP=[...' .,:-~=+*oa#%8@'].map(c=>c.charCodeAt(0)-32),NG=95;
const LD=`uniform vec2 uNF;float ldz(float z){z=z*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}`;
const pCell=prog(QV,LD+`in vec2 q;uniform sampler2D uC,uD,uG,uP;uniform float uKeep;out vec4 o;
float ld(ivec2 p,ivec2 m){return ldz(texelFetch(uD,clamp(p,ivec2(0),m),0).r);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy),b=c*ivec2(4,6),M=textureSize(uD,0)-1;float l[6];vec3 S=vec3(0);float mx=0.;
 for(int j=0;j<3;j++)for(int i=0;i<2;i++){vec3 a=vec3(0);for(int k=0;k<4;k++){ivec2 p=b+ivec2(i*2+(k&1),j*2+(k>>1));vec3 t=texelFetch(uC,p,0).rgb;
   float d=ld(p,M),e=min(min(ld(p+ivec2(2,0),M),ld(p-ivec2(2,0),M)),min(ld(p+ivec2(0,2),M),ld(p-ivec2(0,2),M))),g=d-e;if(d<220.)t*=mix(1.,mix(.1,.5,smoothstep(25.,80.,d)),smoothstep(.16+d*.006,.4+d*.012,g));a+=t*.25;}
   float y=dot(a,vec3(.36,.5,.24));y=max(y,max(a.r,max(a.g,a.b))*.62);l[(2-j)*2+i]=y;S+=a/6.;mx=max(mx,y);}
 float ex=pow(1.-exp(-mx*1.75),.82),t[6],mn=1e9;for(int i=0;i<6;i++){t[i]=ex*pow(l[i]/max(mx,1e-4),1.7);mn=min(mn,l[i]);}
 int bi=0,pv=int(texelFetch(uP,c,0).a*255.+.5);
 if(mn>mx*.62){float w=clamp(ex*.9,0.,1.)*${RAMP.length-1}.;int R[${RAMP.length}]=int[${RAMP.length}](${RAMP.join(',')});int ri=int(w+.5);bi=R[ri];for(int k=-1;k<=1;k++){int n=clamp(ri+k,0,${RAMP.length-1});if(uKeep>.5&&R[n]==pv&&abs(w-float(n))<.85)bi=pv;}}
 else{float best=1e9,pe=1e9;for(int g=0;g<${NG};g++){vec4 A=texelFetch(uG,ivec2(g,0),0);vec2 B=texelFetch(uG,ivec2(g,1),0).xy;vec4 d=vec4(t[0],t[1],t[2],t[3])-A;vec2 f=vec2(t[4],t[5])-B;float e=dot(d,d)+dot(f,f);if(e<best){best=e;bi=g;}if(g==pv)pe=e;}
  if(uKeep>.5&&pe<best*1.6+.05)bi=pv;}
 float m=max(S.r,max(S.g,S.b));vec3 h=S/max(m,1e-4);float v=mix(ex,1.,.12);if(bi==0)v=0.;o=vec4(clamp(h*(v*1.05+max(mx-1.,0.)*.4),0.,1.),float(bi)/255.);}`);
const pBlur=prog(QV,`in vec2 q;uniform sampler2D uC;uniform vec2 uS;uniform float uF;out vec4 o;void main(){vec3 s=vec3(0);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);vec3 c=texture(uC,q+uS*float(i)).rgb;if(uF>1.5)c=max(c-.8,0.)*.8;else if(uF>.5){float m=max(c.r,max(c.g,c.b));c*=m*m;}s+=c*g;w+=g;}o=vec4(s/w,1);}`);
const pAsc=prog(QV,`in vec2 q;uniform sampler2D uC,uB,uA;uniform ivec2 uCell,uGrid;uniform float uH;uniform float uFade;out vec4 o;
void main(){ivec2 px=ivec2(gl_FragCoord.x,uH-gl_FragCoord.y),k=min(px/uCell,uGrid-1),r=min(px-k*uCell,uCell-1);vec4 t=texelFetch(uC,ivec2(k.x,uGrid.y-1-k.y),0);int g=int(t.a*255.+.5);
 float a=texelFetch(uA,ivec2(g*uCell.x+r.x,r.y),0).r;vec3 c=t.rgb*(a*1.35+.13)+texture(uB,q).rgb*.6;vec2 n=q-.5;o=vec4(c*(1.-dot(n,n)*.6)*uFade,1);}`);
// Pürüzsüz görünüm: çok örneklemeli sahne, yumuşak ton, ince kontur
const pSmo=prog(QV,LD+`in vec2 q;uniform sampler2D uC,uD,uB;uniform float uFade,uPx;uniform vec4 uGr;out vec4 o;
void main(){vec2 s=uPx/vec2(textureSize(uD,0));vec3 c=texture(uC,q).rgb;float d=ldz(texture(uD,q).r);
 if(d<260.){float a=ldz(texture(uD,q+vec2(s.x,0)).r),b=ldz(texture(uD,q-vec2(s.x,0)).r),e=ldz(texture(uD,q+vec2(0,s.y)).r),f=ldz(texture(uD,q-vec2(0,s.y)).r);
  float g=max(max(d-a,d-b),max(d-e,d-f)),th=.25+d*.012;c*=1.-mix(.72,.25,smoothstep(20.,90.,d))*smoothstep(th,th*2.2,g);}
 c+=texture(uB,q).rgb*.8;c=1.-exp(-c*2.5);c=pow(c,vec3(.80));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,uGr.w);c=mix(c*uGr.rgb,c,smoothstep(.0,.65,l));c=mix(c,c*c*(3.-2.*c),.22);vec2 n=q-.5;o=vec4(c*(1.-dot(n,n)*.45)*uFade,1);}`);
const pLab=prog(`layout(location=0)in vec4 aP;layout(location=1)in vec4 aG;layout(location=2)in float aA;uniform vec2 uR;out vec2 v;out float k;out vec4 c;void main(){v=aP.zw;k=aA;c=aG;gl_Position=vec4(aP.x/uR.x*2.-1.,1.-aP.y/uR.y*2.,0,1);}`,
`in vec2 v;in float k;in vec4 c;uniform sampler2D uA;out vec4 o;void main(){vec4 t=k>.5?texture(uA,v,-.4):vec4(1);o=min(t*c,vec4(t.a*c.a));o.a=t.a*c.a;}`);
const pLot=prog(QV,LOTTES),pSer=prog(QV,SERENITY),pCopy=prog(QV,`in vec2 q;uniform sampler2D uC;out vec4 o;void main(){o=texture(uC,q);}`);
const pQ=pQuad;
// --- kaynaklar
const CH=Array.from({length:95},(_,i)=>String.fromCharCode(32+i)).join('');
gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);let VR=0;
function tex(w,h,i,f,t,d,fl=gl.NEAREST){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,d);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,fl],[gl.TEXTURE_MAG_FILTER,fl],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);x.bytes=w*h*4;return x}
function fbo(c,d){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,c,0);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw'fbo';return f}
const rgba=(w,h,fl)=>{const t=tex(w,h,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,null,fl);return{t,f:fbo(t),w,h}};
function atlas(w,h){const c=document.createElement('canvas');c.width=w*CH.length;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';let fs=h;const fnt=()=>x.font=`bold ${fs}px "DejaVu Sans Mono",Menlo,Consolas,"Courier New",monospace`;do{fnt();fs-=.25}while(x.measureText('M').width>w+.3);fs*=.95;fnt();x.textBaseline='alphabetic';
  [...CH].forEach((s,i)=>{x.save();x.beginPath();x.rect(i*w,0,w,h);x.clip();if('█▓▒░'.includes(s)){x.globalAlpha=[1,.75,.5,.25]['█▓▒░'.indexOf(s)];x.fillRect(i*w,h*.12,w,h*.72)}else if('─│┌┐└┘'.includes(s)){const m=i*w+(w>>1),y=h>>1,q=Math.max(1,Math.round(w/12));if('─┌└'.includes(s))x.fillRect(m,y,w,q);if('─┐┘'.includes(s))x.fillRect(i*w,y,(w>>1)+q,q);if('│┌┐'.includes(s))x.fillRect(m,y,q,h);if('│└┘'.includes(s))x.fillRect(m,0,q,y+q)}else x.fillText(s,i*w+(w-x.measureText(s).width)/2,Math.round(h*.82));x.restore()});
  const d=x.getImageData(0,0,c.width,h).data,o=new Uint8Array(c.width*h);for(let i=0;i<o.length;i++)o[i]=d[i*4+3];return{w,h,o,W:c.width,t:tex(c.width,h,gl.R8,gl.RED,gl.UNSIGNED_BYTE,o,gl.LINEAR)}}
const tG=(()=>{const A=atlas(12,22),g=new Float32Array(NG*2*4);let mx=0;const cov=[];for(let i=0;i<NG;i++){const v=[];for(let j=0;j<3;j++)for(let k=0;k<2;k++){let s=0,n=0;for(let y=Math.floor(j*22/3);y<Math.floor((j+1)*22/3);y++)for(let x=k*6;x<k*6+6;x++){s+=A.o[y*A.W+i*12+x];n++}v.push(s/n/255)}cov.push(v);mx=Math.max(mx,...v)}
  cov.forEach((v,i)=>v.forEach((q,k)=>{g[((k>>2)*NG+i)*4+(k&3)]=Math.min(1,q/mx*1.12)}));return tex(NG,2,gl.RGBA32F,gl.RGBA,gl.FLOAT,g)})();
const G={dr:0,skin:OPT.skin,crt:OPT.crt,q:1,shadow:true,W:0,H:0};let T_={};
const HDR=[gl.R11F_G11F_B10F,gl.RGB,gl.HALF_FLOAT];
function free(){for(const k in T_){const o=T_[k];if(!o)continue;for(const x of Array.isArray(o)?o:[o]){if(x instanceof WebGLTexture)gl.deleteTexture(x);else if(x instanceof WebGLFramebuffer)gl.deleteFramebuffer(x);else if(x instanceof WebGLRenderbuffer)gl.deleteRenderbuffer(x);else if(x.t){gl.deleteTexture(x.t);if(x.f)gl.deleteFramebuffer(x.f)}}}T_={}}
function resize(force){const d=Math.min(devicePixelRatio||1,2560/innerWidth),W=Math.max(320,Math.round(innerWidth*d)),H_=Math.max(240,Math.round(innerHeight*d));if(!force&&W===G.W&&H_===G.H)return;
  G.W=cv.width=W;G.H=cv.height=H_;free();const t=T_,asc=G.skin==='ascii';let b=0;
  if(asc){const w=Math.max(5,Math.round(6*Math.max(1,H_/1100)/Math.sqrt(G.q))),h=Math.round(w*1.83);t.A1=atlas(w,h);G.cw=Math.ceil(W/w);G.ch=Math.ceil(H_/h);G.sw=G.cw*4;G.sh=G.ch*6;t.c0=rgba(G.cw,G.ch);t.c1=rgba(G.cw,G.ch);t.b=[rgba(G.cw,G.ch,gl.LINEAR),rgba(G.cw,G.ch,gl.LINEAR)];b+=G.cw*G.ch*16;G.ms=0}
  else{G.sw=Math.round(W*G.q);G.sh=Math.round(H_*G.q);G.ms=G.q>=.7?Math.min(4,gl.getParameter(gl.MAX_SAMPLES)):0;const bw=W>>3,bh=H_>>3;t.b=[rgba(bw,bh,gl.LINEAR),rgba(bw,bh,gl.LINEAR)];b+=bw*bh*8}
  t.S=tex(G.sw,G.sh,...HDR,null,gl.LINEAR);t.D=tex(G.sw,G.sh,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);t.F=fbo(t.S,t.D);b+=G.sw*G.sh*8;
  if(G.ms){const rb=(f,at)=>{const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,G.ms,f,G.sw,G.sh);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,at,gl.RENDERBUFFER,r);return r};t.M=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,t.M);t.r1=rb(gl.R11F_G11F_B10F,gl.COLOR_ATTACHMENT0);t.r2=rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){t.M=null;G.ms=0}else b+=G.sw*G.sh*8*G.ms}
  if(G.crt){const v=asc?1:2/3;t.P=rgba(Math.round(W*v),Math.round(H_*v),gl.LINEAR);t.V=rgba(t.P.w>>1,t.P.h>>1,gl.LINEAR);b+=t.P.w*t.P.h*5}
  VR=b+W*H_*12+70e6;G.keep=0}
// --- modeller
const IB=gl.createBuffer();
function vaoOf(d,inst){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);[[3,0],[3,12],[2,24]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)});
  if(inst){gl.bindBuffer(gl.ARRAY_BUFFER,IB);for(let i=3;i<6;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1)}}return{v,n:d.length/8}}
function vaoDr({f,I}){
  const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,2,24],[6,4,32],[7,2,48]].forEach(([i,c,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,c,gl.FLOAT,false,56,o)});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,IB);for(let i=3;i<6;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);return{v,n:I.length,ix:true}}
// c: kontur ve gölgenin ortak köşeli dizini (hafif.js)
function vaoFig({f,I,c}){
  const oz=()=>[[0,3,0],[1,3,12],[2,2,24],[6,4,32],[7,2,48],[8,2,56],[9,3,64]].forEach(([i,c,o])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,c,gl.FLOAT,false,76,o)}),vb=gl.createBuffer();
  const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW);oz();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,IB);for(let i=3;i<6;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);const M={v,n:I.length,ix:true};
  if(c){const w=gl.createVertexArray();gl.bindVertexArray(w);gl.bindBuffer(gl.ARRAY_BUFFER,vb);oz();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,c,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,IB);for(let i=3;i<6;i++){gl.enableVertexAttribArray(i);gl.vertexAttribDivisor(i,1)}gl.bindVertexArray(null);M.c={v:w,n:c.length}}return M}
// Savaştaki her birliğin görünüşü; bayraktar ayrı
const lin=h=>hex(h).map(v=>Math.pow(v,2.2)*1.05+.012),FACT=S.spec.sides.map(s=>LEGD.factions[s.faction]),COLS=FACT.map((f,t)=>{let c=[f.color,f.alt,f.dark,f.trim];if(t&&FACT[0]===f)c=[f.alt,f.color,f.dark,f.trim];return new Float32Array(c.flatMap(lin))});
// Uzaklık basamakları: 0 yakın, 1, 2, 3 orta (konturlu), 4, 5 uzak. Eski görünüşlerin üç ağı bunlara dağıtılır
const bes=k=>{if(k&&k.lod.length===3)k.lod=[0,1,1,1,2,2].map(i=>k.lod[i]);return k};
const LK=[],LKI=new Map();for(const u of S.units)for(const fl of[0,1]){if(fl&&!u.men.some(m=>m.flag))continue;const id=u.uid+(u.bow?"/yay":u.gun?"/top":""),key=id+u.team+fl;if(!LKI.has(key)){const same=u.team&&LKI.get(id+'0'+fl);LKI.set(key,LK.length);const k=same!=null&&same!==0?LK[same].k:bes(makeLook(u.uid,fl,3,u.bow,false,!!u.gun));LK.push({k,eski:!window.KIYAS?null:same!=null&&same!==0?LK[same].eski:bes(makeLook(u.uid,fl,3,u.bow,true)),col:new Float32Array([u.uid.split('_')[0]].flatMap(q=>{const f=LEGD.factions[q];return[f.color,f.alt,f.dark,f.trim].flatMap(lin)})),team:u.team,solo:u.solo?1:0,b:[0,1,2,3,4,5].map(()=>({a:new Float32Array(256*12),n:0}))})}if(fl)u.lkF=LKI.get(key);else u.lk=LKI.get(key);u.vis=LK[u.lk].k.big}
//@scene2
// Aynı türün iki tarafı da ortak ağ ve örnek tamponu kullanır.
const guns=new Map();
// Silah, araba gibi tek parça ağlar: LK'ya kendi örnek tamponuyla girer
function parcaEkle(v,adet){
  const a=[],I=[];for(let j=0;j<v.length;j+=8){I.push(j/8);a.push(...v.slice(j,j+8),0,0,0,-1,0,0)}
  const mesh=vaoDr({f:new Float32Array(a),I:new Uint16Array(I)});
  const k={w:9,hp:PH,bp:PB,rs:1,seat:0,sz:0,s:1,big:1,mo:false,beast:false,biped:0,mer:0,lod:Array(6).fill(mesh)};
  const g={k,team:0,solo:1,b:[0,1,2,3,4,5].map(()=>({a:new Float32Array(adet*12),n:0}))};g.eski=k;g.col=new Float32Array(12);LK.push(g);return g.b[0]}
function parcaKoy(b,x,y,z,yaw,c){const a=b.a,n=b.n;a[n]=x;a[n+1]=y;a[n+2]=z;a[n+3]=yaw;a[n+4]=c[0];a[n+7]=c[1];a[n+8]=c[2];a[n+9]=.5;b.n+=12}
for(const p of S.toplar){
  const high=p.u.gun.high;if(guns.has(high))continue;
  guns.set(high,parcaEkle(gunMesh(high),S.toplar.length))}
const ESYA={araba:()=>arabaMesh(false),araba_kirik:()=>arabaMesh(true),sur:()=>surMesh(false),sur_kirik:()=>surMesh(true),kapi:()=>kapiMesh(0),kapi_acik:()=>kapiMesh(1),kapi_kirik:()=>kapiMesh(2),kule:()=>kuleMesh(),kayik:()=>kayikMesh(),gemi:()=>gemiMesh(),mrd:()=>merdMesh(0),mrd_acik:()=>merdMesh(1),mrd_kirik:()=>merdMesh(2),koc:()=>kocMesh(false),koc_kirik:()=>kocMesh(true)},esyaB={};
for(const e of S.esya)for(const k of[e.tur,e.tur+'_kirik',e.tur+'_acik'])if(ESYA[k]&&!esyaB[k])esyaB[k]=parcaEkle(ESYA[k](),S.esya.length);
const STAT=vaoOf(terrain(S.spec.scene));let idata=new Float32Array(4096*12);
const QB=gl.createBuffer(),qv=gl.createVertexArray();gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,QB);[[3,0],[4,12],[3,28]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,o)});gl.bindVertexArray(null);
// --- kamera
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2]);return[a[0]/l,a[1]/l,a[2]/l]},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const NEAR=.8,FAR=900;let cam;
function setCam(p,t,fov){const f=nrm(sub(t,p)),r=nrm(cross(f,[0,1,0])),u=cross(r,f),ty=Math.tan(fov*Math.PI/360),tx=ty*G.W/G.H;
  const a=(FAR+NEAR)/(NEAR-FAR),b=2*FAR*NEAR/(NEAR-FAR),x=r.map(q=>q/tx),y=u.map(q=>q/ty),z=f.map(q=>-q),m=new Float32Array(16);for(let i=0;i<3;i++){m[i*4]=x[i];m[i*4+1]=y[i];m[i*4+2]=a*z[i];m[i*4+3]=-z[i]}m[12]=-dot(x,p);m[13]=-dot(y,p);m[14]=-a*dot(z,p)+b;m[15]=dot(z,p);
  cam={p,f,r,u,m,tan:[tx,ty]}}
// CRT kavisi: ekran -> görüntü (warp) ve tersi, tıklamalar ve etiketler kaymasın
const warp=(x,y)=>{if(!G.crt)return[x,y];x=x*2-1;y=y*2-1;if(G.crt===1){const a=x*(1+y*y*.031),b=y*(1+x*x*.041);return[a*.5+.5,b*.5+.5]}const k=1+(x*x+y*y)*.025;return[x*k*.5+.5,y*k*.5+.5]};
const unwarp=p=>{if(!G.crt)return p;let x=p[0],y=p[1];for(let i=0;i<4;i++){const w=warp(x,y);x+=p[0]-w[0];y+=p[1]-w[1]}return[x,y]};
const projRaw=(x,y,z)=>{const m=cam.m,w=m[3]*x+m[7]*y+m[11]*z+m[15];if(w<1)return null;return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5,.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5]};
const proj=(x,y,z)=>{const p=projRaw(x,y,z);return p&&unwarp(p)};
function ground(sx,sy){const[x,y]=warp(sx,sy),a=(x*2-1)*cam.tan[0],b=(1-y*2)*cam.tan[1],d=nrm([0,1,2].map(i=>cam.f[i]+cam.r[i]*a+cam.u[i]*b));let t=0,p=cam.p;for(let i=0;i<90;i++){const X=p[0]+d[0]*t,Y=p[1]+d[1]*t,Z=p[2]+d[2]*t,h=Y-height(X,Z);if(h<.05||t>400)return[X,Z,t<=400];t+=d[1]<-.02?Math.max(.05,Math.min(h/-d[1]*.8,20)):Math.max(.3,h*.8)}return[p[0]+d[0]*t,p[2]+d[2]*t,true]}
// --- dörtgenler
let QA=new Float32Array(1<<20),qn=0;
const vx=(p,c,u,w,k)=>{const a=QA,n=qn;a[n]=p[0];a[n+1]=p[1];a[n+2]=p[2];a[n+3]=c[0];a[n+4]=c[1];a[n+5]=c[2];a[n+6]=c[3];a[n+7]=u;a[n+8]=w;a[n+9]=k;qn+=10};
const qq=(a,b,c,d,col,k)=>{if(qn+60>QA.length)return;vx(a,col,-1,-1,k);vx(b,col,1,-1,k);vx(c,col,1,1,k);vx(a,col,-1,-1,k);vx(c,col,1,1,k);vx(d,col,-1,1,k)};
const bill=(x,y,z,s,col,k=1,sy=s)=>{const r=cam.r,u=cam.u,a=r[0]*s,b=r[1]*s,c=r[2]*s,d=u[0]*sy,e=u[1]*sy,f=u[2]*sy;qq([x-a-d,y-b-e,z-c-f],[x+a-d,y+b-e,z+c-f],[x+a+d,y+b+e,z+c+f],[x-a+d,y-b+e,z-c+f],col,k)};
function line(a,b,w,col){const d=sub(b,a),v=sub(a,cam.p),n=nrm(cross(d,v)),l=Math.hypot(v[0],v[1],v[2]),h=Math.max(w,l*(G.skin==='ascii'?.0011:.0006)),o=[n[0]*h,n[1]*h,n[2]*h];qq(sub(a,o),[a[0]+o[0],a[1]+o[1],a[2]+o[2]],[b[0]+o[0],b[1]+o[1],b[2]+o[2]],sub(b,o),col,0)}
const flat=(x,z,s,col,k)=>{const n=s>3?6:1;for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(qn+60>QA.length)return;const p=(a,b)=>{const u=a/n*2-1,w=b/n*2-1,X=x+u*s,Z=z+w*s;vx([X,height(X,Z)+.13,Z],col,u,w,k)};p(i,j);p(i+1,j);p(i+1,j+1);p(i,j);p(i+1,j+1);p(i,j+1)}};
function flushQ(){if(!qn)return;gl.useProgram(pQ.p);gl.uniformMatrix4fv(pQ.u.uVP,false,cam.m);gl.bindVertexArray(qv);gl.bindBuffer(gl.ARRAY_BUFFER,QB);gl.bufferData(gl.ARRAY_BUFFER,QA.subarray(0,qn),gl.STREAM_DRAW);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,qn/10);gl.depthMask(true);gl.disable(gl.BLEND);qn=0}
function dynamics(al){const back=(al-1)*DT,t=S.t+back;
  for(const a of S.gulleler){
    const x=a.px+(a.x-a.px)*al,y=a.py+(a.y-a.py)*al,z=a.pz+(a.z-a.pz)*al,r=a.high?.45:.29;
    line([a.px,a.py,a.pz],[x,y,z],.08,[.74,.62,.46,.5]);bill(x,y,z,r,[.08,.06,.045,1],0);
    bill(x,y+r*.28,z,r*.43,[.55,.47,.38,.85])}
  for(const s of S.stuck){const d=Math.hypot(s.x-cam.p[0],s.z-cam.p[2]);if(d<70)line([s.x,s.y,s.z],[s.x-s.dx*.75,s.y-s.dy*.75,s.z-s.dz*.75],.02,[.32,.25,.18,1]);
    const f=s.fire?clamp(1-s.t/6,0,1):0;if(f>0){const k=.75+.25*Math.sin(t*23+s.x*9);bill(s.x,s.y+.25,s.z,.22*f*k+.05,[1.8,.75,.15,-1],1,.42*f*k+.05);bill(s.x,s.y+.2,s.z,1.1*f,[.16*f,.06*f,.012,-1])}}
  for(const a of S.arrows){const X=a.x+a.vx*back,Y=a.y+a.vy*back,Z=a.z+a.vz*back,v=Math.hypot(a.vx,a.vy,a.vz),n=a.fire?1.5:.95,q=[a.vx/v,a.vy/v,a.vz/v],e=[X-q[0]*n,Y-q[1]*n,Z-q[2]*n];
    if(soy(a.u.fac)==='dev'){bill(X,Y,Z,.17,[.3,.28,.26,1]);continue}if(a.fire){line([X,Y,Z],e,.035,[1.7,.62,.12,-1]);line(e,[X-q[0]*3.6,Y-q[1]*3.6,Z-q[2]*3.6],.03,[.4,.12,.02,-1]);const l=Math.hypot(X-cam.p[0],Y-cam.p[1],Z-cam.p[2]);bill(X,Y,Z,Math.max(.16,l*.0026),[2.4,1.1,.3,-1])}else line([X,Y,Z],e,.025,[.8,.86,1,1])}
  for(const p of S.parts){const d=(p.x-cam.p[0])*cam.f[0]+(p.y-cam.p[1])*cam.f[1]+(p.z-cam.p[2])*cam.f[2];if(d<1)continue;const X=p.x+p.vx*back,Y=p.y+p.vy*back,Z=p.z+p.vz*back;
    if(p.k===4){const f=clamp((p.t+back)/p.life,0,1);bill(X,Y,Z,p.s*(.6+f*2),[.99,.97,.93,p.a*(1-f)])}else if(p.k===2){const f=clamp((p.t+back)/p.life,0,1),a=(1-f)*Math.min(1,f*8);bill(X,Y,Z,p.s*(.35+f*1.1),[2.2*a,(1.1-.7*f)*a,.18*a*(1-f),-1])}else if(p.k===3){const f=clamp((p.t+back)/p.life,0,1),a=1-f;bill(X,Y,Z,p.s*(1-f*.5),[p.c[0]*a,p.c[1]*a,p.c[2]*a,-1])}else if(p.k===1)line([X,Y,Z],[X-p.vx*.04,Y-p.vy*.04,Z-p.vz*.04],.012,[2,1.4,.6,-1]);else{const f=clamp((p.t+back)/p.life,0,1),a=p.a*Math.min(1,f*6)*(1-f)*clamp((d-1)/4,0,1);bill(X,Y+f*.5,Z,p.s*(.6+f*1.3),[DUST[0],DUST[1],DUST[2],a])}}drawFx(al,t)}
// Güçlerin görüntüsü
function ring(x,z,r,c,k=3){const y=height(x,z);for(let i=0;i<20;i++){const a=i*.31416,b=a+.31416,p=(t,q)=>{const X=x+Math.cos(t)*q,Z=z+Math.sin(t)*q;return[X,height(X,Z)+.18,Z]};qq(p(a,r),p(b,r),p(b,r*.94),p(a,r*.94),c,0)}if(k)flat(x,z,r,[c[0]*.25,c[1]*.25,c[2]*.25,-1],1)}
function drawFx(al,t){for(const f of S.fx){const q=f.t/f.dur,a=Math.min(1,f.t*3)*Math.min(1,(f.dur-f.t)*1.5),sx=f.u?f.u.cx:f.x,sz=f.u?f.u.cz:f.z,h=sx!=null?height(sx,sz):0;
    if(f.vis==='bats')for(let i=0;i<46;i++){const an=t*(1.4+i%5*.35)+i*2.4,r=2+(i*7%11)*1.0,X=sx+Math.cos(an)*r*1.3,Z=sz+Math.sin(an)*r,Y=h+2+Math.sin(t*3+i)*1.2+(i%4)*.6,w=.28+.22*Math.sin(t*22+i*3),c=[.03,.015,.03,a],R=cam.r;qq([X,Y,Z],[X+R[0]*.55,Y+w,Z+R[2]*.55],[X+R[0]*.35,Y-.12,Z+R[2]*.35],[X,Y-.15,Z],c,0);qq([X,Y,Z],[X-R[0]*.55,Y+w,Z-R[2]*.55],[X-R[0]*.35,Y-.12,Z-R[2]*.35],[X,Y-.15,Z],c,0)}
    else if(f.vis==='aura'){const L=S.lords[f.team],c=PWC[L.fac];if(f.t<1.4)ring(L.cx,L.cz,f.t*45,c.map(v=>v*(1-f.t/1.4)*.6).concat(-1),0);for(const u of S.units)if(u.team===f.team&&fighting(u))for(let i=0;i<u.men.length;i+=u.solo?1:7){const m=u.men[i];if(!m.alive||m.gone)continue;const p=(t*.7+m.seed)%1;bill(m.x,height(m.x,m.z)+p*2.6+u.air*FLY,m.z,.22*(1-p),[c[0]*.6*a,c[1]*.6*a,c[2]*.6*a,-1])}}
    else if(f.vis==='fog')for(let i=0;i<40;i++){const an=i*2.4+t*.06*(i%2?1:-1),r=f.r*Math.sqrt((i+.5)/40),X=f.x+Math.cos(an)*r,Z=f.z+Math.sin(an)*r;bill(X,height(X,Z)+1.3+Math.sin(t*.7+i)*.5,Z,6.5,[.42,.42,.5,.2*a],1,2.6)}
    else if(f.vis==='ring'){ring(f.x,f.z,f.r*Math.min(1,q*2),[.2*a,1.2*a,.9*a,-1]);for(let i=0;i<14;i++){const an=i*.45,X=f.x+Math.cos(an)*f.r*q,Z=f.z+Math.sin(an)*f.r*q;bill(X,height(X,Z)+q*4,Z,.6,[.15*a,.9*a,.7*a,-1])}}
    else if(f.vis==='frost'){ring(f.x,f.z,f.r,[.35*a,.7*a,1.1*a,-1]);for(let i=0;i<34;i++){const an=i*2.4,r=f.r*Math.sqrt((i+.5)/34),X=f.x+Math.cos(an)*r,Z=f.z+Math.sin(an)*r,H=(.5+(i%4)*.3)*Math.min(1,f.t*3-i*.03);if(H>0)qq([X-.12,height(X,Z),Z],[X+.12,height(X,Z),Z],[X+.03,height(X,Z)+H,Z],[X-.03,height(X,Z)+H,Z],[.5*a,.85*a,1.1*a,a],0)}}
    else if(f.vis==='fire'){if(f.t<.5){const L=f.from,k=f.t/.5;for(let i=0;i<16;i++){const s=clamp(k*1.4-i*.05,0,1),X=L[0]+(f.x-L[0])*s,Z=L[1]+(f.z-L[1])*s;bill(X,height(X,Z)+4*(1-s)+1,Z,1.2+s*2,[1.6,.6,.1,-1])}}flat(f.x,f.z,f.r,[.9*a,.3*a,.05*a,-1],1);for(let i=0;i<90;i++){const an=i*2.4,r=f.r*Math.sqrt((i+.5)/90),X=f.x+Math.cos(an)*r,Z=f.z+Math.sin(an)*r,p=(t*1.5+i*.37)%1;bill(X,height(X,Z)+.4+p*2.2,Z,(.62-p*.45),[1.9*a*(1-p),.75*a*(1-p),.12*a*(1-p),-1],1,1.5-p*.5)}}
    else if(f.vis==='wave'){const r=f.r*Math.min(1,f.t*1.1);if(f.t<1.6){const k=1-f.t/1.6;for(let i=0;i<30;i++){const an=i*.2094,X=f.x+Math.cos(an)*r,Z=f.z+Math.sin(an)*r;bill(X,height(X,Z)+1+k*1.2,Z,1.9,[.25,.6,.72,.6*k],1,1.6*k+.5);bill(X,height(X,Z)+2.1*k+.8,Z,1,[.9,1,1,.5*k])}}flat(f.x,f.z,f.r,[.1,.35,.42,.35*a],1)}
    else if(f.vis==='heal'||f.vis==='light'){const c=f.vis==='heal'?[.2,1,.9]:[1.3,1.15,.6];ring(f.x,f.z,f.r,c.map(v=>v*.7*a).concat(-1));for(let i=0;i<26;i++){const an=i*2.4,r=f.r*Math.sqrt((i+.5)/26),X=f.x+Math.cos(an)*r,Z=f.z+Math.sin(an)*r,p=(t*.5+i*.31)%1;bill(X,height(X,Z)+p*4,Z,.3*(1-p),c.map(v=>v*a*(1-p)).concat(-1))}if(f.vis==='light')for(let i=0;i<5;i++){const X=f.x+Math.cos(i*1.26)*f.r*.6,Z=f.z+Math.sin(i*1.26)*f.r*.6;bill(X,height(X,Z)+9,Z,1.6,[.16*a,.14*a,.07*a,-1],1,11)}}
    else if(f.vis==='roar'){for(let i=0;i<3;i++){const p=f.t*1.4-i*.35;if(p>0&&p<1)ring(f.x,f.z,f.r*p,[1.1*(1-p),.7*(1-p),.25*(1-p),-1],0)}}
    else if(f.vis==='quake'){if(f.t<1.2)ring(f.x,f.z,f.r*f.t/1.2,[.9*(1-f.t/1.2),.7*(1-f.t/1.2),.4*(1-f.t/1.2),-1],0);flat(f.x,f.z,f.r,[.12,.08,.05,.4*a],1)}
    else if(f.vis==='rock'){const L=f.from,X=L[0]+(f.x-L[0])*q,Z=L[1]+(f.z-L[1])*q,Y=height(X,Z)+5*(1-q)+Math.sin(q*PI)*12+1;bill(X,Y,Z,1.8,[.2,.18,.16,1]);bill(X+.4,Y+.4,Z,1.1,[.34,.31,.28,1]);ring(f.x,f.z,f.r,[.9,.3,.1,-1],0)}}}
const bindT=(P,n,t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(P.u[n],i)};
const pass=(P,f,w,h)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h);gl.useProgram(P.p)};
const tri=()=>{gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3)};
const kad=d=>d<8.5?0:d<14?1:d<24?2:d<35?3:d<54?4:5;
let ESKI=false;function drawScene(al,time,decals){const asc=G.skin==='ascii',sm=asc?0:1,t=T_,C=cam;ESKI=!!(window.ESKI&&window.KIYAS);
  gl.bindFramebuffer(gl.FRAMEBUFFER,t.M||t.F);gl.viewport(0,0,G.sw,G.sh);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(S.revision)for(const u of S.units)if(u.team!==u.origin&&LK[u.lk].team!==u.team){
    for(const field of ['lk','lkF'])if(u[field]!=null){
      const key=u.uid+(u.bow?"/yay":"")+u.team+(field==='lk'?0:1);
      if(!LKI.has(key)){LKI.set(key,LK.length);LK.push({...LK[u[field]],team:u.team,b:[0,1,2,3,4,5].map(()=>({a:new Float32Array(256*12),n:0}))})}
      u[field]=LKI.get(key)}}
  for(const k of LK)for(const b of k.b)b.n=0;const m0=C.m,kn=[Math.hypot(1,1/C.tan[0]),Math.hypot(1,1/C.tan[1])],lod=G.hafif?.6:1;
  const ucD=Math.min(.1,Math.max(0,time-ucT));ucT=time;for(const u of S.units)if(u.fly){const air=u.pair+(u.air-u.pair)*al;u.fa=u.solo&&u.dive?air:u.fa+(air-u.fa)*(1-Math.exp(-ucD*(air<u.fa?6:3)))}
  for(const m of S.men){if(m.gone)continue;const u=m.u,x=m.px+(m.x-m.px)*al,z=m.pz+(m.z-m.pz)*al,_=0;let y=(m.bin?DENIZ_Y+.12+Math.sin(time*1.5)*.1:height(x,z))+(m.tir>0?tirY(m)*(1-m.dead):0);const R=3*u.vis;let hv=0,eg=0;
    if(u.fly){if(m.dead){const d=(m.pdead||0)+(m.dead-(m.pdead||0))*al;hv=m.fh*(1-Math.min(1,d*d));y+=hv*FLY}else if(u.fa>.004){m.fh=hv=ucus(m,u,ucD);y+=hv*FLY;eg=1}else m.fh=0}
    const w=m0[3]*x+m0[7]*y+m0[11]*z+m0[15];if(w<-R)continue;{const X=m0[0]*x+m0[4]*y+m0[8]*z+m0[12],Y=m0[1]*x+m0[5]*y+m0[9]*z+m0[13];if(w+X<-R*kn[0]||w-X<-R*kn[0]||w+Y<-R*1.4*kn[1]||w-Y<-R*1.4*kn[1])continue}
    const ws=w/(u.solo?u.vis*2:Math.sqrt(u.vis)),b=LK[m.flag&&u.lkF!=null?u.lkF:u.lk].b[kad(ws*(m.dead>.9?2.2:1)/lod)];let a=b.a,n=b.n;if(n+12>a.length){a=new Float32Array(a.length*2);a.set(b.a);b.a=a}
    a[n]=x;a[n+1]=y;a[n+2]=z;a[n+3]=m.pyaw+wrap(m.yaw-m.pyaw)*al;a[n+4]=m.pph+(m.phase-m.pph)*al;a[n+5]=m.sp;if(u.gun&&!m.dead&&!u.rout&&m.sp<.3&&u.gun.reload>0&&m.action!==1&&m.seed<.55){a[n+6]=1;a[n+7]=Math.min(1,u.gun.reload*1.2)}else{a[n+6]=m.action;a[n+7]=m.pact+(m.act-m.pact)*al}a[n+8]=eg?10+Math.floor((clamp(m.fr,-.6,.6)+.7)/1.4*1000)+(clamp(m.fp,-.6,.6)+.7)/1.4*.999:u.ranged&&u.aim?wrap(Math.atan2(u.aim.cx-x,u.aim.cz-z)-m.yaw):0;a[n+9]=m.seed;a[n+10]=m.dead?(m.pdead||0)+(m.dead-(m.pdead||0))*al:m.rise>0?m.rise:0;a[n+11]=hv;b.n=n+12}
  for(const p of S.toplar)if(p.placed){
    const x=p.px+(p.x-p.px)*al,z=p.pz+(p.z-p.pz)*al;
    parcaKoy(guns.get(p.u.gun.high),x,height(x,z),z,p.pyaw+wrap(p.yaw-p.pyaw)*al,COLS[p.u.team])}
  for(const e of S.esya){const b=esyaB[e.hp<=0?e.tur+'_kirik':e.acik?e.tur+'_acik':e.tur];if(b&&e.su){const k=e.tur==='gemi'?.35:1,x=e.px==null?e.x:e.px+(e.x-e.px)*al,z=e.pz==null?e.z:e.pz+(e.z-e.pz)*al;parcaKoy(b,x,DENIZ_Y+Math.sin(time*1.5*k+e.ph)*.1/k,z,e.yaw+Math.sin(time*.7+e.ph)*.03,COLS[e.team])}else if(b)parcaKoy(b,e.x,SUR&&e.tur!=='koc'&&(e.tur!=='mrd'||e.acik)?yer0(e.x,e.z)*sst(112,150,Math.abs(e.x)):height(e.x,e.z),e.z,e.yaw,COLS[e.team])}
  let off=0;const jobs=[];LK.forEach((k,i)=>k.b.forEach((b,l)=>{if(b.n){if(off+b.n>idata.length){const q=new Float32Array((off+b.n)*2);q.set(idata.subarray(0,off));idata=q}idata.set(b.a.subarray(0,b.n),off);jobs.push([k,l,off*4,b.n/12]);off+=b.n}}));
  gl.bindBuffer(gl.ARRAY_BUFFER,IB);gl.bufferData(gl.ARRAY_BUFFER,idata.subarray(0,off),gl.STREAM_DRAW);
  for(const P of[pMen,pFig,pHul,...(pAtl?[pAtl,pAth]:[]),...(pCan?[pCan,pCah]:[])]){gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.uVP,false,C.m);gl.uniform3fv(P.u.uEye,C.p);gl.uniform1f(P.u.uT,time);gl.uniform1f(P.u.uSm,sm);gl.uniform3fv(P.u['uSc[0]'],SCU)}
  const one=(P,sh,fg,ml=9,ko=0)=>{const U=P.u;gl.useProgram(P.p);gl.uniform1f(U.uSh,sh);for(const[K_,l,o,n]of jobs){const k=ESKI?K_.eski:K_.k;if((k.fig||0)!==fg||l>ml)continue;const h=k.hp,b=k.bp,M_=k.lod[sh?K_.solo?Math.max(1,l):5:l],M=(sh||ko)&&M_.c||M_;if(fg){if(U.uFar)gl.uniform1f(U.uFar,l>3?1:0);gl.uniform1f(U.uGa,k.ga);if(fg<3)gl.uniform1f(U.uKd,k.kd);gl.uniform4f(U.uR1,k.r[0],k.r[1],k.r[2],k.r[3]);gl.uniform4f(U.uR2,k.r[4],k.r[5],k.r[6],k.r[7]);gl.uniform4f(U.uR3,k.r[8],k.r[9],k.r[10],k.r[11]);gl.uniform4fv(U['uPz[0]'],k.pz.a);gl.uniform4f(U.uAt,k.pz.n,k.pz.t,window.ZORLA||0,k.fl);if(fg===2)gl.uniform1f(U.uBk,k.bk);if(fg===3)gl.uniform4fv(U['uRg[0]'],k.can);gl.uniform1f(U.uPx,2*C.tan[1]/G.sh)}gl.uniform1i(U.uK,k.w);gl.uniform4f(U.uH,h.hip,h.knee,h.arm,h.hx);gl.uniform4f(U.uB1,b.hip,b.knee,b.zf,b.zr);gl.uniform4f(U.uB2,b.ny,b.nz,b.ty,b.tz);gl.uniform4f(U.uWg,b.wx,b.wy,k.rs,K_.solo);gl.uniform4f(U.uSt,k.seat,k.sz,k.s,k.big);gl.uniform4f(U.uFl,k.mo?1:0,k.beast?1:0,k.biped,k.mer);gl.uniform3fv(U['uCo[0]'],K_.col);
    gl.bindVertexArray(M.v);gl.bindBuffer(gl.ARRAY_BUFFER,IB);for(let q=0;q<3;q++)gl.vertexAttribPointer(3+q,4,gl.FLOAT,false,48,o+q*16);gl.drawElementsInstanced(gl.TRIANGLES,M.n,gl.UNSIGNED_SHORT,0,n)}},anyF=!ESKI&&jobs.some(j=>j[0].k.fig),anyA=anyF&&pAtl&&jobs.some(j=>j[0].k.fig===2),anyC=anyF&&pCan&&jobs.some(j=>j[0].k.fig===3),men=sh=>{one(pMen,sh,0);if(!anyF)return;if(sh>.5){one(pFig,1,1);if(anyA)one(pAtl,1,2);if(anyC)one(pCan,1,3);return}gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);one(pFig,0,1);if(anyA)one(pAtl,0,2);if(anyC)one(pCan,0,3);gl.cullFace(gl.FRONT);const ml=G.hafif?2:3;one(pHul,0,1,ml,1);if(anyA)one(pAth,0,2,ml,1);if(anyC)one(pCah,0,3,ml,1);gl.disable(gl.CULL_FACE)};
  gl.useProgram(pStat.p);gl.uniformMatrix4fv(pStat.u.uVP,false,C.m);gl.uniform3fv(pStat.u.uEye,C.p);gl.uniform1f(pStat.u.uSh,0);gl.uniform1f(pStat.u.uSm,sm);gl.uniform1f(pStat.u.uT,time);gl.uniform3fv(pStat.u['uSc[0]'],SCU);bindT(pStat,'uGT',TGND,0);gl.bindVertexArray(STAT.v);gl.drawArrays(gl.TRIANGLES,0,STAT.n);
  gl.useProgram(pSky.p);gl.uniform3fv(pSky.u.uF,C.f);gl.uniform3fv(pSky.u.uR,C.r);gl.uniform3fv(pSky.u.uU,C.u);gl.uniform2fv(pSky.u.uTan,C.tan);gl.uniform1f(pSky.u.uT,time);gl.uniform1f(pSky.u.uSm,sm);gl.uniform3fv(pSky.u['uSc[0]'],SCU);gl.uniform1f(pSky.u.uNight,PT.p[2]);bindT(pSky,'uTS',TSKY,0);tri();
  if(G.shadow){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-2,-4);men(1);gl.disable(gl.POLYGON_OFFSET_FILL)}
  decals();flushQ();men(0);dynamics(al);flushQ();gl.disable(gl.DEPTH_TEST);
  if(t.M){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,t.M);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,t.F);gl.blitFramebuffer(0,0,G.sw,G.sh,0,0,G.sw,G.sh,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)}
  const out=G.crt?t.P.f:null,ow=G.crt?t.P.w:G.W,oh=G.crt?t.P.h:G.H;
  const blur=(src,f)=>{pass(pBlur,t.b[0].f,t.b[0].w,t.b[0].h);bindT(pBlur,'uC',src,0);gl.uniform2f(pBlur.u.uS,1/t.b[0].w,0);gl.uniform1f(pBlur.u.uF,f);tri();pass(pBlur,t.b[1].f,t.b[1].w,t.b[1].h);bindT(pBlur,'uC',t.b[0].t,0);gl.uniform2f(pBlur.u.uS,0,(asc?.55:1)/t.b[1].h);gl.uniform1f(pBlur.u.uF,0);tri()};
  if(asc){[t.c0,t.c1]=[t.c1,t.c0];pass(pCell,t.c0.f,G.cw,G.ch);bindT(pCell,'uC',t.S,0);bindT(pCell,'uD',t.D,1);bindT(pCell,'uG',tG,2);bindT(pCell,'uP',t.c1.t,3);gl.uniform1f(pCell.u.uKeep,G.keep);G.keep=1;gl.uniform2f(pCell.u.uNF,NEAR,FAR);tri();blur(t.c0.t,1);
    pass(pAsc,out,ow,oh);bindT(pAsc,'uC',t.c0.t,0);bindT(pAsc,'uB',t.b[1].t,1);bindT(pAsc,'uA',t.A1.t,2);gl.uniform2i(pAsc.u.uCell,t.A1.w,t.A1.h);gl.uniform2i(pAsc.u.uGrid,G.cw,G.ch);gl.uniform1f(pAsc.u.uH,oh);gl.uniform1f(pAsc.u.uFade,1);tri()}
  else{blur(t.S,2);pass(pSmo,out,ow,oh);bindT(pSmo,'uC',t.S,0);bindT(pSmo,'uD',t.D,1);bindT(pSmo,'uB',t.b[1].t,2);gl.uniform2f(pSmo.u.uNF,NEAR,FAR);gl.uniform1f(pSmo.u.uPx,1);gl.uniform4f(pSmo.u.uGr,...(S.spec.scene==='gece'?[.8,.92,1.2,1.05]:[1.0,.86,.86,1.0]));gl.uniform1f(pSmo.u.uFade,1);tri()}
  if(G.crt===1){pass(pCopy,t.V.f,t.V.w,t.V.h);bindT(pCopy,'uC',t.P.t,0);tri();pass(pLot,null,G.W,G.H);bindT(pLot,'Source',t.V.t,0);gl.uniform2f(pLot.u.uSrc,t.V.w,t.V.h);tri()}
  if(G.crt===2){pass(pSer,null,G.W,G.H);bindT(pSer,'tDiffuse',t.P.t,0);gl.uniform1f(pSer.u.scanlineCount,Math.round(G.H/3));tri()}
}
const LBUF=gl.createBuffer(),lv=gl.createVertexArray();gl.bindVertexArray(lv);gl.bindBuffer(gl.ARRAY_BUFFER,LBUF);[[4,0],[4,16],[1,32]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o)});gl.bindVertexArray(null);
function drawHud(){if(window.HUDKAPALI||!ln||!TBAN)return;pass(pLab,null,G.W,G.H);bindT(pLab,'uA',TBAN,0);gl.uniform2f(pLab.u.uR,G.W,G.H);gl.bindVertexArray(lv);gl.bindBuffer(gl.ARRAY_BUFFER,LBUF);gl.bufferData(gl.ARRAY_BUFFER,LB.subarray(0,ln),gl.STREAM_DRAW);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLES,0,ln/9);gl.disable(gl.BLEND)}
