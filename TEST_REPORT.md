# Test raporu

17 Aralık 2026.

## Nasıl test edildi

`presentation_setup.sql` bu bilgisayarda gerçek Postgres motorunda (PGlite) çalıştırıldı. Giriş ve Realtime yerel olarak taklit edildi. Chrome'da 1 sunucu ekranı ve 8 telefon boyutunda katılımcı ayrı profillerle açıldı. Sunum baştan sona yalnızca → tuşuyla yürütüldü: 24 slayt, 8 oylama, 1 kelime bulutu. **29/29 kontrol geçti.**

| Alan | Sonuç |
|---|---|
| Sunucu girişi, yanlış şifre, oda açma | Geçti |
| 8 katılımcı, isim listesi, slayt senkronu | Geçti |
| A/B ve dört seçenekli oylama, çift oy engeli, süre dolumu | Geçti |
| Sonuç gizliliği, üreticinin yalnızca doğru anda görünmesi | Geçti |
| Paylaşılan ekranda not, katılımcı listesi ya da açıklanmamış sonuç görünmemesi | Geçti |
| Katılımcının yetkisiz işlemleri (export, slide, open, close, reveal, start, end, delete, create) | Hepsi reddedildi |
| Kelime bulutu: Türkçe İ/ı, aynı kelimede tüm isimler, gizleme | Geçti |
| HTML/XSS denemesi (isim ve kelime) | Metin olarak göründü |
| Sayfa yenileme, Realtime ve internet kesintisi | Toparlandı |
| CSV, oturumu bitirme, odayı silme | Geçti |
| 100 kişilik bulut (100 farklı kelime, 30 kelime, tek kelime) | Bütün isimler göründü, çakışma yok |
| `file://` ile internetsiz açılış, 27 slayt | Kırık görsel yok |
| Telefon genişliği 320, 390 ve 844 px | Yatay taşma yok |

## Henüz test edilmedi

- **Gerçek Supabase ile kalabalık oturum.** Sunucu girişi, oda açma ve tek bir katılımcının oy vermesi gerçek projede çalıştı. Birden çok gerçek telefonla denenmedi.
- **Farklı telefon modelleri ve uzaktan QR okutma.**
- **Aynı ağdan kalabalık giriş.** Supabase giriş sınırına bağlı.
- **20 dakikalık sözlü prova.**

## Eksikler

- ChatGPT, Midjourney, Firefly ve Gemini çıktıları yok; hesap gerektiriyorlar. Deney 3'te dört farklı açık model var. Aynı prompt `SOURCES.md` içinde.
- Bazı fotoğrafların lisansı kayda geçmedi (`SOURCES.md`).
- AARON ve A.I. sandalyesi için görsel yok, metinle anlatıldı.
- Estetik ve insan mı soruları son iki çiftte süre için tek soruya indirildi; estetik sorusu yedekte duruyor.
