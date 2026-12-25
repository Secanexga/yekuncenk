"""Savaşı tek dosyada toplar: python3 bundle.py -> battle.js ve sınama sayfaları (test.html, dene.html). Bunlar depoya girmez."""
import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
def cut(s,a,z):
    i=s.index(a);return s[i:s.index(z,i)]
r=lambda f:open(f,encoding='utf8').read()
import json,re
dom='const CSS='+json.dumps(r('dom.css').replace('\n',''),ensure_ascii=False)+',DOM='+json.dumps(r('dom.html'),ensure_ascii=False)+';'
core=r('core.js');core=core[:core.index("if(typeof module!=='undefined')")]
sc=r('scene.js');scA=cut(sc,'const SKYF','const FBM');scB=sc.replace(scA,'');gfx=r('gfx.js');sh=r('shaders.js')
pics=r('pics.js').replace('//@progs',cut(gfx,'const L=(','//@shaders')+cut(gfx,'const IB=','function vaoOf')+cut(gfx,'function vaoDr','// Savaştaki')+cut(sh,'const MT_FIG','const COMMON')+cut(sh,'const COMMON','const FRAG_LIT')+cut(sh,'const MEN_V','//@men')+cut(sh,'// Atlı parçaları',',pFig=prog(')+';\n'+cut(sh,'const QV=','\n')).replace('//@mesh',cut(r('mesh.js'),'// Düşük','function terrain') if '// Düşük' in r('mesh.js') else r('mesh.js')).replace('//@looks',r('figur.js')+r('figurler.js')+r('atli.js')+r('birlik.js')+r('birlik2.js')+r('binek.js')+r('canavar.js')+r('kerberos.js')+r('seckin.js')+r('soy.js')+r('beyler.js')+r('cesit.js')+r('pozlar.js')+r('looks.js'))
b="""// Yekuncenk: Anadolu savaşı. LegBattle.start(spec) -> Promise(sonuç). data.js'ten sonra yüklenir.
const LegBattle=(()=>{"use strict";
"""+r('models.js')+r('kerberos-veri.js')+r('yeni-veri.js')+dom+"""// Yontulmuş figürlerin saklandığı yer: kartlar ve savaşlar aynı ağı yeniden üretmez
const FIGONB=new Map();
"""+r('hafif.js')+r('hareket.js')+"""const TEST=typeof location!=='undefined'&&new URLSearchParams(location.search).has('test');
// Matrakami şimdilik kapalı (Fatih, 25 Aralık 2026). true yapınca Ayarlar, Görünüm paneli ve K tuşu geri gelir
const MATRAKAMI=false;
const OPT={skin:'smooth',crt:0};try{const o=JSON.parse(localStorage.getItem('legSavas')||'{}');if(MATRAKAMI&&o.skin==='matrakami')OPT.skin=o.skin;if(o.crt)OPT.crt=+o.crt}catch{}
const saveOpt=()=>{try{localStorage.setItem('legSavas',JSON.stringify(OPT))}catch{}};
function run(spec,done,fail){
const root=document.createElement('div');root.id='legb';root.innerHTML='<style>'+CSS+'</style>'+DOM;document.body.append(root);const $=q=>root.querySelector(q),LIS=[],on=(t,k,f,o)=>{t.addEventListener(k,f,o);LIS.push([t,k,f,o])};
const wipe=()=>{for(const[t,k,f,o]of LIS)t.removeEventListener(k,f,o);root.remove()};try{
"""+core+"warm();newBattle(spec);\n"+r('mesh.js')+r('figur.js')+r('figurler.js')+r('atli.js')+r('birlik.js')+r('birlik2.js')+r('binek.js')+r('canavar.js')+r('kerberos.js')+r('seckin.js')+r('soy.js')+r('beyler.js')+r('cesit.js')+r('pozlar.js')+r('looks.js')+r('ui.js')+r('crt.js')+r('hareket-oyna.js')+r('gfx.js').replace('//@shaders',scA+r('shaders.js')).replace('//@scene2',scB).replace('//@matrakami',r('matrakami.js'))+r('game.js')+"""}catch(e){wipe();throw e}}
"""+pics+"""
// player 1 ise taraflar çevrilir; içeride oyuncu hep 0. taraftır
// mek içindeki taraf, x, z de çevrilir (alan 180 derece döner)
const cevir=o=>Array.isArray(o)?o.map(cevir):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,k==='taraf'&&(v===0||v===1)?1-v:(k==='x'||k==='z')&&typeof v==='number'?-v:k==='yaw'&&typeof v==='number'?v+Math.PI:cevir(v)])):o;
function start(spec){const h=yeniEksik((spec.sides||[]).flatMap(s=>[s.faction,...(s.regiments||[]).map(r=>String(r.unit||'').split('_')[0])]));return h.length&&typeof document!=='undefined'?hazirla(h).then(()=>basla(spec)):basla(spec)}
function basla(spec){return new Promise((ok,no)=>{const f=spec.player===1,s=f?{...spec,...(spec.mek?{mek:cevir(spec.mek)}:{}),sides:[spec.sides[1],spec.sides[0]],attacker:spec.attacker==null?null:1-spec.attacker}:spec;
  run(s,r=>{if(f&&!r.quit){r.winner=1-r.winner;r.sides.reverse()}ok(r)},no)})}
return{start,hazirla,unitPic:PICS,gorunum:MATRAKAMI&&(k=>{if(['smooth','matrakami'].includes(k)){OPT.skin=k;saveOpt()}return OPT.skin})}})();
if(typeof window!=='undefined')window.LegBattle=LegBattle;
"""
assert '</script' not in b
open('battle.js','w',encoding='utf8').write(b)
bas='<!doctype html><meta charset=utf-8><title>Savaş sınaması</title><body style="margin:0;background:#000">';js='<script src="data.js"></script><script src="battle.js"></script>'
if os.path.isdir('yeni'): js=js.replace('<script src="battle.js">',''.join(f'<script src="yeni/{x}"></script>' for x in sorted(os.listdir('yeni')))+'<script src="battle.js">') # yeni asker ağları hazırsa sınama beklemeden başlar
open('test.html','w',encoding='utf8').write(bas+js) # testler savaşı kendileri başlatır (?test)
open('dene.html','w',encoding='utf8').write(bas+js+'<script src="test/dene.js"></script>') # elle oynamak için
print('battle.js',os.path.getsize('battle.js'),'bayt')
