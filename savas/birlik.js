// Hazır bir figürü soyup başka birliğe giydirir. sil: kemikler, at: atılacak maddeler (kemik:madde), renk: '#eski'->'#yeni' ya da [yeni,madde]
function soyun(f,q,ad,{sil=[],at=[],renk={},kosul=null}={}){const n0=f.T.length;FIG[ad](f,q);const A=new Set(at.map(a=>{const[b,m]=a.split(':');return b+':'+MT[m]})),R=new Map(Object.entries(renk).map(([k,v])=>{const[c,m]=Array.isArray(v)?v:[v];return[fc(k).join(),[fc(c),m&&MT[m]]]}));
 let j=n0;for(let i=n0;i<f.T.length;i++){const t=f.T[i];if(sil.includes(t.b)||A.has(t.b+':'+t.m)||kosul&&kosul(t))continue;const r=R.get(t.c.join());if(r){t.c=r[0];if(r[1])t.m=r[1]}f.T[j++]=t}f.T.length=j;f.on(0)}
// ---- silahlar (el 0 noktasında, silah +y)
const X_=[1,0,0];
function sKargi(f,q,{L=1.75,A=1.1,ucu='#c2c9ce',sap='#5b3d28',tug=null,pas=null,yaprak=.045}={}){const S=f.S;f.on(9).loft([[0,-A,0,.02],[0,-A+.05,0,.023],[0,L-.02,0,.019]],S(7,4,3),'ahsap',sap);
 if(q<2){f.loft([[0,-A-.06,0,.003],[0,-A,0,.021],[0,-A+.07,0,.024]],6,'metal',pas||'#7d858c');f.loft([[0,-.1,0,.026],[0,.12,0,.026]],7,'deri','#3a2417');f.loft([[0,L-.06,0,.027],[0,L+.02,0,.022],[0,L+.05,0,.014]],7,'metal',pas||'#7d858c');
  const Z=[[L+.03,.012],[L+.1,yaprak],[L+.17,yaprak*.85],[L+.34,.002]];for(let i=0;i<3;i++)for(const s of[1,-1])for(const e of[1,-1])f.poly([[s*.011,Z[i][0],0],[s*(i<2?.011:.001),Z[i+1][0],0],[0,Z[i+1][0],e*Z[i+1][1]],[0,Z[i][0],e*Z[i][1]]],fN([s,0,e*.5]),'metal',s*e>0?ucu:pas||'#9aa2a8');
  if(tug)f.loft([[0,L-.04,0,.026],[.0,L-.1,0,.05],[0,L-.2,0,.055],[0,L-.31,0,.012]],S(8,5,4),'yele',tug,{w:q<1?(p,C,Z,i)=>i===3?[p[0],p[1]+.03*Math.sin(Math.atan2(C,Z)*5),p[2]]:p:null})}
 else f.box([0,L+.15,0],[.02,.3,.07],'metal',ucu)}
function sBicak(f,q){f.on(9);if(q<2){f.box([0,.03,0],[.02,.02,.08],'metal','#6b6f70');for(const s of[1,-1])f.poly([[s*.005,.04,-.016],[s*.005,.26,-.008],[0,.33,.004],[0,.24,.02],[0,.04,.018]],[s,0,.2],'metal','#b9c0c5');f.loft([[0,-.07,0,.017],[0,.02,0,.014]],6,'deri','#3a2417')}}
function sYay(f,q,{ah='#7d5031',uc='#cdbf9c',ip='#d8cfb4',ok='#a77e4b',tuy='#cfc3a8',boy=1}={}){const S=f.S,dk='#3a2417',K=[[-.6,-.03],[-.55,-.115],[-.43,-.135],[-.25,-.05],[-.1,.0],[0,-.012],[.1,.0],[.25,-.05],[.43,-.135],[.55,-.115],[.6,-.03]];
 f.on(23).loft((q<2?K:K.filter((_,i)=>i%2<1)).map(([y,z])=>{const g=Math.abs(y)<.12;return[0,y*boy,z,g?.02:.017,g?.024:.014,g?dk:Math.abs(y)>.5?uc:ah,g?'deri':'ahsap']}),S(6,4,3),'ahsap',ah,{ref:X_});
 if(q<2){f.on(24);for(const s of[1,-1])f.loft([[0,s*.56*boy,-.115,.0045],[0,0,-.13,.0045]],3,'kemik',ip,{cap:0});f.on(25).loft([[0,0,0,.007],[0,0,.78,.007]],3,'ahsap',ok,{ref:X_});f.loft([[0,0,.77,.018,.006],[0,0,.86,.001,.001]],4,'metal','#848c93',{ref:X_});for(const r of[0,2.09,4.19])f.box([Math.sin(r)*.018,Math.cos(r)*.018,.08],[.005,.035,.12],'kumas',tuy,{rz:-r})}}
// okluk: sağ kalçada
function kOkluk(f,q,hy,{c='#583927',tuy='#cfc3a8',tuy2='#863028'}={}){if(q>1)return;const S=f.S;f.on(32).loft([[-.21,hy-.3,.05,.05,.04],[-.225,hy+.08,-.09,.06,.05,'#ab8042','altin'],[-.225,hy+.12,-.105,.06,.05]],S(8,5,4),'deri',c);if(q<1)for(let i=0;i<6;i++){const a=i*1.05,x=-.222+Math.cos(a)*.032,z=-.11+Math.sin(a)*.03;f.loft([[x,hy+.08,z,.005],[x-.005,hy+.28,z-.07,.005]],3,'ahsap','#966845');f.box([x-.006,hy+.25,z-.065],[.028,.075,.006],'kumas',i%2?tuy:tuy2,{ry:a,rx:-.3})}}
const B_={yigit:FIGR.yigit,iskelet:FIGR.iskelet};
for(const[k,v]of Object.entries({y_mizrak:'yigit',y_okcu:'yigit',h_kilic:'yigit',h_mizrak:'yigit',h_okcu:'yigit',i_mizrak:'iskelet',i_okcu:'iskelet'}))FIGR[k]=B_[v];
// Kargıcılar: deri pullu göğüslük, uzun kargı, kızıl tuğ
FIG.y_mizrak=(f,q)=>{soyun(f,q,'yigit',{sil:[9,23],kosul:t=>false,renk:{'#848c93':['#7e5538'],'#b9c1c8':'#ab8042'}});sKargi(f,q,{tug:'#9b3624'})};
// Çamlıbel okçuları: zırhsız, çapraz yakalı kaftan
const kaftan=(f,q,c,yaka,kusak)=>{const S=f.S;f.on(0).loft([[0,1.05,0,.166,.132],[0,1.16,.0,.168,.13],[0,1.29,.004,.19,.146],[0,1.41,0,.196,.145],[0,1.5,-.008,.155,.118],[0,1.56,-.008,.078,.078]],S(16,9,5),'kumas',c);if(q<2){f.loft([[.05,1.53,.1,.022,.014],[.0,1.4,.152,.03,.012],[-.08,1.22,.15,.03,.012],[-.13,1.07,.105,.028,.012]],5,'kumas',yaka);f.loft([[-.05,1.53,.1,.022,.014],[-.012,1.42,.146,.024,.01]],5,'kumas',yaka)}};
FIG.y_okcu=(f,q)=>{soyun(f,q,'yigit',{sil:[9,23,0],at:['4:levha','5:levha','4:altin','5:altin'],renk:{'#6c747b':['@1*.8','kumas'],'#848c93':['#70462c','deri']}});kaftan(f,q,'@1*.8','#cfc3a8');f.on(0);if(q<2)f.tube([[.17,1.5,.06],[.03,1.36,.165],[-.13,1.16,.14],[-.19,1.05,.04]],.016,f.S(5,3,3),'deri','#4a2f1f');sYay(f,q);sBicak(f,q);kOkluk(f,q,.98)};
// Haramiler: yamalı yelek, yüzü sarılı
const harami=(f,q,sil)=>{soyun(f,q,'yigit',{sil:[0,...sil],at:['4:levha','5:levha','4:altin','5:altin','4:zirh','5:zirh','30:altin','31:altin'],renk:{'#848c93':['#5a4331','deri'],'#7e2d26':'#ab803c','#71241e':'#986f2e','#ab8042':'#8e6a39','#6c747b':['#6a5d49','kumas'],'#cfc3a8':'#a59673','#b9ac90':'#8d7f60'}});
 const S=f.S;kaftan(f,q,'#8c7c5c','#5d4f38');for(const[v,c]of[[61,'#4f5c40'],[62,'#7d3026'],[63,'#3d4a66']]){f.on(0,v).loft([[0,1.06,0,.19,.155],[0,1.2,.0,.202,.162],[0,1.4,0,.222,.17],[0,1.5,-.01,.18,.137]],S(16,9,5),'kumas',c,{a0:2.05,a1:7.37,cap:0})}f.on(0);
 if(q<2){f.on(1,13);f.loft([[0,1.57,.02,.066,.075],[0,1.62,.02,.075,.09],[0,1.69,.018,.082,.096],[0,1.712,.014,.08,.09]],S(12,7,4),'kumas','#533226',{cap:0});f.on(1,12);f.loft([[0,1.57,.02,.066,.075],[0,1.62,.02,.075,.09],[0,1.69,.018,.082,.096],[0,1.712,.014,.08,.09]],S(12,7,4),'kumas','#38342e',{cap:0});
  f.on(0).loft([[.1,1.5,-.06,.07,.05],[0,1.56,-.02,.11,.1],[-.02,1.6,0,.075,.08]],S(9,6,4),'kumas','#6d3e28');f.on(33).box([-.1,.72,.19],[.09,.1,.006],'kumas','#8e6a39',{rx:-.2,rz:.15});f.box([.08,.62,.215],[.07,.07,.006],'kumas','#4e4433',{rx:-.2,rz:-.2})}};
FIG.h_kilic=(f,q)=>{harami(f,q,[])};
FIG.h_mizrak=(f,q)=>{harami(f,q,[9,23]);sKargi(f,q,{L:1.6,ucu:'#8f928c',pas:'#6d5846',sap:'#724a2e',yaprak:.035})};
FIG.h_okcu=(f,q)=>{harami(f,q,[9,23]);sYay(f,q,{ah:'#6d4429',uc:'#6d4429'});sBicak(f,q);kOkluk(f,q,.98,{c:'#4a3524',tuy2:'#5a4a35'})};
FIG.i_mizrak=(f,q)=>{soyun(f,q,'iskelet',{sil:[9]});sKargi(f,q,{L:1.55,ucu:'#858a84',pas:'#7c5034',sap:'#4a3a2c',yaprak:.04})};
FIG.i_okcu=(f,q)=>{soyun(f,q,'iskelet',{sil:[9,23],at:['0:zirh','5:metal']});sYay(f,q,{ah:'#a39678',uc:'#c9bd9d',ip:'#8d7f62',ok:'#6b5a45',tuy:'#4a4550'});sBicak(f,q);kOkluk(f,q,.98,{c:'#3a2c22',tuy:'#54426d',tuy2:'#4a4550'})};
