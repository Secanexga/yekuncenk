// Kadın erkek karışık birlikler ve asker asker farklar.
// Parça kodu v = yüzler basamağı: 1 yalnız erkek, 2 yalnız kadın; onlar basamağı küme, birler basamağı kümenin 1-3 seçeneği.
// k: birlikteki kadın oranı. Eksi ise figürün aslı kadındır, sayı erkek oranıdır.
const KDN=(()=>{const o={},I=(ad,z)=>{for(const n of ad.split(' '))o[n]={irk:'insan',sac:'%',k:.45,...z}};
 I('yigit y_mizrak y_okcu atli h_kilic h_mizrak h_okcu h_atli',{ku:'@3',es:'#6b4a2f'});I('y_seckin',{k:.4,ku:'@3',sakal:0,kur:1});
 I('v_kilic v_mizrak v_okcu v_atli',{sac:'%*.8',ku:'#8a1f22',es:'#3a2a2c',sakal:0});I('v_seckin',{irk:'kurt',sac:'#4a4036',ku:'#8a1f22'});
 I('p_kilic p_mizrak p_atli p_seckin',{ku:'#c9a566',es:'#7a5236'});I('p_okcu',{k:-.4,ku:'#c9a566'});
 I('b_kilic b_mizrak b_okcu b_seckin b_atli',{ku:'#cbb06a',es:'#6a2a45',sakal:0});
 I('i_kilic iskelet i_mizrak i_okcu i_atli i_seckin',{irk:'iskelet',sac:'#8f8878',ku:'#2f8f88',es:'#4a3f35'});I('k_kilic k_mizrak k_okcu k_atli k_seckin',{irk:'iskelet',sac:'#5b3a26',ku:'#2f9a92',es:'#5b5040'});
 I('e_kilic e_mizrak e_okcu e_atli e_seckin',{irk:'ejder',sac:'#b3702a',ku:'#c9a14a',es:'#5a3a26'});
 I('m_kilic m_okcu',{irk:'deniz',k:-.45,sac:'#a8483a',ku:'#e0b0a0'});I('m_mizrak m_atli',{irk:'deniz',sac:'#a8483a',ku:'#e0b0a0'});I('m_seckin',{irk:'deniz',sac:'#30505f',ku:'#e0b0a0',k:.4});
 I('t_kilic t_mizrak t_okcu t_atli t_seckin',{irk:'deniz',sac:'#3d6a5c',ku:'#7fd6c8',es:'#3a4a50'});
 I('dev d_mizrak d_okcu d_atli',{irk:'dev',sac:'#3f3026',ku:'#cdbb92',es:'#4a3524'});I('s_kilic s_mizrak s_okcu s_atli s_seckin',{irk:'dev',sac:'#cfccc2',ku:'#4f86a8',es:'#6a5a4a'});I('boga',{irk:'yok',k:0});I('d_seckin',{irk:'tas',sac:'#746a5b',ku:'#5f6636',k:.4});
 return o})();
function cesit(f,q,ad){const K=KDN[ad];if(!K||!K.k)return;const S=f.S,r=FIGR[ad].r,T=f.T,nk=r[10],sy=r[4],sx=r[5],dev=nk<1.53,h=dev?1.42:1,zo=dev?.04:0,irk=K.irk,Y=y=>nk+(y-1.56)*h,ek=(b,v,fn)=>{f.on(b);const n0=T.length;fn();for(let i=n0;i<T.length;i++)T[i].v=v};
 // sakal ve bıyık yalnız erkekte, aslı kadın olan figürün uzun saçı yalnız kadında
 for(const t of T)if(t.b===1&&t.v<100&&(t.m===MT.post||t.m===MT.yele||irk==='tas')){const c=[0,1,2].map(e=>(t.p[0][e]+t.p[1][e]+t.p[2][e])/3);if(K.k>0&&!['kurt','ejder'].includes(irk)&&c[2]>.045+zo&&c[1]<Y(irk==='tas'?1.645:1.705)&&Math.abs(c[0])<.13*h)t.v+=100;else if(K.k<0&&c[1]<Y(1.66)&&t.m===MT.yele)t.v+=200}
 if(K.k<0&&irk==='deniz')for(const t of T)if(t.b===0&&t.m!==MT.ten&&t.m!==MT.pul&&t.v<100&&t.p.every(p=>p[1]>1.28&&p[1]<1.46))t.v+=200;
 const c=K.sac,mt=irk==='tas'?'tas':irk==='ejder'?'pul':'yele',P=(x,y,z)=>[x*h,Y(y),z*h+zo],rb=(p,w)=>f.loft([[p[0],p[1]-.014*h,p[2],w*h],[p[0],p[1]+.014*h,p[2],w*h]],5,irk==='tas'?'post':'kumas',K.ku,{cap:0}),
  orgu=(A,w)=>f.tube(A,t=>h*w*(1-.35*t)*(1+(q<1?.2*Math.sin(t*A.length*7.5):0)),S(6,5,4),mt,c);
 if(K.k>0){
  if(irk==='ejder'){ // dişi ejder: geriye yatan tüysü dikenler ve gerdanlık
   const D=(n,L,yk)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0;f.loft([[u*.06,1.8,-.045,.016,.02],[u*.1,1.72+yk,-.17,.017,.02],[u*.13,1.58-L*.5+yk,-.2-L*.4,.002]],4,'pul',i%2?c:'#8a5222')}};
   if(q>1)ek(1,200,()=>D(3,.2,0));else{ek(1,241,()=>D(S(6,4,0),.22,0));ek(1,242,()=>D(S(5,3,0),.1,.08));ek(1,243,()=>{D(S(3,2,0),.3,-.03);f.loft([[0,1.52,.0,.102,.106],[0,1.56,.0,.098,.102]],S(12,8,4),'altin',K.ku,{cap:0})})}
  }else if(q>1)ek(1,200,()=>f.loft([[...P(0,1.72,-.07),.08*h,.04*h],[...P(0,1.5,-.12),.075*h,.035*h],[...P(0,1.33,-.14),.02*h]],5,mt,c));
  else{const ense=()=>f.loft([[...P(0,1.75,-.055),.092*h,.05*h],[...P(0,1.66,-.06),.09*h,.05*h],[...P(0,1.58,-.07),.06*h,.035*h]],S(9,6,4),mt,c,{ref:X_}),yan=(L)=>{for(const s of[1,-1])f.loft([[...P(s*.086,1.77,.03),.018*h,.026*h],[...P(s*.098,1.67,.03),.019*h,.026*h],[...P(s*.09,1.67-L,.05),.003]],S(5,4,3),mt,c)};
   // 1 salık uzun, 2 iki örgü önde, 3 tek kalın örgü sırtta
   ek(1,241,()=>{f.loft([[...P(0,1.75,-.055),.093*h,.05*h],[...P(0,1.62,-.08),.1*h,.05*h],[...P(0,1.46,-.13),.105*h,.042*h],[...P(0,1.3,-.15),.08*h,.03*h],[...P(0,1.2,-.15),.02*h,.01*h]],S(11,7,4),mt,c,{ref:X_,w:q<1?(p,C,Z,i)=>[p[0]*(1+.06*Math.sin(Math.atan2(C,Z)*7+i)),p[1]+(i>2?.03*Math.sin(p[0]*60/h):0),p[2]]:null});yan(.24)});
   ek(1,242,()=>{ense();for(const s of[1,-1]){const A=[P(s*.088,1.72,-.0),P(s*.1,1.6,.03),P(s*.115,1.5,.1),P(s*.105,1.4,.185),P(s*.1,1.27,.2)];orgu(A,.027);rb(A[4],.028)}});
   ek(1,243,()=>{ense();yan(.13);const A=[P(0,1.66,-.09),P(.01,1.55,-.13),P(-.01,1.42,-.18),P(.01,1.28,-.2),P(0,1.12,-.2)];orgu(A,.042);rb(P(0,1.16,-.2),.034);if(q<1&&irk!=='tas')for(const s of[1,-1])f.ell(P(s*.094,1.655,.01),[.011*h,.018*h,.011*h],5,'altin',K.ku)});
   if(irk==='iskelet'&&q<1)ek(1,200,()=>f.loft([[0,Y(1.775),.0,.079,.092],[0,Y(1.795),.0,.08,.093]],12,'altin',K.ku,{cap:0}))}}
 if(q>1)return;
 // erkeklerde sakal çeşitleri (başı tek biçim olan figürlerde)
 const tek=!T.some(t=>t.b===1&&t.v%100>10&&t.v%100<14);
 if(irk==='insan'&&K.sakal!==0&&K.k>0&&tek){ek(1,151,()=>f.loft([[0,1.52,.09,.01],[0,1.56,.085,.036,.028],[0,1.61,.07,.056,.042],[0,1.65,.05,.066,.052]],S(8,6,3),'post',c));ek(1,152,()=>{for(const s of[1,-1])f.loft([[0,1.684,.114,.012,.011],[s*.036,1.678,.108,.014,.013],[s*.066,1.65,.09,.009,.009],[s*.075,1.61,.085,.002]],S(5,4,3),'post',c)})}
 // takılar: omuzdan kuşak, belde kese; boyunda atkı ya da kolye, kolda bağ
 const at=K.es||'#5a3a26',gx=sx/.2;
 if(irk!=='tas'){ek(0,161-100,()=>f.tube([[.15*gx,sy+.03,-.09],[.14*gx,sy+.045,.02],[.08*gx,sy-.09,.165*gx],[-.05*gx,sy-.24,.185*gx],[-.16*gx,sy-.4,.13*gx],[-.19*gx,sy-.44,.0]],.02,S(5,4,3),'deri',at));
  ek(32,62,()=>{const x=.185*(dev?1.35:1),y=r[0]+.02;f.box([x,y,.06],[.05,.11,.1],'deri',at,{ry:.2});f.box([x+.012,y+.035,.06],[.045,.045,.108],'deri','#33211a',{ry:.2});if(q<1){f.ell([-x,y-.03,.07],[.045,.05,.045],7,'deri','#8a6a3a');f.loft([[-x,y+.01,.07,.02],[-x,y+.07,.07,.013]],5,'deri','#6a4a2a')}})}
 if(irk==='insan'||irk==='iskelet')ek(1,71,()=>{f.loft([[0,1.49,.0,.12,.115],[0,1.53,.0,.125,.12],[0,1.575,.0,.1,.1],[0,1.585,-.0,.07,.075]],S(12,8,4),'kumas',K.ku,{cap:0});f.loft([[.05,1.55,-.1,.04,.014],[.07,1.4,-.17,.045,.012],[.08,1.27,-.18,.03,.008]],5,'kumas',K.ku)});
 else ek(0,71,()=>{const n=S(11,7,1);for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2.6,R=dev?.24:.135;f.loft([[Math.sin(a)*R,nk-.03-.1*Math.cos(a)*h,Math.cos(a)*R*(dev?1.25:1.2)+.03,.014*h],[Math.sin(a)*R*1.06,nk-.09-.12*Math.cos(a)*h,Math.cos(a)*R*(dev?1.35:1.3)+.035,.003]],4,'kemik',i%2?K.ku:'#cdbb92')}});
 ek(4,72,()=>{const x=sx,R=(dev?.17:.088);f.loft([[x*1.03,sy-.225,0,R,R*1.06],[x*1.03,sy-.18,0,R*1.04,R*1.1]],S(9,6,4),'kumas',K.ku,{cap:0});if(q<1)f.loft([[x*1.03+R,sy-.2,0,.02,.012],[x*1.03+R*1.25,sy-.3,-.02,.02,.004]],4,'kumas',K.ku)});
 if(irk==='iskelet')ek(0,73,()=>{f.tube([[.06,1.3,.05],[.09,1.36,.42]],.008,4,'ahsap','#8a6a45');for(const s of[1,-1])f.poly([[.083,1.345,.33],[.089,1.36,.42],[.089+s*.03,1.37,.43],[.083+s*.03,1.355,.34]],[0,1,0],'deri','#cfc3a8')});
}
