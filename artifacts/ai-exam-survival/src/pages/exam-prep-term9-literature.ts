// Stage 46A: grade 9 Türk Dili ve Edebiyatı "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the
// same skill (TDE2.2 reading in "Sözün İnceliği" / "Anlam Arayışı", TDE4.3 writing) and carries the same points as the MEB
// "Yazılıya Hazırlanıyorum" booklet. Poems, stories and texts are original, written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const SOZ = 'Sözün İnceliği';
const ANLAM = 'Anlam Arayışı';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'TDE2.2',
    topic: SOZ,
    context:
      'SONBAHAR\nYapraklar bir bir düşer toprağa,\nRüzgâr, ağaçların saçını tarar. (altı çizili dize)\nGüneş yorgun bir yolcu gibi\nErken çekilir dağların ardına.',
    prompt:
      'Şiirdeki altı çizili dizede ve “Güneş yorgun bir yolcu gibi” dizesinde yer alan edebî sanatları bulunuz. Bu sanatların dizelere kattığı anlam zenginliğini açıklayınız.',
    answer:
      '“Rüzgâr, ağaçların saçını tarar.” dizesinde kişileştirme (teşhis) ve istiare vardır: Rüzgâra insana ait “tarama” eylemi, ağaçlara “saç” yüklenmiştir; yapraklar saça benzetilmiş ama yalnızca benzeyen (saç) söylenmiştir. Bu sanatlar, rüzgârın yaprakları savurmasını canlı ve şefkatli bir görüntüyle anlatır.\n“Güneş yorgun bir yolcu gibi” dizesinde teşbih (benzetme) vardır: Güneş, “gibi” edatıyla yorgun bir yolcuya benzetilmiştir; ayrıca güneşe “yorgunluk” yüklenerek kişileştirme yapılmıştır. Sonbaharda günlerin kısalması ve güneşin erken batması, yorgunluk ve hüzün duygusuyla anlatılmıştır.',
    rubric: [
      ['Altı çizili dizedeki kişileştirme/istiareyi buldum.', 4],
      ['Bu sanatın dizeye kattığı anlamı açıkladım.', 4],
      ['İkinci dizedeki teşbihi (ve kişileştirmeyi) buldum.', 3],
      ['Bu sanatın dizeye kattığı anlamı açıkladım.', 4],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: SOZ,
    context:
      'Eski evin avlusunda bir çınar,\nKaç nesil gölgesinde büyüdü, kimse bilmez.\nKöklerini ne fırtına söktü ne zaman,\nYaprağını döktü, dalını vermedi.\nŞimdi torunlar koşar altında,\nDedeler gibi susarak dinler onları.',
    prompt: 'Bu dizelerden çıkarılabilecek örtük (açıkça söylenmeyen) iletilerden üçünü açıklayınız.',
    answer:
      'Örnek iletiler:\n1. Aile ve kuşaklar arasındaki bağ güçlüdür: Çınar, nesilleri bir arada tutan aile büyüklerini ve geçmişi temsil eder.\n2. Köklere (geleneklere, değerlere) bağlı olanlar zorluklar karşısında yıkılmaz: Fırtına ve zaman çınarı sökememiştir.\n3. Kayıplar yaşansa da öz korunur: Yaprağını dökmesi küçük kayıplara, dalını vermemesi özünü korumaya işarettir.\n4. Büyükler, gençlere sessizce yol gösterir ve onları korur: Torunların çınarın altında koşması ve çınarın onları dinlemesi bunu anlatır.\n(Herhangi üçü kabul edilir.)',
    rubric: [
      ['Birinci örtük iletiyi dizelerle ilişkilendirerek açıkladım.', 5],
      ['İkinci örtük iletiyi dizelerle ilişkilendirerek açıkladım.', 5],
      ['Üçüncü örtük iletiyi dizelerle ilişkilendirerek açıkladım.', 5],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: ANLAM,
    context:
      'Sınav sonuçları açıklandığında Defne, arkadaşının kendisini tebrik etmediğini fark etti. Akşama kadar kimseyle konuşmadı; arkadaşının bu davranışına çok kırılmıştı. Ertesi gün arkadaşı yanına gelip özür dileyince yüzü güldü.',
    prompt:
      'a) Metinde geçen “kırılmak” sözcüğünün metindeki anlamını yazınız. b) “Kırılmak” sözcüğünü gerçek anlamıyla bir cümlede kullanınız. c) Sözcüğü metindekinden ve gerçek anlamından farklı bir anlamla başka bir cümlede kullanınız.',
    answer:
      'a) Metinde “gücenmek, üzülmek, incinmek” anlamında (mecaz anlam) kullanılmıştır.\nb) Örnek: Top cama çarpınca cam kırıldı. (parçalara ayrılmak)\nc) Örnek: Kışın soğuklar kırıldı, havalar ısınmaya başladı. (şiddeti azalmak) / Maratoncu, Türkiye rekorunu kırdı. (aşmak, geçmek — “kırmak” biçiminde) / Mağazada fiyatlar kırıldı. (indirim yapılmak)',
    rubric: [
      ['a) Sözcüğün metindeki anlamını (gücenmek) yazdım.', 5],
      ['b) Sözcüğü gerçek anlamıyla bir cümlede kullandım.', 5],
      ['c) Sözcüğü farklı bir anlamla bir cümlede kullandım.', 5],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: ANLAM,
    context:
      'METİN 1: Arılar, bitkilerin tozlaşmasında önemli rol oynar. Bir arı kolonisinde kraliçe arı, işçi arılar ve erkek arılar bulunur. İşçi arılar bir günde yüzlerce çiçeği ziyaret ederek nektar toplar. Araştırmalara göre tarım ürünlerinin önemli bir bölümü arıların tozlaşmasına bağlıdır.\nMETİN 2: Küçük arı, kovanın kapısında durup gökyüzüne baktı. “Bugün en uzaktaki kiraz ağacına gideceğim,” dedi kendi kendine. Kanatları yorulsa da vazgeçmedi. Akşam kovana döndüğünde taşıdığı bir damla bal, bütün kovanı gülümsetti.',
    prompt:
      'a) Bu metinlerden hangisinin öğretici (bilgilendirici) metin olduğunu gerekçesiyle yazınız. (7 puan)\nb) Metinleri amaç, dilin kullanımı, gerçeklik-kurgu ve anlatım biçimi ölçütlerine göre karşılaştırınız. (8 puan)',
    answer:
      'a) Metin 1 öğretici metindir: Amacı okura bilgi vermektir; nesnel ve açık bir dil kullanılmıştır, bilgiler kanıtlanabilir (araştırmalara dayanır).\nb) Amaç: Metin 1 bilgi verir; Metin 2 okurda duygu uyandırır, estetik zevk verir.\nDilin kullanımı: Metin 1’de dil göndergesel (bilgi aktarma) işlevde, terimler ve gerçek anlamlar kullanılmıştır; Metin 2’de dil şiirsel/sanatsal işlevde, kişileştirme ve mecazlar vardır.\nGerçeklik-kurgu: Metin 1 gerçeğe dayanır; Metin 2 kurgusaldır (konuşan arı).\nAnlatım biçimi: Metin 1’de açıklayıcı anlatım; Metin 2’de öyküleyici anlatım ve diyalog kullanılmıştır.',
    rubric: [
      ['a) Metin 1’in öğretici olduğunu belirttim.', 3],
      ['a) Gerekçesini (bilgi verme amacı, nesnel dil) yazdım.', 4],
      ['b) Amaç ölçütüne göre karşılaştırdım.', 2],
      ['b) Dilin kullanımı ölçütüne göre karşılaştırdım.', 2],
      ['b) Gerçeklik-kurgu ölçütüne göre karşılaştırdım.', 2],
      ['b) Anlatım biçimi ölçütüne göre karşılaştırdım.', 2],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: ANLAM,
    context:
      'SAATÇİ\nÇarşının en dar sokağında, tabelası solmuş küçük bir dükkân vardı. İçeride, beyaz saçları omzuna düşmüş, gözlüğü burnunun ucunda ihtiyar bir saatçi çalışırdı. Parmakları zamanla kalınlaşmış, nasır tutmuştu ama en küçük vidayı bile titremeden yerine takardı.\nBen her gün okul dönüşü camın önünde durup onu seyrederdim. Bir gün içeri girip “Bu kadar eski saatleri neden tamir ediyorsunuz? Yenisi daha ucuz,” dedim. Güldü, elindeki dedesinden kalma cep saatini kulağıma tuttu: “Dinle. Bu saat kırk yıldır duruyordu. Her parçasını sabırla yerine koydum; şimdi yeniden atıyor. Bazı şeyler atılmaz oğlum, onarılır.”\nO günden sonra camın önünde daha uzun durur oldum.',
    prompt:
      'a) Anlatıcının saatçiyi seyretmekten hoşlanmasının nedeni ne olabilir? (5 puan)\nb) Saatçinin fiziksel görünümü onun yaşamıyla ilgili neleri yansıtır? (5 puan)\nc) Hikâyede saatçinin kırk yıllık saati yeniden çalıştırması hangi düşünceyi temsil eder? (5 puan)',
    answer:
      'a) Saatçinin ustalığına ve sabrına hayranlık duyar: Kalın, nasırlı parmaklarına rağmen en küçük vidayı titremeden takması anlatıcıyı etkiler.\nb) Beyaz saçlar ve gözlük, yaşlılığı ve yıllarca titiz, göz yoran bir işte çalıştığını; nasırlı parmaklar ise uzun yıllar boyunca emek verdiğini ve el işçiliğini yansıtır.\nc) Eski ve değerli olanın atılmak yerine sabırla onarılması gerektiği düşüncesini; geçmişe, emeğe ve bağlara (aile yadigârı) verilen değeri temsil eder.',
    rubric: [
      ['a) Hayranlığın nedenini metne dayanarak açıkladım.', 5],
      ['b) Fiziksel görünümün yaşamla ilişkisini açıkladım.', 5],
      ['c) Saatin temsil ettiği düşünceyi açıkladım.', 5],
    ],
  },
  {
    outcome: 'TDE4.3',
    topic: ANLAM,
    context:
      'Yönerge: Değişen iletişim araçlarını ve eskiden mektup yazma geleneğini düşünerek “Bir mektubun yolculuğu” başlığıyla bir paragraf yazınız.\na) Yazınız 50–100 kelime arasında olmalıdır.\nb) Yazım ve noktalama kurallarına uyulmalıdır.\nc) “mektup, pul, bekleyiş, özlem, zarf, ekran, hız” anahtar kelimeleri kullanılmalıdır.\nç) En az bir deyim veya mecaz anlamlı söz kullanılmalıdır.',
    prompt: 'Yönergeye uygun olarak “Bir mektubun yolculuğu” başlıklı paragrafınızı yazınız.',
    answer:
      'Örnek paragraf: Eskiden bir mektup, zarfın içinde günlerce yol alırdı. Üzerine yapıştırılan pul, onun yol biletiydi. Alıcı, postacının yolunu gözlerdi; bu bekleyiş, özlemi daha da büyütürdü. Mektubu açan el titrer, satırlar defalarca okunurdu. Bugün ise mesajlar bir ekrandan ötekine göz açıp kapayıncaya kadar ulaşıyor. Hız hayatımızı kolaylaştırdı ama beklemenin tadını da elimizden aldı. Belki de en değerli sözler, yolculuğu uzun olanlardır.',
    rubric: [
      ['İçerik: Başlığa uygun bir ana düşünce belirleyip destekledim.', 7],
      ['Düşünceyi geliştirme yollarından (karşılaştırma, örnekleme vb.) yararlandım.', 5],
      ['Yedi anahtar kelimenin hepsini anlamlı biçimde kullandım.', 4],
      ['En az bir deyim veya mecaz anlamlı söz kullandım.', 3],
      ['Yazım ve noktalama kurallarına uydum; kelime sınırına dikkat ettim.', 6],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'TDE2.2',
    topic: SOZ,
    context:
      'DENİZ\nDalgalar kıyıya koşar, çocuklar gibi,\nKumda bıraktıkları izleri siler sabır. (altı çizili dize)\nMartılar beyaz mektuplardır gökyüzünde,\nBin yıldır aynı türküyü söyler deniz.',
    prompt:
      'Şiirdeki altı çizili dizede ve “Martılar beyaz mektuplardır gökyüzünde” dizesinde yer alan edebî sanatları bulunuz. Bu sanatların dizelere kattığı anlam zenginliğini açıklayınız.',
    answer:
      'Altı çizili dize “Kumda bıraktıkları izleri siler sabır.”: Soyut bir kavram olan “sabır”a insana ait “silme” eylemi yüklenmiştir; kişileştirme (teşhis) vardır. Zamanın ve sabrın her şeyi yavaş yavaş silip götürdüğü etkileyici biçimde anlatılır.\n“Martılar beyaz mektuplardır gökyüzünde” dizesinde martılar, benzetme edatı kullanılmadan “beyaz mektuplar”a benzetilmiştir (teşbih-i beliğ / güçlü benzetme). Martıların gökyüzünde uçuşu, uzaklardan haber getiren mektuplar gibi, özlem ve umut duygusuyla anlatılır. (İlk dizedeki “çocuklar gibi” teşbihi ve son dizedeki “türkü söyleyen deniz” kişileştirmesi de kabul edilir.)',
    rubric: [
      ['Altı çizili dizedeki kişileştirmeyi buldum.', 4],
      ['Bu sanatın dizeye kattığı anlamı açıkladım.', 4],
      ['İkinci dizedeki benzetmeyi buldum.', 3],
      ['Bu sanatın dizeye kattığı anlamı açıkladım.', 4],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: SOZ,
    context:
      'Köy yolunda bir çeşme, taşı yosun tutmuş,\nAkar durur, ne gelen sorar ne giden.\nSusuzluğu bilen, kıymetini bilir;\nBir tas su uzatır, yorgun her yolcuya.\nKimi içer geçer, kimi bir dua bırakır,\nÇeşme hep aynı sesle çağırır insanı.',
    prompt: 'Bu dizelerden çıkarılabilecek örtük (açıkça söylenmeyen) iletilerden üçünü açıklayınız.',
    answer:
      'Örnek iletiler:\n1. İyilik karşılık beklemeden yapılmalıdır: Çeşme kimin geldiğine bakmadan herkese su verir.\n2. Bir şeyin değerini, onun yokluğunu yaşayan bilir: “Susuzluğu bilen, kıymetini bilir.”\n3. İnsanlar iyiliğe farklı karşılık verir; bazıları teşekkür eder (dua), bazıları fark etmeden geçer.\n4. Gerçek iyilik süreklidir ve değişmez: Çeşme yıllardır (yosun tutmuş taş) aynı sesle akmaya devam eder.\n(Herhangi üçü kabul edilir.)',
    rubric: [
      ['Birinci örtük iletiyi dizelerle ilişkilendirerek açıkladım.', 5],
      ['İkinci örtük iletiyi dizelerle ilişkilendirerek açıkladım.', 5],
      ['Üçüncü örtük iletiyi dizelerle ilişkilendirerek açıkladım.', 5],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: ANLAM,
    context:
      'Yeni taşındıkları mahallede Kaan’ın ilk günleri zor geçti. Kimseyi tanımıyordu. Bir akşam komşuları kapıyı çalıp sıcak bir tencere yemek getirince Kaan’ın annesinin içi ısındı. O günden sonra iki aile sık sık bir araya gelmeye başladı.',
    prompt:
      'a) Metinde geçen “içi ısınmak” deyiminin metindeki anlamını yazınız. b) “Isınmak” sözcüğünü gerçek anlamıyla bir cümlede kullanınız. c) “Isınmak” sözcüğünü metindekinden ve gerçek anlamından farklı bir anlamla başka bir cümlede kullanınız.',
    answer:
      'a) “Birine karşı sevgi, yakınlık duymaya başlamak; içinde sıcak, hoş bir duygu oluşmak” anlamındadır.\nb) Örnek: Sobanın yanında oturunca ellerim ısındı. (sıcaklığı artmak)\nc) Örnek: Sporcular maçtan önce on dakika ısındı. (hareketlerle vücudu çalışmaya hazırlamak) / Seçim yaklaşınca tartışmalar ısındı. (hareketlenmek, canlanmak)',
    rubric: [
      ['a) Deyimin metindeki anlamını yazdım.', 5],
      ['b) Sözcüğü gerçek anlamıyla bir cümlede kullandım.', 5],
      ['c) Sözcüğü farklı bir anlamla bir cümlede kullandım.', 5],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: ANLAM,
    context:
      'METİN 1: Bazı türleri bir günde 30 santimetreden fazla uzayabilen bambu, dünyanın en hızlı büyüyen bitkilerinden biridir. Ancak bazı bambu türleri ekildikten sonra ilk yıllarda toprak üstünde yavaş büyür; bu sürede toprak altında güçlü bir kök sistemi geliştirir. Kökler yeterince geliştikten sonra çıkan yeni sürgünler birkaç hafta içinde metrelerce boy atabilir.\nMETİN 2: Dedem bahçeye bir bambu dikti. Her sabah toprağa bakıp “Neden büyümüyor?” diye sordum. Dedem gülümsedi: “Sabret. O şimdi görmediğin yerde, derinde büyüyor.” Yıllar sonra, sınavdan önce çalıştığım uzun gecelerde dedemin sözünü hatırladım.',
    prompt:
      'a) Bu metinlerden hangisinin öğretici (bilgilendirici) metin olduğunu gerekçesiyle yazınız. (7 puan)\nb) Metinleri amaç, dilin kullanımı, gerçeklik-kurgu ve ileti ölçütlerine göre karşılaştırınız. (8 puan)',
    answer:
      'a) Metin 1 öğretici metindir: Bambunun büyümesiyle ilgili bilgi verir; nesnel, açık bir dil kullanır; bilgiler gözlem ve araştırmayla doğrulanabilir.\nb) Amaç: Metin 1 bilgi vermeyi, Metin 2 bir yaşantı üzerinden duygu ve düşünce aktarmayı amaçlar.\nDilin kullanımı: Metin 1’de dil göndergesel işlevde, gerçek anlamlı sözcükler; Metin 2’de dil sanatsal işlevde, mecaz anlam (“derinde büyümek”) ve diyalog vardır.\nGerçeklik-kurgu: Metin 1 bilimsel gerçeğe dayanır; Metin 2 yazarın kurduğu (kurgusal) bir anlatıdır.\nİleti: Metin 1’in iletisi bilgi düzeyindedir (bambunun önce kök geliştirmesi); Metin 2 sabrın ve görünmeyen emeğin değerini örtük biçimde anlatır.',
    rubric: [
      ['a) Metin 1’in öğretici olduğunu belirttim.', 3],
      ['a) Gerekçesini (bilgi verme amacı, nesnel dil) yazdım.', 4],
      ['b) Amaç ölçütüne göre karşılaştırdım.', 2],
      ['b) Dilin kullanımı ölçütüne göre karşılaştırdım.', 2],
      ['b) Gerçeklik-kurgu ölçütüne göre karşılaştırdım.', 2],
      ['b) İleti ölçütüne göre karşılaştırdım.', 2],
    ],
  },
  {
    outcome: 'TDE2.2',
    topic: ANLAM,
    context:
      'SİMİTÇİ\nHer sabah yedide okulun köşesinde bekleyen simitçinin tezgâhı, boyası dökülmüş tahta bir kasaydı. Sırtı hafifçe kamburlaşmış, elleri soğuktan kızarmıştı ama yüzünden gülümseme hiç eksik olmazdı. Parası yetmeyen öğrencilere “Yarın getirirsin,” der, simidi yine de uzatırdı.\nBir kış sabahı köşede yoktu. Bütün gün o köşeye baktık. Ertesi gün sınıfça topladığımız parayla ona sıcak bir eldiven aldık. Simitçi eldiveni takarken gözleri doldu: “Siz benim simidimi değil, gönlümü doyurdunuz,” dedi.',
    prompt:
      'a) Öğrencilerin simitçiye eldiven almasının nedeni ne olabilir? (5 puan)\nb) Simitçinin fiziksel görünümü onun yaşamıyla ilgili neleri yansıtır? (5 puan)\nc) “Siz benim simidimi değil, gönlümü doyurdunuz.” sözü hangi duyguyu ve düşünceyi temsil eder? (5 puan)',
    answer:
      'a) Simitçinin onlara gösterdiği iyiliğe (parası olmayana simit vermesi) karşılık vermek, ona duydukları sevgiyi ve onu özlediklerini göstermek ve soğukta çalışan ellerini korumak isterler.\nb) Kamburlaşmış sırt, yıllarca ağır ve yorucu çalıştığını; soğuktan kızarmış eller, her mevsim dışarıda, zor koşullarda çalıştığını; eksik olmayan gülümseme ise zorluklara rağmen iyimser ve sevecen biri olduğunu yansıtır.\nc) Simitçi, maddi bir karşılıktan çok sevgi ve değer görmenin insanı mutlu ettiğini anlatır. Vefa duygusunu ve iyiliğin iyilikle karşılık bulduğu düşüncesini temsil eder.',
    rubric: [
      ['a) Öğrencilerin davranışının nedenini metne dayanarak açıkladım.', 5],
      ['b) Fiziksel görünümün yaşamla ilişkisini açıkladım.', 5],
      ['c) Sözün temsil ettiği duygu ve düşünceyi açıkladım.', 5],
    ],
  },
  {
    outcome: 'TDE4.3',
    topic: ANLAM,
    context:
      'Yönerge: Teknolojinin değiştirdiği oyun alışkanlıklarını ve sokak oyunları geleneğini düşünerek “Sokakta kalan oyunlar” başlığıyla bir paragraf yazınız.\na) Yazınız 50–100 kelime arasında olmalıdır.\nb) Yazım ve noktalama kurallarına uyulmalıdır.\nc) “sokak, akşam, top, ekran, arkadaşlık, kahkaha, zaman” anahtar kelimeleri kullanılmalıdır.\nç) En az bir deyim veya mecaz anlamlı söz kullanılmalıdır.',
    prompt: 'Yönergeye uygun olarak “Sokakta kalan oyunlar” başlıklı paragrafınızı yazınız.',
    answer:
      'Örnek paragraf: Annemlerin çocukluğunda sokak, bütün mahallenin oyun alanıydı. Akşam ezanı okunana kadar top peşinde koşulur, saklambaçta kahkahalar birbirine karışırdı. Oyun, arkadaşlık bağlarını da güçlendirirdi; kavga eden çocuklar ertesi gün yine aynı takımda olurdu. Bugün ise oyunlarımız bir ekranın içine sığdı. Saatlerce aynı odada oturup birbirimize göz ucuyla bakıyoruz. Zaman değişti, oyunlar da değişti; ama belki de sokağa çıkmak, yeniden gerçek arkadaşlıklar kurmanın ilk adımıdır.',
    rubric: [
      ['İçerik: Başlığa uygun bir ana düşünce belirleyip destekledim.', 7],
      ['Düşünceyi geliştirme yollarından (karşılaştırma, örnekleme vb.) yararlandım.', 5],
      ['Yedi anahtar kelimenin hepsini anlamlı biçimde kullandım.', 4],
      ['En az bir deyim veya mecaz anlamlı söz kullandım.', 3],
      ['Yazım ve noktalama kurallarına uydum; kelime sınırına dikkat ettim.', 6],
    ],
  },
];

export const TERM9_LITERATURE: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
