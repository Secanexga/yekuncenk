// Ortak veri: sefer haritası ve savaş aynı dosyayı kullanır. Bütün adlar halk hikâyelerinden ya da telifi bitmiş eserlerden.
// atk/dur/spd: 100 = o sınıfın sıradan alayı. n: tam alay. Canavarlar tek figürdür.
const clans={
bogaz:['vampir','Boğazın Asilleri','Carmilla','İki Kıyının Hanımı','#c2398c','Boğaz','İpek Muhafızları','İpek Perdesi','Boğaz’ın iki yakası arasında bir gemi bile Carmilla’nın mührü olmadan geçemez.'],
derin:['deniz','Derinlik Muhafızları','Proteus','Akıntıların Efendisi','#2852ca','Truva Yöresi','Boğaz Dalgıçları','Gelgit','Truva kıyısında bronz kalkanlar dalgaların altından yükselir. Proteus kuzey geçidini tutuyor.'],
mahzen:['iskelet','Yeraltı Hanedanı','Taç Ana','Kümbetlerin Bekçisi','#199669','Konya Ovası','Kümbet Nöbetçileri','Taş Mühür','Sekiz köşeli yıldız mühürleri kırıldı. Ovanın altındaki taş galerilerden bir hanedan geri döndü.'],
sis:['dev','Sisli Dağ Klanları','Doruk Ata','Yayla Beyi','#3886bd','Orta Karadeniz','Yayla Baltacıları','Sis Çöküşü','Yayla yolları sise bürününce Doruk Ata’nın bakır çanları çalar. Klanlar orman sınırında birleşir.']};
const soy=f=>clans[f]?.[0]||f;
const LEG=(()=>{
const CLS={kilic:{n:120,cost:120},mizrak:{n:120,cost:110},okcu:{n:90,cost:125},suvari:{n:40,cost:180},seckin:{n:80,cost:260},canavar:{n:1,cost:350}};
const F=(id,name,people,color,alt,dark,trim,lord,passive,U)=>({id,name,people,color,alt,dark,trim,lord,passive,U,playable:!!lord});
const L=(name,title,source,...p)=>({name,title,source,powers:p.map(([name,tr,cd])=>({name,tr,cd}))});
const list=[
F('vampir','Gece Beyliği','Vampirler','#a3172e','#2b1b2e','#3a0a14','#d9c7a0',
 L('Kont Dracula','Gecenin Beyi','Bram Stoker, Dracula (1897)',['Yarasa Sürüsü','Hedefteki alayı yarasalar sarar: hasar ve moral kaybı',45],['Kan Çağrısı','15 sn bütün ordu verdiği hasarla daha çok adam diriltir',60],['Sis','12 sn yakındaki dostlara oklar çok az değer',50]),
 {name:'Kan Emme',tr:'Yakın dövüşte öldürdükçe kendi düşen askerleri geri kalkar'},
 {kilic:['Gece Muhafızları','Kılıçlı vampirler',108,96,104,85],mizrak:['Kazıklı Mızrakçılar','Süvariye karşı duran vampirler',100,98,100,80],okcu:['Kukuletalı Avcılar','Gece görüşlü kiralık okçular',98,95,104,85],suvari:['Kara Süvariler','Kara atlı şok süvarisi',114,100,104,125],seckin:['Kurtadamlar','Zırhsız ama çok hızlı ve vahşi',150,112,150,150,64],canavar:['Kerberos','Üç başlı cehennem köpeği (Yunan efsanesi)',95,92,125,190]}),
F('iskelet','Kemik Sarayı','İskeletler','#d8cfae','#5b3f8c','#2b2440','#58e0c0',
 L('Ölümsüz Koşçey','Canı iğnede saklı çar','Slav masalı',['Can Hasadı','Hedef alanda hasar verir, yakındaki iskeletleri kaldırır',50],['Kemik Duvar','12 sn dostlar çok az hasar alır ama yavaşlar',55],['Mezar Soğuğu','Alandaki düşman 8 sn yavaşlar ve ürker',45]),
 {name:'Yeniden Kalkanlar',tr:'Düşenlerin üçte biri bir süre sonra kalkar. Kaçmazlar, moralleri bitince dağılırlar'},
 {kilic:['İskelet Kılıççılar','Ucuz ve kalabalık',86,86,96,60,150],mizrak:['İskelet Mızrakçılar','Kaçmayan mızrak hattı',84,88,94,58,150],okcu:['Kemik Okçular','Ucuz atış desteği',88,80,96,65,110],suvari:['Ölü Atlılar','Kemik zırhlı süvari',100,92,100,100],seckin:['Lanetli Mumyalar','Ağır ama yıkılmaz',122,175,76,140],canavar:['Kemik Ejder','Korku salan ölü ejder',100,100,110,205]}),
F('ejder','Ejder Soyu','Ejderhalar','#d8342c','#2f7a35','#5a120e','#f2b832',
 L('Fafnir','Altının Bekçisi','İskandinav efsanesi',['Ateş Nefesi','Önündeki alana ateş püskürtür',45],['Altın Hırsı','15 sn bütün ordu daha sert vurur',60],['Kükreme','Yakındaki düşman ürker, dostlar toparlanır',50]),
 {name:'Ateş Kanı',tr:'Hücumun ilk anında ateş püskürtürler. Az ama güçlü askerler'},
 {kilic:['Pul Muhafızlar','Kalkanlı ejder soyu',118,116,98,100,100],mizrak:['Pullu Mızrakçılar','Ağır mızrak hattı',114,116,96,95,100],okcu:['Kor Okçuları','Alevli ok atarlar',110,104,98,100,80],suvari:['Raptor Binicileri','Çok hızlı ve ısıran binekler',116,96,122,135,36],seckin:['Kızıl Kabuklar','Kızıl pullu ağır balyozcular',132,135,92,150,70],canavar:['Zmey','Slav masallarının uçan ejderi',118,110,115,235]}),
F('deniz','Mercan Tahtı','Deniz kızları','#1f9aa8','#e88f7a','#0d4350','#f4e3b5',
 L('Triton','Dalgaların Boruzanı','Yunan efsanesi',['Dev Dalga','Düşmanı geri savurur ve hasar verir',45],['Şifalı Sular','Alandaki dostların düşenleri geri gelir',55],['Boru Sesi','12 sn bütün ordu cesaretlenir ve hızlanır',60]),
 {name:'Siren Şarkısı',tr:'Yakınlarındaki düşman yavaş vurur ve morali erir'},
 {kilic:['Mercan Kılıçları','Kıvrak dövüşçü deniz kızları',100,94,106,82],mizrak:['Üç Dişliler','Üç dişli mızrakla süvari keser',108,102,100,85],okcu:['Siren Okçuları','Şarkı söyleyerek nişan alırlar',106,90,102,90],suvari:['Hipokamp Binicileri','Denizatı bedenli atlara biner',104,102,106,120],seckin:['Kabuk Muhafızları','Dev kabuk kalkanlı seçkinler',112,150,88,145],canavar:['Kraken','Karaya çıkmış derinlik canavarı',110,120,70,210]}),
F('pegasus','Kanatlı Olimpos','Pegasuslar','#3f6fd0','#f6f2e6','#1d2f66','#f0c64a',
 L('Bellerophon','Pegasus’un Binicisi','Yunan efsanesi',['Gökten Dalış','Seçilen noktaya dalar: hasar ve savurma',45],['Olimpos Işığı','12 sn alandaki dostlar az hasar alır',55],['Rüzgâr Kanadı','15 sn bütün ordu hızlanır',55]),
 {name:'Gök Yolu',tr:'Süvarileri uçar: hattın üstünden geçer, oku menzilli birliklere iner'},
 {kilic:['Hoplitler','Tunç kalkanlı hat piyadesi',98,110,96,85],mizrak:['Falanks','Uzun mızraklı sık düzen',100,114,92,88],okcu:['Amazon Okçuları','Keskin nişancılar',108,92,104,92],suvari:['Pegasus Süvarisi','Uçan süvari',108,92,122,140,34],seckin:['Sentorlar','Yarı insan yarı at',124,112,126,150,44],canavar:['Grifon','Aslan gövdeli, kartal başlı',98,96,130,200]}),
F('yigit','Çamlıbel Yiğitleri','Yiğitler','#d9992b','#2f5f8a','#4a2f10','#f3ead2',
 L('Köroğlu','Çamlıbel’in Beyi','Köroğlu destanı',['Kırat Hücumu','Kırat şahlanır, önündeki düşmanı savurur',40],['Nara','Kaçan dostlar döner, hepsinin morali yükselir',50],['Koçaklama','15 sn bütün ordu daha sert vurur',60]),
 {name:'Yiğitlik',tr:'Moralleri zor kırılır, kaçarlarsa çabuk toparlanırlar'},
 {kilic:['Yatağan Erleri','Kalkanlı, dengeli piyade',102,102,100,80],mizrak:['Kargıcılar','Süvariyi durduran hat',102,104,100,75],okcu:['Çamlıbel Okçuları','Çabuk ok atan nişancılar',108,96,104,85],suvari:['Bozkır Atlıları','Çevik ve sert süvari',112,102,110,115,44],seckin:['Keleşler','Köroğlu’nun seçme yiğitleri',130,130,104,140],canavar:['Zümrüdüanka','Küllerinden doğan masal kuşu',105,90,132,205]}),
F('dev','Dev Boyu','Devler','#7d8b4a','#6b4a86','#30361c','#d8b98a',
 L('Tepegöz','Tek Gözlü Dev','Dede Korkut Kitabı',['Kaya Fırlat','Hedef alana dev bir kaya düşer',35],['Yer Sarsıntısı','Çevredeki düşman savrulur ve yavaşlar',45],['Oburluk','Lider can toplar, dostlar coşar',60]),
 {name:'İri Kıyım',tr:'Az ve iri askerler. Hücumla geri itilmezler, vurdukları savrulur'},
 {kilic:['Devler','Sopalı iri devler',122,126,84,110,48],mizrak:['Kütük Taşıyanlar','Süvariyi kütükle karşılar',112,130,80,110,48],okcu:['Karakoncolos Sapancılar','Kış masallarının küçük taş atıcıları',92,72,112,70,110],suvari:['Yaban Domuzu Binicileri','Azgın domuzlu karakoncoloslar',118,98,104,115,40],seckin:['Taş Devler','Kayadan yontulmuş ağır devler',124,190,66,155,26],canavar:['Boynuzlu Dev','Labirentten çıkma dev',128,122,88,220]}),
F('harami','Kırk Haramiler','Haydutlar','#8a7a5a','#4a4038','#2a2520','#c9a86a',null,{name:'Başıbozuk',tr:'Çabuk dağılırlar'},
 {kilic:['Harami Palaları','Yol kesen haydutlar',84,80,100,50],mizrak:['Harami Kargıları','Toplama mızrakçılar',82,82,100,48],okcu:['Harami Okçuları','Pusu atıcıları',84,78,100,55],suvari:['Harami Atlıları','Yağmacı süvari',86,82,104,75]})
];
const K={kilic:1.45,mizrak:1.42,okcu:1.42,suvari:1.5,seckin:1.8,canavar:1.72}; // taban fiyatı sefer ekonomisine çevirir
for(const [id,[base,name,n,title,c,h,elite,skill]] of Object.entries(clans)){
 const f=JSON.parse(JSON.stringify(list.find(x=>x.id===base)));
 Object.assign(f,{id,name,color:c,alt:f.color,trim:'#ffda84'});Object.assign(f.lord,{name:n,title,source:h});
 let p=f.lord.powers[id==='bogaz'?2:id==='mahzen'?1:0];p.name=skill;p.cd-=10;
 let u=f.U.seckin;u[0]=elite;u[1]='Hizbe özgü seçkin birlik';u[2]+=8;u[5]+=10;
 list.splice(list.length-1,0,f);
}
const factions={},units={};
for(const f of list){const{U,...r}=f;r.units=[];for(const c in U){const[name,tr,atk,dur,spd,cost,n]=U[c],id=f.id+'_'+c;units[id]={id,faction:f.id,cls:c,name,tr,n:n||CLS[c].n,atk,dur,spd,cost:Math.round(cost*K[c]/5)*5,upkeep:Math.round(cost*K[c]*.12)};r.units.push(id)}factions[f.id]=r}
const W={kilic:100,mizrak:92,okcu:95,suvari:112,seckin:128,canavar:165};
// Otomatik savaş için tek sayı: tam sıradan kılıçlı alay = 100
function power(r){const u=units[r.unit],s=r.stars||0;if(!u)return 0;const q=(r.n==null?u.n:r.n)/u.n;return Math.round(W[u.cls]*Math.sqrt(u.atk/100*(1+.08*s)*u.dur/100*(1+.06*s))*Math.pow(Math.max(0,q),.85))}
return{factions,units,power,CLS,order:list.map(f=>f.id),playable:list.filter(f=>f.playable).map(f=>f.id)}})();
if(typeof module!=='undefined'){module.exports=LEG;Object.assign(globalThis,{clans,soy})}
