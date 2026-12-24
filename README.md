# Yekuncenk: Anadolu, savaş kaynağı

Bu dalda yalnızca oyunun **savaş** bölümü vardır. Sefer haritası, sesler, resimler ve yayımlanan sayfa burada yoktur; `main` dalına dokunulmaz.
Kurallar: [AGENTS.md](AGENTS.md). İşe başlamadan önce ikisini de oku.

## Çalıştır

```
cd savas
python3 bundle.py            # battle.js, test.html, dene.html üretir (depoya girmez)
node test/ayni.js            # mek kapalıyken eski savaşlar birebir aynı mı (yaklaşık 1 dk)
node test/mek.js [ad]        # yeni mekaniklerin testleri
node test/sim.js 1 2 yigit   # bilgisayar bilgisayara karşı, denge (tohum başı, sonu, taraflar)
npm i --no-save playwright && npx playwright install chromium   # tarayıcı testleri için, bir kez
node test/tarayici-akis.js   # baştan sona savaş       (20 denetim)
node test/tarayici-emir.js   # fare, Alt/Ctrl, sağ tık (11 denetim)
node test/tarayici-arayuz.js # kartlar, harita, 11 sancak (24 denetim)
node test/cizim-hizi.js      # kare süresi, üçgen ve çizim sayısı (yazılımla çizer, yalnız öncesi/sonrası karşılaştır)
node test/resim.js cikti.png cayir yigit vampir 20 1600 900 "" '{"mek":{"irmak":{"z":0}}}'   # ekran görüntüsü, 20. saniye
```

Elle oynamak: `python3 -m http.server` aç, `dene.html?a=yigit&b=vampir&sahne=cayir&mek={"irmak":{"z":0}}` adresine git. Diğerleri: `sur`, `saldiran`, `oyuncu`, `zorluk`, `tohum`.

## Dosyalar (`savas/`)

| Dosya | İçinde |
|---|---|
| `core.js` | Ekrandan bağımsız kurallar, 30 Hz: `height`, sınıf tablosu `T`, `addUnit`, `deploy`, `newBattle`, emirler, `hurt`, moral ve hareket `unitStep`, asker `manStep`, vuruş `strike`, oklar `shoot`/`arrowsStep`, bilgisayar `aiStep`, `result` |
| `data.js` | 11 sancak + harami, alaylar, lider güçleri (`LEG`). Sefer haritası da kullanır |
| `game.js` | Kamera, fare ve klavye, emirler, sesler (`sounds`), zemin işaretleri (`decals`), kare döngüsü, bitiş |
| `ui.js`, `dom.html`, `dom.css` | Sancaklar, kartlar, ipucu, küçük harita, simgeler (`IC`) |
| `mesh.js` | Kodla yapılan şekiller (`mb`), arazi, ağaç, nehir, kale (`terrain`) |
| `scene.js` | Sahne renkleri, boyanan gökyüzü ve zemin |
| `looks.js`, `models.js`, `pics.js` | Birlik görünüşleri, hazır modeller (CC0, grab3d.com), kart resimleri |
| `gfx.js`, `shaders.js`, `crt.js` | WebGL2 çizimi, efektler (`dynamics`, `drawFx`), CRT görünümleri |
| `bundle.py` | Hepsini `battle.js` yapar |

Alan: `x` -112..112, `z` -108..92, birim yaklaşık metre. Oyuncu her zaman 0. taraftır, `z` eksi yanda durur ve +z'ye bakar; düşman artı yanda. `spec.player===1` ise `start()` tarafları ve `mek` içindeki `taraf`, `x`, `z`, `yaw` değerlerini çevirir. Hatlar yaklaşık z=±44, okçular ±61.

## Savaşı başlatan bilgi

`LegBattle.start(spec)` bir Promise verir, savaş bitince sonuç döner.

```
spec  = {seed, level:'kolay'|'orta'|'zor', player, attacker, scene:'cayir'|'orman'|'dag'|'col'|'kar'|'kiyi'|'gece', walls:0-3,
         hedef, altyazi, yer:{ad,tarih,yil,not}, place:{name,note,river,snow,trees}, mek,
         sides:[{faction, ad, lord:{level,hp}, mods, dizi, onde, bekle, regiments:[{id,unit,n,stars,name,atk}]}, ...]}
sonuç = {winner:0|1, time, retreated, sides:[{lord:{hp,kills,fell}, regiments:[{id,unit,n,n0,kills,routed}]}, ...]}
```

## Yeni mekanikler: `spec.mek`

Her mekanik bir anahtardır. Anahtar yoksa mekanik yoktur ve savaş eskisiyle **birebir** aynıdır. Senaryolar bu adları kullanacak, adları değiştirme. Sayılar örnektir, eksik alanın makul bir varsayılanı olmalı (`true` da geçerli bir değerdir).

| Anahtar | Örnek |
|---|---|
| `takviye` | `[{taraf:0, kim:['a5','a6'], an:90, x:-100, z:-90, pusu:false, yazi:'Yardım yetişti'}]` |
| `safDegis` | `[{taraf:1, kim:['b5'], an:60, yazi:'Atlılar saf değiştirdi'}]` |
| `urkme` | `[{taraf:1, kim:['canavar'], esik:0.45, sure:8}]` |
| `bitis` | `{tur:'baris', an:240, karart:true, yazi:'Güneş karardı'}` ya da `{tur:'dayan', taraf:0, an:300}` |
| `atliOkcu` | `[{taraf:0, kim:['suvari'], ok:20, menzil:60}]` |
| `sahteKacis` | `[{taraf:0, kim:['a5'], an:40, mesafe:55}]` |
| `top` | `[{taraf:1, kim:['b3'], tur:'top', sayi:4}]`, `tur:'mancinik'` |
| `siper` | `[{taraf:1, x:0, z:36, yaw:3.14, en:50, tur:'siper'}]`, `tur:'araba'` |
| `irmak` | `{z:0, en:14, gecit:[{x:-50,en:16},{x:40,en:16}]}` |
| `tepe` | `[{x:0, z:45, r:40, h:9}]` |
| `kusatma` | `{taraf:1, z:30, kapi:[{x:0}], merdiven:3, kocbasi:true}` |
| `gemi` | `[{taraf:0, kim:['a0','a1'], an:20, x:-30}]` |

`taraf`: 0 ya da 1. `takviye` ve `safDegis` kayıtlarında `kim` yazılmalıdır. `kim`: alay kimlikleri (`regiments[].id`) ya da sınıf adları. `an`: saniye. Hazır yardımcılar: `mekL('top')` her zaman dizi verir, `mekKim(kayit, alay)` kaydın o alayı kapsayıp kapsamadığını söyler.

### Atlı okçu ve sahte kaçış

- `atliOkcu` yalnızca binekli alayları etkiler. Sağ tıkla saldırı emri verildiğinde alay hedefin çevresinden geçerken ok atar. `G` veya karttaki yay düğmesi uzaktan atış ile hücum arasında geçiş yapar. Ok bitince alay hücuma geçer. Sınıfı değişmez.
- `sahteKacis` tanımlı bir alay `an` saniyesinden itibaren piyade veya süvari 25 metreye yaklaşınca ya da temas başlayınca çekilir. Atlı okçulara ve bu kayıtla belirtilen alaylara `B` veya karttaki ok düğmesiyle erken emir verilebilir. Alay savaş başına bir kez çekilir. Takipçi hattından kopunca veya mesafe tamamlanınca karşı hücum başlar.
- `node test/atli-denge.js` aynı iki ordu ve aynı tohumla yayı sırayla iki tarafa verir. 24 savaşın 9–15'ini atlı okçulu tarafın kazanması beklenir.
