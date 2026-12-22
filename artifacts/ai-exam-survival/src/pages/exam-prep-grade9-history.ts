// Stage 33B-1: grade 9 Tarih open-ended "yazılı" questions, one per learning outcome (TAR.9.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const HISTORY9_OPEN: MaarifSeed[] = [
  {
    outcome: 'TAR.9.1.1',
    context: '“Geçmişini bilmeyen bir toplum, bugününü anlamakta ve geleceğini planlamakta zorlanır.” Bir belediye, eski çarşının yıkılıp yerine alışveriş merkezi yapılmasını tartışırken şehrin tarihini araştıran bir kurul kuruyor.',
    prompt: 'Tarih öğrenmenin bireye ve topluma ikişer faydasını yazınız. Belediyenin tarih kurulu kurmasının bu kararda nasıl bir katkı sağlayabileceğini açıklayınız.',
    answer: 'Bireye: Olaylar arasında neden-sonuç ilişkisi kurmayı, eleştirel düşünmeyi, kimliğini ve kökenini tanımayı sağlar.\nTopluma: Ortak hafıza ve aidiyet bilinci oluşturur, geçmiş deneyimlerden ders çıkarmayı, kültürel mirası korumayı sağlar.\nKurul, çarşının tarihî ve kültürel değerini ortaya koyarak kararın geçmiş mirası dikkate alınarak verilmesine yardım eder.',
    rubric: [
      ['Bireye iki fayda yazdım.', 5],
      ['Topluma iki fayda yazdım.', 5],
      ['Kurulun katkısını açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.1.2',
    context: 'Bir öğrenci aynı savaşla ilgili iki kaynak buluyor: Savaşa katılmış bir askerin günlüğü ve savaştan 150 yıl sonra yazılmış bir ders kitabı.',
    prompt: 'Bu kaynakları birinci el (birincil) ve ikinci el (ikincil) kaynak olarak sınıflandırınız. Her kaynağın bir güçlü ve bir zayıf yönünü yazınız. Tarihçinin olayı anlamak için neden birden çok kaynak kullanması gerektiğini açıklayınız.',
    answer: 'Asker günlüğü: birinci el kaynak. Güçlü yönü: olayı yaşayan birinin doğrudan tanıklığı. Zayıf yönü: kişisel duygular ve sınırlı bakış açısı içerir.\nDers kitabı: ikinci el kaynak. Güçlü yönü: birçok kaynağı karşılaştırıp genel bir tablo sunar. Zayıf yönü: yazarın yorumuna dayanır, olaydan uzaktır.\nTek kaynak eksik veya taraflı olabilir; kaynakları karşılaştırmak (çapraz sorgulama) daha nesnel bir bilgiye ulaşmayı sağlar.',
    rubric: [
      ['Kaynakları doğru sınıflandırdım.', 4],
      ['Her kaynağın güçlü ve zayıf yönünü yazdım.', 6],
      ['Birden çok kaynak kullanmanın gerekliliğini açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.1.3',
    context: 'Bir tarihçi, bir kasabanın 1800’lü yıllardaki nüfusunu araştırıyor. Bunun için arşivdeki nüfus defterlerini buluyor, defterlerin sahte olup olmadığını inceliyor, bilgileri başka belgelerle karşılaştırıyor ve sonunda bir makale yazıyor.',
    prompt: 'Tarihçinin izlediği tarihsel bilgi üretim sürecinin aşamalarını sırasıyla yazınız. Kaynak eleştirisinin bu süreçteki önemini açıklayınız.',
    answer: 'Aşamalar: Konuyu/soruyu belirleme → kaynakları bulma ve toplama (tarama) → kaynakları sınıflandırma → kaynak eleştirisi (dış eleştiri: belgenin sahte olup olmadığı; iç eleştiri: içeriğin doğruluğu) → karşılaştırma ve yorumlama (analiz-sentez) → yazma (tarih yazımı).\nKaynak eleştirisi, sahte veya yanlış bilgilerin ayıklanmasını, tarihsel bilginin güvenilir olmasını sağlar.',
    rubric: [
      ['Aşamaları doğru sırayla yazdım.', 9],
      ['Kaynak eleştirisinin önemini açıkladım.', 6],
    ],
  },
  {
    outcome: 'TAR.9.1.4',
    context: 'Eskiden bir arşiv belgesini görmek için araştırmacının arşive gitmesi gerekiyordu. Bugün pek çok belge dijital ortamda taranmış olarak sunulmakta; yapay zekâ araçları eski yazıların okunmasına yardım etmektedir. Öte yandan internette kaynağı belirsiz “tarih” paylaşımları da hızla yayılmaktadır.',
    prompt: 'Dijitalleşmenin tarih araştırmalarına iki olumlu etkisini yazınız. İnternetteki tarihî bilgilerin güvenilirliğini değerlendirmek için kullanılabilecek üç ölçüt yazınız.',
    answer: 'Olumlu etkiler: Kaynaklara her yerden hızlı erişim, büyük verinin kolay taranması ve karşılaştırılması, eski yazıların dijital araçlarla okunması, belgelerin dijital kopyalarla korunması.\nÖlçütler: Bilginin kaynağı/yazarı belli mi; akademik veya resmî bir kurumdan mı; başka güvenilir kaynaklarla doğrulanıyor mu; belge veya kaynak gösterilmiş mi; tarih ve bağlam doğru mu.',
    rubric: [
      ['İki olumlu etki yazdım.', 6],
      ['Üç güvenilirlik ölçütü yazdım.', 9],
    ],
  },
  {
    outcome: 'TAR.9.2.1',
    context: 'Göbeklitepe ve Çatalhöyük gibi yerleşim yerleri, insanların avcı-toplayıcı yaşamdan yerleşik yaşama geçiş sürecine ışık tutmaktadır.',
    prompt: 'Tarım Devrimi’nin insanların yerleşme biçimine ve ekonomik faaliyetlerine etkilerini yazınız. İlk yerleşmelerin neden genellikle akarsu kenarlarında kurulduğunu açıklayınız.',
    answer: 'Yerleşme: İnsanlar tarlalarının yanında kalıcı köyler kurdu, yerleşik hayata geçti; nüfus arttı, köyler zamanla şehirlere dönüştü.\nEkonomi: Tarım ve hayvancılık başladı, ürün fazlası (artı ürün) oluştu; iş bölümü, zanaat ve ticaret gelişti, mülkiyet kavramı ortaya çıktı.\nAkarsu kenarları: Sulama için su, verimli alüvyal topraklar, içme suyu ve ulaşım kolaylığı sağladığı için tercih edildi.',
    rubric: [
      ['Yerleşmeye etkisini yazdım.', 5],
      ['Ekonomik faaliyetlere etkisini yazdım.', 5],
      ['Akarsu kenarlarının seçilme nedenini açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.2',
    context: 'Mısır’da firavun hem kral hem de tanrının temsilcisi sayılırdı. Atina’da ise bazı dönemlerde yurttaşlar halk meclisinde kararlara katılırdı. Asurlular güçlü ve düzenli bir orduyla geniş topraklara hükmetti.',
    prompt: 'Mısır ve Atina’nın yönetim anlayışlarını karşılaştırınız. Eski Çağ devletlerinin güçlü ordulara neden ihtiyaç duyduğunu açıklayınız.',
    answer: 'Mısır: Teokratik yönetim; firavun yönetim gücünü tanrıdan aldığına inanılır, mutlak yetkiye sahiptir.\nAtina: Belirli dönemlerde demokrasi; yurttaşlar (kadınlar, köleler ve yabancılar hariç) meclis aracılığıyla yönetime katılır.\nOrdular; sınırları ve tarım alanlarını korumak, yeni topraklar ve kaynaklar elde etmek, ticaret yollarını denetlemek ve iç düzeni sağlamak için gerekliydi.',
    rubric: [
      ['Mısır’ın yönetimini açıkladım.', 4],
      ['Atina’nın yönetimini açıkladım.', 4],
      ['Ordunun önemini açıkladım.', 7],
    ],
  },
  {
    outcome: 'TAR.9.2.3',
    context: 'Hammurabi Kanunları’nda “Bir kişi başkasının gözünü çıkarırsa onun da gözü çıkarılır.” ifadesi yer alır. Kanunlar taş bir dikilitaşa yazılarak herkesin görebileceği bir yere konmuştur. Ancak cezalar kişinin toplumsal sınıfına göre değişebiliyordu.',
    prompt: 'Kanunların yazılı hâle getirilmesinin toplumsal düzene katkısını açıklayınız. Hammurabi Kanunları’nın adalet anlayışını bugünkü hukuk anlayışıyla bir benzerlik ve bir farklılık yönünden karşılaştırınız.',
    answer: 'Yazılı kanunlar herkesin kuralları bilmesini sağlar, keyfî uygulamaları azaltır, anlaşmazlıkların aynı kurallara göre çözülmesine yardım eder.\nBenzerlik: Suç ve cezaların önceden belirlenmesi, kanunların herkese duyurulması.\nFarklılık: Hammurabi’de “göze göz” anlayışıyla ağır kısas cezaları ve sınıfa göre farklı cezalar vardı; bugün hukuk önünde eşitlik ve insan haklarına dayalı cezalar esastır.',
    rubric: [
      ['Yazılı kanunların katkısını açıkladım.', 5],
      ['Bir benzerlik yazdım.', 5],
      ['Bir farklılık yazdım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.4',
    context: 'Mısırlılar ölümden sonraki hayata inandıkları için piramitler yapmış ve mumyalama tekniğini geliştirmiştir. Sümerler tapınak (ziggurat) kulelerinde gökyüzünü gözlemlemiştir.',
    prompt: 'Bu örneklerden hareketle Eski Çağ’da inançların bilim ve sanatın gelişmesine etkisini açıklayınız. Bu etkiye başka bir örnek veriniz.',
    answer: 'Ölümden sonraki hayat inancı mimarlık, matematik ve geometrinin (piramitler) ve tıp-anatominin (mumyalama) gelişmesini sağladı. Tapınaklarda yapılan gök gözlemleri astronominin ve takvimin gelişmesine katkıda bulundu.\nBaşka örnek: Yunan tapınaklarında heykel ve mimarinin gelişmesi; Hititlerde tanrılar için yapılan kaya kabartmaları (Yazılıkaya); Mısır’da dinî metinlerin yazılması için hiyeroglifin gelişmesi.',
    rubric: [
      ['Mısır örneğindeki etkiyi açıkladım.', 5],
      ['Sümer örneğindeki etkiyi açıkladım.', 5],
      ['Başka bir uygun örnek verdim.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.5',
    context: '“Türkler atı evcilleştirerek geniş bozkırlarda hızla hareket edebildiler. Yaz ve kış aylarında sürüleriyle yaylak ve kışlaklar arasında göç ettiler. Keçe çadırlar, at arabaları ve deri eşyalar bu yaşamın parçasıydı.”',
    prompt: 'Konargöçer yaşamın ortaya çıkmasında coğrafyanın etkisini açıklayınız. Bu yaşam biçiminin Türklerin kültürüne (askerlik, sanat, gündelik eşya) iki etkisini yazınız. Konargöçer yaşamın “geri” bir yaşam biçimi olduğu görüşünü değerlendiriniz.',
    answer: 'Bozkırların kurak iklimi ve geniş otlakları tarıma elverişli olmadığından hayvancılığa ve mevsimlik göçe dayalı bir yaşam gelişti.\nEtkiler: Atlı ve hareketli ordular, binicilik ve okçulukta ustalık; taşınabilir eşyalar (keçe, kilim, deri), hayvan üslubu sanatı, at koşumu ve pantolon gibi buluşlar.\nDeğerlendirme: Konargöçer yaşam, bulunduğu coğrafyaya uyum sağlamış özgün bir yaşam biçimidir; Türkler kurdukları devletler, yazıları (Göktürk yazısı) ve teknolojik buluşlarıyla medeniyete katkıda bulunmuştur. Bu yüzden “geri” olarak nitelemek doğru değildir.',
    rubric: [
      ['Coğrafyanın etkisini açıkladım.', 4],
      ['Kültüre iki etkisini yazdım.', 6],
      ['“Geri” görüşünü gerekçesiyle değerlendirdim.', 5],
    ],
  },
  {
    outcome: 'TAR.9.3.1',
    context: '375 yılında Hunların Karadeniz’in kuzeyine gelmesiyle başlayan Kavimler Göçü, Avrupa’nın siyasi haritasını büyük ölçüde değiştirmiştir.',
    prompt: 'Kavimler Göçü’nün iki nedenini ve Avrupa’ya üç sonucunu yazınız.',
    answer: 'Nedenler: Kuraklık ve otlakların azalması, nüfus artışı, Çin’in baskısı ve Hunların batıya ilerlemesi.\nSonuçlar: Roma İmparatorluğu ikiye ayrıldı (395), Batı Roma yıkıldı (476); Avrupa’da yeni devletler (Germen krallıkları) kuruldu; feodalite ortaya çıktı, Orta Çağ başladı; Avrupa’nın etnik yapısı değişti.',
    rubric: [
      ['İki neden yazdım.', 6],
      ['Üç sonuç yazdım.', 9],
    ],
  },
  {
    outcome: 'TAR.9.3.2',
    context: 'Orta Çağ Avrupa’sında toprak, kralın soylulara (senyörlere) verdiği bir hak olarak görülür ve askerler senyörlere bağlıdır. Türk-İslam devletlerinde ise ikta sistemiyle toprağın geliri devlete hizmet karşılığında asker ve memurlara verilirdi.',
    prompt: 'Feodal sistem ile ikta sistemini toprağın sahipliği ve ordunun bağlılığı açısından karşılaştırınız. Bu farkın merkezî otoriteye etkisini açıklayınız.',
    answer: 'Feodalitede toprak fiilen senyörlerin elindeydi ve babadan oğula geçerdi; askerler senyöre bağlıydı.\nİktada toprağın sahibi devletti; yalnızca vergi geliri hizmet karşılığında verilirdi; askerler devlete bağlıydı ve devlet iktayı geri alabilirdi.\nFeodalitede merkezî otorite zayıflar, krallar soylulara muhtaç kalır. İkta sisteminde merkezî otorite güçlü kalır, devlet ordu ve toprak üzerinde denetimi korur.',
    rubric: [
      ['Toprak sahipliği açısından karşılaştırdım.', 5],
      ['Ordunun bağlılığı açısından karşılaştırdım.', 5],
      ['Merkezî otoriteye etkisini açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.3.3',
    context: 'İpek Yolu, Çin’den başlayıp Orta Asya, İran ve Anadolu üzerinden Akdeniz’e ulaşan bir ticaret ağıdır. Bu yol üzerinde kervansaraylar kurulmuş, şehirler gelişmiştir.',
    prompt: 'İpek Yolu’nun geçtiği bölgelere ekonomik ve kültürel ikişer etkisini yazınız. Kendi yaşadığınız bölgede tarihî bir ticaret yolunun ya da kervansarayın izlerine bir örnek veriniz veya böyle bir yapının bugün nasıl değerlendirilebileceğini açıklayınız.',
    answer: 'Ekonomik: Şehirler zenginleşti ve büyüdü, kervansaray, han ve pazarlar kuruldu, devletler gümrük vergisiyle gelir elde etti, para ve kredi kullanımı yaygınlaştı.\nKültürel: Dinler, düşünceler ve teknolojiler (kâğıt, barut, pusula) yayıldı; farklı toplumlar etkileşime girdi; sanat ve mimaride ortak öğeler oluştu.\nÖrnek: Sultanhanı, Ağzıkarahan gibi Selçuklu kervansarayları; bugün müze, kültür merkezi veya turizm amacıyla kullanılabilir.',
    rubric: [
      ['İki ekonomik etki yazdım.', 5],
      ['İki kültürel etki yazdım.', 5],
      ['Yerel bir örnek ya da değerlendirme yazdım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.3.4',
    context: 'Bağdat’taki Beytü’l-Hikme’de Grekçe, Farsça ve Hintçe eserler Arapçaya çevrilmiştir. İbn Sina’nın “El-Kanun fi’t-Tıb” adlı eseri yüzyıllarca Avrupa üniversitelerinde okutulmuştur.',
    prompt: 'Orta Çağ İslam medeniyet havzasının bilim ve kültüre iki katkısını yazınız. Bu katkıların Avrupa’ya nasıl ulaştığını açıklayınız. Çin ya da Avrupa medeniyet havzasından bilime veya sanata katkı sağlamış bir ürüne örnek veriniz.',
    answer: 'Katkılar: Antik eserlerin çevrilip korunması; tıp (İbn Sina), matematik (Harezmî, cebir, sıfır kullanımı), astronomi (rasathaneler), optik (İbn Heysem); medrese ve kütüphaneler.\nAvrupa’ya ulaşma: Endülüs ve Sicilya üzerinden, Haçlı Seferleri ve ticaret yoluyla; Arapça eserlerin Latinceye çevrilmesi.\nÖrnek: Çin’de kâğıt, matbaa, pusula, barut; Avrupa’da Gotik katedraller.',
    rubric: [
      ['İki katkı yazdım.', 6],
      ['Avrupa’ya ulaşma yollarını açıkladım.', 5],
      ['Başka bir medeniyet havzasından örnek verdim.', 4],
    ],
  },
];
