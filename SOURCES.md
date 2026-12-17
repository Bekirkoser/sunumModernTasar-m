# Kaynaklar

Erişim tarihi: 17 Aralık 2026.

## Deney 1: İnsan mı, yapay zekâ mı?

> Bu bölüm oylamanın cevaplarını içerir.

| Çift | İnsan işi | Yapay zekâ üretimi | Deneme |
|---|---|---|---|
| 1. Grafik tasarım | `d1-1-b.webp`: NASA/JPL-Caltech, Planet Hop from TRAPPIST-1e ([kaynak](https://science.nasa.gov/exoplanets/exoplanet-travel-bureau/)) | `d1-1-a.webp`: HiDream-I1 Dev, tohum 42, varsayılan ayarlar | 1 |
| 2. Endüstriyel tasarım | `d1-2-a.webp`: Christopher Dresser, James Dixon & Sons için, yaklaşık 1879 ([kaynak](https://collections.vam.ac.uk/item/O123889)) | `d1-2-b.webp`: HiDream-I1 Dev, tohum 42, varsayılan ayarlar | 3 denemeden 2. |
| 3. İllüstrasyon | `d1-3-a.webp`: George Barbier, kitap illüstrasyonu, 20. yüzyıl başı (kitabı belirlenemedi; baskıda G.B. imzası var) | `d1-3-b.webp`: HiDream-I1 Dev, tohum 42, varsayılan ayarlar | 1 |
| 4. Mekân konsepti | `d1-4-b.webp`: Rick Guidice, NASA Ames, Bernal Küresi, 1976 ([kaynak](https://nss.org/settlement/nasa/70sArtHiRes/70sArt/art.html)) | `d1-4-a.webp`: HiDream-I1 Dev, tohum 42, varsayılan ayarlar | 1 |

### Kullanılan promptlar

**Çift 1:** Vintage-style space tourism travel poster, flat graphic illustration, portrait format. View from inside a spacecraft cabin: dark silhouettes of two passengers at a large curved window, outside a deep red and violet alien ocean under a starry sky with several crescent planets. Limited palette of crimson, magenta, navy and black, soft grain, bold simple shapes. Title lettering at the bottom reading "KEPLER BAY".

**Çift 2:** Museum collection photograph of an unusual geometric silver-plated teapot: a squat hemispherical dome body with a flat lid and a tiny ball knob, three short straight peg feet, a plain straight tube spout angled upward, and a long straight black wooden handle rod set at a steep diagonal, held up by two thin angled metal struts like a small bridge. Satin silver with soft reflections and a few faint surface marks, shown in side view, slightly from above, even soft studio light, plain light grey gradient backdrop with a soft shadow, sharp focus, high resolution, no text.

**Çift 3:** Art deco fashion plate from the 1920s, pochoir hand-coloured print with fine black ink outlines and flat muted colours. An elegant young man in a pale blue tailcoat and slim trousers leans against the stone base of a large sculpted lion, holding a hat and a flowing green scarf. Orange sunset sky with small stylised clouds, low desert horizon with tiny palm trees, thin frame border, landscape format.

**Çift 4:** 1970s gouache concept painting of the interior of a giant cylindrical space habitat, looking along its axis. Curved landscape of fields, villages, trees and a river wraps all the way around, bright ring of sunlight and a metal docking structure at the centre, a small orange glider flying, a group of people having a picnic in the foreground bottom right. Realistic painterly brushwork, saturated greens, landscape format.

## Deney 3: Aynı prompt, farklı tasarımlar

Prompt: “2050 yılında kullanılmak üzere doğadan ilham alan, sürdürülebilir ve kamusal kullanıma açık bir sanat müzesi tasarla.”

Her modelden yalnızca ilk çıktı alındı, seçme yapılmadı. Tohum 42. En-boy oranı 4:3. Üretim: Hugging Face üzerindeki herkese açık uç noktalar, 17 Aralık 2026.

| | Model | Ayar | Not |
|---|---|---|---|
| A | SANA-Sprint 1.6B | 2 adım, yönlendirme 4,5 | NVIDIA. İlk çıktı. |
| B | FLUX.1 schnell | 4 adım | Black Forest Labs. Türkçe prompta cami üretti. |
| C | HiDream-I1 Dev | varsayılan | HiDream.ai. İlk çıktı. |
| D | Z-Image Turbo | 8 adım | Tongyi-MAI. İlk çıktı. |

Kullanılamayan modeller: ChatGPT görsel üretimi (hesap gerektiriyor), Midjourney (hesap gerektiriyor), Adobe Firefly (hesap gerektiriyor), Gemini (hesap gerektiriyor), FLUX.2 dev (ücretsiz uç nokta hata verdi), FLUX.2 klein (ücretsiz uç nokta hata verdi), Qwen-Image (ücretsiz uç nokta hata verdi).

## Görseller

Lisansı “kayda geçmedi” yazan görsellerin yayın izni doğrulanmadı. Siteyi ders dışında paylaşacaksan önce bunları kontrol et ya da değiştir.

| Dosya | Künye | Lisans | Kaynak | Not |
|---|---|---|---|---|
| `assets/images/t1-endustri.webp` | J. McNeven, Crystal Palace, 1851 | Kamu malı | [Commons](https://commons.wikimedia.org/wiki/File:Crystal_Palace_-_interior.jpg) |  |
| `assets/images/t2-arts-crafts.webp` | William Morris, Strawberry Thief, 1883 | Kamu malı | [Commons](https://commons.wikimedia.org/wiki/File:Textile,_Strawberry_Thief,_designed_1883,_printed_ca._1934_(CH_18340065).jpg) | Cooper Hewitt örneği, yaklaşık 1934 baskısı |
| `assets/images/t3-bauhaus.webp` | Bauhaus binası, Dessau. Fotoğraf: JensKunstfreund, 2025 | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Au%C3%9Fenansichten_des_Bauhaus-Geb%C3%A4udes_in_Dessau_01.jpg) | Bina 1925–26 |
| `assets/images/t4-seri-uretim.webp` | Ford montaj hattı, Kopenhag, 1923. Fotoğraf: Peter Elfelt | Kamu malı | [Commons](https://commons.wikimedia.org/wiki/File:Ford_assembly_line_in_Copenhagen_1923.jpg) | Slayttaki 1913, hareketli hattın Highland Park’ta başladığı yıldır |
| `assets/images/t5-cad.webp` | Ivan Sutherland, Sketchpad, 1963 | CC BY-SA 3.0 | [Commons](https://commons.wikimedia.org/wiki/File:SketchpadDissertation-Fig1-2.tif) | Tarama: Kerry Rodden |
| `assets/images/t6-dijital.webp` | Macintosh, 1984. Fotoğraf: Bernard Gotfryd | Kamu malı | [Commons](https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer,_January_1984,_by_Bernard_Gotfryd_-_edited.jpg) |  |
| `assets/images/t7-parametrik.webp` | Zaha Hadid Architects, Haydar Aliyev Merkezi, 2012. Fotoğraf: Emin Allahverdi | CC BY-SA 4.0 | [Commons](https://commons.wikimedia.org/wiki/File:Heydar_Aliyev_Center_1.3.jpg) | Fotoğraf 2018 |
| `assets/images/t8-uretken.webp` | HiDream-I1 Dev çıktısı, 2026 | Bu sunum için üretildi | – | Bu sunum için üretildi |
| `assets/images/r-atolye.webp` | Dizgi masası, De Telegraaf, 1949. Fotoğraf: Willem van de Poll | CC0 | [Commons](https://commons.wikimedia.org/wiki/File:De_opmaker_op_de_zetterij_van_dagblad_De_Telegraaf_is_aan_steen_bezig_het_lo,_Bestanddeelnr_252-0359.jpg) |  |
| `assets/images/g-gelecek.webp` | ICD/ITKE, robotla sarılmış elyaf pavyon, Stuttgart | kayda geçmedi | – | Görsele bakılarak ICD/ITKE Araştırma Pavyonu 2016–17 olarak tanındı; fotoğrafçı ve lisans kayda geçmedi |
| `assets/images/v-anadol.webp` | Refik Anadol, Unsupervised, MoMA, 2022 | kayda geçmedi | – | Fotoğrafçı ve lisans kayda geçmedi |
| `assets/images/v-evolved-antenna.webp` | NASA, ST5 evrimsel anteni, 2006 | Kamu malı | [Commons](https://commons.wikimedia.org/wiki/File:St_5-xband-antenna.jpg) |  |
| `assets/images/v-generative-design-2.webp` | NASA Goddard, evrimsel yapı parçaları | kayda geçmedi | – | NASA görseli olarak tanındı; kaynak sayfası kayda geçmedi |
| `assets/images/v-generative-design.webp` | Ryan McClelland, evrimsel yapı parçasıyla. NASA | kayda geçmedi | – | NASA görseli olarak tanındı; kaynak sayfası kayda geçmedi |
| `assets/images/r-kurator.webp` | Fotoğrafçının seçim izleriyle kontak baskı | kayda geçmedi | – | Fotoğrafçı ve lisans kayda geçmedi |
| `assets/images/k-duchamp.webp` | Marcel Duchamp, Çeşme, 1917. Fotoğraf: Alfred Stieglitz | Kamu malı | [Commons](https://commons.wikimedia.org/wiki/File:Duchamp_Fountaine.jpg) |  |
| `assets/images/e-emek.webp` | Yazarlar Sendikası grevi, Los Angeles, 2023 | kayda geçmedi | – | Pankart: “WGAW wrote ChatGPT this”. Fotoğrafçı ve lisans kayda geçmedi |
| `assets/images/a-mimarlik.webp` | Studio Fuksas, Shenzhen Bao’an Havalimanı, 2013 | kayda geçmedi | – | Hesaplamalı tasarım, yapay zekâ değil. Fotoğrafçı ve lisans kayda geçmedi |
| `assets/images/a-moda.webp` | Iris van Herpen, 3B baskı giysi | kayda geçmedi | – | Hesaplamalı tasarım, yapay zekâ değil. Yıl, fotoğrafçı ve lisans kayda geçmedi |
| `assets/images/a-animasyon.webp` | Hareket yakalama stüdyosu | kayda geçmedi | – | Fotoğrafçı ve lisans kayda geçmedi |

Açılış ızgarası, tarihçe çizimleri ve şemalar bu sunum için kodlandı. `u-1`–`u-5` görselleri Deney 1’deki yapay zekâ posterine gürültü eklenerek hazırlandı.

Yazı tipi: Archivo (SIL OFL 1.1). Kütüphaneler: supabase-js 2.120.1 (MIT), QR Code Generator (MIT, Kazuhiko Arase).

## Kaynakça (APA 7)

- Anadol, R. (2021–2023). Unsupervised — Machine hallucinations — MoMA [Digital artwork]. The Museum of Modern Art, New York. https://www.moma.org/collection/works/442077
- Autodesk. (2019, April 9). Philippe Starck partners with intelligent generative design to co-create his next masterpiece for Kartell. Autodesk News. https://adsknews.autodesk.com/en/news/starck-intelligent-generative-design/
- Bauhaus-Archiv / Museum für Gestaltung. (n.d.). Bauhaus knowledge in a nutshell: FAQs about the Bauhaus. https://www.bauhaus.de/en/discover/article/bauhaus-knowledge-in-a-nutshell/
- Bellaiche, L., Shahi, R., Turpin, M. H., Ragnhildstveit, A., Sprockett, S., Barr, N., Christensen, A., & Seli, P. (2023). Humans versus AI: Whether and why we prefer human-created compared to AI-created artwork. Cognitive Research: Principles and Implications, 8, Article 42. https://doi.org/10.1186/s41235-023-00499-6
- Benjamin, W. (2008). The work of art in the age of its technological reproducibility, and other writings on media (M. W. Jennings, B. Doherty, & T. Y. Levin, Eds.; E. Jephcott, R. Livingstone, H. Eiland, & Others, Trans.). Belknap Press of Harvard University Press.
- Bianchi, F., Kalluri, P., Durmus, E., Ladhak, F., Cheng, M., Nozza, D., Hashimoto, T., Jurafsky, D., Zou, J., & Caliskan, A. (2023). Easily accessible text-to-image generation amplifies demographic stereotypes at large scale. In Proceedings of the 2023 ACM Conference on Fairness, Accountability, and Transparency (pp. 1493–1504). ACM. https://doi.org/10.1145/3593013.3594095
- Boden, M. A. (1997). Creativity and artificial intelligence. In Proceedings of the Fifteenth International Joint Conference on Artificial Intelligence (IJCAI-97) (pp. 1563–1565). IJCAI Organization.
- Boden, M. A. (1998). Creativity and artificial intelligence. Artificial Intelligence, 103(1–2), 347–356. https://doi.org/10.1016/S0004-3702(98)00055-1
- Boden, M. A. (2004). The creative mind: Myths and mechanisms (2nd ed.). Routledge. https://doi.org/10.4324/9780203508527
- Boden, M. A., & Edmonds, E. A. (2009). What is generative art? Digital Creativity, 20(1–2), 21–46. https://doi.org/10.1080/14626260902867915
- Centre Pompidou. (n.d.). Vera Molnár, aux sources du code. Centre Pompidou magazine. https://www.centrepompidou.fr/en/pompidou-plus/magazine/article/vera-molnar-aux-sources-du-code
- Chamberlain, R., Mullin, C., Scheerlinck, B., & Wagemans, J. (2018). Putting the art in artificial: Aesthetic responses to computer-generated art. Psychology of Aesthetics, Creativity, and the Arts, 12(2), 177–192. https://doi.org/10.1037/aca0000136
- Computer History Museum. (n.d.). 1984. Computer History Timeline. https://www.computerhistory.org/timeline/1984/
- Cumhurbaşkanlığı. (2026). Türkiye Yapay Zekâ Eylem Planı (2026–2030) ile ilgili 2026/9 sayılı Cumhurbaşkanlığı Genelgesi, Resmî Gazete, 18 Ağustos 2026, Sayı 33344. https://www.alomaliye.com/2026/08/18/turkiye-yapay-zeka-eylem-plani-2026-2030/
- Digital Art Museum. (n.d.). Georg Nees — First computer art, 1965. https://dam.org/museum/artists_ui/artists/nees-georg/
- Doshi, A. R., & Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. Science Advances, 10(28), Article eadn5290. https://doi.org/10.1126/sciadv.adn5290
- Fikir ve Sanat Eserleri Kanunu, Kanun No. 5846, Kabul Tarihi 5 Aralık 1951, Resmî Gazete 13 Aralık 1951, Sayı 7981. https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5846&MevzuatTur=1&MevzuatTertip=3
- Getty Images (US), Inc. v Stability AI Ltd [2025] EWHC 2863 (Ch) (High Court of Justice, Business and Property Courts, Mrs Justice Joanna Smith DBE, 4 November 2025). https://www.judiciary.uk/judgments/getty-images-v-stability-ai/
- Getty Images (US), Inc. v Stability AI Ltd [2026] EWCA Civ 1599 (Court of Appeal, 10 December 2026).
- Goodfellow, I. J., Pouget-Abadie, J., Mirza, M., Xu, B., Warde-Farley, D., Ozair, S., Courville, A., & Bengio, Y. (2014). Generative adversarial nets. In Advances in Neural Information Processing Systems (Vol. 27, pp. 2672–2680). Curran Associates. https://arxiv.org/abs/1406.2661
- Guggenheim Museum Bilbao. (n.d.). Frank Gehry. https://www.guggenheim-bilbao.eus/en/did-you-know/frank-gehry
- Hayles, N. K. (1999). How we became posthuman: Virtual bodies in cybernetics, literature, and informatics. University of Chicago Press. https://doi.org/10.7208/chicago/9780226321394.001.0001
- History of Information. (n.d.). The earliest public exhibitions of computer art. https://www.historyofinformation.com/detail.php?id=3466
- Ho, J., Jain, A., & Abbeel, P. (2020). Denoising diffusion probabilistic models. In Advances in Neural Information Processing Systems (Vol. 33, pp. 6840–6851). Curran Associates.
- Hornby, G. S., Globus, A., Linden, D. S., & Lohn, J. D. (2006). Automated antenna design with evolutionary algorithms [Conference paper]. AIAA Space 2006, San Jose, CA, United States. NASA Technical Reports Server. https://ntrs.nasa.gov/citations/20060024675
- Kartell. (n.d.). IMM 2020, Kartell presents A.I. https://www.kartell.com/us/en/ktus/corporate/news/detail/imm-2020-kartell-presents-ai/wp_3849
- Library of Congress. (n.d.). Ford implements the moving assembly line. This Month in Business History. https://guides.loc.gov/this-month-in-business-history/October/Ford
- Lohn, J. D., Hornby, G. S., & Linden, D. S. (2010, June 1). Computer-automated evolution of spacecraft X-band antennas. NASA Tech Briefs. NASA Technical Reports Server. https://ntrs.nasa.gov/citations/20100023362
- Luccioni, A. S., Jernite, Y., & Strubell, E. (2024). Power hungry processing: Watts driving the cost of AI deployment? In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (pp. 85–99). ACM. https://doi.org/10.1145/3630106.3658542
- Maeda, J. (1999). Design by numbers. MIT Press.
- Manovich, L. (2018). AI aesthetics. Strelka Press.
- Millet, K., Buehler, F., Du, G., & Kokkoris, M. D. (2023). Defending humankind: Anthropocentric bias in the appreciation of AI art. Computers in Human Behavior, 143, Article 107707. https://doi.org/10.1016/j.chb.2023.107707
- Morris, W. (1883). Strawberry Thief [Furnishing fabric, indigo-discharge printed cotton]. Victoria and Albert Museum, London. https://collections.vam.ac.uk/item/O78889/strawberry-thief-furnishing-fabric-morris-william/
- Nake, F. (1965). Hommage à Paul Klee, 13/9/65 Nr.2 [Screenprint on paper, from a plotter drawing]. Victoria and Albert Museum, London, E.951-2008. https://collections.vam.ac.uk/item/O211685/
- NASA Jet Propulsion Laboratory. (n.d.). Evolved antenna. New Millennium Program, Space Technology 5. https://www.jpl.nasa.gov/nmp/st5/TECHNOLOGY/antenna.html
- NASA. (2023, February 9). NASA turns to AI to design mission hardware. https://www.nasa.gov/technology/goddard-tech/nasa-turns-to-ai-to-design-mission-hardware/
- Norman, D. A. (2013). The design of everyday things (Rev. and expanded ed.). Basic Books.
- Organisation for Economic Co-operation and Development. (2024). Explanatory memorandum on the updated OECD definition of an AI system (OECD Artificial Intelligence Papers, No. 8). OECD Publishing. https://doi.org/10.1787/623da898-en
- Refik Anadol Studio. (n.d.). Unsupervised — Machine hallucinations — MoMA. https://refikanadol.com/works/unsupervised/
- Regulation (EU) 2024/1689 of the European Parliament and of the Council of 13 June 2024 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act), Article 50. https://artificialintelligenceact.eu/article/50/
- Regulation (EU) 2026/1744 of the European Parliament and of the Council of 8 July 2026 (Digital Omnibus on AI). https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/
- Rombach, R., Blattmann, A., Lorenz, D., Esser, P., & Ommer, B. (2022). High-resolution image synthesis with latent diffusion models. In 2022 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) (pp. 10674–10685). IEEE. https://doi.org/10.1109/CVPR52688.2022.01042
- Royal Collection Trust. (n.d.). The inauguration of the Great Exhibition: 1 May 1851. https://www.rct.uk/collection/407143/the-inauguration-of-the-great-exhibition-1-may-1851
- Simon, H. A. (1996). The sciences of the artificial (3rd ed.). MIT Press.
- Stability AI. (2022, August 22). Stable Diffusion public release. https://stability.ai/news-updates/stable-diffusion-public-release
- Supreme Court of the United States. (2026). Thaler v. Perlmutter, No. 25-449 (petition for certiorari denied March 2, 2026). https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/25-449.html
- Sutherland, I. E. (1963). Sketchpad: A man-machine graphical communication system. In Proceedings of the May 21–23, 1963, Spring Joint Computer Conference (pp. 329–346). ACM. https://doi.org/10.1145/1461551.1461591
- Thaler v. Perlmutter, 130 F.4th 1039 (D.C. Cir. 2025).
- The Museum of Modern Art. (2022, November 1). MoMA announces a special project for the winter season by media artist Refik Anadol [Press release]. http://press.moma.org/wp-content/uploads/2022/11/MoMA_RefikAnadol-Unsupervised_FINAL.pdf
- The Museum of Modern Art. (2023, October). MoMA announces groundbreaking new digital art acquisitions and programs [Press release]. https://press.moma.org/wp-content/uploads/2023/10/MoMADigitalArtAnnouncements_FINAL-2.pdf
- Türkiye Büyük Millet Meclisi. (2025). Bazı Kanunlarda Değişiklik Yapılmasına İlişkin Kanun Teklifi (Halil Öztürk ve arkadaşları; Başkanlığa geliş 7 Kasım 2025). https://www.tbmm.gov.tr/Yasama/KanunTeklifi/12d348f9-77ee-4f09-8b78-019a5e27521f
- U.S. Copyright Office. (2025). Copyright and artificial intelligence, part 2: Copyrightability. https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf
- Victoria and Albert Museum. (n.d.). Vera Molnár: Machine imaginaire – the dance of hands and machine thinking. V&A Blog. https://www.vam.ac.uk/blog/museum-life/vera-molnar-machine-imaginaire-the-dance-of-hands-and-machine-thinking
- Whitney Museum of American Art. (2024). Harold Cohen: AARON [Exhibition]. https://whitney.org/exhibitions/harold-cohen-aaron
- Zaha Hadid Architects. (n.d.). Heydar Aliyev Centre. https://www.zaha-hadid.com/architecture/heydar-aliyev-centre/
