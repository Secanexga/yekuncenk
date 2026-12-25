# Bekleme hareketleri havuzu

Duran her karakter birkaç saniyede bir kendi havuzundan rastgele bir hareket yapar. Yalnızca görüntüdür, `core.js` bundan habersizdir.

- `hareket.js`: havuz (`HAVUZ` listesi) ve gölgelendirici parçaları. **Hareket eklenen yer burası.**
- `hareket-oyna.js`: kim, ne zaman, hangisi. Emir, nişan, hedef ya da çarpışma gelince 0,14 saniyede söndürür.
- `gfx.js`: `drawScene` her adam için `bosAdim(...)` çağırır; `shaders.js`: parçaları iskeletlere yerleştirir; `bundle.py` iki dosyayı ekler.

## Var olan iskelete hareket eklemek

`HAVUZ`'a bir satır yetiyor, numarası ve gölgelendiricideki yeri kendiliğinden verilir:

    {ad:'sahlan',kim:'atli atbey',ag:1.2,sure:[2.3,3],glsl:`q3.z=max(q3.z,.9*k);`}

`kim`: piyade, okcu, bey, atli, atbey, dort (dört ayaklı canavar), kanatli, iki (iki ayaklı), ahtapot, eski (haramiler) ya da doğrudan birim adı (`ejder_canavar`).
`glsl` içinde `u` 0..1 ilerleme, `k` yumuşak giriş ve çıkış. Bir değeri değiştirirken hep `k` (ya da `hg`) ile çarpın, yoksa hareket kesilince sıçrar. Kullanılabilen değişkenlerin listesi `hareket.js` başında.

## Kendi iskeleti ya da hazır klibi olan yeni model (Tripo)

1. Modelin havuz türünü `bosKim(u,k)` içinde döndürün (örneğin `if(k.klip)return'tripoat'`) ve `HAVUZ`'a `glsl` yerine `klip:'sahlan'` taşıyan satırlar yazın. `glsl` yoksa satırda `glsl:''` kalsın.
2. Gölgelendiricide ya da kemik hesabında adamın örnek verisini okuyun: `iB.z` 20 ve üstüyse hareket oynuyor demektir. Numara `int(iB.z+.5)-20` (60 ve üstünde eksi 60: elinde yay hazır), kesir / 0,45 şiddet (0..1, kesilirken söner), `iB.w` ilerleme (0..1). `BOS_COZ` parçası bunu `hno`, `hg`, `hu` olarak çözer.
3. Klibin o anki pozunu bekleme pozuyla şiddet kadar karıştırın. Klibin karesi `hu * klip süresi`.
4. JS tarafında aynı bilgi: `BOS.no[j]-1` numara, `BOS.g[j]` şiddet, `j` adamın `S.men` içindeki sırası.

## Bakmak ve sınamak

`?test` sayfasında `LBT.BOSZ('sahlan', .4)` uygun herkesi o hareketin %40'ında dondurur, `LBT.BOSZ()` bırakır, `LBT.BOSD()` kimlerin ne yaptığını sayar.
Sınama: `node test/hareket.js 1`, `2`, `3` (yan yana koşabilir) ve `node test/ayni.js`.
