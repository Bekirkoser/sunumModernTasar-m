# Test raporu

17 Aralık 2026.

## Nasıl test edildi

`presentation_setup.sql` bu bilgisayarda gerçek Postgres motorunda (PGlite) çalıştırıldı. Giriş ve Realtime yerel olarak taklit edildi. Chrome'da 1 sunucu, 1 projektör ve 8 telefon boyutunda katılımcı ayrı profillerle açıldı. **63/63 kontrol geçti.**

| Alan | Sonuç |
|---|---|
| Sunucu girişi, yanlış şifre, oda açma | Geçti |
| 8 katılımcı, isim listesi, slayt senkronu | Geçti |
| A/B ve dört seçenekli oylama, çift oy engeli, süre dolumu | Geçti |
| Sonuç gizliliği, üreticinin yalnızca doğru anda görünmesi | Geçti |
| Katılımcının yetkisiz işlemleri (export, slide, open, close, reveal, start, end, delete, create) | Hepsi reddedildi |
| Kelime bulutu: Türkçe İ/ı, aynı kelimede tüm isimler, gizleme | Geçti |
| HTML/XSS denemesi (isim ve kelime) | Metin olarak göründü |
| Sayfa yenileme, Realtime ve internet kesintisi | Toparlandı |
| CSV, oturumu bitirme, odayı silme | Geçti |
| 100 kişilik bulut (100 farklı kelime, 30 kelime, tek kelime) | Bütün isimler göründü, çakışma yok |
| `file://` ile internetsiz açılış, 27 slayt | Kırık görsel yok |
| Telefon genişliği 320, 390 ve 844 px | Yatay taşma yok |

## Henüz test edilmedi

- **Gerçek Supabase ile canlı oturum.** Anonim giriş kapalı ve sunucu hesabı yok.
- **Gerçek telefonlar ve QR okutma.**
- **Gerçek Realtime bağlantısı.** Çalışmazsa 2–3 saniyelik yedek yoklama devreye girer.
- **Aynı ağdan kalabalık giriş.** Supabase giriş sınırına bağlı.
- **20 dakikalık sözlü prova.**

## Eksikler

- ChatGPT, Midjourney, Firefly ve Gemini çıktıları yok; hesap gerektiriyorlar. Deney 3'te dört farklı açık model var. Aynı prompt `SOURCES.md` içinde.
- Bazı fotoğrafların lisansı kayda geçmedi (`SOURCES.md`).
- AARON ve A.I. sandalyesi için görsel yok, metinle anlatıldı.
- Estetik ve insan mı soruları son iki çiftte süre için tek soruya indirildi; estetik sorusu yedekte duruyor.
