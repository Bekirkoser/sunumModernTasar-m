# Yapay Zekâ ve Tasarım

Yıldız Teknik Üniversitesi, Sanat ve Tasarım Fakültesi, İletişim Tasarımı. Modern Tasarımın Kavramları dersi için 20 dakikalık canlı sunum.

**Yayın:** https://bekirkoser.github.io/sunumModernTasar-m/

| Ekran | Adres |
|---|---|
| Sunucu (paylaşılan ekran) | `?mode=sunucu` |
| Konuşma notları | `?mode=notlar` |
| Katılımcı | `?room=KOD` (QR buraya götürür) |
| Bağlantısız izleme | `?mode=izle` |
| Örnek veriyle demo | `?mode=demo` |

## İlk kurulum (Supabase paneli, bir kez)

1. **Anonim girişi aç:** Authentication → Sign In / Providers → Anonymous sign-ins.
2. **Giriş sınırını yükselt:** Authentication → Rate Limits → anonim girişler. Aynı Wi-Fi'daki herkes tek IP sayılır; sınırı sınıf mevcudunun üstüne çıkar.
3. **Sunucu hesabını oluştur:** Authentication → Users → Add user, "Auto Confirm User" işaretli. Şifreyi bu depoya yazma.

## Ders günü

1. `?mode=sunucu` adresinde giriş yap. Şifreyi yazarken ekranını henüz paylaşma.
2. **Yeni oda oluştur**: QR kodlu açılış slaytı gelir. Şimdi ekranını paylaş ya da projeksiyona ver, **F** ile tam ekran yap.
3. Öğrenciler katılınca **→** ile başla. Geri kalan her şey aynı tuşla ilerler.
4. Notlarını kendi telefonunda `?mode=notlar` adresinden oku.
5. Ders bitince fareyi oynat: **Oturum → CSV indir**, sonra **Odayı ve verileri sil**.

| Tuş | İş |
|---|---|
| → | Sıradaki adım: oylamayı kapat → sonucu göster → sonraki soru → sonraki slayt. İlk soru slaytla birlikte kendiliğinden açılır |
| ← | Önceki slayt |
| Q | QR kodunu göster/kapat (geç gelenler için) |
| S | Slayt listesi |
| F | Tam ekran |

Fareyi oynatınca altta ince bir kontrol çubuğu çıkar, durunca kaybolur. Bulutta bir kelimeye tıklarsan ekrandan kalkar.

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
