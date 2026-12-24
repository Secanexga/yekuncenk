# Kurallar

## Dal
- Yalnız `astra-savas` dalında çalış ve oraya gönder. Bu dal `main`'den ayrı doğmuştur: `main` ile birleştirme, `main`'e gönderme, `main` için pull request açma. `index.html`, `battle-*.js` ve sitenin hiçbir dosyası burada yoktur, ekleme.
- Bu dala doğrudan gönderemiyorsan `astra-savas`'tan `astra-savas-<mekanik>` dalı aç ve raporda adını yaz.
- Başlamadan `git pull --rebase`, zorla gönderme (force push) yok. Mekanik başına bir ya da birkaç commit, başlık `mek: irmak ...` biçiminde. Üretilen dosyaları (`battle.js`, `test.html`, `dene.html`) commit etme.
- Depo herkese açıktır: kişisel bilgi, anahtar, sohbet notu koyma.

## Değişmeyecekler
- **`spec.mek` içinde anahtarı yoksa hiçbir şey değişmez.** `node test/ayni.js` "birebir aynı" demeli. `test/temel/` klasörüne dokunma.
- `rnd()`/`rr()` savaşın tohumlu rastgelesidir; mekanik kapalıyken fazladan bir çağrı bile bütün savaşları değiştirir. Salt görüntü için `Math.random` kullan.
- `T`, `BAL`, `LEVELS`, `PACE`, `data.js` sayıları, var olan alanların anlamı, sonucun biçimi. Yeni alan ekleyebilirsin.
- Tuşlar ve fare: sol seçer, sağ emir verir, sağ sürükleme saf çizer, Alt+sürükleme taşır, Ctrl ile döner, tekerlek zoom, orta tuş bakış, T/Y/U güçler. Sağ tık tarayıcı menüsünü hiçbir yerde açmaz. Dokunmatik kontrol yok. Yeni tuş şart değilse ekleme.
- Görünüş: aynı boyalı, düşük poligonlu tek stil, lacivert ve altın arayüz. Yeni parça `mesh.js` içindeki `mb()` şekilleriyle kodla çizilir; dışarıdan resim, model, ses ve kütüphane ekleme. Renkler `scene.js`/`COLS` paletinden gelir. ASCII ve CRT görünümlerinde de çalışmalı.
- Dünya: halk masalları ve telifi bitmiş eserler. Başka oyunlardan ad, resim, metin alma.
- Oyuncunun gördüğü yazılar kısa, doğru Türkçe. Kod yorumları da Türkçe. Kodun sıkışık yazı biçimini koru, ilgisiz yeri düzeltme ya da yeniden biçimlendirme.

## Hız (120 FPS hedefi)
- Bir adım 1850 askerle ortalama 1-2 ms. Mekanik açıkken en çok %15, kapalıyken ölçülemez kadar artabilir. `manStep`, `push`, `seek`, `height` her asker için her adımda çalışır: içlerinde dizi, nesne, kapanış oluşturma, `mekL` çağırma. Değerleri `newBattle` içinde bir kez hesapla.
- `height(x,z)` ucuz ve kesintisiz kalmalı; çizim, fare, oklar ve küçük harita da onu kullanır. Durumu `newBattle` içinde kur (`RIV`, `SEA` gibi).
- Asker ve alay nesnelerine yeni alan gerekiyorsa `addUnit` içindeki ilk nesneye, ondalıklı bir ilk değerle ekle. Sonradan eklenen alan motoru birkaç kat yavaşlatır. `warm()` savaş başlamadan küçük bir savaş oynatır; `newBattle` onu da kurar, yeni durum sızmasın.
- Bir kerelik şekil `terrain()` içine girer (tek çizim). Hareketli az sayıda parça `dynamics` içinde `bill`/`line`/`qq` ile. Yüzlerce yeni çizim çağrısı yok.

## Bilinen tuzaklar
- `spec` JSON'dur ve çağıranındır, değiştirme. `S.spec.mek` `undefined` olabilir.
- `u.x,u.z` düzenin hedef merkezi, `u.cx,u.cz` askerlerin gerçek ortası. Yeni durumda ikisini de koru.
- `S.reds`/`S.blues`, kartlar (`buildHud`), görünüşler (`LK`), `S.size` savaş başında bir kez kurulur.
- `fighting(u)` yaşayan, kaçmayan, sahadaki alay demektir; bitiş ona bakar. `m.gone` sahadan çıkan asker.
- `hp0` sıradan askerde 0,5'tir: bir isabet öldürür. Küçücük artış iki isabete çıkarır.
- Birlikler düz çizgide yürür, yol bulma yoktur. Engel ekleyen mekanik geçit ya da yol noktası da vermelidir.
- `aiStep(t, side)` iki taraf için de çalışır (oyuncuda O tuşu, "Komutan"). Yeni yapay zekâ da iki yönde çalışmalı.
- İskelet soyu kaçmaz, dağılır (`crumble`). Pegasus soyu uçar (`u.air`), devler `huge`. Sancak klonları için `soy(u.fac)` kullan.
- Sesler: `ev('ad',{x,z})` olayı koy, `game.js` `sounds()` içinde var olan bir sese bağla: `ates boru buyu carpma dalga darbe davul deprem kalkan kanat kaya kilic kukreme ok okisabet olum tok uluma yaylim`. Ses dosyası bu dalda yoktur, `snd` sessizce geçer.
- Tarayıcı testleri tuvali `#legb>canvas` ile seçmeli, ikinci tuval küçük haritadır.

- Savunma, üstünlük ve hız etkilerini alay düzeyinde `u.b` (atk, def, spd, arrow, tgt) ile ver; `unitStep` her adımda sıfırdan kurar, etkiyi orada ekle.
- `ui.js` ve `game.js` tarihi savaş ekranı için sık değişir: başlamadan dalı güncelle, değişikliğini küçük tut.

## Bitirmeden
1. `python3 bundle.py`, `node test/ayni.js`, `node test/mek.js`, üç `tarayici-*.js`, `node test/cizim-hizi.js` (öncesi ve sonrası).
2. `test/mek.js` listesine mekaniğin kaydını ve özel denetimlerini ekle.
3. Mekaniği `resim.js` ile en az iki ekran görüntüsünde gözle denetle, `oyuncu=1` ile de dene.
4. Son ileti olarak kısa Türkçe rapor: ne yapıldı, hangi dosyalar, test çıktısının son satırları (çalışmayan test varsa açıkça), hız öncesi/sonrası, örnek `mek` satırı, bilinen eksikler, dal ve commit.
