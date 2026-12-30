# Beyin Deposu — Müşteri Kazanma Aksiyon Planı

**Tarih:** 2026-12-30  
**Hedef:** `beyindeposu.com` üzerinden düzenli WhatsApp fiyat/stok talebi ve telefon araması (B2C araç sahipleri + B2B oto servis/ustalar) üretmek.

---

## Neden Şu An Müşteri Gelmiyor? (Kök Neden Teşhisi)

1. **Google'da görünürlük çok düşük:** Sitede `sitemap.xml` içinde ~6.150 URL (ürünler, markalar, kategoriler, arıza kodları, servisler, blog) olmasına rağmen `site:beyindeposu.com` aramasında Google indeksi neredeyse boş görünüyor. Google sizi dizine almadan organik müşteri gelmez.
2. **İç linkleme ve ürün şeması açıkları vardı (düzeltildi):**
   - Ana sayfadaki kategori ve marka kartları SEO sayfalarına (`/kategoriler/...`, `/markalar/...`) değil filtre URL'lerine (`/parcalar?kategori=...`) gidiyordu → **Düzeltildi.**
   - Ürün detay sayfalarındaki `Product` JSON-LD şemasında `offers` ve `itemCondition` eksikti → **Düzeltildi.**
   - Ana sayfa hero alanında ve ürün detay mobil ekranında doğrudan WhatsApp / Ara CTA'sı ile güven/uyumluluk mesajları zayıftı, `/parcalar` sayfasında WhatsApp butonu gizliydi → **Düzeltildi.**
   - Google Ads / GA4 dönüşüm (`whatsapp_click` ve `phone_click`) altyapısı yoktu → **Eklendi (`.env.local` ile hemen aktif edilir).**
3. **Trafik kanalı yok:** Yeni bir e-ticaret/parça sitesine ilk 60–90 günde SEO tek başına müşteri getirmez. İlk müşteriler **Google İşletme Profili + Google Arama Reklamları + B2B Usta/Servis erişimi** ile gelir.

---

## 1. Adım: BUGÜN Yapılacaklar (0 TL — 45 Dakika)

### A. Değişiklikleri Canlıya Al
Projede yaptığımız SEO, Schema ve CRO güncellemelerini sunucuya deploy et (`git commit && git push` + sunucuda `npm run deploy`).

### B. Google Search Console & Bing Webmaster Tools
1. [Google Search Console](https://search.google.com/search-console) hesabı aç ve `https://beyindeposu.com` mülkünü ekle.
2. Doğrulama kodunu `.env.local` içine `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=...` olarak koy (veya DNS TXT ile doğrula).
3. **Site Haritaları (Sitemaps)** bölümünden `https://beyindeposu.com/sitemap.xml` adresini gönder.
4. En önemli 10 sayfanı (Ana sayfa, `/tamirveservis`, `/kategoriler/motor-beyinleri-ecu`, `/kategoriler/abs-esp-beyinleri`, `/kategoriler/airbag-beyinleri`, en çok satan 5 ürün/arıza sayfası) **URL Denetimi → Dizine Eklenmesini İste** ile manuel tetikle.
5. Aynı `sitemap.xml` dosyasını [Bing Webmaster Tools](https://www.bing.com/webmasters) hesabına da ekle (ChatGPT ve Copilot aramaları Bing indeksini kullanır).

### C. Google İşletme Profili (Google Maps) — EN HIZLI ÜCRETSİZ TELEFON KAYNAĞI
1. [Google İşletme Profili](https://business.google.com) oluştur (veya mevcutsa optimize et):
   - **Ad:** Beyin Deposu — Oto Beyin Satış, Tamir & Kodlama
   - **Ana Kategori:** Oto Yedek Parça Mağazası
   - **Ek Kategoriler:** Oto Elektrik Tamirhanesi, Oto Tamirhanesi
   - **Adres:** Maltepe, Yedikule Çırpıcı Yolu Topkapı Ticaret Merkezi D:1 B Blok, 126, İstanbul
   - **Telefon:** 0536 047 36 61
   - **Web sitesi:** `https://beyindeposu.com`
   - **Hizmet alanı:** İstanbul + Türkiye geneli kargo
2. Atölyeden, test masalarından, stok raflarından ve etiketli ECU/DSG/ABS beyinlerinden **en az 10 gerçek fotoğraf** yükle.
3. Daha önce parça sattığın veya tamir yaptığın ilk **10–15 tanıdık usta/müşteriden** Google Maps yorumu iste (yorumda "motor beyni", "DSG mekatronik", "hızlı kargo" gibi doğal ifadeler geçmesi harita sıralamasını ciddi yükseltir).
4. **Yandex Haritalar** ve **Apple Business Connect** kayıtlarını da aynı bilgilerle aç.

---

## 2. Adım: BU HAFTA — İlk Müşterileri Getirecek Google Arama Reklamları

Oto beyin sektöründe insanlar Instagram'da gezerken beyin almaz; **aracı bozulunca Google'da arar.** Bu yüzden ilk bütçeyi sadece **Google Arama Ağı (Search)** reklamlarına ayır (Performance Max veya Görüntülü Reklam Ağı açma!).

### Kurulum Öncesi Dönüşüm Takibi (Zorunlu)
1. Google Ads + GA4 hesabı aç.
2. Google Ads'te iki dönüşüm işlemi oluştur:
   - `WhatsApp Tıklama`
   - `Telefon Arama Tıklama`
3. `.env.local` içine şu 4 değeri ekle ve deploy et (kod altyapısı hazır):
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXXX
   NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL=xxxxxxxxxxxx
   NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL=yyyyyyyyyyyy
   ```

### Önerilen 3 Kampanya / Reklam Grubu (Günlük 300–600 TL ile başla)

**Reklam Grubu 1 — Yüksek Kârlı Şanzıman / Mekatronik (En Acil Talep)**
- Hedef sayfa: `https://beyindeposu.com/tamirveservis` (veya ilgili mekatronik servis sayfası)
- Anahtar kelimeler (Sıralı / Tam eşleme):
  - `"dsg mekatronik tamiri"`
  - `"dsg dq200 beyin tamiri"`
  - `"edc şanzıman beyni tamiri"`
  - `"powershift şanzıman beyni"`
  - `"şanzıman beyni tamiri istanbul"`

**Reklam Grubu 2 — Motor / ABS / Airbag Beyni Satış & Tamir**
- Hedef sayfa: `https://beyindeposu.com/kategoriler/motor-beyinleri-ecu` (veya ilgili kategori)
- Anahtar kelimeler:
  - `"motor beyni tamiri"`
  - `"çıkma motor beyni"`
  - `"abs beyni tamiri"`
  - `"airbag beyni tamiri"`
  - `"oto beyin tamiri istanbul"`
  - `"araç beyni satış"`

**Reklam Grubu 3 — En Çok Satan 20 OEM Kodu / Marka+Beyin**
- Kendi stokunda en çok bulunan ve kârı yüksek 15–20 marka/model kombinasyonu (ör. `"opel astra motor beyni"`, `"renault clio motor beyni"`, `"fiat egea motor beyni"`, `"volkswagen golf abs beyni"`).

### Hazır Reklam Metinleri (Google Search RSA)
- **Başlıklar (30 karakter sınırı):**
  1. `15.000+ Stoklu Oto Beyin`
  2. `Garantili Beyin Tamir & Satış`
  3. `Şasi İle Uyumluluk Teyidi`
  4. `DSG & EDC Mekatronik Tamiri`
  5. `Aynı Gün Kargo · Topkapı`
  6. `Motor, ABS ve Airbag Beyni`
  7. `WhatsApp'tan Hemen Fiyat Al`
- **Açıklamalar (90 karakter sınırı):**
  1. `20+ yıl tecrübe, test edilmiş çıkma ve sıfır oto beyinleri. WhatsApp'tan OEM kodu sorun.`
  2. `Gönderim öncesi simülasyon testi ve güvenlik bandrolü. Türkiye geneli anlaşmalı kargo.`

### ZORUNLU Negatif Anahtar Kelimeler (Paranı Çöpe Atma!)
Reklam açar açmaz şu negatif kelimeleri ekle:
`nedir`, `ne demek`, `nasıl yapılır`, `pdf`, `şema`, `eğitim`, `kurs`, `iş ilanı`, `maaş`, `staj`, `cerrah`, `doktor`, `hastane`, `nöroloji`, `oyun`, `ücretsiz`, `bedava`, `program indir`, `crack`

---

## 3. Adım: BU HAFTA (0 TL) — B2B Oto Elektrikçi & Özel Servis Ağı

Bireysel araç sahibi 5 yılda 1 beyin alır; **1 özel servis veya oto elektrikçi ayda 5–15 beyin alır.**

### Hedef
İlk 2 haftada İstanbul (Topkapı, İkitelli, Maslak, Bostancı, Kartal, Ümraniye) ve Anadolu'daki **100 özel oto servisi / oto elektrikçiye** ulaşmak.

### Kısa, Doğrudan WhatsApp / Tanışma Mesajı (Usta Diliyle)
> Merhaba Ustam, kolay gelsin. Ben Beyin Deposu'ndan (Topkapı Ticaret Merkezi).  
> Motor, şanzıman (DSG/EDC/Powershift), ABS, airbag ve konfor beyinlerinde 15.000+ stokla parça satışı ve garantili tamir/klonlama yapıyoruz.  
> Elindeki beynin OEM kodunu veya etiket fotoğrafını WhatsApp'tan atarsan şasiyle teyit edip aynı gün testli ve bandrollü kargoluyoruz. Ustalara özel fiyatla çalışıyoruz.  
> Katalog ve OEM arama: https://beyindeposu.com — Numaramız kayıtlı kalsın, lazım olduğunda yazman yeterli.

---

## 4. Adım: 30–90 Gün — Organik Müşteri Makinesi (Ücretsiz Trafik)

1. **En Çok Aranan 10 Arıza & Model Rehberi Yayınla (`/blog` ve `/ariza-kodlari`):**
   - DSG DQ200 `P17BF` / `P189C` / `P0841` basınç tüpü ve mekatronik kart arızası
   - Renault Clio / Megane / Fluence EDC şanzıman beyni arızaları
   - Opel Astra / Corsa / Insignia motor beyni (ECU) arızaları
   - Ford Focus / Fiesta Powershift TCM şanzıman beyni
   - Fiat Doblo / Linea / Egea motor ve BCM (gövde kontrol) beyni
   - VW / Audi / Skoda / Seat ABS pompası ve beyni arızaları
   *(Her yazının içine doğrudan ilgili `/parcalar/...` ve WhatsApp fiyat/tamir CTA'sı koy.)*
2. **Sahibinden & Sosyal Kanıt Köprüsü:**
   - Sahibinden'de en çok aranan 30–50 beyin ilanın varsa profil açıklamasına `beyindeposu.com` ve WhatsApp numaranı ekle.
   - Instagram Reels / YouTube Shorts / TikTok'ta haftada 2 adet 20–30 saniyelik gerçek atölye videosu çek (*"Bu DSG mekatronik kart neden arızalanır?"*, *"Göndermeden önce motor beynini test masasında böyle test ediyoruz"*). Reklam vermesen bile Türkiye'de oto tamir/arıza videoları organik olarak binlerce araç sahibine ve ustaya ulaşır.
3. **Haftalık Ölçüm (`/admin/analytics` + GA4):**
   - Her hafta sadece 3 sayıya bak: **Organik tıklama (Search Console)**, **WhatsApp tıklaması**, **Telefon araması**. En çok WhatsApp tıklaması getiren marka/arıza sayfasından daha fazla içerik ve reklam grubu üret.
