# Yapay Zekâ ve Tasarım

Yıldız Teknik Üniversitesi, Sanat ve Tasarım Fakültesi, İletişim Tasarımı. Modern Tasarımın Kavramları dersi için 20 dakikalık canlı sunum.

**Yayın:** https://bekirkoser.github.io/sunumModernTasar-m/

| Ekran | Adres |
|---|---|
| Sunucu | `?mode=sunucu` |
| Katılımcı | `?room=KOD` (QR buraya götürür) |
| Bağlantısız izleme | `?mode=izle` |
| Örnek veriyle demo | `?mode=demo` |

## İlk kurulum (Supabase paneli, bir kez)

1. **Anonim girişi aç:** Authentication → Sign In / Providers → Anonymous sign-ins.
2. **Giriş sınırını yükselt:** Authentication → Rate Limits → anonim girişler. Aynı Wi-Fi'daki herkes tek IP sayılır; sınırı sınıf mevcudunun üstüne çıkar.
3. **Sunucu hesabını oluştur:** Authentication → Users → Add user, "Auto Confirm User" işaretli. Şifreyi bu depoya yazma.

## Ders günü

1. `?mode=sunucu` adresinde giriş yap, **Yeni oda oluştur**.
2. **Projektörü aç**, açılan pencereyi projeksiyona taşı, **F** ile tam ekran yap. İki pencere aynı bilgisayarda ve açık kalmalı.
3. Öğrenciler QR kodunu okutsun, sonra **Sunumu başlat**.
4. Ders bitince **Oturum → CSV indir**, sonra **Odayı ve verileri sil**.

| Tuş | İş |
|---|---|
| ← → | Slayt |
| O | Etkinlik: aç → kapat → açıkla → sıradaki soru |
| P | Projektör penceresi |
| S | Slayt listesi |
| F | Projektörde tam ekran |

## Bilmen gerekenler

- Oylama cevapları sayfanın kaynak kodunda ve `SOURCES.md` içinde durur. Merak eden öğrenci bulabilir.
- Kelime bulutunda isimler sınıf ekranında görünür. Oyları kimin verdiğini yalnızca sunucu CSV dosyasında görür.
- Veriler kendiliğinden silinmez. Oda 12 saat sonra kapanır ama kayıtlar sen silene kadar kalır.
- `presentation_config.js` yalnızca herkese açık anahtarı içerir.
- İnternet kesilirse slaytlar açık kalır, oylama ve kelime bulutu çalışmaz.

## Değiştirmek

İçerik `src/slides.js`, görsel künyeleri `src/inventory/` içinde. Değişiklikten sonra:

    node src/build.mjs
    node src/belgeler.mjs

Deney görselini değiştirmek için `assets/images/` içindeki dosyanın üstüne aynı adla yenisini koy ve `src/inventory/experiments.json` içindeki bilgiyi güncelle.
