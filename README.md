# Hobi Web Tasarım

Tek sayfalık, bağımlılıksız tanıtım sitesi. Mobilde ve masaüstünde uyumlu çalışır.

## Yayın adresi

https://zulkarneyn177.github.io/hobiweb/

Kaynak deposu: https://github.com/Zulkarneyn177/hobiweb

Hizmet bölgesi: Kayseri ve çevresi; Türkiye geneline uzaktan.

## Dosyalar

- `index.html` — sayfa yapısı ve metinler
- `styles.css` — tasarım, animasyonlar ve duyarlı düzen
- `script.js` — WhatsApp bağlantıları, örnek önizleme penceresi, küçük etkileşimler
- `favicon.svg` — sekme simgesi
- `images/` — örnek çalışmalarda kullanılan temsili fotoğraflar
- `README.md` — bu dosya

## WhatsApp numarası

Site şu an şu numarayı kullanıyor: **905512037627**

Değiştirmek istersen `script.js` içindeki satırı düzenle:

```js
whatsappNumber: "905512037627",
```

Format: ülke kodu + numara, boşluk ve `+` olmadan.
Sitede doğrudan arama linki yoktur; iletişim yalnızca WhatsApp üzerindendir.

## Yerel önizleme (Termux)

```bash
cd ~/hobi-web-tasarim
python -m http.server 8080
```

Telefonun tarayıcısında aç:

```text
http://localhost:8080
```

İstersen doğrudan açtırabilirsin:

```bash
termux-open-url http://localhost:8080
```

Not: Bu adres yalnızca kendi telefonunda görünür. Müşteriye göndermek için siteyi internete yüklemek gerekir.

## Görseller ve metinler

- Örnek kartlarındaki fotoğraflar Unsplash'ten alınmış **temsili görsellerdir** (`images/` klasörü).
- Gerçek müşteri işleri olduğunda ilgili fotoğrafı `images/` içine koyup `index.html` içindeki `src` adresini değiştirmen yeterli.
- Kart başlığı, açıklaması ve etiketleri `index.html` içindeki `data-title`, `data-desc`, `data-tags` alanlarından yönetilir.
- “Hobi” ve “harçlık” ifadeleri metinlerde yalnızca tek bir kısa notta geçer; marka adı “Hobi Web” olarak kalır.

## Ücretsiz yayına alma (GitHub Pages)

1. <https://github.com> üzerinden hesap aç.
2. **New repository** ile `hobi-web-tasarim` adında **public** bir depo oluştur.
3. Depoda **Add file > Upload files** seçeneğine gir.
4. Şu dosyaları yükle: `index.html`, `styles.css`, `script.js`, `favicon.svg` ve `images/` içindeki fotoğraflar.
5. **Commit changes** ile kaydet.
6. **Settings > Pages** bölümüne gir.
7. **Source** kısmında **Deploy from a branch** seç.
8. Branch olarak `main`, klasör olarak `/ (root)` seç ve **Save** de.
9. 1-2 dakika sonra adres şu şekilde olur:

```text
https://KULLANICIADIN.github.io/hobi-web-tasarim/
```

Sonraki güncellemelerde dosyayı GitHub'da düzenleyip commit etmen yeterli.

## Alan adı (sonraki adım)

Müşteri gelmeye başlayınca `.com` gibi bir alan adı alınabilir. GitHub Pages'te **Settings > Pages > Custom domain** kısmına alan adını yazıp DNS ayarlarını yapmak gerekir.

## Yapılacaklar

- [x] WhatsApp numarasını siteye bağla
- [x] Örnek kartlarına gerçek fotoğraflı görünüm ekle
- [x] Metinleri sadeleştir ve tekrarları azalt
- [x] Siteyi GitHub Pages'e yükle
- [ ] Linki WhatsApp durumunda ve çevrendeki esnafla paylaş
- [ ] Gerçek müşteri işlerini ekle
- [ ] Talep gelirse alan adı al
