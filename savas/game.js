const face=id=>window.anFace?window.anFace(id):"";
// Girdi, kamera, emirler, oyun döngüsü
const view={x:0,z:SUR?-22:-14,d:86,yaw:0,tilt:SUR?.04+.09*SUR.sv:0},goal={...view},sel=new Set(),keys=new Set(),ptr={x:.5,y:.5,in:false};
if(GEM&&!GEM.L)view.z=goal.z=-96;
let paused=true,started=false,speed=1,hover=null,drag=null,lastR={t:0},markers=[],acc=0,last=0,time=0,fps={n:0,t:0,v:0,sim:0,low:0};
let talk=null,auto=false,aimP=-1,ending=false;const ZMIN=16,ZMAX=150,pitchOf=v=>clamp(.12+.42*(Math.log(v.d/ZMIN)/Math.log(ZMAX/ZMIN))**5+v.tilt,.08,1.35);
function applyCam(v){const p=pitchOf(v),y=height(v.x,v.z)+1,c=Math.cos(p)*v.d,e=[v.x-Math.sin(v.yaw)*c,y+Math.sin(p)*v.d,v.z-Math.cos(v.yaw)*c];e[1]=Math.max(e[1],height(e[0],e[2])+3);setCam(e,[v.x,y,v.z],42)}
const clampV=v=>{v.x=clamp(v.x,-FX-45,FX+45);v.z=clamp(v.z,FZ0-50,FZ1+50);v.d=clamp(v.d,ZMIN,ZMAX);v.tilt=clamp(v.tilt,-.4,1.1)};
// Bakışı göz noktasında döndür (Warhammer 3'teki gibi), kamera yerinde kalır
function look(v,dy,dt){const c0=Math.cos(pitchOf(v))*v.d,ex=v.x-Math.sin(v.yaw)*c0,ez=v.z-Math.cos(v.yaw)*c0,ey=Math.sin(pitchOf(v))*v.d;v.yaw+=dy;v.tilt=clamp(v.tilt+dt,-.4,1.1);const p=pitchOf(v);v.d=clamp(ey/Math.sin(p),ZMIN,ZMAX);const c=Math.cos(p)*v.d;v.x=ex+Math.sin(v.yaw)*c;v.z=ez+Math.cos(v.yaw)*c;clampV(v)}
function zoomAt(f,x,y){applyCam(goal);const a=ground(x,y);goal.d=clamp(goal.d*f,ZMIN,ZMAX);applyCam(goal);const b=ground(x,y);if(a[2]&&b[2]){goal.x+=clamp(a[0]-b[0],-30,30);goal.z+=clamp(a[1]-b[1],-30,30)}clampV(goal);applyCam(view)}
function moveCam(dt){const k=c=>keys.has(c),s=goal.d*.95*dt*(k('ShiftLeft')?2:1);let r=(k('KeyD')||k('ArrowRight')?1:0)-(k('KeyA')||k('ArrowLeft')?1:0),f=(k('KeyW')||k('ArrowUp')?1:0)-(k('KeyS')||k('ArrowDown')?1:0);
  if(ptr.in&&!drag&&started){if(ptr.x*innerWidth<4)r=-1;if(ptr.x*innerWidth>innerWidth-5)r=1;if(ptr.y*innerHeight<4)f=1;if(ptr.y*innerHeight>innerHeight-5)f=-1}
  const S_=Math.sin(goal.yaw),C_=Math.cos(goal.yaw);goal.x+=(S_*f-C_*r)*s;goal.z+=(C_*f+S_*r)*s;const tu=((k('KeyQ')||k('KeyZ')?1:0)-(k('KeyE')||k('KeyX')?1:0))*1.4*dt,ti=((k('KeyV')?1:0)-(k('KeyC')?1:0))*.9*dt;if(tu||ti)look(goal,tu,ti);if(k('KeyN'))goal.d*=Math.exp(-1.6*dt);clampV(goal);
  const q=1-Math.exp(-14*dt);for(const n of['x','z','yaw','tilt'])view[n]+=(goal[n]-view[n])*q;view.d*=Math.exp(Math.log(goal.d/view.d)*q)}
// --- seçim ve hedef bulma
function unitAt(x,y){const X=x*G.W,Y=y*G.H;for(let i=RECTS.length-1;i>=0;i--){const r=RECTS[i];if(X>=r[0]&&X<r[0]+r[2]&&Y>=r[1]&&Y<r[1]+r[3])return r[4]}
  let b=null,bd=.024;const as=G.W/G.H,[wx,wy]=warp(x,y);for(const m of S.men){if(!m.alive||m.gone)continue;const hh=m.u.vis,p=projRaw(m.x,height(m.x,m.z)+hh+m.u.air*FLY,m.z);if(!p)continue;let d=Math.hypot((p[0]-wx)*as,p[1]-wy);if(m.u.solo){const q=projRaw(m.x,height(m.x,m.z)+hh*2+m.u.air*FLY,m.z);if(q)d*=.024/Math.max(.024,Math.abs(q[1]-p[1])*1.1)}if(d<bd){bd=d;b=m.u}}return b}
const mine=()=>[...sel].filter(u=>!u.team&&fighting(u));
function pick(u,add){if(!add)sel.clear();if(u&&u.team===RED&&fighting(u)){if(add&&sel.has(u))sel.delete(u);else sel.add(u);say([u],'sec')}}
function plan(a,b){ // sürüklenen çizgi -> her birlik için yer, yön, genişlik
  const us=mine(),dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),yaw=Math.atan2(dz,-dx),lx=dx/len,lz=dz/len;us.sort((p,q)=>(p.cx*lx+p.cz*lz)-(q.cx*lx+q.cz*lz));
  const tot=us.reduce((s,u)=>s+Math.sqrt(u.alive)*u.k.sx,0),gap=3,av=Math.max(len-gap*(us.length-1),us.length*4);let at=0;
  return us.map(u=>{const w=av*Math.sqrt(u.alive)*u.k.sx/tot,files=clamp(Math.round(w/u.k.sx),4,Math.max(4,Math.ceil(u.alive/2))),rows=Math.ceil(u.alive/files),c=at+w/2,dep=(rows-1)/2*u.k.sz;at+=w+gap;return{u,x:a[0]+lx*c-Math.sin(yaw)*dep,z:a[1]+lz*c-Math.cos(yaw)*dep,yaw,files}})}
function movePlan(p){const us=mine();if(!us.length)return[];const cx=us.reduce((s,u)=>s+u.x,0)/us.length,cz=us.reduce((s,u)=>s+u.z,0)/us.length,my=Math.atan2(us.reduce((s,u)=>s+Math.sin(u.yaw),0),us.reduce((s,u)=>s+Math.cos(u.yaw),0)),dir=Math.atan2(p[0]-cx,p[1]-cz),dl=wrap(dir-my),far=Math.hypot(p[0]-cx,p[1]-cz)>10,rot=far&&Math.abs(dl)>1.1?dl:0,s=Math.sin(rot),c=Math.cos(rot);
  return us.map(u=>{const x=u.x-cx,z=u.z-cz;return{u,x:p[0]+x*c+z*s,z:p[1]-x*s+z*c,yaw:wrap((us.length>1?u.yaw:u.yaw)+rot),files:u.files}})}
function issue(pl,run){if(pl.length)snd("fx","tok",{vol:.43,rate:.77});for(const o of pl)orderMove(o.u,o.x,o.z,o.yaw,o.files,run);markers=pl.map(o=>({...o,t:time}))}
function rightUp(){const d=drag;drag=null;if(!d)return;if(aimP>=0){aimP=-1;return}if(!mine().length)return;const now=performance.now();
  if(d.map){const p=d.mp;issue(movePlan([clamp(p[0],-FX,FX),clamp(p[1],FZ0,FZ1)]),false);return}
  const g=ground(ptr.x,ptr.y),moved=Math.hypot(ptr.x-d.x,ptr.y-d.y)>.018;
  if(moved&&d.g[2]&&g[2]&&Math.hypot(g[0]-d.g[0],g[1]-d.g[1])>3){issue(plan(d.g,g),false);lastR={t:0};return}
  const e=unitAt(d.x,d.y);if(e&&e.team===BLU&&e.alive&&!e.gone){for(const u of mine())orderAttack(u,e,true);snd('fx','kilic',{vol:.58});say(mine(),'saldir');markers=[{atk:e,t:time}];return}
  if(!d.g[2])return;const dbl=now-lastR.t<380&&Math.hypot(d.x-lastR.x,d.y-lastR.y)<.02;
  if(dbl){for(const u of mine())if(u.order&&!u.gun)u.order.run=true}else{issue(movePlan(d.g),false);say(mine(),'yuru')}lastR={t:now,x:d.x,y:d.y}}
function boxSel(a,b,add){if(!add)sel.clear();const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);for(const u of S.reds)if(fighting(u)&&u.men.some(m=>{if(!m.alive||m.gone)return false;const p=proj(m.x,height(m.x,m.z)+1,m.z);return p&&p[0]>x0&&p[0]<x1&&p[1]>y0&&p[1]<y1}))sel.add(u)}
const setPtr=e=>{ptr.x=e.clientX/innerWidth;ptr.y=e.clientY/innerHeight;ptr.in=true};
// Fare. Orta tuşta tarayıcının otomatik kaydırması yalnızca mousedown engellenince durur; pencere dinlenir ki sürükleme kopmasın
// Tarayıcı menüsü savaşta hiçbir yerde açılmaz; pencerede ve en önce yakalanır ki düğmeler ve sürükleme de kapsansın
on(window,'contextmenu',e=>e.preventDefault(),true);on(window,'auxclick',e=>e.preventDefault(),true);
const BTN={sel:0,map:0,alt:0,look:1,pan:1,ord:2};
on(cv,'mousedown',e=>{e.preventDefault();window.focus();if(!started||S.over||!$('#menu').hidden)return;if(drag&&e.button!==1)return;setPtr(e);const add=e.shiftKey||e.ctrlKey,base={x:ptr.x,y:ptr.y,sx:e.clientX,sy:e.clientY,lx:e.clientX,ly:e.clientY};
  if(aimP>=0&&e.button===0){castAt();return}if(e.button===1)drag={k:e.shiftKey?'pan':'look',...base,v:{...goal}};
  else if(e.button===0){if(e.altKey&&mine().length)drag=altDrag(base,0);else drag={k:'sel',...base,add,dbl:e.detail===2}}
  else if(e.button===2&&e.altKey&&mine().length)drag=altDrag(base,2);else if(e.button===2)drag={k:'ord',...base,g:ground(ptr.x,ptr.y)}});
function mapGo(e){const p=fromMap(e);goal.x=p[0];goal.z=p[1];clampV(goal)}
// Alt ile sürükleme: düzen bozulmadan taşınır, Ctrl basılıyken yerinde döner, Ctrl bırakılınca taşıma kaldığı yerden sürer
function altDrag(base,btn){const s=mine().map(u=>({u,x:u.x,z:u.z,yaw:u.yaw,files:u.files})),n=s.length;return{k:'alt',btn,...base,s,cx:s.reduce((a,o)=>a+o.x,0)/n,cz:s.reduce((a,o)=>a+o.z,0)/n,g:ground(ptr.x,ptr.y),mx:0,mz:0,rot:0}}
function altMove(d,e,dx){if(e.ctrlKey||e.metaKey){d.rot=wrap(d.rot-dx*.008);d.turn=true;return}const g=ground(ptr.x,ptr.y);if(!g[2])return;if(d.turn||!d.g[2]){d.turn=false;d.g=g;return}d.mx+=g[0]-d.g[0];d.mz+=g[1]-d.g[1];d.g=g}
const altMoved=d=>Math.hypot(d.mx,d.mz)>1||Math.abs(d.rot)>.03;
function altPlan(d=drag){const s=Math.sin(d.rot),c=Math.cos(d.rot),L=d.s.filter(o=>!o.u.team&&fighting(o.u)).map(o=>{const x=o.x-d.cx,z=o.z-d.cz;return{u:o.u,x:d.cx+d.mx+x*c+z*s,z:d.cz+d.mz-x*s+z*c,yaw:wrap(o.yaw+d.rot),files:o.files}});if(!L.length)return L;
  // alan sınırında birlikler tek tek değil topluca kaydırılır, düzen korunur
  const fit=(k,a,b)=>{const lo=Math.min(...L.map(o=>o[k])),hi=Math.max(...L.map(o=>o[k])),m=lo<a?a-lo:hi>b?b-hi:0;for(const o of L)o[k]+=m};fit('x',-FX,FX);fit('z',FZ0,FZ1);return L}
on(window,'mousemove',e=>{setPtr(e);ptr.ui=e.target!==cv;const d=drag;if(!d)return;const dx=e.clientX-d.lx,dy=e.clientY-d.ly;d.lx=e.clientX;d.ly=e.clientY;
  if(d.k==='look')look(goal,-dx*.004,dy*.003);
  if(d.k==='pan'){const s=goal.d*.95/innerHeight,q=dy*s/Math.max(.45,Math.sin(pitchOf(goal))),a=Math.sin(goal.yaw),c=Math.cos(goal.yaw);goal.x+=c*dx*s+a*q;goal.z+=-a*dx*s+c*q;clampV(goal)}
  if(d.k==='alt')altMove(d,e,dx);
  if(d.k==='map')mapGo(e)});
on(window,'mouseup',e=>{const d=drag;if(!d||(d.btn??BTN[d.k])!==e.button)return;setPtr(e);if(d.k==='ord'){rightUp();return}
  if(d.k==='alt'){const pl=altPlan(d);drag=null;if(altMoved(d)&&pl.length){issue(pl,false);say(mine(),'yuru')}return}drag=null;
  if(d.k==='sel'){if(Math.hypot(ptr.x-d.x,ptr.y-d.y)>.012)boxSel(d,ptr,d.add);else{const u=unitAt(ptr.x,ptr.y);if(d.dbl&&u&&u.team===RED)S.reds.filter(o=>o.type===u.type&&fighting(o)).forEach(o=>sel.add(o));else pick(u,d.add)}}});
on(document.documentElement,'mouseleave',()=>ptr.in=false);
on(root,'wheel',e=>{if(e.target.closest('.m'))return;e.preventDefault();setPtr(e);const d=clamp(e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1),-300,300);zoomAt(Math.exp(d*.0016),ptr.x,ptr.y)},{passive:false});
on(window,'blur',()=>{keys.clear();drag=null});on(window,'keyup',e=>{if(e.key==='Alt')e.preventDefault();keys.delete(e.code)});
const groups={},stop=()=>mine().forEach(u=>{halt(u);u.hold=true}),only=f=>{sel.clear();S.reds.filter(u=>fighting(u)&&f(u)).forEach(u=>sel.add(u))};
// lider güçleri: yer ya da alay isteyenler önce nişan bekler
function usePow(i){if(S.over)return;if(aimP===i){aimP=-1;return}if(!canCast(0,i)){snd('fx','tik');return}const p=POW[S.lords[0].fac][i];if(p.t==='point'||p.t==='unit')aimP=i;else cast(0,i)}
function castAt(){const i=aimP,p=POW[S.lords[0].fac][i],g=ground(ptr.x,ptr.y);let u=null;if(p.t==='unit'){u=unitAt(ptr.x,ptr.y);if(!u||!u.team){let bd=12;u=null;for(const q of S.blues)if(q.alive&&!q.gone){const d=Math.hypot(q.cx-g[0],q.cz-g[1]);if(d<bd){bd=d;u=q}}}if(!u)return}
  if(cast(0,i,g[0],g[1],u))aimP=-1;else log(p.t==='unit'||!p.near?'Hedef liderden çok uzak':'Yapılamadı','y')}
function group(n,add){const g=groups[n]?groups[n].filter(u=>!u.team&&fighting(u)):[S.reds[n-1]];if(!add)sel.clear();g.forEach(u=>u&&fighting(u)&&sel.add(u));say(mine(),'sec')}
on(window,'keydown',e=>{if(!started)return;const c=e.code,dg=/^(?:Digit|Numpad)([1-9])$/.exec(c);
  if(e.ctrlKey||e.metaKey){const f={KeyA:()=>only(()=>true),KeyI:()=>only(isInf),KeyC:()=>only(u=>u.big&&!u.solo),KeyM:()=>only(u=>u.type==='okcu')}[c];if(f){e.preventDefault();f()}else if(dg){e.preventDefault();if(sel.size){groups[dg[1]]=mine();log(`Grup ${dg[1]} kaydedildi`,'g')}}return}
  if(c.startsWith('Arrow')||['Space','Backspace','Enter','AltLeft','AltRight'].includes(c))e.preventDefault();
  if(!$('#cik').hidden){if(c==='Escape'&&!e.repeat)hayir();return}
  if(!$('#menu').hidden){if(c==='Escape'&&!e.repeat)begin();return}
  keys.add(c);if(e.repeat)return;if(dg)group(+dg[1],e.shiftKey);
  ({KeyJ:()=>SUR&&kapiAc(0),KeyV:()=>beceriKullan(mine()),KeyB:()=>mine().forEach(u=>feint(u)),KeyG:()=>toggleBow(mine()),KeyP:()=>setPause(!paused),Escape:()=>aimP>=0?aimP=-1:help(),KeyO:()=>setAuto(!auto),KeyT:()=>usePow(0),KeyY:()=>usePow(1),KeyU:()=>usePow(2),Digit0:()=>S.lords[0]&&pick(S.lords[0]),Enter:()=>sel.clear(),NumpadEnter:()=>sel.clear(),Backspace:stop,KeyH:stop,KeyR:toggleRun,KeyK:()=>MATRAKAMI&&setSkin(G.skin==='matrakami'?'smooth':'matrakami'),KeyL:()=>setCrt((G.crt+1)%3),KeyF:full})[c]?.()});
function beceriKullan(list){const a=list.filter(u=>beceri(u));if(!a.length)return;for(const u of a)if(canHazir(u)&&!canKullan(u))log('Önünde ya da yakınında düşman yok','y')}
function toggleBow(list){
  const a=list.filter(u=>u.bow&&u.ammo&&fighting(u)&&!u.panic);if(!a.length)return;
  const on=!a.every(u=>u.ranged);for(const u of a)bowMode(u,on);log(on?'Uzaktan vur':'Hücum','g')}
function toggleRun(){const o=mine().filter(u=>u.order&&!u.gun),run=!o.every(u=>u.order.run);o.forEach(u=>u.order.run=run)}
function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}
function setPause(p){if(S.over)return;paused=p;ui()}function setSkin(s){G.skin=OPT.skin=s;saveOpt();resize(true);ui()}function setCrt(c){G.crt=OPT.crt=c;saveOpt();resize(true);ui()}function setSpeed(s){speed=s;ui()}
function ui(){for(const[k,v]of[['skin',G.skin],['crt',G.crt],['speed',speed]])root.querySelectorAll('[data-'+k+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[k]===String(v)));$('.pause').setAttribute('aria-pressed',paused);$('.pause').textContent=paused?'Devam et':'Duraklat';$('.auto').setAttribute('aria-pressed',auto);const mu=typeof LegSes!=='undefined'&&LegSes.muted;$('.mute').textContent=mu?'Ses kapalı':'Ses açık'}
function help(){if(S.over)return;$('#menu').hidden=false;setPause(true);$('.go').textContent=started?'Savaşa dön':'Savaşı başlat';$('.flee').hidden=!started;keys.clear()}
function setAuto(a){auto=a;log(a?'Komutan yönetiyor, istediğin an sen de emir verebilirsin':'Emirler yine sende','g');ui()}
function begin(){$('#menu').hidden=true;if(!started){snd('fx','boru');if(S.spec.hedef)log('Hedefin: '+S.spec.hedef,'y');$('.hud').hidden=false;sizeHud()}started=true;setPause(false)}
// Çıkış: savaş yarım bırakılır, sonuç yerine {quit:true} döner
let cikP=false;function cikis(){if(S.over)return;cikP=paused;setPause(true);keys.clear();$('#cik p').textContent=S.spec.cikis||'Savaş yarım kalır.';$('#cik').hidden=false;$('.hayir').focus()}
function hayir(){$('#cik').hidden=true;setPause(cikP)}
function flee(){if(S.over)return;S.over={win:false,t:S.t};S.retreat=true;$('#menu').hidden=true;finish()}
function finish(){if(ending)return;ending=true;paused=true;const o=S.over,R=result(),lost=t=>R.sides[t].regiments.reduce((s,r)=>s+r.n0-r.n,0);$('#end h1').textContent=S.retreat?'Geri çekildin':o.baris?'Barış':o.dayan?(o.win?'Dayandın':'Düşman dayandı'):o.win?'Zafer':'Yenilgi';$('#end .txt').textContent=`Savaş ${o.t/60|0} dakika ${(o.t|0)%60} saniye sürdü. Kaybın ${lost(0)}, düşmanın kaybı ${lost(1)} savaşçı.`;
  const tb=$('#end tbody');tb.textContent='';S.units.filter(u=>!u.origin).forEach(u=>{const r=u.lord?null:R.sides[0].regiments.find(q=>q.id===u.rid),tr=document.createElement('tr');for(const v of[u.name,u.lord?(R.sides[0].lord.fell?'yaralı düştü':'ayakta'):u.solo?(r.n?'sağ':'öldü'):r.n+' / '+r.n0,u.kills]){const d=document.createElement('td');d.textContent=v;tr.append(d)}tb.append(tr)});$('#end').hidden=false;ui()}
if(!MATRAKAMI)root.querySelectorAll('.stil').forEach(b=>b.remove());root.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>setSkin(b.dataset.skin));root.querySelectorAll('[data-crt]').forEach(b=>b.onclick=()=>setCrt(+b.dataset.crt));root.querySelectorAll('[data-speed]').forEach(b=>b.onclick=()=>setSpeed(+b.dataset.speed));
$('.gorb').onclick=()=>{const g=$('.gor');g.hidden=!g.hidden;$('.gorb').setAttribute('aria-pressed',!g.hidden)};$('.kapib').onclick=()=>SUR&&kapiAc(0);$('.auto').onclick=()=>setAuto(!auto);$('.pause').onclick=()=>setPause(!paused);$('.helpb').onclick=help;root.querySelectorAll('.cikb').forEach(b=>b.onclick=cikis);$('.evet').onclick=()=>close({quit:true});$('.hayir').onclick=hayir;$('.go').onclick=begin;$('.flee').onclick=flee;$('.mute').onclick=()=>{if(typeof LegSes!=='undefined')try{LegSes.mute(!LegSes.muted)}catch{}ui()};
$('.done').onclick=()=>{const r=result();if(S.retreat){r.winner=1;r.retreated=true;for(const q of r.sides[0].regiments)q.n=Math.floor(q.n*.85)}else r.retreated=false;close(r)};root.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>b.blur()));
// --- sesler
function snd(f,...a){if(typeof LegSes==='undefined')return;try{LegSes[f]&&LegSes[f](...a)}catch{}}
const panOf=(x,z)=>{const p=projRaw(x,height(x,z)+1,z),d=Math.hypot(x-cam.p[0],z-cam.p[2]);return{pan:p?clamp(p[0]*2-1,-1,1):0,vol:clamp(1.15-d/170,.12,1)}};
let lastSay=-9;function say(us,e){const u=us.find(fighting);if(!u||time-lastSay<.7)return;lastSay=time;if(u.lord)snd('lord',u.fac,e,{side:0});else snd('say',u.uid,e,{side:0})}
let sndT=0;const voc={};
function sounds(dt){for(const e of S.ev){const u=e.u,o=u?{side:u.team,...panOf(u.cx??u.x,u.cz??u.z)}:e.x!=null?panOf(e.x,e.z):{};
    if(e.k==='topAt'||e.k==='tasAt'||e.k==='gulle')snd('fx',e.k==='topAt'?'yaylim':e.k==='tasAt'?'kaya':'carpma',o);else if(e.k==='takviye')snd('fx','boru',o);else if(e.k==='guc'){snd('lord',u.fac,'guc'+e.i,o);snd('fx',{vampir0:'kanat',ejder0:'ates',ejder2:'kukreme',deniz0:'dalga',deniz2:'boru',yigit1:'kukreme',dev1:'deprem',dev2:'kukreme'}[u.fac+e.i]||'buyu',o)}else if(e.k==='kac'||e.k==='toparlan')u.lord?snd('lord',u.fac,e.k,o):snd('say',u.uid,e.k,o);else if(e.k==='dusen'){u.lord?snd('lord',u.fac,'olum',o):snd('fx','kukreme',o);snd('fx','carpma',o)}else if(e.k==='alev')snd('fx','ates',o);else if(e.k==='beceri')snd('fx',{uluma:'kukreme',soluk:'kanat',alev:'ates',kol:'deprem',pike:'kanat',hucum:'kukreme',kul:'ates'}[e.tur],o);else if(e.k==='kaya'){snd('fx','kaya',o)}else if(e.k==='vurus'){snd('fx',rnd2()<.32?'darbe':rnd2()<.5?'kilic':'kalkan',{...o,vol:o.vol*.66})}else if(e.k==='ok')snd('fx','ok',o);else if(e.k==='son'){const L=S.lords[0];if(L)snd('lord',L.fac,e.win?'zafer':'yenilgi',{side:0});snd('fx',e.win?'boru':'davul',{})}}S.ev.length=0;
  sndT+=dt;if(sndT<.33)return;sndT=0;let me=0,ma=0,ga=0,ar=0;for(const u of S.units){if(!u.alive||u.gone)continue;const v=panOf(u.cx,u.cz).vol,w=u.alive*v;me+=u.eng*w;if(u.vel>.8)u.big?ga+=w:u.air<.1&&(ma+=w);if((u.type==='okcu'||u.ranged)&&u.aim)ar+=w;const ch=!u.ranged&&u.vel>4&&u.target&&!u.rout&&u.order&&u.order.type==='attack'&&Math.hypot(u.target.cx-u.cx,u.target.cz-u.cz)<34;if(ch&&!(voc[u.id]>S.t-20)){voc[u.id]=S.t;snd('fx','carpma',{...panOf(u.cx,u.cz),vol:.52});snd(u.lord?'lord':'say',u.lord?u.fac:u.uid,'hucum',{side:u.team,...panOf(u.cx,u.cz)})}}
  const q=paused?0:1;snd('battle',{drums:clamp(1-(S.t-4)/14,0,1)*q*.8,melee:clamp(me/160,0,1)*q,march:clamp(ma/500,0,1)*q,gallop:clamp(ga/70,0,1)*q,arrows:clamp(ar/160,0,1)*q})}
const rnd2=Math.random;
// --- zemindeki işaretler
const decR=u=>u.solo?u.k.rad*1.5:mounted(u)?1.3:u.huge?1.15:.62;
function gunRange(u,r,c){
  const point=(i,w)=>{const a=i*PI/80,x=u.cx+Math.sin(a)*w,z=u.cz+Math.cos(a)*w;return[x,height(x,z)+.24,z]};
  for(let i=0;i<160;i++)qq(point(i,r),point(i+1,r),point(i+1,r-.55),point(i,r-.55),c,0)}
function decals(al){if(aimP>=0&&S.lords[0]){const L=S.lords[0],p=POW[L.fac][aimP],g=ground(ptr.x,ptr.y);ring(L.cx,L.cz,p.near||RNGE,[.25,.5,.2,-1],0);if(p.t==='point'&&g[2]){const ok=p.near||Math.hypot(g[0]-L.cx,g[1]-L.cz)<=RNGE;ring(g[0],g[1],12,ok?[.4,1,.35,-1]:[1,.2,.1,-1],0)}}
  for(const u of sel){if(!fighting(u))continue;
    if(u.gun&&!u.gun.abandoned&&u.ammo){gunRange(u,u.range,[1,.79,.29,.85]);if(u.gun.min)gunRange(u,u.gun.min,[1,.32,.15,.8])}
    for(const m of u.men)if(m.alive&&!m.gone)flat(m.px+(m.x-m.px)*al,m.pz+(m.z-m.pz)*al,decR(u),[.2,1,.85,.62],2)}
  if(hover&&!sel.has(hover)&&hover.alive&&!hover.gone){const c=hover.team?[1,.3,.2,.6]:[.5,.8,1,.5];for(const m of hover.men)if(m.alive&&!m.gone)flat(m.px+(m.x-m.px)*al,m.pz+(m.z-m.pz)*al,decR(hover),c,2)}
  const show=(o,a)=>{const k=o.u.k;for(let i=0;i<o.u.alive;i++){const p=slotPos(o.u,i,o.x,o.z,o.yaw,o.files);flat(p[0],p[1],decR(o.u)*.6,[.25*a,1*a,.85*a,a],1)}const f=3+Math.ceil(o.u.alive/o.files)/2*k.sz,s=Math.sin(o.yaw),c=Math.cos(o.yaw),q=(x,z)=>[x,height(x,z)+.16,z],X=o.x+s*f,Z=o.z+c*f;qq(q(X+s*2.4,Z+c*2.4),q(X-c*1.8,Z+s*1.8),q(X,Z),q(X+c*1.8,Z-s*1.8),[.25*a,1*a,.85*a,a],0)};
  if(GEM&&!GEM.L)for(const u of S.reds)if(u.gem&&u.alive){const X=u.gem.hx??u.gem.x,a=sel.has(u)?1:.45;ring(X,-101,4,[.25*a,1.1*a,.9*a,-1],0)}
  if(SUR){const M=SUR.meydan,a=M.say>0?.75+.25*Math.sin(time*5):.35;ring(M.x,M.z,M.r+1.5,M.say>0?(SUR.D?[.3,1.2,.9,-1]:[1.3,.35,.2,-1]).map((v,i)=>i<3?v*a:v):[1*a,.8*a,.4*a,-1],0)}
  // yer verilirken kendi siperi parlar
  if(HAT.length&&[...sel].some(u=>!u.team&&isInf(u))){const e=ptr.in&&!ptr.ui?ground(ptr.x,ptr.y):null;for(const h of HAT)if(!h.taraf){const f=e?hatF(h,e[0],e[1]):99,on=e&&f>-13&&f<7&&Math.abs(hatL(h,e[0],e[1]))<h.L,a=on?.8:.25,q=(f,l)=>{const[x,z]=hatXZ(h,f,l);return[x,height(x,z)+.14,z]};for(let l=-h.L;l<h.L-1;l+=2)qq(q(-3.4,l),q(-3.4,l+2),q(-3,l+2),q(-3,l),[.25*a,1*a,.85*a,a],0)}}
  if(drag&&drag.k==='ord'&&!drag.map&&Math.hypot(ptr.x-drag.x,ptr.y-drag.y)>.018){const g=ground(ptr.x,ptr.y);if(g[2]&&drag.g[2]&&Math.hypot(g[0]-drag.g[0],g[1]-drag.g[1])>3)for(const o of plan(drag.g,g))show(o,.9)}
  if(drag&&drag.k==='alt'&&altMoved(drag))for(const o of altPlan())show(o,.9);
  if(keys.has('Space'))for(const u of S.reds)if(fighting(u)&&u.order){if(u.order.type==='move')show({u,x:u.order.x,z:u.order.z,yaw:u.yaw,files:u.files},.7);else if(u.target)for(const q of u.target.men)if(q.alive&&!q.gone)flat(q.x,q.z,1,[1,.25,.15,.5],2)}
  for(const m of markers){const a=1-(time-m.t)/1.8;if(a<=0)continue;if(m.atk){for(const q of m.atk.men)if(q.alive&&!q.gone)flat(q.x,q.z,1.1,[1*a,.2*a,.1*a,a],2)}else show(m,a*.8)}markers=markers.filter(m=>time-m.t<1.8)}
let simN=0;
function frame(now){resize();let dt=Math.min(.1,(now-last)/1000||0);last=now;time+=dt;if(started)moveCam(dt);
  if(!paused){acc+=dt*speed;let n=0;const a=performance.now();while(acc>=DT&&n<4){step();if(auto&&S.step%45===0&&!S.over)aiStep(S.t,0);acc-=DT;n++}if(acc>DT)acc=DT;if(n){const m=(performance.now()-a)/n;fps.sim+=(m-fps.sim)*.05}for(const u of sel)if(u.team||!fighting(u))sel.delete(u);if(S.over&&S.t-S.over.t>3.5)finish()}if(started)sounds(dt);
  applyCam(view);const al=clamp(acc/DT,0,1);if(++simN%6===0&&!drag)hover=started&&ptr.in&&!paused|started&&ptr.in?(ptr.ui?UI.hov:unitAt(ptr.x,ptr.y)):null;
  if(hover&&(!hover.alive||hover.gone))hover=null;cv.style.cursor=aimP>=0?'crosshair':drag&&(drag.k==='pan'||drag.k==='look')?'grabbing':hover&&hover.team&&sel.size?'crosshair':hover?'pointer':'default';
  drawScene(al,time,()=>decals(al));if(started){hudFrame(sel,hover,paused,al,dt);if(drag&&drag.k==='sel'){const x0=Math.min(drag.x,ptr.x),y0=Math.min(drag.y,ptr.y),b=$('#box');b.hidden=false;b.style.cssText=`left:${x0*100}%;top:${y0*100}%;width:${Math.abs(ptr.x-drag.x)*100}%;height:${Math.abs(ptr.y-drag.y)*100}%`}else $('#box').hidden=true;drawHud()}
  fps.n++;fps.t+=dt;if(fps.t>.5){fps.v=fps.n/fps.t;$('.fps').textContent=`${Math.round(fps.v)} FPS`;$('.fps').title=`Savaş hesabı ${fps.sim.toFixed(1)} ms, tahmini ekran belleği ${Math.round(VR/1e6)} MB`;$('.vr').textContent=`~${Math.round(VR/1e6)} MB`;fps.n=fps.t=0;
    if(started&&!TEST&&!document.hidden){fps.low=fps.v<(G.hafif?48:55)?fps.low+1:0;if(fps.low>5&&!G.hafif){fps.low=0;G.hafif=true}else if(fps.low>5&&G.q>.5){fps.low=0;G.q=G.q>.75?.75:.5;if(G.q<.6)G.shadow=false;resize(true);log('Akıcılık için kalite düşürüldü','y')}}}}
let raf=0,dead=false,oldSay=null;if(typeof LegSes!=='undefined'){oldSay=LegSes.onsay||null;LegSes.onsay=r=>{if(r&&r.text){if(S.spec.altyazi)talk={s:r.text,t:time,f:r.faction};oldSay&&oldSay(r)}}}
function loop(n){if(dead)return;try{frame(n)}catch(e){console.error(e);close(null,e);return}raf=requestAnimationFrame(loop)}
function close(r,err){if(dead)return;dead=true;cancelAnimationFrame(raf);for(const[t,k,f,o]of LIS)t.removeEventListener(k,f,o);snd('battle',{drums:0,melee:0,march:0,gallop:0,arrows:0});snd('scene',null);if(typeof LegSes!=='undefined')LegSes.onsay=oldSay;try{gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}cv.width=cv.height=1;root.remove();err?fail(err):done(r)}
{const t=S.spec.attacker,L=S.lords[0],P=S.lords.map((l,i)=>FACT[i]);$('#menu h1').innerHTML=face(P[0].id)+(S.spec.sides[0].ad||P[0].name)+'<span>⚔</span>'+(S.spec.sides[1].ad||P[1].name)+face(P[1].id);$('.who').textContent=(L?`Ordunun başında ${L.name} var. `:'Bu orduda lider yok. ')+(S.walls[0]?'Surların önünü savunuyorsun. ':S.walls[1]?'Düşman surlarının önünü savunuyor. ':'')+(t===1?'Zamana karşı dayanmak da kazandırır.':'Düşmanın moralini kır, hepsi kaçınca savaş biter.');
 $('.pas').textContent='';if(S.spec.hedef){$('.who').textContent='Hedefin: '+S.spec.hedef}if(S.spec.yer){const y=S.spec.yer,p=document.createElement('p'),b=document.createElement('b');b.textContent=`${y.ad}, ${y.tarih}. `;b.style.color='#ffcf72';p.append(b,y.not);$('.who').before(p)}
[0,1].forEach(i=>{const f=FACT[i];if(!f.passive)return;const d=document.createElement('p'),b=document.createElement('b');b.textContent=(i?'Düşman':'Sen')+(S.spec.sides[i].ad?', '+f.name:'')+': '+f.passive.name+'. ';b.style.color=i?'#ff8a7c':'#54e1cb';d.append(b,f.passive.tr+'.');$('.pas').append(d)})}
snd('scene',S.spec.scene||'cayir');resize(true);buildHud();paintBanners();document.fonts?.load?.('700 31px "Alegreya Sans"','Şğı').then(f=>{if(f.length&&!dead)paintBanners()}).catch(()=>{});ui();if(TEST)Object.assign(window.LBT={get aimP(){return aimP}},{S,hurt,mekL,mekKim,G,frame,view,goal,begin,help,finish,sel,only,cast,ground,setSkin,setCrt,result,close,step,aiStep,usePow,castAt,ptr,proj,height,pick,issue,movePlan,flee,LK,BOS,HAVUZ,BOSZ:(ad,e)=>{BOS.zor=ad?HAVUZ.findIndex(h=>h.ad===ad):-1;BOS.ze=e},BOSD:()=>S.men.reduce((o,m,j)=>{const k=BOS.no[j]>0?HAVUZ[BOS.no[j]-1].ad:'-';o[k]=(o[k]||0)+1;return o},{})});else raf=requestAnimationFrame(loop);
