// Bekleme hareketleri havuzu: duran her karakter birkaç saniyede bir, kendi zamanında, havuzundan rastgele bir hareket yapar.
// Yalnızca görüntüdür: savaş hesabına (core.js) yazmaz, S.rnd kullanmaz. Emir, nişan ya da çarpışma gelince BOS_KES saniyede söner.
// Yeni hareket eklemek için HAVUZ'a bir satır yetiyor, ayrıntı HAREKET.md'de.
//   ad, kim: 'piyade okcu bey atli atbey dort kanatli iki ahtapot' ya da birim adı (vampir_canavar), ag: ağırlık, sure: [en az, en çok] saniye
//   glsl: gölgelendiricide çalışır. u 0..1 ilerleme, k yumuşak giriş ve çıkış zarfı (kesilince kendisi söner), yn askere göre -1 ya da 1, s1 s2 askere özgü 0..1
//   kos(k): istenirse, görünüme (makeFig'in döndürdüğü k) göre uygun mu
// İnsan ve atlı iskeletinde: q0.xyz sağ el yeri, q0.w gövde dönüşü, q1.xyz silah yönü, q1.w öne eğilme, q2.xyz sol el yeri, q2.w çömelme,
//   q3.y gövde yatışı, q3.z ayak kaldırma (atlıda şahlanma), q3.w sol elin silahı tutması; kb baş (dön, eğ, yatır), hBa at başını indirme, hBs at başını sallama, hEs ön ayak
// Canavar iskeletinde (dort, kanatli, iki, ahtapot): kb bakış, cSah şahlanma, cAg ağız, cEs ön ayak, cSil silkinme, cGer gerinme, cKan kanat açma, cKol kol kaldırma
const BOS_KES=.14,BOS_ILK=[.6,5],BOS_ARA={bey:[2.5,5.5],atbey:[2.5,5.5],atli:[3,8],piyade:[3.5,10],okcu:[3.5,10],canavar:[2,5]};
const BAK='(smoothstep(.04,.2,u)-2.*smoothstep(.42,.6,u)+smoothstep(.82,.98,u))';
const HAVUZ=[
 {ad:'bakin',kim:'piyade okcu bey atli atbey',ag:3,sure:[2.6,4.2],glsl:`kb.x+=yn*.85*${BAK}*hg;q0.w+=yn*.22*${BAK}*hg;kb.y-=.06*k;`},
 {ad:'gerin',kim:'piyade bey',ag:1.3,sure:[2.4,3.2],glsl:`q3.w=mix(q3.w,0.,k);q0=mix(q0,vec4(-.72,.28,-.12,0.),k);q1=mix(q1,vec4(-.45,1.,.1,-.16),k);q2.xyz=mix(q2.xyz,vec3(.76,.34,-.12),k);kb.y-=.38*k;q3.y+=.07*sin(u*9.4)*k;`},
 {ad:'silahabak',kim:'piyade bey atli atbey',ag:1.6,sure:[2.4,3.6],glsl:`q3.w=mix(q3.w,0.,k);q0.xyz=mix(q0.xyz,vec3(.12,-.12,.62),k);q1.xyz=mix(q1.xyz,vec3(.55*sin(u*8.),1.,.12),k);kb.y+=.2*k;kb.x-=.18*k;`},
 {ad:'uzagabak',kim:'piyade okcu bey',ag:1.6,sure:[2.6,4],kos:k=>!(k.fl>1.5),glsl:`q3.w=mix(q3.w,0.,k);q2.xyz=mix(q2.xyz,vec3(-.16,.40,.40),k);kb.x+=yn*.5*sin(u*6.283)*k;q1.w+=.09*k;q2.w+=.03*k;`},
 {ad:'ayakvur',kim:'piyade okcu',ag:1.6,sure:[1.5,2.3],glsl:`q3.z+=.34*k*pow(max(0.,sin(u*18.85)),.8);q3.x*=1.-k*.5;kb.y+=.16*k;q0.w+=yn*.06*sin(u*18.85)*k;`},
 {ad:'silahvur',kim:'piyade',ag:1.3,sure:[1.4,2.1],glsl:`q3.w=mix(q3.w,0.,k*.0);q0.y+=.26*k*pow(abs(sin(u*9.425)),1.6);q1.xyz=mix(q1.xyz,vec3(-.04,1.,.10),k);kb.y-=.08*k;`},
 {ad:'arkadas',kim:'piyade okcu',ag:2,sure:[2.4,3.8],glsl:`q0.w+=yn*.42*k;kb.x+=yn*.75*k;kb.y+=.13*sin(u*26.)*k*smoothstep(.3,.4,u);kb.z+=yn*.1*k;`},
 {ad:'gogusvur',kim:'piyade bey',ag:1,sure:[1.6,2.2],glsl:`q3.w=mix(q3.w,0.,k);q2.xyz=mix(q2.xyz,vec3(-.34,-.24,.36+.34*pow(abs(cos(u*9.425)),2.)),k);q1.w-=.07*k;kb.y-=.12*k;`},
 {ad:'ferahla',kim:'piyade okcu bey',ag:1.6,sure:[2.2,3.4],glsl:`q3.y+=yn*.10*k;q2.w+=.05*k*abs(sin(u*6.283));kb.z-=yn*.16*sin(u*12.57)*k;kb.x+=.12*cos(u*12.57)*k;`},
 {ad:'yayabak',kim:'okcu',ag:1.8,sure:[2.4,3.4],glsl:`q2.xyz=mix(q2.xyz,vec3(-.10,.02,.72),k);q0.xyz=mix(q0.xyz,vec3(.30,-.10+.12*sin(u*14.),.58),k);kb.y+=.2*k;kb.z+=.14*k;`},
 {ad:'sadak',kim:'okcu',ag:1.4,sure:[1.8,2.6],glsl:`q0.xyz=mix(q0.xyz,vec3(-.10,.42+.06*sin(u*20.),-.26),k);q0.w-=.14*k;kb.x-=.45*k;kb.y+=.1*k;`},
 {ad:'sahlan',kim:'atli atbey',ag:1.2,sure:[2.3,3],kos:k=>k.bk!==1&&k.bk!==2,glsl:`q3.z=max(q3.z,.92*smoothstep(.02,.27,u)*(1.-smoothstep(.62,.9,u))*hg);q1.w+=.30*k;kb.y-=.1*k;hBs+=.10*sin(u*22.)*k;`},
 {ad:'eselen',kim:'atli atbey',ag:1.8,sure:[2,3],kos:k=>k.bk!==1,glsl:`hEs=k;hBa+=.38*k;kb.y+=.18*k;`},
 {ad:'bassalla',kim:'atli atbey',ag:1.8,sure:[1.3,2],glsl:`hBs+=.34*sin(u*31.)*k;hBa-=.12*k;`},
 {ad:'otla',kim:'atli',ag:1.3,sure:[3.5,5],glsl:`hBa+=(1.25+.07*sin(u*28.))*k;q1.w+=.07*k;`},
 {ad:'boynunuoksa',kim:'atli atbey',ag:1.3,sure:[2.2,3.2],kos:k=>!(k.fl>1.5),glsl:`q2.xyz=mix(q2.xyz,vec3(-.28,-.34+.07*sin(u*20.),.84),k);q1.w+=.26*k;kb.y+=.2*k;hBa+=.08*k;`},
 {ad:'silahkaldir',kim:'bey atbey',ag:2,sure:[2,2.8],glsl:`q3.w=mix(q3.w,0.,k);q0.xyz=mix(q0.xyz,vec3(-.22,.74+.10*sin(u*15.),.30),k);q1=mix(q1,vec4(-.05,1.,.22,-.05),k);kb.y-=.16*k;`},
 {ad:'isaret',kim:'bey atbey',ag:1.8,sure:[2.2,3.2],kos:k=>!(k.fl>1.5),glsl:`q3.w=mix(q3.w,0.,k);q2.xyz=mix(q2.xyz,vec3(.10,.16,.95),k);q0.w+=.45*sin((u-.5)*4.4)*k;kb.x+=.2*sin((u-.5)*4.4)*k;`},
 {ad:'cbakin',kim:'dort kanatli iki',ag:2,sure:[2.4,3.8],glsl:`kb.x+=yn*.75*${BAK}*hg;kb.y-=.1*k;`},
 {ad:'csahlan',kim:'dort kanatli iki',ag:1.6,sure:[2.4,3.2],glsl:`cSah=.85*smoothstep(.02,.28,u)*(1.-smoothstep(.62,.9,u))*hg;cAg=.55*smoothstep(.2,.32,u)*(1.-smoothstep(.6,.75,u))*hg;kb.y-=.3*k;`},
 {ad:'ceselen',kim:'dort kanatli',ag:1.6,sure:[2,3],glsl:`cEs=k;kb.y+=.34*k;`},
 {ad:'csilkin',kim:'dort kanatli iki',ag:1.6,sure:[1.3,1.9],glsl:`cSil=sin(u*52.)*k*(1.-u*.5);cKan=.18*k;`},
 {ad:'cgerin',kim:'dort kanatli',ag:1.3,sure:[2.6,3.6],glsl:`cGer=k;cAg=.6*smoothstep(.3,.45,u)*(1.-smoothstep(.65,.8,u))*hg;kb.y-=.2*k;`},
 {ad:'ckanat',kim:'kanatli iki',ag:2,sure:[2.2,3.2],glsl:`cKan=k;kb.y-=.18*k;`},
 {ad:'ckukre',kim:'dort kanatli iki',ag:1.6,sure:[1.8,2.6],glsl:`cAg=.7*k;kb.y+=(-.32+.05*sin(u*44.))*k;cGer=.25*k;`},
 {ad:'ckol',kim:'ahtapot',ag:3,sure:[2.6,4],glsl:`cKol=1.15*k;kb.x+=yn*.4*k;`},
 {ad:'ckabar',kim:'ahtapot',ag:1.5,sure:[2,3],glsl:`cGer=k*.7;cAg=.5*k;cSil=.4*sin(u*18.)*k;`},
 // çizgi figürler (haramiler, eski canavarlar): aL aR kol açısı, wR silah, lean eğilme
 {ad:'ebakin',kim:'eski',ag:3,sure:[2.4,4],glsl:`kb.x=yn*.8*${BAK}*hg;`},
 {ad:'egerin',kim:'eski',ag:1.4,sure:[2.2,3],glsl:`aL=mix(aL,2.3,k);aR=mix(aR,2.2,k);lean-=.16*k;`},
 {ad:'esilah',kim:'eski',ag:1.6,sure:[1.6,2.6],glsl:`aR+=k*(.8+.25*sin(u*15.));kb.x=-.2*k;`},
 {ad:'eegil',kim:'eski',ag:1.3,sure:[2,3],glsl:`lean+=(.2+.03*sin(u*20.))*k;`}];
// Gölgelendirici parçaları: hareket numarası iB.z içinde 20 + no (elinde yay hazır duran için 60 + no), kesirde şiddet; iB.w ilerleme
const BOS_GLSL=tur=>HAVUZ.map((h,i)=>(/eski/.test(h.kim)?'eski':/dort|kanatli|iki|ahtapot/.test(h.kim)?'canavar':'insan')===tur?`if(hno==${i}){${h.glsl}}`:'').filter(Boolean).join('\n else ');
const BOS_COZ=`kb=vec3(0.);hg=hu=hBa=hBs=hEs=cSah=cAg=cEs=cSil=cGer=cKan=cKol=0.;hno=int(iB.z+.5);bool hYay=hno>=60;if(hno>=20){hg=clamp((iB.z-float(hno))/.45,0.,1.);hg=hg*hg*(3.-2.*hg);hu=iB.w;hno-=hYay?60:20;}else hno=-1;`;
const BOS_OYNA=tur=>`if(hno>=0){float u=hu,k=smoothstep(0.,.18,u)*(1.-smoothstep(.8,1.,u))*hg,yn=fract(sd*53.3)<.5?-1.:1.;\n ${BOS_GLSL(tur)}}`;
const BOS_BIL='vec3 kb;int hno;float hg,hu,hBa,hBs,hEs,cSah,cAg,cEs,cSil,cGer,cKan,cKol;\n';
// Havuzlar bir kez kurulur: sınıf ya da birim adı -> [[no, ağırlık toplamı], ...]
const BOS_HAV=new Map();
function bosHavuz(kim,uid,k){const id=kim+'|'+uid+'|'+(k.bk||0)+'|'+(k.fl||0);let h=BOS_HAV.get(id);if(h)return h;let t=0;h=[];HAVUZ.forEach((q,i)=>{const l=q.kim.split(' ');if((l.includes(kim)||l.includes(uid))&&(!q.kos||q.kos(k)))h.push([i,t+=q.ag])});h.t=t;BOS_HAV.set(id,h);return h}
const bosKim=(u,k)=>{const g=k.fig||0;if(g===3){const t=k.can[0];return t===2?'ahtapot':t===1?'iki':k.can[12]?'kanatli':'dort'}if(!g)return'eski';const at=g===2||g===5;return u.lord?at?'atbey':'bey':at?'atli':u.type==='okcu'?'okcu':'piyade'};
