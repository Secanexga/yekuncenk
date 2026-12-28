// Ortak veri: sefer haritası ve savaş aynı dosyayı kullanır. Bütün adlar halk hikâyelerinden ya da telifi bitmiş eserlerden.
// Alay: ad, açıklama, atk, dur, spd, fiyat, n (tam alay), huc (hücum), zrh (oka karşı zırh), mor (moral), mnz (menzil). 100 = o sınıfın sıradan alayı. Canavarlar tek figürdür.
const clans={
bogaz:['vampir','Boğazın Asilleri','Carmilla','İki Kıyının Hanımı','#ad6c8c','Boğaz','İpek Muhafızları','İpek Perdesi','Boğaz’ın iki yakası arasında bir gemi bile Carmilla’nın mührü olmadan geçemez.','Le Fanu, Carmilla (1872). Kız Kulesi’nin yılan efsanesiyle bağlandı'],
derin:['deniz','Derinlik Muhafızları','Proteus','Akıntıların Efendisi','#252856','Truva Yöresi','Boğaz Dalgıçları','Gelgit','Truva kıyısında bronz kalkanlar dalgaların altından yükselir. Proteus kuzey geçidini tutuyor.','Yunan efsanesi. Türk halk inanışında suyun sahibi Su Ata’dır'],
mahzen:['iskelet','Yeraltı Hanedanı','Taç Ana','Kümbetlerin Bekçisi','#308163','Konya Ovası','Kümbet Nöbetçileri','Taş Mühür','Sekiz köşeli yıldız mühürleri kırıldı. Ovanın altındaki taş galerilerden bir hanedan geri döndü.'],
sis:['dev','Sisli Dağ Klanları','Doruk Ata','Yayla Beyi','#8ebbe6','Orta Karadeniz','Yayla Baltacıları','Sis Çöküşü','Yayla yolları sise bürününce Doruk Ata’nın bakır çanları çalar. Klanlar orman sınırında birleşir.']};
const soy=f=>clans[f]?.[0]||f;
const LEG=(()=>{
const CLS={kilic:{n:120,cost:120},mizrak:{n:120,cost:110},okcu:{n:90,cost:125},suvari:{n:40,cost:180},seckin:{n:80,cost:260},canavar:{n:1,cost:350}};
const F=(id,name,people,color,alt,dark,trim,lord,passive,U)=>({id,name,people,color,alt,dark,trim,lord,passive,U,playable:!!lord});
const L=(name,title,source,...p)=>({name,title,source,powers:p.map(([name,tr,cd])=>({name,tr,cd}))});
const list=[
F('vampir','Gece Beyliği','Vampirler','#641525','#2b1b2e','#480114','#dac69d',
 L('Kont Dracula','Gecenin Beyi','Bram Stoker, Dracula (1897)',['Yarasa Sürüsü','Hedefteki alayı yarasalar sarar: hasar ve moral kaybı',45],['Kan Çağrısı','15 sn bütün ordu verdiği hasarla daha çok adam diriltir',60],['Sis','12 sn yakındaki dostlara oklar çok az değer',50],['Yarasa Kanadı','Atıyla birlikte yarasalara dağılıp seçilen yere uçar. Varana kadar vurulamaz',50]),
 {name:'Kan Emme',tr:'Yakın dövüşte öldürdükçe kendi düşen askerleri geri kalkar'},
 {kilic:['Gece Muhafızları','Hızlı ve saldırgan kılıçlı vampirler, zırhları ince',112,91,108,86,120,110,86,100],mizrak:['Kazıklı Mızrakçılar','Atlıyı kazığa oturtan çevik mızrak hattı',104,93,102,81,120,104,90,99],okcu:['Kukuletalı Avcılar','Yakından atıp yer değiştiren gece avcıları',99,89,109,86,90,100,88,98,94],suvari:['Kara Süvariler','Tek hücumda hattı yaran şok süvarisi',121,93,107,127,40,126,91,102],seckin:['Kurtadamlar','Zırhsız, çok hızlı ve vahşi. Ok altında erir',160,114,151,153,64,131,70,97],canavar:['Kerberos','Üç başlı cehennem köpeği (Yunan efsanesi)',96,93,126,191,1,100,92,103]}),
F('iskelet','Kemik Sarayı','İskeletler','#e8dec4','#59457b','#2b2440','#68d3c1',
 L('Ölümsüz Koşçey','Canı iğnede saklı çar','Slav masalı. Türk masallarında Sarı Dev de canını bir kutuda saklar',['Can Hasadı','Hedef alanda hasar verir, yakındaki iskeletleri kaldırır',50],['Kemik Duvar','12 sn dostlar çok az hasar alır ama yavaşlar',55],['Mezar Soğuğu','Alandaki düşman 8 sn yavaşlar ve ürker',45]),
 {name:'Yeniden Kalkanlar',tr:'Düşenlerin üçte biri bir süre sonra kalkar. Kaçmazlar, moralleri bitince dağılırlar'},
 {kilic:['İskelet Kılıççılar','Ucuz ve kalabalık. Oklar kemiklerin arasından geçer',94,94,96,61,150,84,126,99],mizrak:['İskelet Mızrakçılar','Kaçmayan, ucuz mızrak hattı',88,95,95,59,150,80,128,100],okcu:['Kemik Okçular','Ucuz ve kalabalık atış desteği',86,79,97,63,110,100,124,96,97],suvari:['Ölü Atlılar','Yorulmayan ama hafif kemik süvari',98,91,103,99,40,94,122,100],seckin:['Lanetli Mumyalar','Ağır yürür, ağır vurur, zor yıkılır',118,136,75,137,80,86,112,104],canavar:['Kemik Ejder','Korku salan ölü ejder. Evliya Çelebi, Van Kalesi’ne asılı ejder kemiklerini anlatır',101,99,109,204,1,100,120,100]}),
F('ejder','Ejder Soyu','Ejderhalar','#ca531b','#46753e','#5d101b','#ecb44a',
 L('Vişap','Altının Bekçisi','Doğu Anadolu ve Ermeni efsanesi, Ağrı Dağı',['Ateş Nefesi','Önündeki alana ateş püskürtür',45],['Altın Hırsı','15 sn bütün ordu daha sert vurur',60],['Kükreme','Yakındaki düşman ürker, dostlar toparlanır',50]),
 {name:'Ateş Kanı',tr:'Hücumun ilk anında ateş püskürtürler. Az ama güçlü askerler'},
 {kilic:['Pul Muhafızlar','Az ama güçlü, pulları zırh olan kılıçlılar',119,115,99,101,100,113,111,104],mizrak:['Pullu Mızrakçılar','Sert vuran ağır mızrak hattı',115,113,96,96,100,109,112,103],okcu:['Kor Okçuları','Kısa menzilden alevli ok atarlar',112,103,96,101,80,100,108,101,91],suvari:['Raptor Binicileri','Çok hızlı ve ısıran binekler, zırhları ince',118,95,123,136,36,119,94,105],seckin:['Kızıl Kabuklar','Kızıl pullu ağır balyozcular',134,134,93,152,70,107,119,107],canavar:['Zmey','Slav masallarının uçan ejderi. Altay masallarında çok başlı Yelbeğen vardır',118,110,115,235,1,100,108,106]}),
F('deniz','Mercan Tahtı','Deniz kızları','#4fb0a4','#e1927b','#174252','#f1e4c3',
 L('Triton','Dalgaların Boruzanı','Yunan efsanesi. Osmanlı’da deniz sancağının beyine derya beyi denirdi',['Dev Dalga','Düşmanı geri savurur ve hasar verir',45],['Şifalı Sular','Alandaki dostların düşenleri geri gelir',55],['Boru Sesi','12 sn bütün ordu cesaretlenir ve hızlanır',60]),
 {name:'Siren Şarkısı',tr:'Yakınlarındaki düşman yavaş vurur ve morali erir'},
 {kilic:['Mercan Kılıçları','Kıvrak ve hızlı dövüşçüler, zırhları hafif',102,97,111,83,120,101,88,102],mizrak:['Üç Dişliler','Üç dişli mızrakla süvari keser',110,101,103,86,120,96,93,102],okcu:['Siren Okçuları','Uzaktan, şarkı söyleyerek nişan alırlar',107,87,107,91,90,100,85,100,106],suvari:['Hipokamp Binicileri','Denizatı bedenli atlarla hızlı kanat süvarisi',103,99,113,121,40,97,95,101],seckin:['Kabuk Muhafızları','Dev kabuk kalkanlarına ok işlemez',111,153,87,146,80,89,136,108],canavar:['Kraken','Karaya çıkmış derinlik canavarı. Ağır ama yıkıcı. Evliya Çelebi’de dalgıç yutan nehenk vardır',110,120,70,210,1,100,104,102]}),
F('pegasus','Kanatlı Olimpos','Pegasuslar','#365d99','#f6f2e6','#262d5e','#f0bd55',
 L('Bellerophon','Pegasus’un Binicisi','Yunan efsanesi',['Gökten Dalış','Seçilen noktaya dalar: hasar ve savurma',45],['Olimpos Işığı','12 sn alandaki dostlar az hasar alır',55],['Rüzgâr Kanadı','15 sn bütün ordu hızlanır',55]),
 {name:'Gök Yolu',tr:'Süvarileri uçar: hattın üstünden geçer, oku menzilli birliklere iner'},
 {kilic:['Hoplitler','Tunç kalkanlı, hattı bozulmayan piyade',97,109,98,87,120,95,115,105],mizrak:['Falanks','Uzun mızraklı sık düzen. Durunca geçilmez, yavaş yürür',99,119,89,89,120,82,119,107],okcu:['Amazon Okçuları','Uzaktan vuran keskin nişancılar',110,91,105,93,90,100,87,103,109],suvari:['Pegasus Süvarisi','Uçan süvari. Hattın üstünden geçer, zırhı ince',107,86,127,140,34,108,78,104],seckin:['Sentorlar','Yarı insan yarı at, hücumu sert',131,125,130,158,44,118,90,103],canavar:['Grifon','Aslan gövdeli, kartal başlı',107,108,131,200,1,100,96,107]}),
F('yigit','Çamlıbel Yiğitleri','Yiğitler','#dba543','#335d93','#4a2f1b','#f3ead2',
 L('Köroğlu','Çamlıbel’in Beyi','Köroğlu destanı',['Kırat Hücumu','Kırat şahlanır, önündeki düşmanı savurur',40],['Nara','Kaçan dostlar döner, hepsinin morali yükselir',50],['Koçaklama','15 sn bütün ordu daha sert vurur',60]),
 {name:'Yiğitlik',tr:'Moralleri zor kırılır, kaçarlarsa çabuk toparlanırlar'},
 {kilic:['Yatağan Erleri','Kalkanlı, dengeli ve gözü pek piyade',105,100,102,81,120,106,97,112],mizrak:['Kargıcılar','Ucuz ama yerini bırakmayan mızrak hattı',101,106,100,76,120,99,96,110],okcu:['Çamlıbel Okçuları','En uzun menzilli okçular',108,95,103,87,90,100,92,107,112],suvari:['Bozkır Atlıları','Kalabalık, çevik ve sert süvari',114,97,117,116,44,115,93,111],seckin:['Keleşler','Köroğlu’nun korku bilmeyen seçme yiğitleri',133,127,106,142,80,112,105,118],canavar:['Zümrüdüanka','Küllerinden doğan masal kuşu',105,90,133,206,1,100,90,112]}),
F('dev','Dev Boyu','Devler','#52562a','#634d7e','#30361c','#d4bd91',
 L('Tepegöz','Tek Gözlü Dev','Dede Korkut Kitabı',['Kaya Fırlat','Hedef alana dev bir kaya düşer',35],['Yer Sarsıntısı','Çevredeki düşman savrulur ve yavaşlar',45],['Oburluk','Lider can toplar, dostlar coşar',60]),
 {name:'İri Kıyım',tr:'Az ve iri askerler. Hücumla geri itilmezler, vurdukları savrulur'},
 {kilic:['Devler','Az, iri ve sopalı. Vurdukları savrulur',124,124,83,110,48,116,103,95],mizrak:['Kütük Taşıyanlar','Süvariyi koca kütükle karşılar',113,128,79,109,48,106,102,94],okcu:['Karakoncolos Sapancılar','Kısa menzilli, ürkek ama kalabalık taş atıcılar',93,71,114,71,110,100,84,87,87],suvari:['Yaban Domuzu Binicileri','Azgın domuzlu karakoncoloslar, hücumu ağır',119,101,105,115,40,123,99,92],seckin:['Taş Devler','Kayadan yontulmuş, ok işlemeyen ağır devler',132,198,65,157,26,96,150,111],canavar:['Boynuzlu Dev','Labirentten çıkma dev, en sert vuran canavar',134,129,88,220,1,100,102,98]}),
F('harami','Kırk Haramiler','Haydutlar','#8a7a5a','#4a4038','#2a2520','#cba461',null,{name:'Başıbozuk',tr:'Çabuk dağılırlar'},
 {kilic:['Harami Palaları','Yol kesen haydutlar',84,80,100,50],mizrak:['Harami Kargıları','Toplama mızrakçılar',82,82,100,48],okcu:['Harami Okçuları','Pusu atıcıları',84,78,100,55],suvari:['Harami Atlıları','Yağmacı süvari',86,82,104,75]})
];
// Liderlerin kendi değerleri: saldırı, dayanıklılık, hız
const LS={vampir:[112,96,106],iskelet:[108,130,92],ejder:[118,108,98],deniz:[102,102,104],pegasus:[100,86,110],yigit:[110,100,108],dev:[122,118,82],bogaz:[96,98,112],derin:[108,110,90],mahzen:[90,126,84],sis:[114,112,94]};
// Kardeş hiziplerin kendi alayları ve huyları (ırkları aynı, savaşma biçimleri başka)
const KU={bogaz:{kilic:['Kavuklu Muhafızlar','İpek altına zırh giyen disiplinli saray piyadesi',100,108,94,93,120,90,116,108],mizrak:['Surdibi Mızrakçıları','Uzun damla kalkanlı, ağır mızrak hattı',95,117,91,92,120,85,121,109],okcu:['Üsküflü Okçular','Uzun talimli, uzun menzilli pahalı okçular',114,93,99,99,90,100,97,106,110],suvari:['Kaftanlı Sipahiler','Zırhlı ve düzenli saray süvarisi, hücumu ölçülü',106,109,99,126,40,102,117,107],seckin:['İpek Muhafızları','Çelik maskeli, iki elli teberli son hat',129,139,90,161,72,93,125,115],canavar:['Saray Tazısı','Kerberos soyundan, inci tasmalı, çok hızlı ve narin',89,86,142,182,1,100,88,109]},
derin:{kilic:['Tunç Kılıçlar','Yavaş ama tunç zırhlı derinlik savaşçıları',107,111,88,94,108,98,118,103],mizrak:['Sekiz Kalkanlılar','Truva’nın boy kalkanı. Oka ve atlıya duvar',103,123,85,95,108,88,130,106],okcu:['Fenerli Okçular','Kısa menzilli ama sert vuran derinlik okçuları',113,97,92,94,84,100,109,102,89],suvari:['Fenerli Hipokamplar','Alnında fener yanan ağır deniz atlıları',111,107,98,131,38,113,111,103],seckin:['Boğaz Dalgıçları','Tunç başlıklı, gemi çapası sallayan az sayıda dev güç',136,146,74,167,60,110,141,110],canavar:['Derin Kraken','Sırtında batık gemi taşıyan kara kraken, çok ağır',117,124,61,221,1,100,113,104]},
mahzen:{kilic:['Firuze Kılıçlar','Çini zırhlı, ağır yürüyen eski askerler',103,121,81,83,110,81,122,101],mizrak:['Türbe Mızrakları','Yavaş ve yerinden sökülmeyen mızrak hattı',97,122,80,82,110,78,125,101],okcu:['Çini Okçuları','Kemik okçulardan az ama daha iyi nişancılar',97,94,84,83,90,100,119,99,103],suvari:['Kümbet Atlıları','Göğsü taş levhalı atlara biner, yavaş ama sağlam',101,113,88,119,36,105,121,106],seckin:['Kümbet Nöbetçileri','Gövdesi türbe olan nöbetçiler. En dayanıklı birlik',114,178,62,159,40,79,142,112],canavar:['Kümbetli Ejder','Kendi mezarını sırtında taşıyan ağır ejder',97,119,92,216,1,100,128,101]},
sis:{kilic:['Çanlı Değnekçiler','Devlerin ince uzun soydaşları. Hızlı iner, sert çarpar',115,110,97,103,58,121,89,109],mizrak:['Yabacılar','Saman yabasıyla atlı durduran çevik dağlılar',107,116,93,98,58,111,91,105],okcu:['Kepenekliler','Kalın keçe kepenekli taş atıcılar, oka aldırmazlar',98,88,101,80,100,100,127,104,96],suvari:['Koç Binicileri','Boynuzuyla vuran koçlar, hücumu en sert süvari',113,110,97,118,40,131,100,109],seckin:['Yayla Baltacıları','İki elli nacakla hattı biçen, az zırhlı baltacılar',147,137,91,162,36,125,94,114],canavar:['Yayla Boğası','Uzun ak kıllı, koca çanlı boynuzlu boğa',119,131,95,219,1,100,106,108]}};
const KP={bogaz:{name:'Saray Terbiyesi',tr:'Liderin yanında kolay kolay kaçmazlar. Yakın dövüşte öldürdükçe az sayıda askerleri geri kalkar'},derin:{name:'Derinlik Basıncı',tr:'Yakınlarındaki düşman ağır yürür ve morali erir'},mahzen:{name:'Mühürlü Kemik',tr:'Düşenlerin yaklaşık altıda biri kalkar. Kaçmazlar, moralleri bitince de çok yavaş dağılırlar'},sis:{name:'Sis Örtüsü',tr:'Dövüşe girene kadar oklar onları zor bulur. Az ve iri askerler, hücumla geri itilmezler'}};
const K={kilic:1.45,mizrak:1.42,okcu:1.42,suvari:1.5,seckin:1.8,canavar:1.72}; // taban fiyatı sefer ekonomisine çevirir
for(const [id,[base,name,n,title,c,h,elite,skill]] of Object.entries(clans)){
 const f=JSON.parse(JSON.stringify(list.find(x=>x.id===base)));
 Object.assign(f,{id,name,color:c,alt:f.color,trim:'#e3c07e'});Object.assign(f.lord,{name:n,title,source:clans[id][9]||h});
 f.lord.powers.length=3;let p=f.lord.powers[id==='bogaz'?2:id==='mahzen'?1:0];p.name=skill;p.cd-=10;
 f.U=KU[id];f.passive=KP[id];
 list.splice(list.length-1,0,f);
}
//<<lord2
// İkinci beyler (26 Aralık 2026): aynı hizip, aynı sefer, başka OYNANIŞ. Birinci bey önde dövüşüyorsa ikincisi başka bir ordu kurdurur.
// st: saldırı, dayanıklılık, hız. tarz: buyucu okcu sifaci duellocu onder akinci bekci. oyna: seçim ekranındaki "nasıl oynanır" satırı.
// uzak: beyin kendi uzak atışı (ara: düşmanla korumak istediği mesafe). geri: atışı yok ama hattın bu kadar arkasında durur. dizi: bilgisayarın dizilişi.
// k:'yalniz': 30 m içinde dost alay yokken. sinif: yalnız o sınıf. Güç ve huy biçimi savaş çekirdeğininkidir.
// Unvan tek yerden: "hanım" sözü değişecekse yalnız burası değişir. cins: k kadın, e erkek (LORD2 içinde her bey için yazılı)
const UNVAN={k:'hanım',e:'bey'};
// Birinci beylerin seçim ekranındaki "nasıl oynanır" satırı ve cinsi
const LORD1={vampir:['e','Dracula öne çıkar, düşmanın kanıyla ayakta kalır. Onu kanattan düşmanın içine sok.'],bogaz:['k','Carmilla hattını ayakta tutar. Askerlerinin yanından ayırma, yakınındakiler kolay kaçmaz.'],iskelet:['e','Koşçey ölüleri kaldırır, hat eridikçe yeniden dolar. Kalabalık kur, acele etme.'],ejder:['e','Vişap uçar, iner, yakar. Piyaden düşmanı tutarken onu arkaya indir.'],deniz:['e','Triton dalgayla öne çıkar, borusuyla orduyu toparlar. Piyadenle birlikte yürüt.'],derin:['e','Proteus ağır ağır bastırır, çevresindeki düşmanı yavaşlatır. Hattını sıkı tut, üstüne yürü.'],mahzen:['k','Taç Ana ordusuyla yürür, düşenlerin bir kısmını geri kaldırır. Dövüşü uzat, kazanan sen olursun.'],pegasus:['e','Bellerophon gökten iner, istediği yere vurur. Okçuları ve yalnız kalanları avla.'],yigit:['e','Köroğlu at üstünde öne dalar, narasıyla orduyu coşturur. Süvarinle birlikte hücum et.'],dev:['e','Tepegöz tek başına bir kuşatmadır. Onu düşmanın en kalabalık yerine sür.'],sis:['e','Doruk Ata baltasıyla yamaçtan iner. Yüksekte bekle, düşman yorulunca yüklen.']};
// İkinci beylerin sefer açılış yazısı
const GIRIS2={vampir:'Kontes Dolingen mermer mezarında yıldırımla uyandı. Mezarın üstünde “Ölüler hızlı gider” yazıyordu. Ordusu o gece yola çıktı.',bogaz:'Lord Ruthven her davete çağrılır, kadehini kaldırır, içtiğini gören olmaz. Şimdi Boğaz’da. Geceleri sokağa çıkan kalmadı.',iskelet:'Baba Yaga’nın kulübesi tavuk ayaklarıyla yürüyüp Kapadokya’ya yerleşti. Karşı çıkanların kafatasları şimdi çitin üstünde.',mahzen:'Midas dokunduğu her şeyi altına çevirdi: ekmeğini, suyunu, sevdiklerini. Artık neye dokunacağını seçiyor. Önünde düşmanları var.',ejder:'Şahmeran sırrını bir insana verdi, insan tutamadı. “Yılanlar bunu öğrenirse Tarsus’u basar” derlerdi. Öğrendiler.',deniz:'Thessalonike gemileri durdurup hep aynı soruyu sorar: “İskender yaşıyor mu?” Yanlış cevap verenler dipte yatıyor. Artık karada soruyor.',derin:'Helle altın koçun sırtından boğaza düştü, herkes onu boğuldu sandı. Derinler onu büyüttü. Koç da geri geldi, bu kez savaşa.',pegasus:'Penthesilea Truva’ya yardıma geç kalmıştı. Bu kez vaktinde geldi, bütün ordusuyla.',yigit:'Banu Çiçek evleneceği yiğidi atta, okta ve güreşte sınamıştı. Şimdi yayını savaş için gerdi. Sınanan artık ordular.',dev:'Dev Anası elini öpeni evladı sayar, öpmeyene kapısını kapatır. Bu kış kapısına ordular dayandı. Evlatları için kalktı.',sis:'Kybele’ye bin yıl boyunca kayadan tahtlar oydular, hiçbirine oturmadı. Sonunda ayağa kalktı. Dağ da arkasından geliyor.'};
const G2=(name,tr,cd,ic,t,yz,et,o)=>({name,tr,cd,ic,t,yz,et,...o});
const LORD2={
vampir:{name:'Kontes Dolingen',title:'Mermer Mezarın Hanımı',source:'Bram Stoker, Dracula’nın Konuğu (1914). Karadeniz’de kışın karakoncolos gelir',cins:'k',tarz:'buyucu',dizi:'siper',st:[72,81,91],atli:false,ucar:false,uzak:{menzil:78,her:3.1,r:3.2,p:.34,kn:0,ara:48,vis:'buz'},
 oyna:'Dracula düşmanın içine dalar, Kontes uzaktan kış getirir. Önüne sağlam bir hat kur, donan düşmanı yandan vur.',
 huy:{name:'Ayaz',tr:'30 metre içindeki düşman yavaşlar',et:[{cevre:'dusman',r:30,spd:.86}]},
 powers:[G2('Kar Fırtınası','Geniş bir alandaki düşman 10 sn yavaşlar ve zayıf vurur',45,'snow','point','dusman',[{k:'etki',kim:'dusman',r:18,sn:10,mods:{spd:.48,atk:.82,tgt:-.1},vis:'frost'}]),
  G2('Buz Mızrakları','Seçilen alana buz mızrakları iner',42,'spear','point','dusman',[{k:'yagmur',r:11,sn:4.2,adet:78,p:0.34,kn:3,vis:'buz'}]),
  G2('Kurt Çağrısı','Hedefteki alayı kurtlar sarar: moral kaybı ve biraz hasar',50,'claw','unit','dusman',[{k:'etki',kim:'hedef',sn:9,mods:{tgt:-.32,atk:.9},dps:.025,vis:'bats'}])]},
bogaz:{name:'Lord Ruthven',title:'Soğuk Bakışlı Misafir',source:'John Polidori, Vampir (1819). Evliya Çelebi mezarından kalkan oburları anlatır',cins:'e',tarz:'duellocu',dizi:'sari',st:[137,113,116],atli:true,ucar:false,
 oyna:'Carmilla ordusunu ayakta tutar, Ruthven tek başına avlanır. Kanatta sakla, düşman beyinin ya da canavarının üstüne sür.',
 huy:{name:'Avcının Sabrı',tr:'Yanında dost alay yokken daha sert vurur ve daha zor yaralanır',et:[{k:'yalniz',atk:1.22,def:.82}]},
 powers:[G2('Buz Bakışı','Hedefteki alay 9 sn donakalır: ağır yürür, isteksiz vurur',40,'sun','unit','dusman',[{k:'etki',kim:'hedef',sn:9,mods:{spd:.4,atk:.68,tgt:-.12},vis:'bats'}]),
  G2('Gece Atılışı','Seçilen yere atılır, yolundakini biçer',35,'horse','point','dusman',[{k:'dalis',low:1}],{near:42}),
  G2('Ay Işığı','Ay vurunca yaraları kapanır: canının yarısını toplar',60,'drop','self','yara',[{k:'can',q:.5},{k:'etki',kim:'kendi',sn:8,mods:{atk:1.2,def:.8},vis:'light'}])]},
iskelet:{name:'Baba Yaga',title:'Kemik Bacaklı Cadı',source:'Slav masalları. Türk masallarında cadı küpe biner, yılanı kamçı eder',cins:'k',tarz:'buyucu',dizi:'siper',st:[69,94,113],atli:false,ucar:true,uzak:{menzil:82,her:3.3,r:3.6,p:.36,kn:0,ara:46,vis:'ates'},
 oyna:'Koşçey ölüleri kaldırıp hattı tutar, Baba Yaga havanıyla dolaşıp ateş yağdırır. İskelet kalabalığını önüne ser, düşmanı onların önünde yak.',
 huy:{name:'Kafatasından Çit',tr:'30 metre içindeki düşmanın morali erir',et:[{cevre:'dusman',r:30,tgt:-.1}]},
 powers:[G2('Ateşten Oklar','Seçilen alana ateşli oklar yağar',45,'flame','point','dusman',[{k:'yagmur',r:12,sn:4.5,adet:78,p:0.32,vis:'ates',ates:1},{k:'etki',kim:'dusman',r:11,sn:5,mods:{tgt:-.1},dps:.03,vis:'fire'}]),
  G2('Kafatası Feneri','Hedefteki alay yanan gözlerden kaçacak yer arar',45,'skull','unit','dusman',[{k:'etki',kim:'hedef',sn:9,mods:{tgt:-.26,def:1.2},dps:.03,vis:'fire'}]),
  G2('Üç Atlı','Ak, kızıl ve kara atlının çağrısı: bütün ordu 12 sn hızlanır ve sert vurur',60,'horse','army','kavga',[{k:'etki',kim:'ordu',sn:12,mods:{spd:1.14,atk:1.12},vis:'aura'}])]},
mahzen:{name:'Kral Midas',title:'Tümülüsün Sahibi',source:'Frigya ve Yunan efsanesi',cins:'e',tarz:'bekci',dizi:'siper',st:[93,142,68],atli:false,ucar:false,
 oyna:'Taç Ana ordusuyla yürür, Midas bekler. Bir tepe seç, çevresine halka ol, sana gelen en tehlikeli alayı altına çevir.',
 huy:{name:'Tümülüs',tr:'Yerinden oynamadıkça 34 metre içindeki dostlar daha az hasar alır',et:[{cevre:'dost',r:34,k:'durur',def:.82,arrow:.82}]},
 powers:[G2('Altın Dokunuş','Hedefteki alay 9 sn altın kesilir: yürüyemez, vuramaz ama zor kırılır',45,'coin','unit','dusman',[{k:'etki',kim:'hedef',sn:9,mods:{spd:.06,atk:.2,def:.6},vis:'light'}]),
  G2('Eşek Kulakları','Yay gerilirken duyar: yakındaki dostlara 12 sn oklar çok az işler',45,'shield','self','kavga',[{k:'etki',kim:'dost',r:36,sn:12,mods:{arrow:.3,def:.88},vis:'light'}]),
  G2('Pan’ın Kavalı','Çevresindeki düşman geri savrulur ve ürker',50,'horn','self','yakin',[{k:'vur',r:15,p:.05,kn:12},{k:'etki',kim:'dusman',r:30,sn:8,mods:{tgt:-.26,atk:.9},vis:'roar'}])]},
ejder:{name:'Şahmeran',title:'Yılanların Şahı',source:'Anadolu halk masalı, Tarsus',cins:'k',tarz:'sifaci',dizi:'dar',st:[66,107,88],atli:false,ucar:false,uzak:{menzil:66,her:2.9,r:2.8,p:.3,kn:0,ara:40,vis:'zehir'},
 oyna:'Vişap havadan iner ve yakar, Şahmeran hattın arkasında yaşatır. Az ama pahalı askerlerini uzun dövüşlere sok.',
 huy:{name:'Lokman’ın Defteri',tr:'34 metre içindeki dost alaylardan ara sıra bir düşen geri kalkar',et:[{cevre:'dost',r:34,dirilt:1,her:14}]},
 powers:[G2('Şifa Suyu','Seçilen alandaki dostların düşenleri geri gelir',45,'heart','point','dost',[{k:'etki',kim:'dost',r:19,sn:7,mods:{tgt:.08},heal:3.6,vis:'heal'}]),
  G2('Yılan Çukuru','Seçilen alandaki düşmanı 9 sn yılanlar ısırır ve yavaşlatır',42,'claw','point','dusman',[{k:'etki',kim:'dusman',r:13,sn:9,mods:{spd:.58,tgt:-.08},dps:.055,vis:'quake'}]),
  G2('Şah Bakışı','Kendisine yaklaşan düşman 8 sn donup kalır',50,'sun','self','yakin',[{k:'etki',kim:'dusman',r:26,sn:8,mods:{spd:.25,atk:.72,tgt:-.14},vis:'roar'}])]},
deniz:{name:'Thessalonike',title:'İskender’in Denizkızı',source:'Ege denizci efsanesi',cins:'k',tarz:'buyucu',dizi:'siper',st:[75,87,99],atli:false,ucar:false,uzak:{menzil:80,her:3.5,r:4.2,p:.3,kn:3,ara:50,vis:'su'},
 oyna:'Triton dalgayla birlikte öne çıkar, Thessalonike fırtınayı geriden yönetir. Düşmanı toplu tut, savur, okçularına bırak.',
 huy:{name:'Siren Sesi',tr:'36 metre içindeki dost okçular daha isabetli ve daha gözü pek',et:[{cevre:'dost',r:36,sinif:'okcu',atk:1.12,tgt:.08}]},
 powers:[G2('Fırtına','Geniş bir alandaki düşmanı üst üste savurur ve yavaşlatır',48,'wave','point','dusman',[{k:'yagmur',r:16,sn:5.1,adet:78,p:0.14,kn:9,vis:'su'},{k:'etki',kim:'dusman',r:17,sn:6,mods:{spd:.55},vis:'wave'}]),
  G2('Girdap','Seçilen alandaki düşmanı ortaya çeker, sıkıştırır',45,'wind','point','dusman',[{k:'cek',r:19,g:9},{k:'etki',kim:'dusman',r:14,sn:7,mods:{spd:.4,def:1.18},vis:'wave'}]),
  G2('“İskender yaşıyor mu?”','Doğru cevap gelir: kaçanlar döner, bütün ordu 12 sn yılmaz',60,'horn','army','kacan',[{k:'toparla',r:95,m:.3},{k:'etki',kim:'ordu',sn:12,mods:{tgt:.26},vis:'aura'}])]},
derin:{name:'Helle',title:'Boğaza Adını Veren',source:'Yunan efsanesi, Çanakkale Boğazı',cins:'k',tarz:'akinci',dizi:'hilal',st:[101,77,124],atli:true,ucar:true,
 oyna:'Proteus ağır hattını denizin dibi gibi bastırır, Helle altın koçla üstünden uçar. Ağır piyaden düşmanı tutarken okçularının tepesine in.',
 huy:{name:'Altın Post',tr:'Uçan koçun postuna ok az işler; hücumu düşmanı sarsar',et:[{arrow:.6},{vur:{sarsik:1.18}}]},
 powers:[G2('Koçun Sırtında','Seçilen yere iner, indiği yer dağılır',36,'wing','point','dusman',[{k:'dalis'}]),
  G2('Boğaz Akıntısı','Seçilen alandaki düşmanı çeker ve 8 sn ağırlaştırır',45,'wave','point','dusman',[{k:'cek',r:20,g:9},{k:'etki',kim:'dusman',r:17,sn:8,mods:{spd:.36,tgt:-.1},dps:.02,vis:'wave'}]),
  G2('Postun Işığı','Yakındaki dostlar 10 sn çok az hasar alır',55,'shield','self','kavga',[{k:'etki',kim:'dost',r:28,sn:10,mods:{def:.62,tgt:.08},vis:'light'}])]},
pegasus:{name:'Penthesilea',title:'Amazonların Kraliçesi',source:'Yunan efsanesi, Truva Savaşı’nın devamı',cins:'k',tarz:'onder',dizi:'dar',st:[126,103,109],atli:true,ucar:false,
 oyna:'Bellerophon gökte yalnızdır, Penthesilea yerde ordusunun önünde. Süvarini ve piyadeni yanında topla, birlikte yüklen.',
 huy:{name:'Thermodon Kızları',tr:'32 metre içindeki dostlar daha sert vurur, moralleri daha zor kırılır',et:[{cevre:'dost',r:32,atk:1.1,tgt:.08}]},
 powers:[G2('Kraliçe Hücumu','Atını mahmuzlar, önündeki düşmanı savurur',38,'horse','point','dusman',[{k:'dalis',low:1}],{near:36}),
  G2('Çift Ağızlı Balta','14 sn bütün ordu çok daha sert vurur ama daha açık dövüşür',60,'swords','army','kavga',[{k:'etki',kim:'ordu',sn:14,mods:{atk:1.32,def:1.1},vis:'aura'}]),
  G2('Savaş Çığlığı','Kaçan dostlar döner, yakındaki düşman ürker',50,'roar','self','kacan',[{k:'toparla',r:50,m:.35},{k:'etki',kim:'dusman',r:30,sn:7,mods:{tgt:-.22},vis:'roar'}])]},
yigit:{name:'Banu Çiçek',title:'Kopuzun Övdüğü Yay',source:'Dede Korkut Kitabı, Bamsı Beyrek',cins:'k',tarz:'okcu',dizi:'hilal',st:[88,83,131],atli:true,ucar:false,uzak:{menzil:92,her:1.9,r:1.6,p:.42,kn:0,ara:52,vis:'ok'},
 oyna:'Köroğlu nara atıp içine dalar, Banu Çiçek atıyla çevresinde döner ve vurur. Atlılarını ve okçularını geniş aç, düşmanı peşinden koştur.',
 huy:{name:'At Üstünde Yay',tr:'Atlılar ve okçular yakınındayken daha hızlı yürür',et:[{cevre:'dost',r:40,sinif:'suvari',spd:1.12},{cevre:'dost',r:40,sinif:'okcu',spd:1.1,atk:1.06}]},
 powers:[G2('Ok Yarışı','Seçilen alana sık ok yağar',40,'bow','point','dusman',[{k:'yagmur',r:11,sn:4.3,adet:104,p:0.36,vis:'ok'}]),
  G2('Güreş Tutuşu','Hedefteki alayı 9 sn yakasından tutar: peşinden gelemez',42,'claw','unit','dusman',[{k:'etki',kim:'hedef',sn:9,mods:{spd:.25,atk:.76},vis:'ring'}]),
  G2('At Yarışı','12 sn bütün ordu çok hızlanır',50,'shoe','army','kavga',[{k:'etki',kim:'ordu',sn:12,mods:{spd:1.28,tgt:.06},vis:'aura'}])]},
dev:{name:'Dev Anası',title:'Değirmen Taşıyla Oynayan',source:'Anadolu halk masalları',cins:'k',tarz:'sifaci',dizi:'dar',st:[84,151,71],atli:false,ucar:false,geri:26,
 oyna:'Tepegöz kendi başına bir kuşatmadır, Dev Anası ise az sayıdaki devini yaşatır. Devleri çevresinde tut, yorulanı yanına çek.',
 huy:{name:'Ana Kucağı',tr:'36 metre içindeki dostların morali zor kırılır, azalan alaylar daha az hasar alır',et:[{cevre:'dost',r:36,tgt:.1},{cevre:'dost',r:36,k:'azaldi',def:.8}]},
 powers:[G2('Ak Süt','Seçilen alandaki dostlar süt kardeşi olur: düşenleri geri gelir',45,'heart','point','dost',[{k:'etki',kim:'dost',r:20,sn:8,mods:{tgt:.14},heal:4,vis:'heal'}]),
  G2('Değirmen Taşı','Çevresinde değirmen taşını çevirir: yaklaşan savrulur',42,'rock','self','yakin',[{k:'vur',r:17,p:.16,kn:15},{k:'etki',kim:'dusman',r:18,sn:5,mods:{spd:.5},vis:'quake'}]),
  G2('Ninni','Hedefteki alay 10 sn uyuklar: ağır yürür, zayıf vurur',50,'mist','unit','dusman',[{k:'etki',kim:'hedef',sn:10,mods:{spd:.4,atk:.62},vis:'fog'}])]},
sis:{name:'Kybele',title:'Aslanlı Dağ Ana',source:'Frigya ana tanrıçası',cins:'k',tarz:'buyucu',dizi:'siper',st:[78,117,74],atli:false,ucar:false,uzak:{menzil:74,her:3.8,r:4,p:.38,kn:4,ara:44,vis:'tas'},
 oyna:'Doruk Ata baltasıyla iner, Kybele dağı indirir. Yüksekte dur, orduyu davulla coştur, düşmanı taş yağmurunun altında beklet.',
 huy:{name:'Dağların Anası',tr:'Yüksekte duran bütün dostlar daha sert vurur ve daha az hasar alır',et:[{cevre:'dost',r:999,k:'yuksek',atk:1.1,def:.9}]},
 powers:[G2('Taş Yağmuru','Seçilen alana kayalar iner',46,'rock','point','dusman',[{k:'yagmur',r:13,sn:4.8,adet:78,p:0.32,kn:7,vis:'tas'}]),
  G2('Davul ve Zil','14 sn bütün ordu kendinden geçer: sert vurur, yılmaz',60,'horn','army','kavga',[{k:'etki',kim:'ordu',sn:14,mods:{atk:1.18,tgt:.18},vis:'aura'}]),
  G2('Aslan Kükremesi','Yaklaşan düşman ürker ve zayıf vurur',45,'roar','self','yakin',[{k:'etki',kim:'dusman',r:32,sn:8,mods:{tgt:-.28,atk:.84},vis:'roar'}])]}};
for(const f of list){if(LORD2[f.id])f.lord2=Object.assign(LORD2[f.id],{giris:GIRIS2[f.id]});if(f.lord&&LORD1[f.id])[f.lord.cins,f.lord.oyna]=LORD1[f.id]}
//lord2>>
const factions={},units={};
for(const f of list){const{U,...r}=f;r.units=[];for(const c in U){const[name,tr,atk,dur,spd,cost,n,huc=100,zrh=100,mor=100,mnz=100]=U[c],id=f.id+'_'+c;units[id]={id,faction:f.id,cls:c,name,tr,n:n||CLS[c].n,atk,dur,spd,huc,zrh,mor,mnz,cost:Math.round(cost*K[c]/5)*5,upkeep:Math.round(cost*K[c]*.12)};r.units.push(id)}if(r.lord)r.lord.st=LS[f.id];factions[f.id]=r}
// Otomatik savaşın göremediği huylar (kalkan ölüler, siren, iri kıyım...): gerçek savaşla eşleşsin diye ölçüldü. Güç tahmini de bunu kullanır
const oto={vampir:1.06,bogaz:.97,iskelet:1.1,mahzen:1,ejder:.95,deniz:1.03,derin:.98,pegasus:1,yigit:1,dev:.95,sis:.96};
const W={kilic:100,mizrak:83,okcu:93,suvari:40,seckin:71,canavar:76}; // 600 savaşta ölçüldü (sefer/kaynak/test/oto)
const PX=u=>1+((u.huc-100)*(u.cls==='suvari'||u.cls==='seckin'?.12:.06)+(u.zrh-100)*.1+(u.mor-100)*.15+(u.mnz-100)*.3)/100; // hücum, zırh, moral, menzil payı
// Otomatik savaş için tek sayı: tam sıradan kılıçlı alay = 100
function power(r){const u=units[r.unit],s=r.stars||0;if(!u)return 0;const q=(r.n==null?u.n:r.n)/u.n;return Math.round((oto[u.faction]||1)*W[u.cls]*Math.sqrt(u.atk/100*(1+.08*s)*u.dur/100*(1+.06*s))*PX(u)*Math.pow(Math.max(0,q),.85))}
// --- Yetenek tablosu: ansiklopedi ve sağ tık broşürü yalnız burayı okur, savaş kuralı da buradaki sayıyı kullanabilir.
// Satır: tur 'aktif' (oyuncu kullanır, cd saniye, tus) ya da 'pasif' (kendiliğinden), ad, tr. Fazladan alanlar (r, sn, moral...) serbesttir, ekrana çıkmaz.
// sinif: o sınıfın bütün birlikleri; soy: o soydan bütün hizipler; hizip: yalnız o hizip (değer dizi ya da birlik kimliğine bakan işlev); birlik: tek birlik ya da '<hizip>_lider'
const P_=(ad,tr,o)=>({tur:'pasif',ad,tr,...o}),A_=(ad,tr,cd,tus,o)=>({tur:'aktif',ad,tr,cd,tus,...o});
const YET={
sinif:{
 mizrak:[P_('Mızrak Duvarı','Durup yüzünü dönünce süvari hücumunu karşılar, çarpan atlıyı da yaralar'),P_('Atlı Avcısı','Atlıya ve canavara üç kat sert vurur')],
 okcu:[P_('Ok Atışı','18 atımlık oku vardır. Dururken kendiliğinden nişan alır, yürürken ve dövüşürken atamaz')],
 suvari:[P_('Atlı Hücumu','Koşarak çarpınca çok sert vurur ve savurur. Karşısında hazır mızrak varsa hücumu kırılır')],
 canavar:[P_('Tek Başına','Yakınındaki düşmanın morali düşer. Canı tek çubuktur, askeri yoktur')],
 lider:[P_('Bey Sancağı','Yakınındaki dostlar daha zor kaçar. Düşerse bütün ordunun morali sarsılır')]},
birlik:{
 vampir_seckin:[P_('Sura Tırmanır','Kuşatmada merdiven istemeden surun üstüne çıkar')],
 sis_seckin:[P_('Sura Tırmanır','Kuşatmada merdiven istemeden surun üstüne çıkar')],
 mahzen_seckin:[P_('Yer Altından Geçer','Kuşatmada surun altından geçip şehrin içinde çıkar')],
 pegasus_seckin:[P_('Dört Nala','Yarı at oldukları için süvari gibi koşar ve hücum eder. Mızraktan sakınmalı')],
 pegasus_suvari:[P_('Uçar','Hatların üstünden geçer, engele takılmaz')],
 pegasus_lider:[P_('Uçar','Hatların üstünden geçer, engele takılmaz')],
 vampir_canavar:[A_('Üç Başlı Uluma','Çevresindeki düşman ürker ve zayıf vurur',45,'V')],
 bogaz_canavar:[A_('Av Havlaması','Çevresindeki düşman ürker, ayağı dolaşır ve kaçamaz',40,'V')],
 iskelet_canavar:[A_('Mezar Soluğu','Öne üflediği ayaz düşmanı vurur, yakındaki ölüleri kaldırır',45,'V')],
 mahzen_canavar:[A_('Kümbet Tozu','Öne üflediği toz düşmanı uzun süre ağırlaştırır',45,'V')],
 ejder_canavar:[A_('Kızıl ve Mavi Alev','İki baş yan yana üfler: kızıl alev yeri yakar, gri başın mavi alevi daha derin yakar ve ağırlaştırır',45,'V'),P_('Uçar','Hatların üstünden geçer, engele takılmaz')],
 deniz_canavar:[A_('Kıskaç','Kollarıyla çevresindekileri tutar ve ezer',45,'V')],
 derin_canavar:[A_('Derin Akıntı','Geniş bir alandaki düşmanı kendine çeker ve yavaşlatır',45,'V')],
 pegasus_canavar:[A_('Pike','Yükselip uzaktaki bir alayın ortasına iner, önce okçuyu seçer',50,'V'),P_('Uçar','Hatların üstünden geçer, engele takılmaz')],
 yigit_canavar:[P_('Küllerinden Doğuş','Savaşta bir kez, düşünce küle döner ve alevler içinde yeniden doğar'),P_('Uçar','Hatların üstünden geçer, engele takılmaz')],
 dev_canavar:[A_('Boynuz Hücumu','Düz koşar, yolundakileri savurur ve sonunda sertçe çarpar',45,'V')],
 sis_canavar:[A_('Yayla Koşusu','Uzun bir hücumla safları yarıp geçer',45,'V')]},
soy:{
 iskelet:[P_('Korkusuz','Kaçmaz. Morali bitince olduğu yerde dağılır')],
 deniz:[P_('Suda Rahat','Irmakta ve sığ suda yavaşlamaz')],
 dev:id=>/_(kilic|mizrak|seckin)$/.test(id)?[P_('İri Yarı','Hücumla geri itilmez, koşarken çarptığını savurur')]:[]},
hizip:{
 iskelet:[P_('Yorulmaz Kemik','Yarı hızla yorulur')]}};
// Kendine özgü yetenekler (savaş tanımında huy:1). Kuralın sayıları burada, core.js yalnız uygular; ansiklopedi olcu(y) ile okunur hâlini alır.
// Pasif et satırı: k koşulu (hep durur ilk dovus bosta saglam azaldi kusatik eslikli orman yuksek su beyli) + atk def spd arrow tgt; vur/okVur hedefe göre çarpan;
// cevre çevredekine etki; okEt ve carp değdiği düşmana etki; doldur diken yor savr tek sayılar; dirilt, candan özel. def ve arrow alınan hasardır, küçülmesi iyidir.
const H_=(ad,tr,...et)=>({tur:'pasif',ad,tr,et}),V_=(ad,tr,cd,r,...et)=>({tur:'aktif',ad,tr,cd,tus:'V',r,et});
const E_=(kim,sn,mods,o)=>({k:'etki',kim,sn,mods,...o});
const HUY={
 vampir_kilic:[H_('Gölge Adımı','Boştayken çabuk yürür, arkadan vurunca daha derin keser',{k:'bosta',spd:1.08},{vur:{arka:1.15}})],
 vampir_mizrak:[H_('Kazık Korkusu','İlk temasta karşısındaki alayın cesareti kırılır',{carp:{moral:.08}})],
 vampir_okcu:[H_('Zayıfı Seç','Morali sarsılmış alaya attığı ok daha çok can alır',{okVur:{sarsik:1.25}})],
 vampir_suvari:[H_('Ölüm Çarpışı','İlk temasta hem sert vurur hem ürkütür',{k:'ilk',atk:1.15},{carp:{moral:.06}})],
 vampir_seckin:[H_('Kan Kokusu','Morali sarsılmış düşmana daha vahşi saldırır',{vur:{sarsik:1.2}}),V_('Dolunay Öfkesi','Hızlanır ve çok sert vurur, ama korunmayı unutur',55,30,E_('kendi',10,{spd:1.35,atk:1.25,def:1.2}))],
 vampir_canavar:[H_('Kapı Bekçisi','Dibindeki düşman ondan kolay uzaklaşamaz',{cevre:'dusman',r:16,spd:.9})],
 vampir_lider:[H_('Gecenin Efendisi','Yakınındaki vampirler verdikleri hasarla daha çok adam diriltir',{cevre:'dost',r:32,leech:1.35})],
 bogaz_kilic:[H_('Divan Düzeni','Safları doluyken daha az kayıp verir',{k:'saglam',def:.92})],
 bogaz_mizrak:[H_('Boy Kalkanı','Yerinde dururken oklar kalkanda kalır',{k:'durur',arrow:.75})],
 bogaz_okcu:[H_('Talimli Eller','Yayını herkesten çabuk doldurur',{doldur:1.12})],
 bogaz_suvari:[H_('Ağır Kaftan','Çarpışmanın ilk anında az kayıp verir',{k:'ilk',def:.84})],
 bogaz_seckin:[H_('Son Hat','Yarısı düşünce daha sert vurur ve yerinden oynamaz',{k:'azaldi',atk:1.18,tgt:.15}),V_('Teber Çemberi','Dört yanını teberle süpürür, savurur ve açılan boşlukta korunur',50,10,{k:'vur',r:9,p:.13,kn:8},E_('kendi',6,{def:.85},{vis:'quake',r:9}))],
 bogaz_canavar:[H_('İz Sürücü','Kaçana ve okçuya karşı amansızdır',{vur:{kacan:1.3,okcu:1.25}})],
 bogaz_lider:[H_('Salon Zarafeti','Yakınındaki dostlar düzenini zor bozar, az kayıp verir',{cevre:'dost',r:33,def:.96,tgt:.06})],
 iskelet_kilic:[H_('Ölü Kalabalığı','Yanında başka bir kılıçlı alay varken daha sert vurur',{k:'eslikli',atk:1.1})],
 iskelet_mizrak:[H_('Sessiz Saf','Yerinde dururken az kayıp verir',{k:'durur',def:.9})],
 iskelet_okcu:[H_('Kemik Uçlar','Oku değen alay bir süre ağır yürür',{okEt:{spd:.82,sn:4}})],
 iskelet_suvari:[H_('Soluksuz','Neredeyse hiç yorulmaz, boştayken çabuk yer değiştirir',{yor:.4},{k:'bosta',spd:1.05})],
 iskelet_seckin:[H_('Lanetli Sargı','Onlara vuran yakın dövüşçü aldığı lanetle yaralanır',{diken:.12}),V_('Firavun Laneti','Çevresindeki düşman zayıf vurur ve ürker',55,20,E_('dusman',10,{atk:.8,tgt:-.15},{r:20,vis:'frost'}))],
 iskelet_canavar:[H_('Ölüm Soğuğu','Yakınındaki düşman üşür: vuruşu ve morali zayıflar',{cevre:'dusman',r:18,atk:.95,tgt:-.06})],
 iskelet_lider:[H_('İğnedeki Can','Savaşta bir kez, ölümün eşiğinden canının bir bölümüyle döner',{candan:.3,esik:.2})],
 mahzen_kilic:[H_('Çini Zırh','Çini levhalar okun bir bölümünü sektirir',{k:'hep',arrow:.86})],
 mahzen_mizrak:[H_('Kök Salmış','Yerinde dururken az kayıp verir, darbeyle zor savrulur',{k:'durur',def:.88},{savr:.5})],
 mahzen_okcu:[H_('Taş Delen','Ağır zırhlıya attığı ok daha çok can alır',{okVur:{agir:1.2}})],
 mahzen_suvari:[H_('Taş Göğüs','Çarpışmanın ilk anında çok az kayıp verir',{k:'ilk',def:.8})],
 mahzen_seckin:[H_('Yaşayan Duvar','Birden çok alay sarınca daha da sertleşir',{k:'kusatik',def:.86}),V_('Kapak Kapandı','Gövdesindeki kapıları kapatır: neredeyse yıkılmaz ama ağırlaşır',60,12,E_('kendi',10,{def:.55,arrow:.4,spd:.5,atk:.8}))],
 mahzen_canavar:[H_('Taşınan Mezar','Kümbetinin gölgesindeki dostlar az kayıp verir',{cevre:'dost',r:20,def:.94})],
 mahzen_lider:[H_('Hanedan Ana','Aralıklarla yakınındaki alaylardan düşenleri kaldırır',{dirilt:2,her:18,r:34})],
 ejder_kilic:[H_('Kızgın Pul','Pullara vuran yakın dövüşçü yanar',{diken:.15})],
 ejder_mizrak:[H_('Ağır Kargı','Canavara ve iri askere daha derin saplar',{vur:{iri:1.16}})],
 ejder_okcu:[H_('Yanan Ok','Oku değen alayın morali bir süre düşer',{okEt:{tgt:-.07,sn:5}})],
 ejder_suvari:[H_('Sürü Avı','Yandan ve arkadan saldırınca parçalar',{vur:{arka:1.22,yan:1.22}})],
 ejder_seckin:[H_('Kabuk Kıran','Ağır zırhlıya daha sert vurur',{vur:{agir:1.17}}),V_('Kor Balyoz','Balyozlar birlikte iner: öndekileri yakar ve savurur',45,8,{k:'vur',r:8,p:.2,kn:10,ileri:8},E_('dusman',3,{tgt:-.1},{r:8,ileri:8,dps:.03,vis:'fire'}))],
 ejder_canavar:[H_('Her Yana Bir Baş','Etrafı sarılınca daha sert vurur',{k:'kusatik',atk:1.2})],
 ejder_lider:[H_('Hazine Gururu','Canı yüksekken daha sert vurur, yakınındakileri de azdırır',{k:'saglam',atk:1.12},{cevre:'dost',r:28,atk:1.04})],
 deniz_kilic:[H_('Akıntı Adımı','Boştayken çabuk yürür, suda daha sert vurur',{k:'bosta',spd:1.1},{k:'su',atk:1.2})],
 deniz_mizrak:[H_('Üç Diş','Süvariye karşı daha da ölümcüldür',{vur:{suvari:1.12}})],
 deniz_okcu:[H_('Uyutan Nağme','Oku değen alay bir süre zayıf vurur',{okEt:{atk:.9,sn:4}})],
 deniz_suvari:[H_('Köpük Dalgası','Çarptığı alay bir süre ağır yürür',{carp:{spd:.7,sn:5}})],
 deniz_seckin:[H_('Kenetli Kabuk','Yerinde dururken az kayıp verir',{k:'durur',def:.87}),V_('Kabuk Kalesi','Kabuklar birleşir: ok işlemez, kılıç zor geçer, yürüyüş ağırlaşır',55,14,E_('kendi',9,{def:.62,arrow:.2,spd:.4}))],
 deniz_canavar:[H_('Sekiz Kol','Etrafı sarılınca kolları onu korur',{k:'kusatik',def:.83})],
 deniz_lider:[H_('Deniz Çağrısı','Yakınındaki dostlar çabuk yürür ve cesur olur',{cevre:'dost',r:32,spd:1.06,tgt:.05})],
 derin_kilic:[H_('Tunç Disiplin','Yarısı düşünce safı sıklaştırır, az kayıp verir',{k:'azaldi',def:.86})],
 derin_mizrak:[H_('Kalkan Çatısı','Yerinde dururken okların çoğunu kalkan tutar',{k:'durur',arrow:.6})],
 derin_okcu:[H_('Kör Eden Fener','İri hedefe attığı ok daha çok can alır',{okVur:{iri:1.22}})],
 derin_suvari:[H_('Derinlik Ağırlığı','İlk temasta sert vurur ve az kayıp verir',{k:'ilk',atk:1.1,def:.92})],
 derin_seckin:[H_('Basınca Alışık','Yarı hızla yorulur, sarılınca paniğe kapılmaz',{yor:.5},{k:'kusatik',tgt:.1}),V_('Çapa Savurma','Çapalar öndeki safı dağıtır ve yere bağlar',50,8,{k:'vur',r:8,p:.17,kn:5,ileri:7},E_('dusman',5,{spd:.35},{r:8,ileri:7,vis:'quake'}))],
 derin_canavar:[H_('Batık Gövde','Sırtındaki gemi okları tutar',{k:'hep',arrow:.7})],
 derin_lider:[H_('Biçim Değiştiren','Canı yarıya inince derisi sertleşir',{k:'azaldi',def:.72})],
 pegasus_kilic:[H_('Omuz Omuza','Yanında başka bir hoplit alayı varken az kayıp verir',{k:'eslikli',def:.91})],
 pegasus_mizrak:[H_('Kirpi','Mızrak ormanına giren yakın dövüşçü yaralanır',{diken:.18})],
 pegasus_okcu:[H_('At Avcısı','Süvariye attığı ok daha çok can alır',{okVur:{suvari:1.24}})],
 pegasus_suvari:[H_('Gökten İniş','İndiği alayın cesareti kırılır, ilk vuruşları serttir',{k:'ilk',atk:1.12},{carp:{moral:.05}})],
 pegasus_seckin:[H_('Rüzgârla Yarış','Boştayken herkesten çabuk koşar',{k:'bosta',spd:1.12}),V_('Dört Nala Hücum','Kısa süre rüzgâr gibi koşar ve daha sert çarpar',45,42,E_('kendi',8,{spd:1.45,atk:1.18}))],
 pegasus_canavar:[H_('Kartal Göz','Okçuyu görünce acımaz',{vur:{okcu:1.35}})],
 pegasus_lider:[H_('Kahramanın İzinde','Yakınındaki dostlar daha sert vurur ve cesur olur',{cevre:'dost',r:30,atk:1.05,tgt:.04})],
 yigit_kilic:[H_('Gözü Pek','Birden çok düşman sarınca daha sert vurur',{k:'kusatik',atk:1.13})],
 yigit_mizrak:[H_('Yerini Bırakmaz','Yerinde dururken cesareti artar, az kayıp verir',{k:'durur',def:.95,tgt:.12})],
 yigit_okcu:[H_('Dağ Nişancısı','Yüksekten attığı ok daha çok can alır',{k:'yuksek',atk:1.2})],
 yigit_suvari:[H_('Vur Kaç','Az yorulur, arkadan saldırınca daha derin keser',{yor:.65},{vur:{arka:1.16}})],
 yigit_seckin:[H_('Korku Bilmez','Cesareti hep yüksektir, azaldıkça daha sert vurur',{k:'hep',tgt:.08},{k:'azaldi',atk:1.15}),V_('Naralı Hücum','Nara atıp koşar: kendisi coşar, yakındaki düşman irkilir',50,34,{k:'urkut',r:18,m:.09},E_('kendi',9,{atk:1.2,spd:1.25},{vis:'roar',r:18}))],
 yigit_canavar:[H_('Şifalı Kanat','Aralıklarla yakınındaki alaylardan düşenleri kaldırır',{dirilt:1,her:12,r:22})],
 yigit_lider:[H_('Çamlıbel Sözü','Yakınındaki dostların morali kolay kırılmaz',{cevre:'dost',r:36,tgt:.09})],
 dev_kilic:[H_('Sopanın Ağırlığı','Ağır zırh sopaya dayanmaz',{vur:{agir:1.14}})],
 dev_mizrak:[H_('Kütük Duvarı','Yerinde dururken az kayıp verir',{k:'durur',def:.89})],
 dev_okcu:[H_('Taş Yağmuru','Taşı değen alay kısa süre ağır yürür, kendisi boştayken çabuk kaçar',{okEt:{spd:.76,sn:3}},{k:'bosta',spd:1.14})],
 dev_suvari:[H_('Azgın Domuz','Yarısı düşünce büsbütün azar',{k:'azaldi',atk:1.26})],
 dev_seckin:[H_('Kaya Beden','Birden çok düşman sarınca bile az kayıp verir',{k:'kusatik',def:.9}),V_('Yer Yumruğu','Yere birlikte vururlar: çevredeki düşman savrulur ve yavaşlar',50,11,{k:'vur',r:11,p:.13,kn:12},E_('dusman',4,{spd:.5},{r:11,vis:'quake'}))],
 dev_canavar:[H_('Labirent Öfkesi','Canı yarıya inince çılgına döner',{k:'azaldi',atk:1.3})],
 dev_lider:[H_('Yüzüğün Büyüsü','Peri yüzüğü okların çoğunu ondan uzak tutar',{k:'hep',arrow:.4})],
 sis_kilic:[H_('Çan Sesi','Bakır çanlar yakındaki düşmanın sinirini bozar',{cevre:'dusman',r:15,tgt:-.05})],
 sis_mizrak:[H_('Yaba Kilidi','Yabasını atın önüne sokar: süvariye daha ölümcüldür',{vur:{suvari:1.18}})],
 sis_okcu:[H_('Keçe Kepenek','Kalın keçe okun bir bölümünü tutar',{k:'hep',arrow:.78})],
 sis_suvari:[H_('Toslama','İlk temasta en sert vuran biniciler, düşmanı da ürkütür',{k:'ilk',atk:1.2},{carp:{moral:.04}})],
 sis_seckin:[H_('Orman Adamı','Ağaçların arasında daha sert vurur',{k:'orman',atk:1.25}),V_('Nacak Fırtınası','Kısa süre durmadan savururlar, kendilerini de sakınmazlar',50,12,E_('kendi',8,{atk:1.38,def:1.15}))],
 sis_canavar:[H_('Kar Kılı','Kalın kılı darbeyi yumuşatır, az yorulur',{k:'hep',def:.94},{yor:.45})],
 sis_lider:[H_('Dağın Yaşlısı','Yakınındaki dostlara ok zor değer, yüksekte kendisi daha sert vurur',{cevre:'dost',r:30,arrow:.87},{k:'yuksek',atk:1.22})]};
for(const id in HUY)(YET.birlik[id]=YET.birlik[id]||[]).push(...HUY[id]);
// Beylerin güçleri veriyle: t nereye (point yer, unit alay, self kendi çevresi, army bütün ordu), yz bilgisayar ne zaman kullanır. et yoksa eski güç core.js POW'da
const G_=(name,tr,cd,ic,t,yz,...et)=>({name,tr,cd,ic,t,yz,et});
const GUC={
bogaz:[G_('İpek Perdesi','12 sn yakındaki dostlara oklar az değer, yürüyüşleri hafifler',40,'mist','self','okalti',E_('dost',12,{arrow:.3,def:.93,spd:1.1},{r:30,vis:'fog'})),
 G_('Tatlı Fısıltı','Seçilen düşman alayı 9 sn büyülenir: ağır yürür, isteksiz vurur',45,'heart','unit','dusman',E_('hedef',9,{spd:.4,atk:.68,tgt:-.16},{vis:'bats'})),
 G_('Gece Daveti','Alandaki düşenleri geri çağırır, kalanlara cesaret verir',55,'drop','point','dost',{k:'kaldir',n:12,r:18},E_('dost',8,{tgt:.14,atk:1.1},{r:18,vis:'heal'}))],
derin:[G_('Gelgit','Alandaki düşmanı ortaya çeker, sıkıştırır ve yavaşlatır',35,'wave','point','dusman',{k:'cek',r:15,g:11},{k:'vur',r:9,p:.13},E_('dusman',5,{spd:.45},{r:14,vis:'wave'})),
 G_('Bin Biçim','Biçim değiştirir: canının dörtte biri döner, 12 sn sert vurur ve zor yaralanır',55,'claw','self','yara',{k:'can',q:.25},E_('kendi',12,{atk:1.4,def:.68},{vis:'ring',r:6})),
 G_('Derin Karanlık','Alandaki düşman 10 sn göz gözü görmez: zayıf vurur ve ürker',50,'mist','point','dusman',E_('dusman',10,{atk:.76,tgt:-.12},{r:17,vis:'fog'}))],
mahzen:[G_('Taş Mühür','Alandaki düşman yere mühürlenir: 8 sn neredeyse yürüyemez',45,'quake','point','dusman',E_('dusman',8,{spd:.22,atk:.92},{r:13,vis:'quake'})),
 G_('Kümbet Kapısı','Çevredeki kümbetler açılır, düşenlerin bir bölümü saflara döner',55,'skull','self','kavga',{k:'kaldir',n:26,r:46},E_('dost',1.6,{},{r:20,vis:'ring'})),
 G_('Dokuz Taht','14 sn bütün ordu az kayıp verir ve yavaş dağılır',60,'crown','army','kavga',E_('ordu',14,{def:.8,tgt:.12},{vis:'aura'}))],
sis:[G_('Sis Çöküşü','12 sn alandaki dostlara sis iner: ok zor değer, az kayıp verirler',45,'mist','point','dost',E_('dost',12,{arrow:.25,def:.86,tgt:.06},{r:21,vis:'fog'})),
 G_('Çığ','Alana yamaçtan kar iner: hasar verir, savurur ve yavaşlatır',42,'snow','point','dusman',{k:'vur',r:12,p:.24,kn:13},E_('dusman',5,{spd:.6},{r:12,vis:'frost'})),
 G_('Bakır Çan','12 sn bütün ordu hızlanır ve sertleşir, yakındaki düşman irkilir',60,'horn','army','kavga',{k:'urkut',r:34,m:.07},E_('ordu',12,{spd:1.14,atk:1.1},{vis:'aura'}))]};
for(const f in GUC)factions[f].lord.powers=GUC[f];
// Köroğlu'nun sözü Fafnir'inkinden ayrılır: daha az sertlik, çok cesaret
factions.yigit.lord.powers[2]=G_('Koçaklama','15 sn bütün ordu cesaretlenir, hızlanır ve daha sert vurur',60,'swords','army','kavga',E_('ordu',15,{atk:1.13,tgt:.2,spd:1.07},{vis:'aura'}));
// Sayıların okunur hâli: ['ilk temasta: saldırı +%15', ...]
const olcu=(()=>{const K1={hep:'',durur:'dururken',ilk:'ilk temasta (8 sn)',dovus:'dövüşürken',bosta:'boştayken',saglam:'mevcudu %75 üstündeyken',azaldi:'yarısı kalınca',kusatik:'birden çok düşman yakındayken',eslikli:'aynı sınıftan alay yanındayken',orman:'ormanda',yuksek:'düşmandan yüksekteyken',su:'suda',beyli:'beyi yakınken',yalniz:'yanında dost alay yokken'},
 H1={arka:'arkadan',yan:'yandan',okcu:'okçuya',suvari:'süvariye',iri:'canavara ve iriye',kacan:'kaçana',sarsik:'morali sarsılmışa',agir:'ağır zırhlıya',piyade:'piyadeye'},N1={atk:'saldırı',spd:'hız',leech:'can emme'},yz=v=>v>=0?`+%${Math.round(v*100)}`:`-%${Math.round(-v*100)}`;
 const md=o=>Object.keys(o).map(k=>N1[k]?N1[k]+' '+yz(o[k]-1):k==='def'?'alınan hasar '+yz(o[k]-1):k==='arrow'?'ok hasarı '+yz(o[k]-1):k==='tgt'?'moral '+yz(o[k]):k==='moral'?'moral '+yz(-o[k]):'').filter(Boolean).join(', ');
 const KM={dost:'yakındaki dost',dusman:'etkilenen düşman',ordu:'bütün ordu',hedef:'hedef alay',kendi:'kendisi'};
 const bir=e=>{const{k,cevre,r,vur,okVur,okEt,carp,her,sinif,...o}=e;
  if(o.dirilt)return`${her} sn'de bir, ${r} m içinde ${o.dirilt} asker kalkar`;if(cevre)return`${r>200?'':r+' m içindeki '}${sinif?{okcu:'okçu ',suvari:'süvari '}[sinif]||'':''}${cevre==='dost'?'dostlar':'düşmanlar'}${k&&k!=='hep'?' ('+K1[k]+')':''}: ${md(o)}`;if(vur)return Object.keys(vur).map(h=>`${H1[h]} saldırı ${yz(vur[h]-1)}`).join(', ');if(okVur)return Object.keys(okVur).map(h=>`${H1[h]} ok hasarı ${yz(okVur[h]-1)}`).join(', ');
  if(okEt)return`oku değen: ${md(okEt)} (${okEt.sn} sn)`;if(carp)return`çarptığı: ${md(carp)}${carp.sn?` (${carp.sn} sn)`:''}`;if(o.doldur)return'atış hızı '+yz(o.doldur-1);if(o.diken)return`ona vuran, vuruşunun %${Math.round(o.diken*100)} kadarını geri alır`;if(o.yor)return'yorulma '+yz(o.yor-1);if(o.savr)return'savrulma '+yz(o.savr-1);
  if(o.candan)return`bir kez, can %${Math.round(o.esik*100)} altına inince +%${Math.round(o.candan*100)} can`;
  if(k==='vur')return`${r} m alanda vuruş${e.kn?', savurma':''}`;if(k==='etki'){const m=[md(e.mods),e.dps?'sürekli hasar':'',e.heal?'düşenler geri kalkar':''].filter(Boolean).join(', ');return m?`${KM[e.kim]}: ${m} (${e.sn} sn)`:''}if(k==='kaldir')return`${r} m içinde ${e.n} askere kadar kalkar`;if(k==='urkut')return`${r} m içindeki düşman: moral ${yz(-e.m)}`;if(k==='toparla')return`${r} m içindeki dost: moral ${yz(e.m)}, kaçan döner`;if(k==='cek')return`${r} m içindekini çeker`;if(k==='can')return`can ${yz(e.q)}`;if(k==='dalis')return'seçilen yere atılır';if(k==='yagmur')return`${r} m alana ${e.sn} sn boyunca ${e.adet} atış iner`;
  return(K1[k]?K1[k]+' ':'')+md(o)};
 return y=>(y&&y.et||[]).map(bir).filter(Boolean)})();
// Bir birliğin ya da beyin ('<hizip>_lider', ikinci bey '<hizip>_lider2') bütün yetenekleri, kaynağıyla (kay: bey, birlik, sinif, hizip)
function yetenekler(id){const[f,...q]=id.split('_'),c=q.join('_'),F=factions[f];if(!F)return[];const L=c==='lider',B=L?F.lord:c==='lider2'?F.lord2:null,al=(v,kay)=>((typeof v==='function'?v(id):v)||[]).map(y=>({...y,kay}));
 return[...(B?B.powers.map((p,i)=>({tur:'aktif',ad:p.name,tr:p.tr,cd:p.cd,tus:'TYUI'[i],et:p.et,kay:'bey'})):[]),...(c==='lider2'&&B&&B.huy?[{tur:'pasif',ad:B.huy.name,tr:B.huy.tr,et:B.huy.et,kay:'birlik'}]:[]),...al(YET.birlik[id],'birlik'),...al(YET.sinif[B?'lider':c],'sinif'),
  ...(F.passive?[{...P_(F.passive.name,F.passive.tr),kay:'hizip'}]:[]),...al(YET.soy[soy(f)],'hizip'),...al(YET.hizip[f],'hizip')]}
return{unvan:UNVAN,factions,units,yetenekler,YET,olcu,power,oto,CLS,order:list.map(f=>f.id),playable:list.filter(f=>f.playable).map(f=>f.id)}})();
if(typeof module!=='undefined'){module.exports=LEG;Object.assign(globalThis,{clans,soy})}
