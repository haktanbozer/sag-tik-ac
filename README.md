# Sağ Tık Aç

Sağ tıklamayı, metin seçmeyi ve kopyalamayı engelleyen sitelerde bu engelleri kaldıran küçük bir Chrome ve Microsoft Edge eklentisi (Manifest V3).

![Sağ tıklamayı engelleyen bir sayfada eklenti açıkken menü](docs/ekran.png)

## Özellikler

- Sağ tık menüsünü, metin seçmeyi, kopyalamayı ve kesmeyi açar.
- Sitenin engellediği Ctrl/⌘ + A, C, X, S, P, U ve F12 tuşlarını açar.
- Site bazında çalışır: yalnızca sizin açtığınız sitelerde etkindir.
- Kurulumda "tüm sitelere erişim" istemez.
- Veri toplamaz, hiçbir yere istek göndermez.

## Kurulum

Chrome veya Edge 111 ve üstü gerekir.

1. Bu sayfada **Code → Download ZIP** ile indirip bir klasöre çıkarın (veya depoyu klonlayın).
2. `chrome://extensions` (Edge'de `edge://extensions`) adresini açın, **Geliştirici modu**nu etkinleştirin.
3. **Paketlenmemiş öğe yükle**ye basıp `manifest.json` dosyasının bulunduğu klasörü seçin.
4. Yapboz simgesinden eklentiyi araç çubuğuna sabitleyin.

## Kullanım

Engelleyen sitede eklentinin simgesine tıklayın. Tarayıcı o site için izin sorar:

| Simgede | Anlamı |
| --- | --- |
| **ON** | İzin verildi. Bu sitede açık, sonraki ziyaretlerde de açık kalır. |
| **1x** | İzin verilmedi. Yalnızca o anki sayfada, yenileyene kadar açık. |
| **X** | Bu sayfada çalışamaz (`chrome://`, Chrome Web Mağazası vb.). |

Kapatmak için simgeye tekrar tıklayın; sitenin izni de silinir.

## İzinler

- `activeTab`: tıkladığınız sekmeye o an erişmek için.
- `scripting`: engelleri kaldıran betiği sayfaya eklemek için.
- Site erişimi: isteğe bağlıdır, tıkladığınız site için ayrıca sorulur.

## Sınırlamalar

- Başka bir siteden gömülen çerçevelerde (iframe) çalışmayabilir.
- Resmin üzerine saydam katman koyan sayfalarda resim menüsü çıkmayabilir.
- Google Dokümanlar gibi kendi sağ tık menüsü olan uygulamalarda o menünün yerine Chrome'un menüsü açılır.

## Geliştirme

```bash
npm install
npx playwright install chromium
npm test
npm run build   # dist/sag-tik-ac.zip (mağaza paketi)
```

| Dosya | Görevi |
| --- | --- |
| `background.js` | Simge tıklaması, site izinleri, betik kaydı |
| `unlock.js` | Sitenin engelleyici olay dinleyicilerini durdurur |
| `unlock.css` | Metin seçmeyi açar |
| `_locales/` | Ad ve açıklama metinleri |
| `store/edge/` | Edge mağaza başvurusunun metinleri ve görselleri |
| `test/test.js` | Chromium'da uçtan uca test |

## Gizlilik

Eklenti veri toplamaz. Ayrıntılar: [PRIVACY.md](PRIVACY.md)

Bu proje Google veya Microsoft ile bağlantılı değildir.

## Lisans

[MIT](LICENSE)
