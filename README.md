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

Chrome veya Edge 111 ve üstü gerekir. Bir dakika sürer.

**1. İndirin:** **[sag-tik-ac.zip dosyasını indir](https://github.com/haktanbozer/sag-tik-ac/raw/main/indir/sag-tik-ac.zip)**

**2. Klasöre çıkarın:** Zip dosyasına sağ tıklayıp **Tümünü ayıkla** deyin. Klasörü kalıcı bir yere (örneğin Belgeler) koyun; sonradan silerseniz eklenti çalışmaz.

**3. Uzantılar sayfasını açın:** Adres çubuğuna `chrome://extensions` yazıp Enter'a basın (Edge'de `edge://extensions`).

**4. Yükleyin:** **Geliştirici modu**nu açın, **Paketlenmemiş öğe yükle**ye basın ve çıkardığınız klasörü seçin. Seçtiğiniz klasörün içinde `manifest.json` dosyası olmalı.

![Uzantılar sayfasında Geliştirici modu ve Paketlenmemiş öğe yükle düğmeleri](docs/kurulum-1.png)

**5. Sabitleyin:** Yapboz simgesine, sonra **Sağ Tık Aç**'ın yanındaki raptiyeye tıklayın.

![Uzantılar menüsünde yapboz simgesi ve raptiye](docs/kurulum-2.png)

## Kullanım

Sağ tıkı engelleyen sitede yeşil simgeye tıklayın, çıkan pencerede **İzin ver**e basın. Sayfa yenilenir ve sağ tık açılır.

![Yeşil simge ve izin penceresi](docs/kullanim-1.png)

| Simgede | Anlamı |
| --- | --- |
| **ON** | İzin verildi. Bu sitede açık, sonraki ziyaretlerde de açık kalır. |
| **1x** | İzin verilmedi. Yalnızca o anki sayfada, yenileyene kadar açık. |
| **X** | Bu sayfada çalışamaz (`chrome://`, Chrome Web Mağazası vb.). |

Kapatmak için simgeye tekrar tıklayın; sitenin izni de silinir.

**Güncelleme:** Yeni sürümü indirip aynı klasörün üzerine çıkarın, sonra uzantılar sayfasında eklentinin yenile (⟳) düğmesine basın.

**Kaldırma:** Uzantılar sayfasında **Kaldır**a basın, ardından klasörü silin.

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
npm run build   # indir/sag-tik-ac.zip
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
