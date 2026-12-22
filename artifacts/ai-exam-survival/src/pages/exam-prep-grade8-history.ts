// Stage 33A: grade 8 T.C. İnkılap Tarihi ve Atatürkçülük open-ended "yazılı" questions, 3 per unit (2018 program, İTA.8.x). Written for the app.
import type { OpenSeed } from './exam-prep-grade8';

export const HISTORY_OPEN: OpenSeed[] = [
  // Bir Kahraman Doğuyor (İTA.8.1)
  {
    topic: 'Bir Kahraman Doğuyor',
    context: 'Mustafa Kemal’in doğduğu Selanik, 20. yüzyılın başında bir liman ve ticaret kentiydi. Kentte farklı dinlerden ve milletlerden insanlar bir arada yaşıyordu. Avrupa ile gemi ve tren yoluyla sürekli bağlantısı olan Selanik’e yeni fikirler ve gazeteler kolayca ulaşıyordu.',
    prompt: 'Selanik’in bu özelliklerinin Mustafa Kemal’in kişiliğine ve düşüncelerine olası iki etkisini yazınız.',
    answer: 'Örnek cevaplar (iki tanesi yeterlidir):\n• Farklı kültürlerden insanları tanıması, onun hoşgörülü ve açık fikirli olmasına katkı sağlamıştır.\n• Avrupa’dan gelen özgürlük, eşitlik ve milliyetçilik gibi yeni fikirlerle erken yaşta tanışmıştır.\n• Gazeteler ve yeni fikirler sayesinde dünyadaki gelişmeleri izleyen, ileri görüşlü bir kişilik kazanmıştır.',
    rubric: [
      ['Selanik’in bir özelliğiyle ilişkili birinci etkiyi açıkladım.', 5],
      ['Selanik’in bir özelliğiyle ilişkili ikinci (farklı) etkiyi açıkladım.', 5],
    ],
  },
  {
    topic: 'Bir Kahraman Doğuyor',
    context: 'Fransız İhtilali (1789) ile yayılan milliyetçilik düşüncesi, farklı milletlerin kendi devletlerini kurma isteğini güçlendirdi.',
    prompt: 'Milliyetçilik düşüncesinin çok uluslu bir yapıya sahip olan Osmanlı Devleti’ni nasıl etkilediğini iki sonuçla açıklayınız.',
    answer: 'Osmanlı Devleti’nde yaşayan farklı milletler bağımsızlık için isyan etmeye başladı (örneğin Sırp ve Yunan isyanları).\nBu isyanlar sonucunda devlet toprak kaybetti ve dağılma süreci hızlandı. Devlet, dağılmayı önlemek için Osmanlıcılık gibi yeni fikirler ortaya koydu.',
    rubric: [
      ['Milletlerin bağımsızlık için isyan ettiğini yazdım.', 5],
      ['Toprak kaybı ve dağılmanın hızlandığı gibi ikinci bir sonuç yazdım.', 5],
    ],
  },
  {
    topic: 'Bir Kahraman Doğuyor',
    context: 'İtalya 1911’de Trablusgarp’a saldırınca Mustafa Kemal, bölgeye gidebilmek için gazeteci kimliğiyle ve zor koşullar altında yola çıktı. Tobruk’ta İtalyanlara karşı başarı kazandı, Derne’de yerel halkı örgütleyerek savunmayı yönetti.',
    prompt: 'Mustafa Kemal’in bu davranışı onun hangi kişilik özelliklerini gösterir? İki özellik yazıp metinden kanıtıyla açıklayınız.',
    answer: 'Örnek cevaplar:\n• Vatanseverlik ve fedakârlık: Vatan toprağını korumak için zor koşullara rağmen yola çıkmıştır.\n• Cesaret ve kararlılık: Gazeteci kimliğiyle gizlice cepheye ulaşmayı başarmıştır.\n• Liderlik ve örgütçülük: Derne’de yerel halkı örgütleyerek savunmayı yönetmiştir.',
    rubric: [
      ['Birinci kişilik özelliğini metinden kanıtıyla yazdım.', 5],
      ['İkinci (farklı) kişilik özelliğini metinden kanıtıyla yazdım.', 5],
    ],
  },

  // Millî Uyanış (İTA.8.2)
  {
    topic: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
    context: 'Mondros Ateşkes Antlaşması’nın 7. maddesi: “İtilaf Devletleri, güvenliklerini tehdit edecek bir durum ortaya çıkarsa herhangi bir stratejik noktayı işgal edebilecektir.”',
    prompt: 'Bu maddenin Osmanlı Devleti için neden tehlikeli olduğunu açıklayınız. Bu maddenin uygulanmasının sonucunu yazınız.',
    answer: '“Güvenliği tehdit eden durum” ifadesi belirsizdir; İtilaf Devletleri istedikleri yeri işgal etmek için bu maddeyi bahane olarak kullanabilirdi. Bu durum ülkenin bağımsızlığını ve toprak bütünlüğünü tehlikeye attı.\nSonuç: Anadolu’nun çeşitli yerleri (Musul, İskenderun, Antalya, İzmir…) işgal edilmeye başlandı.',
    rubric: [
      ['Maddenin belirsiz olduğunu ve işgale bahane olabileceğini açıkladım.', 5],
      ['Maddenin sonucunda işgallerin başladığını yazdım.', 5],
    ],
  },
  {
    topic: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
    context: 'Mondros Ateşkes Antlaşması’ndan sonra Osmanlı ordusu terhis edilmiş, İstanbul Hükûmeti işgallere karşı etkili bir tepki gösterememişti. Bu sırada halk, bulunduğu bölgede silahlı direniş birlikleri kurdu.',
    prompt: 'Bu birliklere verilen adı yazınız. Kuruluş nedenlerinden birini ve bu birliklerin bir özelliğini yazınız.',
    answer: 'Bu birliklere Kuvâ-yı Millîye denir.\nKuruluş nedeni: İşgaller, ordunun terhis edilmesi ya da İstanbul Hükûmetinin halkı koruyamaması.\nÖzelliği: Halkın gönüllü olarak kurduğu düzensiz birliklerdir; düzenli ordu kurulana kadar düşman ilerleyişini yavaşlatmışlardır.',
    rubric: [
      ['Birliklerin adını Kuvâ-yı Millîye olarak yazdım.', 3],
      ['Bir kuruluş nedenini yazdım.', 4],
      ['Bir özelliğini yazdım.', 3],
    ],
  },
  {
    topic: 'Millî Uyanış: Bağımsızlık Yolunda Atılan Adımlar',
    context: '“Milletin istiklalini yine milletin azim ve kararı kurtaracaktır.”',
    prompt: 'Bu ifade hangi belgede yer alır? Bu ifadenin ne anlama geldiğini ve hangi ilkeyle ilişkili olduğunu açıklayınız.',
    answer: 'Amasya Genelgesi’nde (22 Haziran 1919) yer alır.\nKurtuluşun İstanbul Hükûmetinden ya da yabancı devletlerden beklenmeyeceği, milletin kendi gücüyle bağımsızlığını kazanacağı anlatılır.\nBu ifade millî egemenlik (ve millî bağımsızlık) düşüncesiyle ilişkilidir.',
    rubric: [
      ['Belgenin Amasya Genelgesi olduğunu yazdım.', 4],
      ['Kurtuluşun milletin kendi gücüyle olacağı anlamını açıkladım.', 3],
      ['Millî egemenlik ya da millî bağımsızlıkla ilişkilendirdim.', 3],
    ],
  },

  // Millî Bir Destan: Ya İstiklal Ya Ölüm! (İTA.8.3)
  {
    topic: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    context: 'Türkiye Büyük Millet Meclisi 23 Nisan 1920’de Ankara’da açıldı.',
    prompt: 'TBMM’nin iki özelliğini yazınız. TBMM’nin açılması millî egemenlik bakımından neden önemlidir?',
    answer: 'Özellikleri: Yasama, yürütme ve yargı yetkilerini kendinde toplamıştır (güçler birliği). Seçimle gelen temsilcilerden oluşur; olağanüstü yetkilere sahip, kurucu bir meclistir.\nÖnemi: Yönetimin kaynağının millet olduğunu gösterir; millî egemenliğe dayanan yeni Türk devletinin temeli atılmıştır.',
    rubric: [
      ['TBMM’nin birinci özelliğini yazdım.', 3],
      ['TBMM’nin ikinci özelliğini yazdım.', 3],
      ['Millî egemenlik bakımından önemini açıkladım.', 4],
    ],
  },
  {
    topic: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    context: 'Mustafa Kemal, Sakarya Meydan Muharebesi sırasında şöyle demiştir: “Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.”',
    prompt: 'Bu sözün anlamını açıklayınız. Sakarya Meydan Muharebesi’nin iki sonucunu yazınız.',
    answer: 'Anlamı: Savunma bir çizgide değil, bütün vatan toprağında yapılır; her karış toprak savunulmalıdır.\nSonuçlar (iki tanesi yeterlidir): Türk ordusunun savunmadan taarruza geçmesi; Mustafa Kemal’e mareşallik rütbesi ve gazilik unvanı verilmesi; Kars Antlaşması ve Fransa ile Ankara Antlaşması’nın imzalanması.',
    rubric: [
      ['Sözün “bütün vatan savunulur” anlamını açıkladım.', 4],
      ['Birinci sonucu yazdım.', 3],
      ['İkinci (farklı) sonucu yazdım.', 3],
    ],
  },
  {
    topic: 'Millî Bir Destan: Ya İstiklal Ya Ölüm!',
    context: 'Lozan Barış Antlaşması 24 Temmuz 1923’te imzalandı.',
    prompt: 'Lozan’da kapitülasyonlar ve azınlıklar konusunda alınan kararları yazınız. Bu kararların bağımsızlık açısından önemini açıklayınız.',
    answer: 'Kapitülasyonlar tamamen kaldırıldı. Azınlıklar Türk vatandaşı sayıldı ve Türk–Yunan nüfus mübadelesi kararlaştırıldı.\nBu kararlarla yabancı devletlerin ekonomik ayrıcalıkları ve azınlıklar üzerinden iç işlere karışmaları sona erdi; tam bağımsızlık sağlandı.',
    rubric: [
      ['Kapitülasyonların kaldırıldığını yazdım.', 3],
      ['Azınlıkların Türk vatandaşı sayıldığını yazdım.', 3],
      ['Kararların tam bağımsızlık bakımından önemini açıkladım.', 4],
    ],
  },

  // Atatürkçülük ve Çağdaşlaşan Türkiye (İTA.8.4)
  {
    topic: 'Atatürkçülük ve Çağdaşlaşan Türkiye',
    context: 'Cumhuriyet 29 Ekim 1923’te ilan edildi.',
    prompt: 'Cumhuriyetin ilanıyla çözülen iki sorunu yazınız.',
    answer: 'Devletin yönetim biçimi (rejim) sorunu çözüldü; devletin adı belirlendi.\nDevlet başkanlığı sorunu çözüldü: Mustafa Kemal ilk cumhurbaşkanı oldu.\nBakanların tek tek seçilmesinden doğan hükûmet bunalımı sona erdi.',
    rubric: [
      ['Birinci sorunu yazdım.', 5],
      ['İkinci (farklı) sorunu yazdım.', 5],
    ],
  },
  {
    topic: 'Atatürkçülük ve Çağdaşlaşan Türkiye',
    context: 'Yeni Türk harfleri 1 Kasım 1928’de kabul edildi. Ardından halka okuma yazma öğretmek için Millet Mektepleri açıldı.',
    prompt: 'Harf İnkılabının iki amacını yazınız. Millet Mekteplerinin açılmasının amacı nedir?',
    answer: 'Amaçlar (iki tanesi yeterlidir): Okuma yazmayı kolaylaştırmak ve okuryazar sayısını artırmak; Türkçenin seslerine uygun bir alfabe kullanmak; çağdaş dünya ile kültürel bağı güçlendirmek.\nMillet Mektepleri, yetişkinlere yeni harflerle okuma yazma öğretmek için açılmıştır.',
    rubric: [
      ['Harf İnkılabının iki amacını yazdım.', 6],
      ['Millet Mekteplerinin amacını yazdım.', 4],
    ],
  },
  {
    topic: 'Atatürkçülük ve Çağdaşlaşan Türkiye',
    context: 'I. Cumhuriyetin ilan edilmesi\nII. Halifeliğin kaldırılması\nIII. Birinci Beş Yıllık Sanayi Planı’nın uygulanması',
    prompt: 'Bu gelişmelerin her birini en çok ilişkili olduğu Atatürk ilkesiyle eşleştiriniz.',
    answer: 'I. Cumhuriyetçilik\nII. Laiklik\nIII. Devletçilik',
    rubric: [
      ['I. gelişmeyi cumhuriyetçilikle eşleştirdim.', 3],
      ['II. gelişmeyi laiklikle eşleştirdim.', 3],
      ['III. gelişmeyi devletçilikle eşleştirdim.', 4],
    ],
  },

  // Demokratikleşme Çabaları (İTA.8.5)
  {
    topic: 'Demokratikleşme Çabaları',
    context: 'Atatürk döneminde çok partili hayata geçmek için iki deneme yapıldı: Terakkiperver Cumhuriyet Fırkası (1924) ve Serbest Cumhuriyet Fırkası (1930).',
    prompt: 'Bu iki partinin kapanma nedenlerini yazınız. Bu denemeler neyi göstermektedir?',
    answer: 'Terakkiperver Cumhuriyet Fırkası, Şeyh Sait İsyanı’ndan sonra rejim karşıtlarının partiye yöneldiği gerekçesiyle 1925’te kapatıldı.\nSerbest Cumhuriyet Fırkası, cumhuriyet karşıtlarının partide toplanması üzerine 1930’da kendini kapattı.\nBu denemeler, demokrasiye geçme isteğini ve çok partili hayatın o dönem için zorluklarını gösterir.',
    rubric: [
      ['Terakkiperver Cumhuriyet Fırkası’nın kapanma nedenini yazdım.', 4],
      ['Serbest Cumhuriyet Fırkası’nın kapanma nedenini yazdım.', 4],
      ['Denemelerin demokrasiye geçme isteğini gösterdiğini yazdım.', 2],
    ],
  },
  {
    topic: 'Demokratikleşme Çabaları',
    context: 'Türk kadını siyasi haklarını aşama aşama kazandı.',
    prompt: 'Kadınların belediye seçimlerinde, muhtarlık seçimlerinde ve milletvekili seçimlerinde seçme ve seçilme hakkı kazandığı yılları sırasıyla yazınız. Bu hakların kazanılması hangi ilkeyle ilişkilidir?',
    answer: '1930: belediye seçimleri\n1933: muhtarlık seçimleri\n1934: milletvekili seçimleri\nBu haklar özellikle halkçılık (eşitlik) ve cumhuriyetçilik ilkeleriyle ilişkilidir.',
    rubric: [
      ['Üç yılı (1930, 1933, 1934) doğru sırayla yazdım.', 6],
      ['Halkçılık ya da cumhuriyetçilik ilkesiyle ilişkilendirdim.', 4],
    ],
  },
  {
    topic: 'Demokratikleşme Çabaları',
    context: 'Cumhuriyetin ilk yıllarında 1925’te Şeyh Sait İsyanı çıktı.',
    prompt: 'Şeyh Sait İsyanı’nın iki sonucunu yazınız.',
    answer: 'Sonuçlar (iki tanesi yeterlidir): Takrir-i Sükûn Kanunu çıkarıldı; İstiklal Mahkemeleri yeniden kuruldu; Terakkiperver Cumhuriyet Fırkası kapatıldı; çok partili hayata geçiş ertelendi.',
    rubric: [
      ['Birinci sonucu yazdım.', 5],
      ['İkinci (farklı) sonucu yazdım.', 5],
    ],
  },

  // Atatürk Dönemi Türk Dış Politikası (İTA.8.6)
  {
    topic: 'Atatürk Dönemi Türk Dış Politikası',
    context: 'Atatürk, Hatay meselesini “şahsi meselem” olarak gördüğünü söylemiştir.',
    prompt: 'Atatürk’ün Hatay’a bu kadar önem vermesinin bir nedenini yazınız. Hatay meselesinin nasıl sonuçlandığını açıklayınız.',
    answer: 'Neden: Hatay, Misakımillî sınırları içinde yer alan ve halkının büyük çoğunluğu Türk olan bir bölgeydi.\nSonuç: 1938’de bağımsız Hatay Devleti kuruldu; 1939’da Hatay Meclisinin kararıyla Türkiye’ye katıldı. Sorun savaş olmadan, barışçı yollarla çözüldü.',
    rubric: [
      ['Hatay’a önem verilmesinin bir nedenini yazdım.', 4],
      ['1938’de Hatay Devleti kurulduğunu yazdım.', 3],
      ['1939’da Türkiye’ye katıldığını yazdım.', 3],
    ],
  },
  {
    topic: 'Atatürk Dönemi Türk Dış Politikası',
    context: 'Montrö Boğazlar Sözleşmesi 1936’da imzalandı.',
    prompt: 'Bu sözleşmeyle Boğazlar konusunda yapılan iki değişikliği yazınız. Sözleşmenin Türkiye için önemini açıklayınız.',
    answer: 'Değişiklikler: Uluslararası Boğazlar Komisyonu kaldırıldı, yetkileri Türkiye’ye verildi. Türkiye’ye Boğazlara asker yerleştirme hakkı tanındı.\nÖnemi: Boğazlar üzerinde Türk egemenliği tam olarak sağlandı; Lozan’dan kalan bir sorun barışçı yolla çözüldü.',
    rubric: [
      ['Komisyonun kaldırıldığını yazdım.', 3],
      ['Boğazlara asker yerleştirme hakkını yazdım.', 3],
      ['Türk egemenliğinin sağlandığını açıkladım.', 4],
    ],
  },
  {
    topic: 'Atatürk Dönemi Türk Dış Politikası',
    context: 'Türkiye 1934’te Balkan Antantı’nı, 1937’de Sadabat Paktı’nı imzaladı.',
    prompt: 'Bu iki antlaşmanın ortak amacını yazınız. Bu antlaşmalar Atatürk’ün hangi dış politika anlayışını yansıtır?',
    answer: 'Ortak amaç: Bölgede barışı ve güvenliği korumak, yayılmacı devletlere (özellikle İtalya’ya) karşı birlikte hareket etmek.\nAtatürk’ün “Yurtta sulh, cihanda sulh.” sözüyle ifade edilen barışçı dış politika anlayışını yansıtır.',
    rubric: [
      ['Ortak amacın barışı ve güvenliği korumak olduğunu yazdım.', 5],
      ['Barışçı dış politika (“Yurtta sulh, cihanda sulh.”) ile ilişkilendirdim.', 5],
    ],
  },

  // Atatürk’ün Ölümü ve Sonrası (İTA.8.7)
  {
    topic: 'Atatürk’ün Ölümü ve Sonrası',
    context: 'Atatürk 10 Kasım 1938’de hayatını kaybetti. Kısa bir süre sonra İkinci Dünya Savaşı başladı.',
    prompt: 'Atatürk’ten sonra cumhurbaşkanı seçilen kişiyi yazınız. İkinci Dünya Savaşı’nda Türkiye’nin izlediği dış politikayı açıklayınız.',
    answer: 'İsmet İnönü cumhurbaşkanı seçildi.\nTürkiye savaşın dışında kalmaya çalıştı ve taraflar arasında denge politikası izledi. Savaşın sonuna doğru, Şubat 1945’te, Birleşmiş Milletlere katılabilmek için Almanya ve Japonya’ya sembolik olarak savaş ilan etti.',
    rubric: [
      ['İsmet İnönü’nün cumhurbaşkanı olduğunu yazdım.', 4],
      ['Türkiye’nin savaşa girmemek için denge politikası izlediğini açıkladım.', 6],
    ],
  },
  {
    topic: 'Atatürk’ün Ölümü ve Sonrası',
    context: 'İkinci Dünya Savaşı’na girmemesine rağmen Türkiye savaştan ekonomik olarak etkilendi.',
    prompt: 'Savaşın Türkiye’ye iki ekonomik etkisini yazınız.',
    answer: 'Örnek cevaplar (iki tanesi yeterlidir): Ordunun güçlü tutulması için savunma harcamaları arttı; bazı temel ürünlerde kıtlık yaşandı ve ekmek karneyle dağıtıldı; Millî Korunma Kanunu çıkarıldı; Varlık Vergisi alındı; fiyatlar yükseldi.',
    rubric: [
      ['Birinci ekonomik etkiyi yazdım.', 5],
      ['İkinci (farklı) ekonomik etkiyi yazdım.', 5],
    ],
  },
  {
    topic: 'Atatürk’ün Ölümü ve Sonrası',
    context: '“Ey Türk gençliği! Birinci vazifen, Türk istiklalini, Türk Cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir.”',
    prompt: 'Atatürk’ün Gençliğe Hitabesi’ndeki bu sözlere göre gençliğin birinci görevi nedir? Bu görevi yerine getirmek için bir öğrenci olarak neler yapabileceğinizi iki örnekle yazınız.',
    answer: 'Birinci görev: Türk bağımsızlığını ve Türk Cumhuriyetini sonsuza kadar korumak ve savunmaktır.\nÖrnekler: İyi bir eğitim alıp ülkesine faydalı olmak; bilimle ve akılla hareket etmek; demokratik değerlere ve yasalara saygılı olmak; millî ve manevi değerlerini korumak.',
    rubric: [
      ['Birinci görevi doğru yazdım.', 4],
      ['Uygun iki örnek davranış yazdım.', 6],
    ],
  },
];
