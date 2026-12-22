// Stage 33B-2: grade 10 Tarih open-ended "yazılı" questions, one per learning outcome (TAR.10.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const HISTORY10_OPEN: MaarifSeed[] = [
  {
    outcome: 'TAR.10.1.1',
    context: '1040 Dandanakan Savaşı’nda Selçuklular Gazneliler’i yenerek Büyük Selçuklu Devleti’ni kurdu. 1071 Malazgirt Savaşı’nda Sultan Alparslan, Bizans ordusunu yendi. 1176 Miryokefalon Savaşı’nda Türkiye Selçukluları Bizans’ı bir kez daha yendi.',
    prompt: 'Malazgirt ve Miryokefalon savaşlarının Türk tarihine etkilerini karşılaştırınız. Her birinin bir sonucunu yazıp hangisinin Anadolu’nun Türk yurdu olmasında kesin bir dönüm noktası olduğunu gerekçesiyle belirtiniz.',
    answer: 'Malazgirt (1071): Anadolu’nun kapıları Türklere açıldı, Türk boyları Anadolu’ya yerleşmeye başladı.\nMiryokefalon (1176): Bizans’ın Türkleri Anadolu’dan çıkarma umudu sona erdi; Anadolu’nun Türk yurdu olduğu kesinleşti, Haçlı seferleri ve Bizans savunmaya geçti.\nKarşılaştırma: Malazgirt yerleşmenin başlangıcı, Miryokefalon ise Anadolu’nun Türk yurdu olduğunun kesinleştiği dönüm noktasıdır.',
    rubric: [
      ['Malazgirt’in bir sonucunu yazdım.', 5],
      ['Miryokefalon’un bir sonucunu yazdım.', 5],
      ['Karşılaştırmayı gerekçesiyle yaptım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.1.2',
    context: 'Selçuklularda ülke hükümdar ailesinin ortak malı sayılırdı; melik adı verilen şehzadeler atabeylerin gözetiminde eyaletleri yönetirdi. Ordunun önemli bir bölümünü ikta sistemiyle beslenen askerler oluşturuyordu. Ayrıca devlet işleri Divan-ı Saltanat’ta görüşülürdü.',
    prompt: 'Metindeki uygulamalardan birinin İslam öncesi Türk devletlerinden gelen bir süreklilik, birinin ise yeni bir değişim olduğunu gerekçeleriyle yazınız.',
    answer: 'Süreklilik: Ülkenin hanedanın ortak malı sayılması (kut anlayışı) ve şehzadelerin eyaletlere gönderilmesi İslam öncesi Türk devletlerinde de vardı.\nDeğişim: İkta sistemi (toprak gelirinin asker beslemeye ayrılması) ve Divan-ı Saltanat gibi İslam devletlerinden etkilenen kurumlar yeni uygulamalardır.',
    rubric: [
      ['Bir süreklilik örneğini gerekçesiyle yazdım.', 5],
      ['Bir değişim örneğini gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.1.3',
    context: 'Anadolu’ya gelen Türkmenlerin bir kısmı göçebe hayvancılığı sürdürürken bir kısmı köy ve kasabalara yerleşti. Türkiye Selçukluları ticaret yolları üzerine kervansaraylar yaptırdı, tüccarların zararlarını devlet hazinesinden karşılayan bir sigorta uygulaması başlattı. Kayseri, Konya, Sivas gibi şehirler gelişti.',
    prompt: 'Selçukluların ekonomik faaliyetleri ile şehirlerin gelişmesi arasındaki ilişkiyi metinden iki kanıtla açıklayınız.',
    answer: 'Kervansaraylar ve devlet sigortası ticareti güvenli hâle getirdi; ticaret yolları üzerindeki şehirler pazar ve konaklama merkezi olarak büyüdü (Kayseri, Konya, Sivas). Göçebelerin yerleşik hayata geçmesi tarımı ve zanaatı geliştirerek şehir nüfusunu artırdı.',
    rubric: [
      ['Birinci kanıtı ilişkilendirdim.', 5],
      ['İkinci kanıtı ilişkilendirdim.', 5],
      ['Ekonomi-şehirleşme ilişkisini genel olarak açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.1.4',
    context: 'Selçuklu döneminde Anadolu’da medreseler, darüşşifalar, camiler ve tekkeler kuruldu. Mevlânâ, Yunus Emre ve Hacı Bektaş-ı Veli gibi şahsiyetler halkı etkiledi; Ahi teşkilatı esnafı örgütledi.',
    prompt: 'Bu kurum ve şahsiyetlerin Anadolu’nun Türkleşmesi ve İslamlaşmasına katkısını iki örnekle değerlendiriniz.',
    answer: 'Örnekler: Yunus Emre’nin Türkçe şiirleri Türk dilini yaydı ve İslam’ı halka sade bir dille anlattı. Tekke ve zaviyeler boş alanlara yerleşmeyi, Türkmenlerin yurt edinmesini sağladı. Ahilik, esnafa ahlak ve meslek eğitimi vererek şehirlerde Türk-İslam kültürünü güçlendirdi. Medreseler ilim insanı yetiştirdi.',
    rubric: [
      ['Birinci örneği Türkleşme/İslamlaşmayla ilişkilendirdim.', 5],
      ['İkinci örneği ilişkilendirdim.', 5],
    ],
  },
  {
    outcome: 'TAR.10.2.1',
    context: 'Osmanlı Devleti’nin kuruluşu tarihçiler tarafından farklı biçimlerde açıklanmıştır. Bazı tarihçiler gaza (cihat) anlayışını öne çıkarır; bazıları Kayı boyunun Türkmen aşiret yapısını, bazıları ise Bizans sınırındaki uygun coğrafi konumu ve hoşgörülü yönetimi vurgular.',
    prompt: 'Bu görüşlerden ikisini açıklayınız. Sizce kuruluşu tek bir nedenle açıklamak doğru mudur? Gerekçenizi yazınız.',
    answer: 'Gaza görüşü: Uç beyliği olarak Bizans’a karşı yapılan cihat, savaşçıları Osmanlı’ya çekti. Coğrafi konum görüşü: Bizans sınırında olması, zayıflayan Bizans’a karşı genişlemeyi kolaylaştırdı. Aşiret yapısı/hoşgörü: Güçlü liderlik ve yerli halka adil davranma desteği artırdı.\nTek nedenle açıklamak doğru değildir; siyasi, coğrafi, dinî ve toplumsal nedenler birlikte etkili olmuştur.',
    rubric: [
      ['Birinci görüşü açıkladım.', 4],
      ['İkinci görüşü açıkladım.', 4],
      ['Çok nedenli açıklamayı gerekçelendirdim.', 7],
    ],
  },
  {
    outcome: 'TAR.10.2.2',
    context: '1354’te Çimpe Kalesi’nin alınmasıyla Osmanlılar Rumeli’ye geçti. 1389 I. Kosova Savaşı’nda Balkan devletlerinin ittifakı yenildi. 1402 Ankara Savaşı’nda Timur’a yenilen Osmanlı’da Fetret Devri yaşandı. 1453’te İstanbul fethedildi.',
    prompt: 'Rumeli’ye geçişin ve Ankara Savaşı’nın Osmanlı Devleti’nin gelişimine etkilerini yorumlayınız.',
    answer: 'Rumeli’ye geçiş: Balkanlarda fetihlerin önü açıldı, devlet Avrupa’ya yayılarak beylikten devlete dönüştü; Türkmen nüfusun iskânıyla Balkanlarda kalıcı olundu.\nAnkara Savaşı: Anadolu Türk birliği bozuldu, beylikler yeniden kuruldu, şehzadeler arasında taht kavgası (Fetret Devri) yaşandı; İstanbul’un fethi gecikti.',
    rubric: [
      ['Rumeli’ye geçişin etkisini yorumladım.', 5],
      ['Ankara Savaşı’nın etkisini yorumladım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.2.3',
    context: 'Osmanlı’da fethedilen topraklar tımar olarak dağıtılır, tımar sahibi sipahi o bölgenin vergisini toplayıp karşılığında atlı asker yetiştirirdi. Kadılar hem yargı hem belediye işlerine bakardı. Yaya ve müsellem birliklerinden sonra Kapıkulu ocakları kuruldu.',
    prompt: 'Tımar sisteminin ordu, ekonomi ve yönetim üzerindeki etkilerini açıklayarak bu sistemin devletleşme sürecine katkısını yorumlayınız.',
    answer: 'Ordu: Devlet hazinesinden para harcamadan büyük bir atlı ordu (tımarlı sipahi) yetiştirildi.\nEkonomi: Üretim süreklilik kazandı, toprak boş kalmadı, vergi düzenli toplandı.\nYönetim: Taşrada güvenlik ve düzen sağlandı, merkezî otorite güçlendi.\nKatkı: Ordu, hukuk ve toprak düzeninin birbirine bağlanması beylikten merkezî bir devlete geçişi sağladı.',
    rubric: [
      ['Ordu üzerindeki etkisini açıkladım.', 4],
      ['Ekonomi üzerindeki etkisini açıkladım.', 4],
      ['Yönetim etkisi ve devletleşmeye katkısını yorumladım.', 7],
    ],
  },
  {
    outcome: 'TAR.10.2.4',
    context: 'Osmanlılar Balkanlarda Anadolu’dan getirdikleri Türkmenleri boş arazilere yerleştirdi (iskân). Fethedilen yerlerdeki halkın dinine, diline ve geleneklerine karışmadı (istimâlet). Mevcut vergiler hafifletildi.',
    prompt: 'İskân ve istimâlet politikalarının Osmanlı’nın Balkanlarda kalıcı olmasındaki rolünü sorgulayınız.',
    answer: 'İskân: Türk nüfusu bölgeye yerleşti, Türk-İslam kültürü yayıldı, sınırlar güvence altına alındı. İstimâlet: Yerli halk adil ve hoşgörülü yönetimle devlete bağlandı, isyanlar azaldı, bazı yerlerde halk Osmanlı yönetimini kendiliğinden kabul etti. İki politika birlikte, fethin askerî zaferle sınırlı kalmayıp kalıcı olmasını sağladı.',
    rubric: [
      ['İskânın rolünü açıkladım.', 5],
      ['İstimâletin rolünü açıkladım.', 5],
      ['İkisinin kalıcılığa birlikte katkısını yorumladım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.2.5',
    context: 'Orhan Bey 1331’de İznik’te ilk Osmanlı medresesini açtı; müderrisliğe Davud-ı Kayserî getirildi. Bursa ve Edirne zamanla ilim merkezlerine dönüştü. Molla Fenarî, ilk şeyhülislam olarak bilinir.',
    prompt: 'Şehirlerin, medreselerin ve ilim insanlarının Osmanlı ilim ve irfan geleneğinin oluşmasına katkısıyla ilgili iki fikir üretiniz.',
    answer: 'Örnek fikirler: İznik medresesi, Selçuklu ve Anadolu ilim birikimini Osmanlı’ya aktararak bir eğitim düzeninin temelini attı. Başkent olan Bursa ve Edirne’ye yapılan medrese ve camiler ilim insanlarını bu şehirlere çekti. Molla Fenarî gibi şahsiyetler devlette ilmiye sınıfının oluşmasını sağladı.',
    rubric: [
      ['Birinci fikri gerekçesiyle yazdım.', 5],
      ['İkinci fikri gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.3.1',
    context: '1453 İstanbul’un fethi, 1514 Çaldıran, 1516–1517 Mısır Seferi (Mercidabık ve Ridaniye), 1526 Mohaç ve 1538 Preveze savaşları Osmanlı’yı üç kıtada güçlü bir devlet hâline getirdi.',
    prompt: 'Bu mücadelelerden ikisini seçerek Osmanlı’nın cihan devleti olmasındaki rolünü özgün bir yorumla açıklayınız.',
    answer: 'Örnek: Mısır Seferi ile halifelik Osmanlı’ya geçti, kutsal şehirlerin koruyuculuğu ve baharat yolu üzerindeki ticaret merkezleri kazanıldı; Osmanlı İslam dünyasının lideri oldu. Preveze ile Akdeniz’de deniz üstünlüğü sağlandı, Akdeniz bir Türk gölüne dönüştü. İstanbul’un fethi ile imparatorluk anlayışı ve merkezî bir başkent kazanıldı.',
    rubric: [
      ['Birinci mücadelenin rolünü açıkladım.', 5],
      ['İkinci mücadelenin rolünü açıkladım.', 5],
      ['Cihan devleti kavramıyla ilişkilendirdim.', 5],
    ],
  },
  {
    outcome: 'TAR.10.3.2',
    context: 'Fatih Kanunnamesi’nde: “Her kimesneye ki evladımdan saltanat müyesser ola, karındaşlarını nizam-ı âlem için katletmek münasiptir.” I. Ahmet döneminde ise “ekber ve erşed” (hanedanın en yaşlı ve olgun üyesinin tahta geçmesi) usulüne geçildi.',
    prompt: 'Bu kaynaklara göre taht değişikliği uygulamasında meydana gelen değişimi açıklayınız. Değişimin bir olumlu ve bir olumsuz sonucunu yazınız.',
    answer: 'Değişim: Fatih döneminde ülkenin bölünmemesi için kardeş katli yasallaştırılmıştı; I. Ahmet’ten sonra tahta hanedanın en yaşlı üyesinin geçmesi usulü getirildi, şehzadeler sancağa gönderilmeyip sarayda (kafes) tutuldu.\nOlumlu: Taht kavgaları ve kardeş katli azaldı. Olumsuz: Yönetim deneyimi olmayan şehzadeler tahta çıktı, saray çevresi ve yeniçerilerin yönetime etkisi arttı.',
    rubric: [
      ['Değişimi kaynaklara dayanarak açıkladım.', 6],
      ['Bir olumlu sonuç yazdım.', 4],
      ['Bir olumsuz sonuç yazdım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.3.3',
    context: 'Coğrafi Keşiflerden sonra İspanyollar Amerika’da yerli halkları altın ve gümüş madenlerinde çalıştırdı; Portekizliler Hindistan’a giden deniz yolunu ele geçirdi. Afrika’dan milyonlarca insan köle olarak Amerika’ya götürüldü.',
    prompt: 'Avrupalıların sömürgeci politikalarının sömürülen toplumlar ve Osmanlı Devleti üzerindeki etkilerini dönemin koşulları içinde değerlendiriniz.',
    answer: 'Sömürülen toplumlar: Yerli nüfus savaş, salgın ve zorla çalıştırma nedeniyle büyük ölçüde azaldı; kültürleri yok edildi; köle ticaretiyle insanlar yurtlarından koparıldı; zenginlikleri Avrupa’ya taşındı.\nOsmanlı: Baharat ve İpek yolları önemini kaybetti, gümrük gelirleri azaldı; Avrupa’dan gelen bol gümüş fiyat artışlarına (enflasyon) yol açtı.',
    rubric: [
      ['Sömürülen toplumlara etkileri değerlendirdim.', 8],
      ['Osmanlı’ya etkileri değerlendirdim.', 7],
    ],
  },
  {
    outcome: 'TAR.10.3.4',
    context: '16. ve 17. yüzyıllarda Osmanlı’da Celali isyanları çıktı. Bu dönemde tımar sistemi bozulmaya başlamış, vergiler artmış, savaşlardan dönen işsiz askerler ve topraksız köylüler isyanlara katılmıştı.',
    prompt: 'Celali isyanlarının iki nedenini ve iki sonucunu yazınız. Devletin bu isyanlara karşı alabileceği bir önlemi tartışınız.',
    answer: 'Nedenler: Tımar sisteminin bozulması, vergilerin artması, nüfus artışına karşın toprak yetersizliği, işsiz kalan askerler (sekbanlar), yöneticilerin baskısı.\nSonuçlar: Köylüler köylerini terk etti (büyük kaçgun), tarımsal üretim azaldı, vergi gelirleri düştü, Anadolu’da güvenlik bozuldu.\nÖnlem: Vergilerin adil toplanması, tımar düzeninin düzeltilmesi, köylülerin topraklarına geri dönmesinin desteklenmesi.',
    rubric: [
      ['İki neden yazdım.', 5],
      ['İki sonuç yazdım.', 5],
      ['Bir önlemi gerekçesiyle tartıştım.', 5],
    ],
  },
  {
    outcome: 'TAR.10.3.5',
    context: 'Mimar Sinan Süleymaniye ve Selimiye camilerini yaptı. Piri Reis Kitab-ı Bahriye’yi yazdı ve dünya haritasını çizdi. Takiyüddin İstanbul’da rasathane kurdu. Matrakçı Nasuh minyatürleriyle şehirleri resmetti.',
    prompt: 'Bu şahsiyetlerden birini seçerek onun eserini tanıtan kısa bir sergi kartı (en az üç bilgi içeren) hazırlayınız.',
    answer: 'Örnek sergi kartı: “Piri Reis (Osmanlı denizcisi ve haritacı). Eseri: 1513 dünya haritası; Amerika kıyılarını gösteren en eski haritalardan biridir. Kitab-ı Bahriye: Akdeniz’in limanlarını, kıyılarını ve akıntılarını anlatan denizcilik kılavuzu. Önemi: Osmanlı’nın denizcilik ve coğrafya bilgisini gösterir.”',
    rubric: [
      ['Şahsiyeti ve alanını doğru tanıttım.', 3],
      ['Eserini doğru tanıttım.', 4],
      ['Eserin önemini yazdım (en az üç bilgi).', 3],
    ],
  },
];
