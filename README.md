# Yapay Zekâ ve Tasarım

Yıldız Teknik Üniversitesi, Sanat ve Tasarım Fakültesi, İletişim Tasarımı. Modern Tasarımın Kavramları dersi için canlı, etkileşimli HTML sunumu.

> **Ara sürüm (17 Aralık 2026).** Sunum henüz tamamlanmadı. Deney 1 ve Deney 3 slaytları ile fotoğraflar, lisans kayıtları tamamlanınca eklenecek.

## Adresler
- `?mode=sunucu`: sunucu ekranı (oda, notlar, oylama, projektör, CSV)
- `?room=KOD`: katılımcı ekranı (QR buraya götürür)
- `?mode=izle`: slaytları bağlantısız izleme
- `?mode=demo`: açıkça etiketli örnek veri

## Canlı dersten önce (Supabase paneli)
1. Authentication → Sign In / Providers: **Anonymous sign-ins** açık olmalı.
2. Authentication → Rate Limits: anonim giriş sınırını sınıf mevcudunun üstüne çıkar. Aynı Wi-Fi'daki herkes tek IP sayılır.
3. Authentication → Users → Add user: sunucu hesabını oluştur ve onayla. Şifreyi bu depoya yazma.

## Bilmen gerekenler
- `presentation_config.js` yalnızca herkese açık (publishable) anahtarı içerir.
- Slayt içeriği ve doğru cevaplar statik dosyadadır; kaynak kodu açan biri görebilir.
- Sınıf verileri kendiliğinden silinmez. Dersten sonra CSV indir, sonra odayı sil.

## Derleme
`src/` içindeki dosyaları değiştirdikten sonra: `node src/build.mjs`
