# Edge mağaza başvurusu

Başvuru: https://partner.microsoft.com/dashboard/microsoftedge → **Create new extension**. Aşağıdakileri sırayla kopyalayın.

## Packages

`npm run build` ile oluşan `indir/sag-tik-ac.zip` dosyasını yükleyin.

## Availability

- **Visibility:** Aramada çıksın isterseniz *Public*, yalnızca linki olanlar kursun isterseniz *Hidden*.
- **Markets:** Varsayılan (tümü) kalabilir.

## Properties

- **Category:** Productivity
- **Website:** `https://github.com/haktanbozer/sag-tik-ac`
- **Support contact detail:** `https://github.com/haktanbozer/sag-tik-ac/issues`
- **Mature content:** işaretlemeyin

## Privacy

**Single purpose**

> The extension has one purpose: to restore the browser's standard right-click menu, text selection and copy on websites that block them. It only acts on sites where the user clicks the extension's icon.

**Permission justification**

- `activeTab`:
  > Used when the user clicks the extension's icon, to identify the current site and to remove the right-click and text selection blocks on that page.
- `scripting`:
  > Used to inject the extension's own packaged script and stylesheet (unlock.js, unlock.css), which stop the page's handlers from blocking right-click, selection and copy.
- Host permissions (`http://*/*`, `https://*/*`, optional):
  > Optional, never granted at install. When the user clicks the icon, the extension requests access to that single site only, so it can keep working there on later visits. Clicking the icon again removes the access.

**Remote code:** No, I am not using remote code.

**Data usage:** Hiçbir veri türünü işaretlemeyin. Alttaki beyan kutularını okuyup onaylayın.

**Privacy policy URL:** `https://github.com/haktanbozer/sag-tik-ac/blob/main/PRIVACY.md`

## Store listing (Türkçe)

Ad ve kısa açıklama paketten otomatik gelir.

**Description**

```text
Bazı siteler sağ tıklamayı, metin seçmeyi ve kopyalamayı engeller. Sağ Tık Aç, bu engelleri tek tıkla kaldırır ve tarayıcınızın normal sağ tık menüsünü geri getirir.

NASIL KULLANILIR?
1. Engel koyan sitede eklentinin simgesine tıklayın.
2. İzin verirseniz eklenti o sitede açılır ve sonraki ziyaretlerinizde de açık kalır (simgede ON yazar).
3. İzin vermezseniz yalnızca o anki sayfada bir kez çalışır (simgede 1x yazar).
4. Kapatmak için simgeye tekrar tıklayın.

NELERİ AÇAR?
• Sağ tık menüsü
• Metin seçme, kopyalama ve kesme
• Sitenin engellediği Ctrl + A, C, X, S, P, U ve F12 tuşları

GİZLİLİK
• Kurulumda tüm sitelere erişim istemez; yalnızca tıkladığınız site için izin sorar.
• Veri toplamaz, hiçbir yere bilgi göndermez.
• Açık kaynaklıdır.

BİLMENİZ GEREKENLER
• Tarayıcının kendi ayar sayfalarında ve eklenti mağazasında çalışmaz.
• Başka bir siteden gömülen çerçevelerde ve üzeri saydam katmanla kaplı resimlerde etkisiz kalabilir.
• Kendi sağ tık menüsü olan web uygulamalarında, o menünün yerine tarayıcının menüsü açılır.

Lütfen kopyaladığınız içeriklerin telif haklarına saygı gösterin.
```

**Görseller** (bu klasörde)

| Alan | Dosya |
| --- | --- |
| Extension logo | `logo-300.png` |
| Small promotional tile | `tanitim-440x280.png` |
| Screenshots | `ekran-1-menu.png`, `ekran-2-izin.png` |

**Search terms** (her biri ayrı)

`sağ tık`, `sağ tık açma`, `right click`, `kopyalama engeli`, `metin seçme`, `sağ tık engeli`

## Notes for certification

```text
No account is needed. To test:
1. Open any http/https page that blocks the context menu. If you need one, open any page, press F12 and run in the console:
   document.addEventListener("contextmenu", e => e.preventDefault()); document.body.style.userSelect = "none";
   Right-click no longer shows a menu.
2. Click the extension's icon and choose "Deny" in the permission prompt. The badge shows "1x" and right-click and text selection work again on this page until it is reloaded.
3. Click the icon again and choose "Allow". The page reloads and the badge shows "ON". On sites that block right-click themselves, the menu now works on every visit.
4. Click the icon once more. The page reloads, the badge disappears and the site permission is removed.
The extension makes no network requests and collects no data. The interface is in Turkish.
```
