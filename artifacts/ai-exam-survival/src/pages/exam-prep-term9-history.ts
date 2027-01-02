// Stage 46A: grade 9 Tarih "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same learning
// outcome and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet; texts and questions are written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'TAR.9.1.3',
    context:
      'Bir tarih kulübü, ilçelerindeki eski bir çeşmenin ne zaman ve kim tarafından yaptırıldığını araştırıyor. Kulüp üyelerinin yaptığı çalışmalar karışık sırayla verilmiştir:\nI. Çeşmenin üzerindeki kitabenin fotoğrafını çekip bir uzmana okutuyorlar.\nII. Araştırma sorusunu “Çeşme ne zaman, kim tarafından ve hangi amaçla yaptırıldı?” olarak belirliyorlar.\nIII. Kitabede ve arşivdeki vakfiyede yazan tarihlerin farklı olduğunu görüp bu farkın nedenini araştırıyorlar.\nIV. Bulgularını, kullandıkları kaynakları göstererek okul dergisinde bir yazı hâlinde yayımlıyorlar.\nV. Mahallenin yaşlılarıyla görüşüp çeşmeyle ilgili anlatılanları not ediyorlar.',
    prompt:
      'Kulüp üyelerinin çalışmalarını tarihsel bilginin üretim sürecindeki sıraya koyunuz. III numaralı çalışmanın bu süreçteki önemini açıklayınız.',
    answer:
      'Sıra: II (konu ve soru belirleme) → I ve V (kaynak toplama; ikisinin yeri değişebilir) → III (kaynakların eleştirisi, karşılaştırılması ve çözümlenmesi) → IV (sentez ve yazım).\nIII numaralı çalışma kaynak eleştirisidir: Tarihçi kaynaklara olduğu gibi güvenmez, onları birbiriyle karşılaştırır. Çelişkinin nedenini araştırmak, yanlış bilginin ayıklanmasını ve ulaşılan sonucun güvenilir olmasını sağlar.',
    rubric: [
      ['Süreci II ile başlattım (konu ve araştırma sorusu).', 2],
      ['I ve V numaralı çalışmaları kaynak toplama adımına koydum.', 2],
      ['III numaralı çalışmayı kaynak toplamadan sonraya koydum.', 2],
      ['IV numaralı çalışmayı en sona koydum (yazım).', 2],
      ['III numaralı çalışmanın kaynak eleştirisi olduğunu yazdım.', 3],
      ['Bu çalışmanın güvenilir bilgiye ulaşmayı sağladığını açıkladım.', 4],
    ],
  },
  {
    outcome: 'TAR.9.1.4',
    context:
      'Osmanlı arşiv belgelerinin milyonlarcası taranarak dijital ortama aktarıldı. Bugün bir öğrenci, evinden internet üzerinden yüzyıllık bir belgeye ulaşabiliyor, belgeleri anahtar kelimeyle arayabiliyor ve eski haritaları büyütüp inceleyebiliyor. Öte yandan sosyal medyada “Atatürk’ün hiç bilinmeyen mektubu” başlığıyla paylaşılan bir görselin, yapay zekâyla üretilmiş sahte bir belge olduğu ortaya çıktı.',
    prompt:
      'Dijitalleşmenin tarih araştırma ve yazımına iki olumlu etkisini metinden örneklerle açıklayınız. Metindeki sahte belge örneğinden hareketle tarih araştırmacısının dijital kaynakları kullanırken nasıl davranması gerektiğini değerlendiriniz.',
    answer:
      'Olumlu etkiler: (1) Erişim kolaylaşır: Arşive gitmeden evden belgeye ulaşılır; zaman ve para tasarrufu sağlanır. (2) Araştırma hızlanır: Anahtar kelimeyle arama, haritaları büyütme gibi araçlarla çok sayıda belge kısa sürede incelenir.\nDeğerlendirme: Dijital ortamda sahte belge üretmek ve yaymak kolaydır. Araştırmacı, belgenin hangi arşivden geldiğini, kimin paylaştığını kontrol etmeli; belgeyi güvenilir arşiv kayıtları ve başka kaynaklarla karşılaştırarak doğrulamalıdır.',
    rubric: [
      ['Birinci olumlu etkiyi metinden örnekle açıkladım.', 5],
      ['İkinci olumlu etkiyi metinden örnekle açıkladım.', 5],
      ['Dijital kaynakların doğrulanması gerektiğini (kaynak kontrolü, karşılaştırma) değerlendirdim.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.1',
    context:
      'Konya’daki Çatalhöyük kazılarında şu buluntular elde edilmiştir:\n• Birbirine bitişik, kerpiçten evler; evlere damdaki açıklıklardan giriliyor.\n• Evlerin içinde buğday ve arpa saklamak için yapılmış depolar.\n• Koyun ve keçi kemikleri, bu hayvanların evcilleştirildiğini gösteriyor.\n• Uzak bölgelerden getirilmiş obsidyen taşından aletler ve deniz kabukları.',
    prompt: 'Buluntulardan hareketle Tarım Devrimi’nin yerleşmeye ve ekonomik faaliyetlere üç etkisini açıklayınız.',
    answer:
      '1. Yerleşik hayata geçildi: Kalıcı, bitişik evlerden oluşan köy/kasaba yerleşmeleri kuruldu.\n2. Artı ürün ortaya çıktı ve depolama başladı: Tahıl depoları, ihtiyaçtan fazla ürün üretildiğini gösterir.\n3. Hayvancılık ve ticaret gelişti: Hayvanlar evcilleştirildi; uzak bölgelerden gelen obsidyen ve deniz kabukları ürün değişimini (takas/ticaret) gösterir.',
    rubric: [
      ['Yerleşik hayata geçişi (kalıcı evler) buluntuyla ilişkilendirdim.', 5],
      ['Artı ürün ve depolamayı buluntuyla ilişkilendirdim.', 5],
      ['Hayvancılık veya ticaret (takas) gelişimini buluntuyla ilişkilendirdim.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.1',
    context: 'Kavram kutusu: artı ürün · takas · zanaatkâr · çanak çömlek · pazar · vergi · depo · sulama kanalı',
    prompt:
      'Kavram kutusundaki kavramlardan en az birini kullanarak Tarım Devrimi’nin ekonomik faaliyetlere etkisini anlatan dört cümle yazınız. Her cümlede farklı bir etki anlatılmalıdır.',
    answer:
      'Örnek cümleler:\n1. Tarımla ihtiyaçtan fazla ürün, yani artı ürün elde edilmeye başlandı.\n2. Artı ürün, başka toplulukların ürünleriyle takas edilerek ticaretin ilk adımları atıldı.\n3. Herkes tarlada çalışmak zorunda kalmayınca çanak çömlek ve alet yapan zanaatkârlar ortaya çıktı.\n4. Ürünün büyüyen yerleşmelerde depolanması ve vergi olarak toplanması, yöneticilerin ekonomiyi düzenlemesini sağladı.\n(Sulama kanalları açılarak üretimin artırılması, pazarların kurulması gibi cümleler de kabul edilir.)',
    rubric: [
      ['1. cümle: Kutudaki bir kavramı kullandım ve ekonomiye bir etkiyi doğru anlattım.', 5],
      ['2. cümle: Kutudaki bir kavramı kullandım ve farklı bir etkiyi doğru anlattım.', 5],
      ['3. cümle: Kutudaki bir kavramı kullandım ve farklı bir etkiyi doğru anlattım.', 5],
      ['4. cümle: Kutudaki bir kavramı kullandım ve farklı bir etkiyi doğru anlattım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.2',
    context:
      'ESKİ MISIR: Firavun, tanrı olarak kabul edilirdi. Ülke, başkentten firavun adına vezir ve kâtipler aracılığıyla yönetilirdi. Nil boyundaki bütün topraklar firavunun malı sayılır, vergiler merkezde toplanırdı. Ordu, ülkenin birliğini korur ve güneydeki Nubya’ya seferler düzenlerdi.\nPERSLER: “Büyük Kral” tanrı sayılmazdı ama gücünü tanrı Ahura Mazda’nın lütfuna bağlardı. Geniş ülke satraplık denen eyaletlere bölünmüştü. Satraplar vergi toplar, “kralın gözü ve kulağı” denen görevliler onları denetlerdi. Fethedilen halkların dinlerine ve dillerine karışılmazdı. Ordunun çekirdeğini “Ölümsüzler” adlı seçkin birlik oluştururdu.',
    prompt: 'Eski Mısır ve Perslerin yönetim anlayışlarındaki bir benzerliği ve iki farkı, metinlere dayanarak açıklayınız.',
    answer:
      'Benzerlik: İkisinde de yönetim gücü tek bir hükümdarda toplanmıştır ve hükümdarlık dinle bağlantılıdır.\nFark 1: Mısır’da firavun tanrı kabul edilir. Pers kralı tanrı sayılmaz, yetkisini tanrının lütfuna dayandırır.\nFark 2: Mısır merkezden, vezir ve kâtiplerle yönetilir. Pers ülkesi satraplıklara bölünmüştür, satraplar denetlenir ve yerel halkların dinine ve diline karışılmaz.',
    rubric: [
      ['Benzerliği (güç tek hükümdarda, din ile bağlantı) metne dayanarak yazdım.', 5],
      ['Birinci farkı metne dayanarak açıkladım. (Yalnızca adını yazdıysam 2 puan.)', 5],
      ['İkinci farkı metne dayanarak açıkladım. (Yalnızca adını yazdıysam 2 puan.)', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.2',
    context:
      'SPARTA: Az sayıda Spartalı vatandaş, kendilerinden çok daha kalabalık olan köylüleri (helotları) baskı altında tutuyordu. Ülkeyi iki kral ile yaşlılardan oluşan bir kurul yönetiyordu. Erkek çocuklar yedi yaşında ailelerinden alınıp devletin askerî eğitimine veriliyor, her vatandaş ömür boyu asker sayılıyordu.\nATİNA: Deniz ticaretiyle zenginleşen Atina’da kararlar, vatandaşların katıldığı halk meclisinde oylanıyordu. Şehrin gücü, kürekçilerini yoksul vatandaşların da oluşturduğu büyük bir donanmaya dayanıyordu.',
    prompt:
      'Sparta ve Atina’nın yönetim biçimlerinin ve yaşam koşullarının ordu yapılarına nasıl yansıdığını metinlere dayanarak açıklayınız.',
    answer:
      'Sparta: Az sayıdaki vatandaş, kalabalık köylüleri baskı altında tutmak ve şehri savunmak zorundaydı. Bu yüzden toplum askerî bir düzene göre kuruldu; çocuklar küçük yaşta devlet eğitimine alındı, her vatandaş ömür boyu asker oldu. Az kişinin yönettiği (oligarşik) yapı, disipline dayalı kara ordusunu güçlendirdi.\nAtina: Deniz ticaretiyle geçinen ve vatandaşların mecliste söz sahibi olduğu Atina’da güç donanmaya dayandı. Yoksul vatandaşların da kürekçi olarak orduya katılması, onların yönetimde söz hakkını güçlendirdi.',
    rubric: [
      ['Sparta’nın yönetim/yaşam koşulları ile ordu yapısı arasındaki neden-sonuç ilişkisini açıkladım. (İlişki kurmadan yalnızca ordu yapısını yazdıysam 5 puan.)', 10],
      ['Atina’nın yönetim/yaşam koşulları ile ordu yapısı arasındaki neden-sonuç ilişkisini açıkladım. (İlişki kurmadan yalnızca ordu yapısını yazdıysam 5 puan.)', 10],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'TAR.9.1.3',
    context:
      'Bir müzeye, 1850’lerde yazıldığı söylenen bir mektup bağışlandı. Uzmanlar önce mektubun kâğıdını, mürekkebini ve yazı stilini incelediler; kâğıdın o yıllarda kullanılan türden olduğunu belirlediler. Daha sonra mektupta anlatılan olayları aynı döneme ait gazete haberleri ve resmî kayıtlarla karşılaştırdılar. Mektupta anlatılan bir yangının tarihinin resmî kayıtlarla uyuşmadığını fark ettiler.',
    prompt:
      'Uzmanların yaptığı incelemelerden hangisinin dış eleştiri, hangisinin iç eleştiri olduğunu gerekçesiyle belirleyiniz. Tarihçinin bir kaynağı kullanmadan önce neden her iki eleştiriyi de yapması gerektiğini açıklayınız.',
    answer:
      'Dış eleştiri: Kâğıdın, mürekkebin ve yazı stilinin incelenmesi. Belgenin kendisinin gerçek olup olmadığını (sahte mi, o döneme mi ait) sınar.\nİç eleştiri: Mektuptaki olayların gazete ve resmî kayıtlarla karşılaştırılması. Belgenin içeriğinin doğru ve tutarlı olup olmadığını sınar.\nBir belge gerçek olsa bile içinde yanlış ya da taraflı bilgi bulunabilir; içeriği doğru görünen bir belge de sahte olabilir. Bu yüzden iki eleştiri birlikte yapılınca güvenilir tarihsel bilgiye ulaşılır.',
    rubric: [
      ['Kâğıt, mürekkep ve yazı incelemesini dış eleştiri olarak gerekçesiyle belirledim.', 5],
      ['İçeriğin başka kaynaklarla karşılaştırılmasını iç eleştiri olarak gerekçesiyle belirledim.', 5],
      ['İki eleştirinin neden birlikte yapılması gerektiğini açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.1.4',
    context:
      'Bir öğrenci, dedesinin köyünün 100 yıl önceki durumunu araştırıyor. Kütüphanede eski nüfus defterlerini tek tek okumak haftalar sürecekken, dijitalleştirilmiş kayıtlarda köyün adını yazarak birkaç dakikada sonuca ulaşıyor. Dijital haritalarla köyün eski ve yeni sınırlarını üst üste koyup karşılaştırıyor. Ancak bir forumda köyle ilgili kaynak gösterilmeden yazılmış bilgilerle de karşılaşıyor.',
    prompt:
      'Geleneksel ve dijital tarih araştırmasını erişim, hız ve bilginin doğrulanması bakımından karşılaştırınız. Her karşılaştırmayı metinden bir örnekle destekleyiniz.',
    answer:
      'Erişim: Geleneksel araştırmada kaynağın bulunduğu kütüphane ya da arşive gitmek gerekir; dijital ortamda kayıtlara her yerden ulaşılır (dijital nüfus kayıtları).\nHız: Geleneksel yöntemde defterleri tek tek okumak haftalar sürer; dijital aramayla sonuç dakikalar içinde bulunur. Dijital haritalar karşılaştırmayı da kolaylaştırır.\nDoğrulama: Arşivdeki belgenin kaynağı bellidir; internette kaynak gösterilmeden yazılmış bilgiler (forum) bulunabilir. Dijital ortamda bilginin kaynağını kontrol etmek ve güvenilir kayıtlarla karşılaştırmak daha da önemlidir.',
    rubric: [
      ['Erişim bakımından karşılaştırma yaptım ve metinden örnek verdim.', 5],
      ['Hız bakımından karşılaştırma yaptım ve metinden örnek verdim.', 5],
      ['Bilginin doğrulanması bakımından karşılaştırma yaptım ve metinden örnek verdim.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.1',
    context:
      'İlk büyük tarım toplumları; Nil, Dicle-Fırat, İndus ve Sarı Irmak gibi büyük nehirlerin kenarında ortaya çıktı. Bu nehirler her yıl taşarak çevreye verimli alüvyon topraklar bırakıyordu. İnsanlar zamanla kanallar ve bentler yaparak taşkınları kontrol etmeyi ve tarlalarını sulamayı öğrendiler. Nehirler, kayıklarla ürün ve insan taşınan yollar olarak da kullanıldı.',
    prompt:
      'Tarım Devrimi’nden sonra ilk büyük yerleşmelerin nehir kenarlarında kurulmasının üç nedenini metinden hareketle açıklayınız.',
    answer:
      '1. Su: Tarım ve günlük yaşam için sürekli su kaynağına ihtiyaç vardı; nehirler bunu sağladı.\n2. Verimli toprak: Taşkınların bıraktığı alüvyon topraklar bol ürün alınmasını sağladı.\n3. Ulaşım ve ticaret: Nehirler, ürün ve insanların taşınmasını kolaylaştırdı.\n(Kanal ve bentlerle sulamanın yapılabilmesi de kabul edilir.)',
    rubric: [
      ['Birinci nedeni metne dayanarak açıkladım.', 5],
      ['İkinci nedeni metne dayanarak açıkladım.', 5],
      ['Üçüncü nedeni metne dayanarak açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.1',
    context:
      'Bir öğrenci, Tarım Devrimi öncesi ve sonrası toplulukları karşılaştırmak için aşağıdaki tabloyu hazırlıyor:\nÖlçüt | Avcı-toplayıcı topluluk | Tarım toplumu\n1. Besin elde etme | ? | ?\n2. Yerleşme biçimi | ? | ?\n3. Mülkiyet anlayışı | ? | ?\n4. İş bölümü | ? | ?',
    prompt: 'Tablodaki soru işaretli yerleri doldurunuz. Her ölçüt için iki toplumu karşılaştırarak kısa bir açıklama yazınız.',
    answer:
      '1. Besin: Avcı-toplayıcılar avlanarak ve bitki toplayarak besin bulur; tarım toplumu besinini kendisi üretir (tarım ve hayvancılık).\n2. Yerleşme: Avcı-toplayıcılar besin bulmak için göçebe yaşar, mağara ve geçici barınaklarda kalır; tarım toplumu tarlasının yanında kalıcı köyler kurar.\n3. Mülkiyet: Avcı-toplayıcılarda mal ortak kullanılır, özel mülkiyet yok denecek kadar azdır; tarım toplumunda toprak, ürün ve hayvanlar sahiplenilir, özel mülkiyet ortaya çıkar.\n4. İş bölümü: Avcı-toplayıcılarda iş bölümü basittir (yaş ve cinsiyete göre); tarım toplumunda artı ürün sayesinde çiftçi, zanaatkâr, tüccar, asker, yönetici gibi meslekler ortaya çıkar.',
    rubric: [
      ['Besin elde etme ölçütünü iki toplum için doğru karşılaştırdım.', 5],
      ['Yerleşme biçimi ölçütünü iki toplum için doğru karşılaştırdım.', 5],
      ['Mülkiyet anlayışı ölçütünü iki toplum için doğru karşılaştırdım.', 5],
      ['İş bölümü ölçütünü iki toplum için doğru karşılaştırdım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.2',
    context:
      'ROMA CUMHURİYETİ: Roma’yı her yıl seçilen iki konsül yönetiyordu. Konsüller, zengin ailelerden gelen üyelerin oluşturduğu senatoya danışırdı. Vatandaşlar halk meclislerinde oy kullanırdı. Bir konsülün yetkisi, diğer konsülün itirazıyla durdurulabilirdi.\nESKİ ÇİN: İmparator “Göğün Oğlu” sayılırdı; ülkeyi “Gök’ün izniyle” yönettiğine inanılırdı. Han hanedanı döneminde devlet memurlarının bir bölümü, bilgi ve yeteneklerini ölçen sınavlarla seçilmeye başlandı. İmparatorun yetkisini sınırlayan bir meclis yoktu.',
    prompt:
      'Roma Cumhuriyeti ile Eski Çin’in yönetim anlayışlarını egemenliğin kaynağı, yöneticilerin belirlenmesi ve yetkinin sınırlanması bakımından karşılaştırınız.',
    answer:
      'Egemenliğin kaynağı: Roma’da yöneticiler vatandaşların oylarıyla seçilir, yani güç halktan ve yasalardan gelir. Çin’de imparatorun gücü Gök’ten (dinden) gelir.\nYöneticilerin belirlenmesi: Roma’da konsüller her yıl seçilir. Çin’de imparatorluk babadan oğula geçer; memurların bir bölümü sınavla seçilir.\nYetkinin sınırlanması: Roma’da iki konsül birbirini durdurabilir, senato ve meclisler vardır. Çin’de imparatorun yetkisini sınırlayan bir meclis yoktur.',
    rubric: [
      ['Egemenliğin kaynağı bakımından karşılaştırdım.', 5],
      ['Yöneticilerin belirlenmesi bakımından karşılaştırdım.', 5],
      ['Yetkinin sınırlanması bakımından karşılaştırdım.', 5],
    ],
  },
  {
    outcome: 'TAR.9.2.2',
    context:
      'ASYA HUNLARI: Bozkırda at yetiştirerek yaşayan Hunlarda her erkek iyi bir binici ve okçuydu. Mete Han, orduyu onlu sisteme göre (10, 100, 1000, 10 000 kişilik birlikler) düzenledi. Savaş zamanında bütün halk orduya katılabiliyordu.\nROMA İMPARATORLUĞU: Roma ordusu, yıllarca görev yapan ve maaş alan profesyonel askerlerden oluşan lejyonlara dayanıyordu. Askerler yol, köprü ve kale yapımında da çalışıyordu. İmparatorluğun uzun sınırları, bu sınırlarda kurulan kalıcı ordugâhlarla korunuyordu.',
    prompt:
      'Asya Hunları ve Roma İmparatorluğu’nun yaşam tarzı ve yönetim anlayışlarının ordu yapılarına nasıl yansıdığını metinlere dayanarak açıklayınız.',
    answer:
      'Asya Hunları: Atlı göçebe yaşam, her erkeği binici ve okçu yaptı; bu yüzden ordu hızlı hareket eden atlı birliklere dayandı. Halkın tamamı gerektiğinde orduya katıldığı için “ordu-millet” anlayışı oluştu. Mete Han’ın merkezî yönetimi, onlu sistemle orduyu düzenli ve disiplinli hâle getirdi.\nRoma: Yerleşik, geniş sınırlı ve zengin bir imparatorluk olan Roma, sınırlarını korumak için sürekli hazır bekleyen, maaşlı ve profesyonel bir orduya ihtiyaç duydu. Ordu, kalıcı ordugâhlarda kaldı ve imparatorluğun yollarını, kalelerini de yaptı.',
    rubric: [
      ['Hunların yaşam tarzı/yönetimi ile ordu yapısı arasındaki ilişkiyi açıkladım. (İlişki kurmadan yalnızca ordu yapısını yazdıysam 5 puan.)', 10],
      ['Roma’nın yaşam tarzı/yönetimi ile ordu yapısı arasındaki ilişkiyi açıkladım. (İlişki kurmadan yalnızca ordu yapısını yazdıysam 5 puan.)', 10],
    ],
  },
];

export const TERM9_HISTORY: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
