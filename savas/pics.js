// Birlik resimleri: LegBattle.unitPic(birlik, en) -> 3:4 data URL. Oyunun kendi modellerinden, savaş açık olmadan da çizilir.
const PICS=(()=>{const cache={};let X=null,tm=0;
function open(){const clamp=(x,a,b)=>x<a?a:x>b?b:x,W=360,H_=480;const cv=document.createElement('canvas');cv.width=W;cv.height=H_;const gl=cv.getContext('webgl2',{antialias:false,alpha:true,preserveDrawingBuffer:true});if(!gl)throw new Error('webgl2');
//@progs
//@mesh
//@looks
const FP=`in vec3 vC,vN,vW;in vec2 vA;uniform vec3 uEye;uniform float uFx;out vec4 o;
void main(){vec3 v=normalize(vW-uEye),n=normalize(vN);if(dot(n,v)>0.)n=-n;vec3 K=normalize(vec3(.55*uFx,.5,.67)),R=normalize(vec3(-.8*uFx,.25,-.55));float df=max(dot(n,K),0.);df=mix(df,smoothstep(.05,.55,df)*.85,.6);
 vec3 k=vec3(1.62,1.24,.82)*df+mix(vec3(.13,.09,.11),vec3(.2,.21,.3),n.y*.5+.5);float rim=pow(1.-max(dot(n,-v),0.),2.2)*max(dot(n,R)*.7+.5,0.);
 vec3 c=vC*k*mix(.75,1.,vA.x)+vec3(1.,.62,.3)*rim*.4;if(vA.y>8.5&&vA.y<9.5)c=vC*2.4;c=1.-exp(-c*1.25);c=pow(c,vec3(.95));c=mix(c,c*c*(3.-2.*c),.35);float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.12),0.);o=vec4(c,1);}`;
const pM=prog(MEN_V,FP);
// Kuwahara süzgeci: fırça darbesi etkisi
const pK=prog(QV,`in vec2 q;uniform sampler2D uC;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy),M=textureSize(uC,0)-1;float bv=1e9;vec4 best=vec4(0);const int R=3;
 for(int s=0;s<4;s++){vec4 a=vec4(0);vec3 b=vec3(0);ivec2 d=ivec2((s&1)*2-1,(s>>1)*2-1);for(int j=0;j<=R;j++)for(int i=0;i<=R;i++){vec4 c=texelFetch(uC,clamp(p+ivec2(i,j)*d,ivec2(0),M),0);a+=c;b+=c.rgb*c.rgb;}
  float n=float((R+1)*(R+1));a/=n;b/=n;vec3 v=b-a.rgb*a.rgb;float e=v.r+v.g+v.b;if(e<bv){bv=e;best=a;}}
 float e=0.;for(int i=0;i<8;i++){vec2 r=vec2(cos(float(i)*.785),sin(float(i)*.785))*2.5;e+=texelFetch(uC,clamp(p+ivec2(r),ivec2(0),M),0).a;}e/=8.;
 vec4 c0=texelFetch(uC,p,0);best=mix(best,c0,.3);float line=smoothstep(.0,.5,e)*(1.-smoothstep(.55,1.,e));o=vec4(mix(best.rgb,vec3(.09,.05,.05)*best.a,line*.75),max(best.a,line*.8));}`);
const mk=(w,h,ms)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f}};
const R1=mk(W,H_),ms=gl.createFramebuffer(),n4=Math.min(4,gl.getParameter(gl.MAX_SAMPLES));gl.bindFramebuffer(gl.FRAMEBUFFER,ms);for(const[f,a]of[[gl.RGBA8,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n4,f,W,H_);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r)}
const lin=h=>hex(h).map(v=>Math.pow(v,2.2)*1.05+.012);
// Kadraj: önce bütün figür küçük kadrajda ölçülür, sonra yakınlaştırılır
function shot(k,cls,co,fr){const el=.1,yaw=k.beast?.62:k.sz?1.15:k.mo?.75:k.w===2?-.62:.5,D=30,tx=fr.w,ty=tx*H_/W,e=[Math.sin(yaw)*D*Math.cos(el),fr.y+Math.sin(el)*D,Math.cos(yaw)*D*Math.cos(el)],f=[-Math.sin(yaw)*Math.cos(el),-Math.sin(el),-Math.cos(yaw)*Math.cos(el)],r=[Math.cos(yaw),0,-Math.sin(yaw)],u=[f[1]*r[2]*-1+0,r[0]*f[2]*-1+r[2]*f[0],r[0]*f[1]].map((v,i)=>[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]][i]);
 const dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],m=new Float32Array(16),c=[fr.x*r[0],fr.y,fr.x*r[2]];e[0]+=c[0];e[2]+=c[2];for(let i=0;i<3;i++){m[i*4]=r[i]/tx;m[i*4+1]=u[i]/ty;m[i*4+2]=f[i]/40}m[12]=-dt(r,e)/tx;m[13]=-dt(u,e)/ty;m[14]=-dt(f,e)/40-.2;m[15]=1;
 gl.bindFramebuffer(gl.FRAMEBUFFER,ms);gl.viewport(0,0,W,H_);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(pM.p);const U=pM.u,h=k.hp,b=k.bp;
 gl.uniformMatrix4fv(U.uVP,false,m);gl.uniform3fv(U.uEye,e);gl.uniform1f(U.uT,.6);gl.uniform1f(U.uFx,yaw<0?-1:1);gl.uniform1f(U.uSm,1);gl.uniform1f(U.uSh,0);gl.uniform1i(U.uK,k.w);gl.uniform4f(U.uH,h.hip,h.knee,h.arm,h.hx);gl.uniform4f(U.uB1,b.hip,b.knee,b.zf,b.zr);gl.uniform4f(U.uB2,b.ny,b.nz,b.ty,b.tz);gl.uniform4f(U.uWg,b.wx,b.wy,k.rs,k.beast||cls==='lider'?1:0);gl.uniform4f(U.uSt,k.seat,k.sz,k.s,k.big);gl.uniform4f(U.uFl,k.mo?1:0,k.beast?1:0,k.biped,k.mer);gl.uniform3fv(U['uCo[0]'],co);
 gl.bindVertexArray(k.lod[0].v);for(let i=3;i<6;i++)gl.disableVertexAttribArray(i);const ar=k.w===2;gl.vertexAttrib4f(3,0,0,0,0);gl.vertexAttrib4f(4,k.mo?1.1:.7,k.mo?5:k.beast?2:1.4,ar?2:k.w===7?2:3,ar?.95:k.w===7?.5:k.mo?0:.35);gl.vertexAttrib4f(5,0,.37,0,0);gl.drawElements(gl.TRIANGLES,k.lod[0].n,gl.UNSIGNED_SHORT,0);
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,R1.f);gl.blitFramebuffer(0,0,W,H_,0,0,W,H_,gl.COLOR_BUFFER_BIT,gl.NEAREST)}
const px=new Uint8Array(W*H_*4);
function bounds(){gl.bindFramebuffer(gl.FRAMEBUFFER,R1.f);gl.readPixels(0,0,W,H_,gl.RGBA,gl.UNSIGNED_BYTE,px);let a=W,b=0,c=H_,d=0;for(let y=0;y<H_;y+=2)for(let x=0;x<W;x+=2)if(px[(y*W+x)*4+3]>40){if(x<a)a=x;if(x>b)b=x;if(y<c)c=y;if(y>d)d=y}return[a/W*2-1,b/W*2-1,c/H_*2-1,d/H_*2-1]}
return{gl,cv,W,H:H_,draw(uid){const F=LEG.factions[LEG.units[uid]?LEG.units[uid].faction:uid.replace(/_lider$/,'')],cls=uid.split('_').pop(),co=new Float32Array([F.color,F.alt,F.dark,F.trim].flatMap(lin)),k=makeLook(uid,0,1);
  const z=5*k.big,f0={x:0,y:z*.55,w:z},as=W/H_;shot(k,cls,co,f0);const[a,b,c,d]=bounds();let fr;
  if(k.beast||k.mo){const w=(b-a)/2*f0.w,h=(d-c)/2*f0.w/as,s=Math.max(w*(k.beast?.92:k.sz?.95:.78),h*as*(k.beast?1.02:.96));fr={x:(a+b)/2*f0.w,y:f0.y+(c+d)/2*f0.w/as,w:s}}
  else{const s=k.s*(k.w===7?1.25:1);fr={x:0,y:s*(k.mer?1.12:1.2),w:s*.78}}
  shot(k,cls,co,fr);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H_);gl.disable(gl.DEPTH_TEST);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(pK.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,R1.t);gl.uniform1i(pK.u.uC,0);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
  const L0=k.lod[0];gl.deleteVertexArray(L0.v);if(L0.b)for(const q of L0.b)gl.deleteBuffer(q);return F},kill(){try{gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}cv.width=cv.height=1}}}
// Arka plan: alacalı gün batımı, hizbin rengiyle boyanmış
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgb=(c,a=1)=>`rgba(${c.map(v=>v|0).join()},${a})`,hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
function back(x,w,h,col,seed){let s=seed;const rn=()=>(s=(s*16807)%2147483647)/2147483647,c=hx(col),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,rgb(mixc([92,72,84],c,.42)));g.addColorStop(.45,rgb(mixc([214,150,98],c,.3)));g.addColorStop(.68,rgb(mixc([246,204,136],c,.16)));g.addColorStop(.7,rgb(mixc([150,110,62],c,.2)));g.addColorStop(1,rgb(mixc([52,36,26],c,.2)));x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<46;i++){const y=rn()*h*.66,q=rn();x.fillStyle=rgb(mixc(q<.5?[255,214,150]:[110,80,90],c,.3),.05+rn()*.09);x.beginPath();x.ellipse(rn()*w,y,w*(.12+rn()*.3),h*(.008+rn()*.03),(rn()-.5)*.3,0,7);x.fill()}
 for(const[y,a,k]of[[.6,.35,.10],[.66,.6,.06]]){x.fillStyle=rgb(mixc([96,74,84],c,.25),a);x.beginPath();x.moveTo(0,h*.72);for(let i=0;i<=9;i++)x.lineTo(i/9*w,h*(y-rn()*k));x.lineTo(w,h*.72);x.fill()}
 for(let i=0;i<60;i++){const y=h*(.72+rn()*.28);x.fillStyle=rgb(rn()<.5?[214,166,92]:[60,40,26],.07+rn()*.1);x.beginPath();x.ellipse(rn()*w,y,w*(.05+rn()*.16),h*.006*(1+rn()*2),(rn()-.5)*.3,0,7);x.fill()}
 const v=x.createRadialGradient(w*.5,h*.45,w*.2,w*.5,h*.5,h*.75);v.addColorStop(0,'rgba(255,220,160,.22)');v.addColorStop(.5,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(12,8,14,.55)');x.fillStyle=v;x.fillRect(0,0,w,h)}
return(uid,size=144)=>{const w=Math.max(24,Math.min(360,Math.round(size))),key=uid+w;if(cache[key])return cache[key];try{clearTimeout(tm);if(!X)X=open();const F=X.draw(uid),h=Math.round(w*4/3),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';let sd=7;for(const q of uid)sd=(sd*31+q.charCodeAt(0))%99991;
  const b=document.createElement('canvas');b.width=X.W;b.height=X.H;back(b.getContext('2d'),X.W,X.H,F.color,sd+1);const bx=b.getContext('2d');bx.save();bx.globalAlpha=.55;bx.filter='blur(9px) brightness(0)';bx.drawImage(X.cv,8,8);bx.restore();bx.drawImage(X.cv,0,0);x.drawImage(b,0,0,w,h);
  tm=setTimeout(()=>{if(X){X.kill();X=null}},2500);return cache[key]=c.toDataURL('image/jpeg',.88)}catch(e){console.error(e);return''}}})();
