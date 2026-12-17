/* ───────── İçerik: her slayt bir nesne. sec = planlanan süre (sn), m = telefon görünümü ───────── */
const pic=(k,cls='',pos='')=>{const i=IMG[k];return i?`<figure class="pic ${cls}"><img src="${i.src}" alt="${i.alt}"${pos?` style="object-position:${pos}"`:''}><figcaption class="cr">${i.credit||''}</figcaption></figure>`:''};
const bar=(o,i,ci)=>`<div data-bar="${o}" style="--c:${['#1F45FC','#FF3D1F','#00A35B','#FFC700','#FF6BB0'][i]};--ci:${ci||'#fff'}"><i></i><b data-pct></b></div>`;
const abHTML=(p)=>()=>`<header class="pq"><h1 data-q></h1><div class="meta" data-meta></div></header>
<div class="ab2">${['A','B'].map((o,i)=>`<figure style="--c:${i?'#FF3D1F':'#1F45FC'}"><img src="${IMG[p.imgs[i]].src}" alt="${IMG[p.imgs[i]].alt}"><span class="let" style="--ci:${i?'#111':'#fff'}">${o}</span><figcaption class="who"><b>${p.truths[i].t}</b>${p.truths[i].d}</figcaption></figure>`).join('')}</div>
<div class="split">${bar('A',0)}${bar('B',1)}</div><p class="extra" data-extra></p>`;
const AB=['A','B'];
const pair=(n,o)=>{const e=EXP.pairs[n-1];if(!e)return null;const s={id:'cift'+n,kind:'ab',short:e.field,title:'İnsan mı, yapay zekâ mı?',color:'#FF3D1F',opts:AB,imgs:[`d1-${n}-a`,`d1-${n}-b`],human:e.human,truths:e.truths,
  polls:[{k:'est',q:'Hangisi daha estetik?',main:o.fast?0:1},{k:'yar',q:'Hangisi daha yaratıcı?'},{k:'ins',q:'Hangisini insan tasarladı?',main:1,truth:1}],m:{t:'İki görsele iyi bak.',p:e.field},...o};s.html=abHTML(s);return s};

const SLIDES=[
{id:'acilis',title:'Yapay Zekâ ve Tasarım',color:'#1F45FC',sec:60,bare:true,
 html:()=>`<div class="o-art" data-grid="0"></div><div class="o-t"><h1>Yapay Zekâ ve Tasarım</h1>
 <p class="o-q">Bir tasarımı kimin ürettiğini bilmek, ona bakışımızı değiştirir mi?</p></div>
 <div class="o-qr"><div data-qr></div><div><p><b>Telefonunla okut</b></p><p class="o-url" data-url></p><p class="o-code" data-code></p><p class="o-n"><b data-count>0</b> kişi katıldı</p></div></div>
 <p class="o-u">Yıldız Teknik Üniversitesi, Sanat ve Tasarım Fakültesi, İletişim Tasarımı</p>`,
 m:{t:'Yapay Zekâ ve Tasarım',p:'Bir tasarımı kimin ürettiğini bilmek, ona bakışımızı değiştirir mi?'},
 notes:{cues:['Herkes QR kodunu okutsun. Her katılımcı ızgarada bir kareyi renklendirir.','Izgara Vera Molnár’ın yönteminden esinle bu sunum için kodlandı: solda düzen, sağda bozulma.','Soruyu yüksek sesle sor, cevap alma. Cevabı deney verecek.'],ask:'Bir tasarımı kimin ürettiğini bilmek, ona bakışımızı değiştirir mi?',next:'Teoriden önce gözünüze güvenelim.'}},

pair(1,{sec:65,notes:{cues:['→ tuşu sırayla soruyu açar, kapatır, sonucu gösterir. Önce estetik sorusu gelir.','Sonuçtan sonra → yeniden: “Hangisini insan tasarladı?” açılır.','Üretici bilgisi yalnızca bu ikinci soru açıklanınca görünür.'],ask:'Kararını neye bakarak verdin?',next:'Bir de bir nesneye bakalım.'}}),
pair(2,{sec:65,notes:{cues:['Aynı sıra: estetik, sonra insan mı.','İnsan işi olan 1879 tarihli. Yapay zekâ ise daha “normal” bir çaydanlık üretti.','Aynı tarif verildi, model çapraz kulpu yapamadı.'],ask:'Tuhaf olan mı insana ait göründü, düzgün olan mı?',next:'Şimdi hızlanıyoruz, tek soru.'}}),
pair(3,{sec:35,fast:1,notes:{cues:['Burada yalnızca “Hangisini insan tasarladı?” sorulur.','Barbier’in köşedeki G.B. imzasını sonuçtan sonra göster.'],next:'Sonuncusu.'}}),
pair(4,{sec:35,fast:1,notes:{cues:['Tek soru: insan mı?','İnsan işi olan 1976 tarihli bir NASA çizimi.'],ask:'Dört turda ipuçların işe yaradı mı?',next:'Şimdi asıl soruya gelelim.'}}),

{id:'tartisma',title:'Estetik değeri ne belirler?',color:'#FF3D1F',sec:30,cls:'bg-red',
 html:()=>`<h1 class="huge">Estetik değeri üretim biçimi mi belirler?</h1><p class="t-f" data-fact="12">${F.etiket}</p>`,
 m:{t:'Estetik değeri üretim biçimi mi belirler?',p:'Sence? Sınıfta söz al.'},
 notes:{cues:['Bir kişi “evet”, bir kişi “hayır” desin.','Etiket etkisi: aynı esere farklı etiket verilince yargı değişebiliyor.','Kendi oylarımızı finalde yeniden göreceğiz.'],ask:'Etiketi görmeden beğendiğin şeyi, etiketten sonra da beğeniyor musun?',next:'Önce kavramları netleştirelim.'}},

{id:'tanim',title:'Araç mı, aktör mü?',color:'#1F45FC',sec:40,
 html:()=>`<h1>Araç mı, aktör mü?</h1>${pic('r-atolye','h1')}${pic('g-gelecek','h2')}
 <div class="d-c d1"><h2>Araç</h2><p>Kararı tasarımcı verir, araç uygular.</p></div><div class="d-c d2"><h2>Aktör</h2><p>Sistem seçenek üretir, yön önerir.</p></div>`,
 m:{t:'Araç mı, aktör mü?',p:'Tasarım, bir durumu tercih edilen bir duruma dönüştürmektir. Yapay zekâ bu süreçte nerede duruyor?',img:'r-atolye'},
 notes:{cues:['Simon: tasarım, mevcut durumu tercih edilen duruma dönüştürmektir.','OECD tanımı: YZ sistemi, girdilerden çıkarım yapıp içerik, öneri ya da karar üretir.','Niyet tanımda yok. Tartışma tam burada başlıyor.'],next:'Tasarım daha önce de makineyle karşılaştı.'}},

{id:'evrim',title:'Her makine rolü değiştirdi',color:'#1F45FC',sec:55,
 html:()=>`<h1>Her makine rolü değiştirdi</h1><div class="tl"><div class="axis"></div>${[['t1-endustri','1851','Endüstri Devrimi','Üretimden ayrılır'],['t2-arts-crafts','1883','Arts and Crafts','Zanaata döner'],['t3-bauhaus','1919','Bauhaus','Sanatla tekniği birleştirir'],['t4-seri-uretim','1913+','Seri üretim','Standart tasarlar'],['t5-cad','1963','CAD','Ekranda çizer'],['t6-dijital','1984','Dijital tasarım','Masaüstünde yayımlar'],['t7-parametrik','2012','Parametrik','Kural yazar'],['t8-uretken','2022','Üretken yapay zekâ','Seçer, yönlendirir']].map(([k,y,a,r],i)=>`<div class="ti ${i%2?'dn':'up'}" style="left:${i*212}px;--c:${['#1F45FC','#00A35B','#FF3D1F','#FFC700','#FF6BB0'][i%5]}">${IMG[k]?`<img src="${IMG[k].src}" alt="${IMG[k].alt}">`:''}<b>${y}</b><span>${a}</span><em>${r}</em></div>`).join('')}</div>`,
 m:{t:'Her makine rolü değiştirdi',p:'Endüstri Devrimi’nden üretken yapay zekâya: tasarımcının işi her seferinde yeniden tanımlandı.',img:'t2-arts-crafts'},
 notes:{cues:['Üç durak seç: Morris makineye itiraz etti, Bauhaus makineyle barıştı, CAD elini ekrana taşıdı.','Her dönemde “tasarım bitti” diyenler oldu.','Görsel künyeleri SOURCES.md dosyasında.'],ask:'Bugün hangi dönemdeki tartışmayı yeniden yaşıyoruz?',next:'Bilgisayarla sanat da sandığımızdan eski.'}},

{id:'tarihce',title:'Kural yazmak, örüntü öğrenmek',color:'#1F45FC',sec:45,
 html:()=>`<h1>Kural yazmak, örüntü öğrenmek</h1><div class="hs">${[[nakeSVG,'1965','Frieder Nake','Çizimi programla kurdu'],[0,'1968','Vera Molnár','Düzeni azar azar bozdu'],[cohenSVG,'1970’ler','Harold Cohen','AARON’a kural öğretti'],[ganSVG,'2014','GAN','İki ağ yarışarak öğrendi'],[difSVG,'2020+','Difüzyon','Gürültüden görüntü kurdu']].map(([k,y,a,d],i)=>`<div class="hc c${i}"><div class="hi">${k?k():'<div class="mg0" data-grid="0"></div>'}</div><b>${y}</b><h2>${a}</h2><p>${d}</p></div>`).join('')}</div>
 <div class="hb"><span>Kuralı sanatçı yazar</span><span>Kuralı model veriden çıkarır</span></div><p class="hk0">Çizimler yöntemleri anlatmak için bu sunumda kodlandı, eserlerin kendisi değildir.</p>`,
 m:{t:'Kural yazmak, örüntü öğrenmek',p:'Algoritmik sanatın tamamı yapay zekâ sanatı değildir. Molnár ve Nake kuralı kendileri yazdı.'},
 notes:{cues:['Nake ve Molnár makine öğrenmesi kullanmadı. Kuralı kendileri yazdı.','AARON da kural tabanlıydı: Cohen bilgisini koda çevirdi.','GAN ve difüzyonda kuralı model örneklerden çıkarıyor.'],next:'Peki bu modeller nasıl çalışıyor?'}},

{id:'uretken',title:'Gürültüden görüntüye',color:'#1F45FC',sec:40,
 html:()=>`<h1>Gürültüden görüntüye</h1>${IMG['u-1']?`<div class="nz">${[1,2,3,4,5].map(i=>`<img src="./assets/images/u-${i}.webp" alt="Gürültü giderme adımı ${i}">`).join('')}</div><p class="nzc"><span>Gürültü</span><span>Prompt yön verir</span><span>Görüntü</span></p>`:''}
 <div class="two-def"><div><h2>Üretken yapay zekâ</h2><p>Veriden öğrendiği örüntüyle yeni içerik üretir.</p></div><div><h2>Üretken tasarım</h2><p>Hedef ve kısıtlardan çözümler türetir.</p></div></div>`,
 m:{t:'Gürültüden görüntüye',p:'Üretken yapay zekâ veriden öğrendiği örüntüyle içerik üretir. Üretken tasarım ise hedef ve kısıtlardan çözüm türetir.'},
 notes:{cues:['Model görselleri saklayıp kesip yapıştırmaz; istatistiksel örüntü öğrenir. Yine de bazı örnekleri ezberleyebilir.','Bu, Deney 1’deki yapay zekâ posteri. Adımlar temsilidir: sonuca gürültü eklenerek hazırlandı.','Aynı ilke video, animasyon ve 3B üretimde de kullanılıyor.'],next:'Üretiyor. Peki yaratıcı mı? Önce tanımı siz yapın.'}},

{id:'bulut',title:'Yaratıcılığı tek bir kelimeyle nasıl tanımlarsınız?',kind:'cloud',color:'#FFC700',sec:160,bare:true,after:'Yapay zekâ bu özelliklerden hangilerine gerçekten sahip?',
 html:()=>`<header class="cq"><h1 data-q></h1><p data-cmeta></p></header><div data-cloud></div><p class="off-note">Canlı cevaplar için bağlantı gerekir.</p>`,
 m:{t:'Yaratıcılığı tek bir kelimeyle nasıl tanımlarsınız?',p:'Kelimeni düşün.'},
 notes:{cues:['→ ile kelimeleri topla, 60–90 saniye bekle. Kelimeler isimlerle birlikte düşer.','Uygunsuz kelimeye tıkla, ekrandan kalkar. Fareyi oynatınca çıkan “Gizlenenler” ile geri gelir.','Kapatınca soru değişir. Buluttan iki kelime seç ve sahibine sor.','Zaman kalırsa “deneyim” ve “niyet” gibi kelimeleri ayır.'],ask:'Yapay zekâ bu özelliklerden hangilerine gerçekten sahip?',next:'Margaret Boden yaratıcılığı üçe ayırıyor.'}},

{id:'boden',title:'Yaratıcılığın üç yolu',color:'#FFC700',sec:50,
 html:()=>`<h1>Yaratıcılığın üç yolu</h1><div class="bd">
 <div><svg viewBox="0 0 500 400"><circle cx="185" cy="200" r="150" fill="#1F45FC"/><rect x="215" y="60" width="270" height="270" fill="#FFC700" style="mix-blend-mode:multiply"/></svg><h2>Birleştirmek</h2><p>Tanıdık fikirlerden yeni bağ</p></div>
 <div><svg viewBox="0 0 500 400"><g stroke="#111" stroke-width="3" fill="none">${Array.from({length:6},(_,i)=>`<path d="M${30+i*88} 20V360M30 ${20+i*68}H470"/>`).join('')}</g><path d="M30 360V292H118V156H206V224H294V88H382V20H470" fill="none" stroke="#00A35B" stroke-width="22"/></svg><h2>Keşfetmek</h2><p>Kuralların içinde yeni yol</p></div>
 <div><svg viewBox="0 0 500 400"><g stroke="#111" stroke-width="3" fill="none"><path d="M30 20V360M118 20V360M206 20V360M30 20H206M30 88H206M30 156H206M30 224H206M30 292H206M30 360H206"/></g><path d="M206 360C300 360 250 190 330 200S400 330 440 250 470 60 350 40 230 110 206 20" fill="#FF3D1F"/></svg><h2>Dönüştürmek</h2><p>Kuralın kendisini değiştirmek</p></div></div>
 <p class="bq">Niyet, deneyim ve bilinç kime ait?</p>`,
 m:{t:'Yaratıcılığın üç yolu',p:'Margaret Boden’a göre yaratıcılık birleştirir, keşfeder ya da kuralın kendisini dönüştürür.'},
 notes:{cues:['Sınıfın kelimelerini bu üç gruba yerleştir.','Modeller ilk ikisinde güçlü örnekler veriyor. Üçüncüsü tartışmalı.','Boden’ın görüşü tek doğru değil: bilinç ve niyeti şart koşanlar da var.'],ask:'Sonucu yaratıcı bulmak, yapanı yaratıcı saymaya yeter mi?',next:'Süreçte bu ne anlama geliyor?'}},

{id:'surec',title:'Süreç döngüye girdi',color:'#FFC700',sec:55,
 html:()=>{const a=['Araştırma','Fikir','Eskiz','Prototip','İterasyon','Üretim','Değerlendirme'],x=i=>130+i*247;return`<h1>Süreç döngüye girdi</h1><svg class="sv" viewBox="0 0 1744 720"><g font-family="Archivo" font-weight="700" fill="#111">
 <text x="0" y="40" font-size="40" font-weight="800">Geleneksel</text><path d="M${x(0)} 130H${x(6)}" stroke="#111" stroke-width="8"/>${a.map((t,i)=>`<circle cx="${x(i)}" cy="130" r="30"/><text x="${x(i)}" y="215" text-anchor="middle" font-size="32">${t}</text>`).join('')}
 <text x="0" y="360" font-size="40" font-weight="800">Yapay zekâ destekli</text><path d="M${x(0)} 520H${x(6)}" stroke="#111" stroke-width="8"/>
 ${[1,2,3,4].map(i=>`<g fill="none" stroke="#00A35B" stroke-width="8"><circle cx="${x(i)}" cy="520" r="62"/><circle cx="${x(i)}" cy="520" r="84" stroke-width="5"/><circle cx="${x(i)}" cy="520" r="104" stroke-width="3"/></g>`).join('')}
 ${a.map((t,i)=>`<circle cx="${x(i)}" cy="520" r="${[0,4,6].includes(i)?46:26}" fill="${[0,4,6].includes(i)?'#FF3D1F':'#111'}"/><text x="${x(i)}" y="675" text-anchor="middle" font-size="32">${t}</text>`).join('')}</g></svg>
 <p class="lg"><span><i style="background:#FF3D1F"></i>İnsan kararı</span><span><i class="rg"></i>Hızlı varyasyon</span></p>`},
 m:{t:'Süreç döngüye girdi',p:'Yapay zekâ varyasyonu hızlandırır. Soruyu kurmak, seçmek ve değerlendirmek insanda kalır.'},
 notes:{cues:['Üstte çizgisel bir özet var; gerçekte geleneksel süreç de geri döner.','Altta fikirden iterasyona kadar varyasyon ucuzluyor.','Kırmızı noktalar: sorunu kurmak, seçmek, değerlendirmek.'],ask:'Yüz seçenek varsa, hangisinin iyi olduğunu kim söylüyor?',next:'Aynı cümleyi farklı modellere verdik.'}},

{id:'modeller',title:'Aynı prompt, farklı tasarımlar',short:'Model karşılaştırması',kind:'multi',color:'#00A35B',sec:165,opts:EXP.models.map(m=>m.letter),imgs:EXP.models.map(m=>m.img),truths:EXP.models.map(m=>({t:m.model,d:m.note})),
 polls:[{k:'yar',q:'Hangisi en yaratıcı?',main:1},{k:'ozg',q:'Hangisi en özgün?'},{k:'uyg',q:'Hangisi uygulanabilir görünüyor?'},{k:'yze',q:'Hangisinde yapay zekâ estetiği daha belirgin?'},{k:'bri',q:'Hangisi brief’e en uygun?',main:1,truth:1}],
 html:()=>`<div class="mg n${EXP.models.length}">${EXP.models.map((m,i)=>`<figure style="--c:${['#1F45FC','#FF3D1F','#00A35B','#FFC700','#FF6BB0'][i]};--ci:${i===0?'#fff':'#111'}"><img src="${IMG[m.img].src}" alt="${IMG[m.img].alt}"><span class="let">${m.letter}</span><figcaption class="mn">${m.model}</figcaption></figure>`).join('')}</div>
 <aside class="ms"><h1 data-q></h1><div class="meta" data-meta></div><p class="pr">“${EXP.prompt}”</p><div class="hb5">${EXP.models.map((m,i)=>`<div class="hbr"><b>${m.letter}</b>${bar(m.letter,i)}</div>`).join('')}</div></aside>`,
 m:{t:'Aynı prompt, farklı tasarımlar',p:'“'+EXP.prompt+'”'},
 notes:{cues:['Promptu bir kez oku. Her modelden ilk çıktı alındı, seçme yapılmadı.','Önce “en yaratıcı”, sonra “brief’e en uygun”. Model adları ikinci soru açıklanınca görünür.','B seçeneğinde model Türkçe prompta cami üretti. Dil, temsil ve önyargı üzerine konuş.','Çok oy almak teknik üstünlük ya da yapısal uygulanabilirlik kanıtı değildir.'],ask:'Kamusal kullanım ve sürdürülebilirlik bu görsellerde nasıl okunuyor?',next:'Bu görsellerin ortak yanına bakalım.'}},

{id:'estetik',title:'Neden birbirine benziyor?',color:'#00A35B',sec:40,
 html:()=>`<div class="es">${EXP.models.slice(0,4).map(m=>`<img src="${IMG[m.img].src}" alt="${IMG[m.img].alt}">`).join('')}</div><h1>Neden birbirine benziyor?</h1><p>${F.homojen}</p>`,
 m:{t:'Neden birbirine benziyor?',p:F.homojen},
 notes:{cues:['Üçünde ortak: alacakaranlık, cam cephe, sarı iç ışık, boş meydan.','Dördüncüsü Türkçe prompta cami çizdi. Model “Türkçe” ile neyi eşleştirmiş?','Veri setinde çok görülen, çıktıda da çok görülür. Temsil edilmeyen kültür görünmez kalır.','Bizim örneklemimiz küçük. Buradan genelleme yapmıyoruz.'],ask:'Hangisinde sürdürülebilirliği görüyorsun, hangisinde yalnızca hayal ediyorsun?',next:'İnsan müdahalesi neyi değiştiriyor?'}},

{id:'anadol',title:'Unsupervised',color:'#00A35B',sec:40,cls:'full',
 html:()=>`${pic('v-anadol','bleed')}<div class="fs-b"><h1>Unsupervised</h1><div><p><b>İnsan</b>${F.anadolI}</p><p><b>Algoritma</b>${F.anadolA}</p></div></div>`,
 m:{t:'Refik Anadol, Unsupervised',p:F.anadolM,img:'v-anadol'},
 notes:{cues:['Ekip koleksiyon verisini, modeli, mekânı ve ışığı seçti.','Model bu veriden sürekli değişen biçimler üretti.','Algoritmanın katkısı, kurulan çerçevenin içinde.'],ask:'Veri arşivi de bir malzeme midir?',next:'Bir de işlevin tasarımı belirlediği bir örnek.'}},

{id:'nasa',title:'Tanımı insan yazar, biçimi algoritma arar',color:'#00A35B',sec:40,
 html:()=>`<h1>Biçimi algoritma aradı</h1>${pic('v-evolved-antenna','n1')}${pic('v-generative-design-2','n2')}${pic('v-generative-design','n3','50% 62%')}<div class="nx"><p><b>İnsan</b>Hedefi, yükü ve sınırları tanımlar.</p><p><b>Algoritma</b>Uygun biçimleri arar ve eler.</p></div>`,
 m:{t:'Biçimi algoritma aradı',p:'NASA’nın ST5 anteninde hedefi mühendisler tanımladı, biçimi evrimsel algoritma aradı.',img:'v-evolved-antenna'},
 notes:{cues:['ST5 anteni 2006’da uçtu; biçimi evrimsel algoritma buldu.','Bu üretken tasarımdır: prompt değil, hedef ve kısıt vardır.','Starck ve Kartell’in A.I. sandalyesi aynı mantığın ürün karşılığı.'],next:'Tasarımcıya ne kalıyor?'}},

{id:'rol',title:'Üreten, yöneten, seçen',color:'#FF6BB0',sec:25,
 html:()=>`${pic('r-kurator','r1')}<h1><span>Üreten</span><span>Yöneten</span><span>Seçen</span></h1><p class="rp">Beceri kaybolmuyor. Yeri değişiyor.</p>`,
 m:{t:'Üreten, yöneten, seçen',p:'Beceri kaybolmuyor. Yeri değişiyor.',img:'r-kurator'},
 notes:{cues:['Üç rol art arda değil, aynı kişide birlikte duruyor.','Prompt yazmak başlangıç. Asıl beceri eleştirel değerlendirme.','Teknik bilgi, sonucu yargılayabilmek için hâlâ gerekli.'],next:'Peki herkes üretebiliyorsa?'}},

{id:'herkes',title:'Herkes üretebiliyorsa herkes tasarımcı mıdır?',color:'#FF6BB0',sec:20,
 html:()=>`<div class="hk" data-grid="81"></div><h1>Herkes üretebiliyorsa herkes tasarımcı mıdır?</h1>`,
 m:{t:'Herkes tasarım üretebiliyorsa herkes tasarımcı mıdır?',p:'Erişim genişliyor. Sorumluluk kimde?'},
 notes:{cues:['Fotoğraf makinesi ve masaüstü yayıncılıkta da aynı soru soruldu.','Erişim kazancı gerçek, yaratıcı emeğin ücret baskısı da gerçek.'],ask:'Profesyoneli amatörden ayıran üretmek mi, sorumluluk almak mı?',next:'Sorumluluk, eser sahipliğini de getiriyor.'}},

{id:'ozgun',title:'Üretmek ile tasarlamak aynı mı?',color:'#FF6BB0',sec:30,
 html:()=>`${pic('k-duchamp','du')}<h1>Üretmek ile tasarlamak aynı mı?</h1><ul class="lw"><li><b>Türkiye</b>${F.tr}</li><li><b>ABD</b>${F.abd}</li></ul>`,
 m:{t:'Üretmek ile tasarlamak aynı şey midir?',p:'Duchamp pisuarı üretmedi, seçti. Eser sahipliği bu soruda düğümleniyor.',img:'k-duchamp'},
 notes:{cues:['Duchamp nesneyi üretmedi; seçti, imzaladı, bağlamını değiştirdi.','Hukuk ülkeden ülkeye değişir. Slayttakiler bugünkü durumun özetidir, hukuki görüş değildir.','Seçme ve düzenleme insan katkısı sayılabilir; kapsamı tartışmalı.'],ask:'Bir eseri üretmek ile tasarlamak aynı şey midir?',next:'Sahiplik etik sorunların yalnızca biri.'}},

{id:'etik',title:'Bedeli kim ödüyor?',color:'#FF6BB0',sec:30,
 html:()=>`${pic('e-emek','et')}<div class="er"><h1>Bedeli kim ödüyor?</h1><ul><li><b>Emek</b>${F.emek}</li><li><b>Önyargı</b>${F.onyargi}<small>Bianchi vd., 2023</small></li><li><b>Enerji</b>${F.enerji}<small>Luccioni vd., 2024</small></li></ul></div>`,
 m:{t:'Bedeli kim ödüyor?',p:'Eğitim verisi, sanatçı emeği, önyargı, enerji ve şeffaflık.',img:'e-emek'},
 notes:{cues:['Üç başlıktan birini seç, hepsini okuma.','AB’de yapay içeriğin işaretlenmesi Yapay Zekâ Yasası’nın 50. maddesinde düzenleniyor.','Kaynaklar yedek kaynakça slaytında.'],next:'Buradan nereye gidiyoruz?'}},

{id:'gelecek',title:'Bugün ve öngörü',color:'#FF6BB0',sec:15,
 html:()=>`<div class="gl"><h2>Bugün</h2><ul><li>Birlikte üretim</li><li>Kişiselleştirme</li><li>Hızlı varyasyon</li></ul></div><div class="gr"><h2>Öngörü</h2><ul><li>Otonom tasarım sistemleri</li><li>Yeni meslekler</li><li>Posthümanist tasarım</li></ul></div>`,
 m:{t:'Bugün ve öngörü',p:'Birlikte üretim bugün var. Otonom tasarım sistemleri ise henüz bir öngörü.'},
 notes:{cues:['Sol taraf gözlem, sağ taraf tahmin. Farkı vurgula.','Hayles: insan ile makine arasındaki sınır zaten sabit değil.'],next:'Şimdi kendi verimize bakalım.'}},

{id:'final',title:'Sınıfın tasarım araştırması',kind:'final',color:'#1F45FC',sec:40,bare:true,
 html:()=>`<h1>Sınıfın tasarım araştırması</h1><div class="f1"><b data-f="n"></b><span>katılımcı</span></div><div class="f2"><b data-f="ok"></b><span>insan işini doğru tahmin etti</span><small data-f="okn"></small></div><div class="f3" data-f="polls"></div><div data-cloud></div><p class="fnote">Bu sonuçlar sınıfın görüşüdür, bilimsel genelleme değildir.</p><p class="off-note">Sonuçlar canlı oturumda dolar.</p>`,
 m:{t:'Sınıfın tasarım araştırması',p:'Sonuçlarımız sınıf ekranında. Bunlar sınıfın görüşü, bilimsel bir genelleme değil.'},
 notes:{cues:['Yalnızca açıkladığın oylamalar burada görünür.','Estetik tercih ile doğru tahmini karşılaştır.','Buluttan bir kelimeye geri dön.'],ask:'Bizi en çok hangi sonuç şaşırttı?',next:'Son bir soruyla bitirelim.'}},

{id:'kapanis',title:'Üretmek mi, karar vermek mi?',color:'#1F45FC',sec:20,bare:true,
 html:()=>`<div class="k-art" data-grid="0"></div><h1>Gelecekte tasarımcının değeri ne üretebildiğiyle mi, yoksa hangi kararları verebildiğiyle mi ölçülecek?</h1><p class="k-t">Teşekkürler.</p>`,
 m:{t:'Teşekkürler.',p:'Gelecekte tasarımcının değeri ne üretebildiğiyle mi, yoksa hangi kararları verebildiğiyle mi ölçülecek?'},
 notes:{cues:['Soruyu oku ve sus. Izgaradaki renkli kareler sınıfın kendisi.','Dersten sonra: CSV indir, sonra odayı sil.']}},

/* Yedek slaytlar */
{id:'alanlar',title:'Alanlarda yapay zekâ',backup:true,color:'#00A35B',
 html:()=>`<h1>Alanlarda hesaplama ve yapay zekâ</h1><div class="al">${['a-mimarlik','a-moda','a-animasyon','a-arayuz','a-grafik'].filter(k=>IMG[k]).slice(0,4).map(k=>pic(k)).join('')}</div>`,
 m:{t:'Alanlarda yapay zekâ',p:'Mimarlık, moda, sinema ve arayüz örnekleri.'},notes:{cues:['Her örnekte insan ile algoritmanın payını ayır.','Hesaplamalı tasarım ile yapay zekâyı karıştırma.']}},
{id:'aaron',title:'AARON ve A.I. sandalyesi',backup:true,color:'#00A35B',
 html:()=>`<h1>Koda dönüşen ustalık</h1><div class="aa"><div><h2>AARON</h2><p>${F.aaron}</p></div><div><h2>A.I. sandalyesi</h2><p>${F.chair}</p></div></div>`,
 m:{t:'Koda dönüşen ustalık',p:'AARON kural tabanlıydı. A.I. sandalyesinde ise Starck hedefi koydu, yazılım biçim önerdi.'},notes:{cues:['AARON makine öğrenmesi değildir: Cohen kuralları kendisi yazdı.','A.I. sandalyesi Starck, Kartell ve Autodesk iş birliğidir.','Özgür lisanslı fotoğraf bulunamayanlar metinle anlatıldı.']}},
{id:'kaynakca',title:'Kaynakça',backup:true,color:'#1F45FC',
 html:()=>`<h1>Kaynakça</h1><ol class="kc">${F.refs.map(r=>`<li>${r}</li>`).join('')}</ol><p class="kcn">Tam liste ve görsel künyeleri: SOURCES.md</p>`,
 m:{t:'Kaynakça',p:'Tam liste sunum deposundaki SOURCES.md dosyasında.'},notes:{cues:['Soru gelirse göster.']}}
].filter(s=>s&&(EXP.models.length||!['modeller','estetik'].includes(s.id)));
