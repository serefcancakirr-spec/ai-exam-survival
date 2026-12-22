// Stage 33A: grade 8 Fen Bilimleri open-ended "yazılı" questions, 3 per unit (2018 program, F.8.x outcomes;
// no mathematical formulas where the program says "matematiksel bağıntılara girilmez"). Written for the app.
import type { OpenSeed } from './exam-prep-grade8';

export const SCIENCE_OPEN: OpenSeed[] = [
  // Mevsimler ve İklim (F.8.1)
  {
    topic: 'Mevsimler ve İklim',
    context: 'Ankara’da yaşayan Deniz, okul bahçesindeki bayrak direğinin öğle vakti oluşan gölgesini yıl içinde iki kez ölçmüştür. 21 Haziran’da ölçtüğü gölgenin, 21 Aralık’ta ölçtüğü gölgeden çok daha kısa olduğunu görmüştür.',
    prompt: 'Bu farkın nedenini Dünya’nın dönme ekseninin eğikliği ve güneş ışınlarının geliş açısı ile açıklayınız.',
    answer: 'Dünya’nın dönme ekseni eğik olduğu ve Dünya Güneş’in etrafında dolandığı için güneş ışınlarının bir yere geliş açısı yıl içinde değişir.\n21 Haziran’da Kuzey Yarım Küre’deki Ankara güneş ışınlarını daha dik açıyla alır; bu yüzden gölge kısa olur.\n21 Aralık’ta ışınlar daha eğik açıyla gelir; bu yüzden gölge uzun olur.',
    rubric: [
      ['Eksen eğikliği (ve dolanma) yüzünden ışınların geliş açısının yıl içinde değiştiğini yazdım.', 5],
      ['21 Haziran’da ışınların daha dik geldiğini ve gölgenin kısa olduğunu yazdım.', 5],
      ['21 Aralık’ta ışınların daha eğik geldiğini ve gölgenin uzun olduğunu yazdım.', 5],
    ],
  },
  {
    topic: 'Mevsimler ve İklim',
    context: 'I. “Yarın İzmir’de öğleden sonra sağanak yağış bekleniyor.”\nII. “Akdeniz kıyılarında yazlar sıcak ve kurak, kışlar ılık ve yağışlı geçer.”',
    prompt: 'Bu ifadelerden hangisi hava olayını, hangisi iklimi anlatır? Gerekçesiyle yazınız. İklimi inceleyen bilim insanlarına ne ad verilir?',
    answer: 'I. hava olayıdır: kısa bir süre içinde, dar bir bölgedeki atmosfer durumunu anlatır.\nII. iklimdir: geniş bir bölgede uzun yıllar boyunca gözlenen ortalama hava koşullarını anlatır.\nİklimi inceleyen bilim insanlarına iklim bilimci (klimatolog) denir.',
    rubric: [
      ['I. ifadenin hava olayı, II. ifadenin iklim olduğunu yazdım.', 4],
      ['Süre ve alan farkını (kısa süre–dar alan / uzun yıllar–geniş alan) gerekçe olarak yazdım.', 4],
      ['İklim bilimci (klimatolog) adını yazdım.', 2],
    ],
  },
  {
    topic: 'Mevsimler ve İklim',
    context: 'Türkiye’de yaşayan Ali, Avustralya’daki kuzeni Mia ile 21 Aralık’ta görüntülü konuşuyor. Ali kalın montla otururken Mia’nın şort giydiğini görüyor.',
    prompt: '21 Aralık’ta Kuzey ve Güney Yarım Küre’de hangi mevsimler başlar? Her iki yarım kürede en uzun gece mi, en uzun gündüz mü yaşanır?',
    answer: 'Kuzey Yarım Küre’de (Türkiye) kış başlar ve yılın en uzun gecesi yaşanır.\nGüney Yarım Küre’de (Avustralya) yaz başlar ve yılın en uzun gündüzü yaşanır.',
    rubric: [
      ['Kuzey Yarım Küre için kış mevsimini ve en uzun geceyi yazdım.', 5],
      ['Güney Yarım Küre için yaz mevsimini ve en uzun gündüzü yazdım.', 5],
    ],
  },

  // DNA ve Genetik Kod (F.8.2)
  {
    topic: 'DNA ve Genetik Kod',
    context: 'Kavramlar: gen, kromozom, nükleotid, DNA',
    prompt: 'Bu kavramları yapı bakımından küçükten büyüğe doğru sıralayınız. Gen kavramını açıklayınız.',
    answer: 'Nükleotid → gen → DNA → kromozom\nGen, DNA üzerinde bir özelliğin ortaya çıkmasını sağlayan bilgiyi taşıyan bölümdür.',
    rubric: [
      ['Sıralamayı nükleotid, gen, DNA, kromozom olarak yazdım.', 6],
      ['Geni, DNA’nın bir özelliği belirleyen bölümü olarak açıkladım.', 4],
    ],
  },
  {
    topic: 'DNA ve Genetik Kod',
    context: 'Bezelyelerde sarı tohum rengi geni (S), yeşil tohum rengi genine (s) baskındır. Melez sarı tohumlu iki bezelye çaprazlanıyor.',
    prompt: 'Çaprazlamayı gösteriniz. Oluşabilecek genotipleri yazınız ve oluşacak bir bezelyenin yeşil tohumlu olma olasılığını bulunuz.',
    answer: 'Ss × Ss\nOluşabilecek genotipler: SS, Ss, Ss, ss (SS, Ss ve ss).\nYeşil tohumlu bezelye yalnızca ss genotipinde görülür: olasılık 1/4.',
    rubric: [
      ['Melez bireyleri Ss × Ss olarak gösterdim.', 5],
      ['Genotipleri SS, Ss, Ss, ss olarak buldum.', 5],
      ['Yeşil tohumlu olma olasılığını 1/4 buldum.', 5],
    ],
  },
  {
    topic: 'DNA ve Genetik Kod',
    context: 'Aynı genetik yapıya sahip iki ortanca bitkisinden asidik toprakta yetişen mavi, bazik toprakta yetişen pembe çiçek açmıştır.',
    prompt: 'Bu değişim mutasyon mu, modifikasyon mu? Gerekçesini yazınız. Bu özellik yavru bitkilere aktarılır mı?',
    answer: 'Bu bir modifikasyondur: değişimin nedeni çevre koşulları (toprağın asitliği/bazlığı) olup bitkilerin genleri değişmemiştir.\nModifikasyonlar kalıtsal değildir; bu renk farkı yavru bitkilere aktarılmaz.',
    rubric: [
      ['Değişimin modifikasyon olduğunu yazdım.', 4],
      ['Genlerin değişmediğini, nedenin çevre olduğunu yazdım.', 3],
      ['Yavrulara aktarılmadığını yazdım.', 3],
    ],
  },

  // Basınç (F.8.3)
  {
    topic: 'Basınç',
    context: 'Ayşe karda normal ayakkabıyla yürürken ayakları kara gömülmekte, kayak takınca gömülmemektedir.',
    prompt: 'Bu durumu katı basıncını etkileyen değişkenlerle açıklayınız.',
    answer: 'Ayşe’nin ağırlığı (kara uyguladığı kuvvet) iki durumda da aynıdır.\nKayak takınca yüzey alanı büyür.\nAynı kuvvet daha büyük yüzeye dağıldığı için kara uygulanan basınç azalır, bu yüzden gömülmez.',
    rubric: [
      ['Ağırlığın (kuvvetin) değişmediğini yazdım.', 3],
      ['Kayakla yüzey alanının büyüdüğünü yazdım.', 3],
      ['Yüzey alanı büyüyünce basıncın azaldığını yazdım.', 4],
    ],
  },
  {
    topic: 'Basınç',
    context: 'Baraj duvarları, suyun yüzeyine yakın kısımda ince, tabana doğru giderek kalın yapılır.',
    prompt: 'Baraj duvarlarının bu şekilde yapılmasının nedenini sıvı basıncını etkileyen değişkenle açıklayınız.',
    answer: 'Sıvı basıncı derinlik arttıkça artar.\nBarajın tabanına yakın kısımlarda su daha derin olduğu için duvara uygulanan basınç daha büyüktür; duvarın bu basınca dayanabilmesi için alt kısımlar daha kalın yapılır.',
    rubric: [
      ['Sıvı basıncının derinlik arttıkça arttığını yazdım.', 5],
      ['Alt kısımda basınç büyük olduğu için duvarın kalın yapıldığını yazdım.', 5],
    ],
  },
  {
    topic: 'Basınç',
    context: 'Oto tamircisindeki hidrolik kaldıraçta, dar pistona küçük bir kuvvet uygulanarak geniş pistonun üzerindeki otomobil kaldırılmaktadır.',
    prompt: 'Bu düzenek hangi ilkeye göre çalışır? Bu ilkeyi açıklayınız.',
    answer: 'Pascal ilkesine göre çalışır.\nKapalı bir kaptaki sıvıya uygulanan basınç, sıvı tarafından her yöne aynen iletilir.\nAynı basınç geniş pistonun büyük yüzeyine etki ettiği için orada daha büyük bir kuvvet oluşur ve otomobil kaldırılır.',
    rubric: [
      ['Pascal ilkesinin adını yazdım.', 4],
      ['Basıncın sıvı tarafından her yöne aynen iletildiğini yazdım.', 3],
      ['Geniş pistonda büyük kuvvet oluştuğunu yazdım.', 3],
    ],
  },

  // Madde ve Endüstri (F.8.4)
  {
    topic: 'Madde ve Endüstri',
    context: 'I. Buzun erimesi\nII. Demirin paslanması\nIII. Kâğıdın yırtılması\nIV. Sütün mayalanarak yoğurda dönüşmesi',
    prompt: 'Bu olayları fiziksel değişim ve kimyasal değişim olarak sınıflandırınız. İki değişim türü arasındaki temel farkı yazınız.',
    answer: 'Fiziksel değişim: I ve III. Kimyasal değişim: II ve IV.\nFiziksel değişimde maddenin yalnızca dış görünüşü ya da hâli değişir. Kimyasal değişimde maddenin kimliği değişir, yeni maddeler oluşur.',
    rubric: [
      ['I ve III’ü fiziksel değişim olarak yazdım.', 4],
      ['II ve IV’ü kimyasal değişim olarak yazdım.', 4],
      ['Kimyasal değişimde yeni madde oluştuğunu (kimliğin değiştiğini) yazdım.', 2],
    ],
  },
  {
    topic: 'Madde ve Endüstri',
    context: 'Bazı maddelerin pH değerleri:\nLimon suyu: 2 · Saf su: 7 · Sabunlu su: 10 · Çamaşır suyu: 12',
    prompt: 'Bu maddeleri asit, baz ve nötr olarak sınıflandırınız. En kuvvetli baz hangisidir? Mavi turnusol kâğıdı limon suyuna batırılırsa ne gözlenir?',
    answer: 'Asit: limon suyu (pH 7’den küçük). Nötr: saf su (pH 7). Baz: sabunlu su ve çamaşır suyu (pH 7’den büyük).\npH değeri en büyük olan çamaşır suyu en kuvvetli bazdır.\nLimon suyu asit olduğu için mavi turnusol kâğıdı kırmızıya döner.',
    rubric: [
      ['Maddeleri asit, nötr ve baz olarak doğru sınıflandırdım.', 4],
      ['En kuvvetli bazı çamaşır suyu olarak yazdım.', 3],
      ['Mavi turnusolün kırmızıya döneceğini yazdım.', 3],
    ],
  },
  {
    topic: 'Madde ve Endüstri',
    context: 'Bir öğrenci, eşit kütlede su ve zeytinyağını aynı ısıtıcılarla aynı süre ısıtmıştır. Zeytinyağının sıcaklığının sudan daha fazla arttığını gözlemlemiştir.',
    prompt: 'Sıcaklık artışlarının farklı olmasının nedeni nedir? Bu deneyde bağımsız değişkeni ve kontrol edilen iki değişkeni yazınız.',
    answer: 'Maddelerin cinsi (öz ısıları) farklı olduğu için aynı ısıyı alınca sıcaklıkları farklı artar.\nBağımsız değişken: maddenin cinsi.\nKontrol edilen değişkenler: kütle, ısıtıcı, ısıtma süresi (ve başlangıç sıcaklığı).',
    rubric: [
      ['Nedenin maddenin cinsi (öz ısısı) olduğunu yazdım.', 4],
      ['Bağımsız değişkeni maddenin cinsi olarak yazdım.', 3],
      ['Kontrol edilen iki değişkeni (kütle, ısıtıcı, süre…) yazdım.', 3],
    ],
  },

  // Basit Makineler (F.8.5)
  {
    topic: 'Basit Makineler',
    context: '',
    prompt: 'Sabit makara ile hareketli makarayı kuvvetten kazanç ve kuvvetin yönünü değiştirme bakımından karşılaştırınız.',
    answer: 'Sabit makara kuvvetten kazanç sağlamaz, yalnızca kuvvetin yönünü değiştirir (ipi aşağı çekerek yükü yukarı kaldırırız).\nHareketli makara kuvvetten kazanç sağlar ama kuvvetin yönünü değiştirmez.',
    rubric: [
      ['Sabit makaranın kuvvetten kazanç sağlamadığını, yönü değiştirdiğini yazdım.', 5],
      ['Hareketli makaranın kuvvetten kazanç sağladığını, yönü değiştirmediğini yazdım.', 5],
    ],
  },
  {
    topic: 'Basit Makineler',
    context: 'Taşımacılar ağır bir dolabı kamyona çıkarmak için kasaya dayalı bir rampa (eğik düzlem) kullanmaktadır.',
    prompt: 'Kasanın yüksekliği aynı kalmak şartıyla rampa daha uzun yapılırsa dolabı itmek için gereken kuvvet ve alınan yol nasıl değişir? Bu durumda işten kazanç olur mu?',
    answer: 'Rampa uzadıkça gereken kuvvet azalır, alınan yol artar.\nBasit makinelerde kuvvetten kazanç yoldan kayıpla sağlanır; işten kazanç olmaz.',
    rubric: [
      ['Kuvvetin azaldığını yazdım.', 4],
      ['Alınan yolun arttığını yazdım.', 3],
      ['İşten kazanç olmadığını yazdım.', 3],
    ],
  },
  {
    topic: 'Basit Makineler',
    context: 'Mert, bir taşı demir bir çubuk ve çubuğun altına koyduğu küçük bir taş (destek) yardımıyla kaldırmaya çalışıyor.',
    prompt: 'Destek noktasını kaldırılacak taşa yaklaştırırsa uygulaması gereken kuvvet nasıl değişir? Günlük hayattan iki kaldıraç örneği veriniz.',
    answer: 'Destek noktası yüke yaklaştıkça kuvvet kolu uzar, yük kolu kısalır; uygulanması gereken kuvvet azalır.\nÖrnekler: tahterevalli, makas, kerpeten, el arabası, gazoz açacağı, kürek.',
    rubric: [
      ['Kuvvetin azalacağını yazdım.', 5],
      ['İki doğru kaldıraç örneği verdim.', 5],
    ],
  },

  // Enerji Dönüşümleri ve Çevre Bilimi (F.8.6)
  {
    topic: 'Enerji Dönüşümleri ve Çevre Bilimi',
    context: 'Bir besin zinciri: ot → çekirge → kurbağa → yılan → kartal',
    prompt: 'Bu zincirdeki üreticiyi ve birincil tüketiciyi yazınız. Zincirde ilerledikçe aktarılan enerji miktarı ve zararlı maddelerin birikimi nasıl değişir?',
    answer: 'Üretici: ot. Birincil tüketici: çekirge.\nÜreticiden son tüketiciye doğru aktarılan enerji azalır.\nZararlı maddelerin birikimi (biyolojik birikim) artar; en fazla kartalda birikir.',
    rubric: [
      ['Üreticiyi ot, birincil tüketiciyi çekirge olarak yazdım.', 4],
      ['Enerjinin zincir boyunca azaldığını yazdım.', 3],
      ['Biyolojik birikimin arttığını, en çok kartalda olduğunu yazdım.', 3],
    ],
  },
  {
    topic: 'Enerji Dönüşümleri ve Çevre Bilimi',
    context: 'Bir öğrenci aynı türden iki su bitkisini eşit miktarda su bulunan iki kaba koyuyor. Kaplardan birini aydınlık, diğerini loş bir ortama yerleştiriyor ve bitkilerden çıkan gaz kabarcıklarını sayıyor.',
    prompt: 'Hangi kapta daha çok gaz kabarcığı çıkması beklenir? Bu kabarcıklar hangi gazdır? Fotosentez hızını etkileyen iki etken daha yazınız.',
    answer: 'Aydınlık ortamdaki kapta daha çok kabarcık çıkar; çünkü ışık şiddeti arttıkça fotosentez hızlanır.\nKabarcıklar fotosentezde üretilen oksijen gazıdır.\nDiğer etkenler: karbondioksit miktarı, sıcaklık, su miktarı, ışığın rengi.',
    rubric: [
      ['Aydınlık ortamda daha çok kabarcık çıkacağını yazdım.', 4],
      ['Gazın oksijen olduğunu yazdım.', 2],
      ['Fotosentez hızını etkileyen iki etken daha yazdım.', 4],
    ],
  },
  {
    topic: 'Enerji Dönüşümleri ve Çevre Bilimi',
    context: '',
    prompt: 'Fosil yakıt kullanımının artması küresel ısınmaya nasıl yol açar? Sera etkisi ile ilişkilendirerek açıklayınız. Küresel ısınmayı azaltmak için iki önlem yazınız.',
    answer: 'Fosil yakıtlar yakıldığında havadaki karbondioksit miktarı artar. Bu gaz Dünya’dan yansıyan ısının bir kısmını tutar (sera etkisi); sera etkisi güçlenince Dünya’nın ortalama sıcaklığı artar.\nÖnlemler: güneş ve rüzgâr gibi yenilenebilir enerji kaynaklarını kullanmak, toplu taşıma kullanmak, ağaçlandırma yapmak, enerji tasarrufu yapmak.',
    rubric: [
      ['Karbondioksitin arttığını ve sera etkisiyle ısının tutulduğunu açıkladım.', 6],
      ['Uygun iki önlem yazdım.', 4],
    ],
  },

  // Elektrik Yükleri ve Elektrik Enerjisi (F.8.7)
  {
    topic: 'Elektrik Yükleri ve Elektrik Enerjisi',
    context: 'Yünlü bir kumaşa sürtülen plastik bir tarak, masadaki küçük kâğıt parçalarını kendine çekmektedir.',
    prompt: 'Burada hangi elektriklenme türü görülmektedir? Tarağın yüklenmesi nasıl olmuştur?',
    answer: 'Sürtünme ile elektriklenme görülür.\nSürtünme sırasında cisimler arasında elektron (negatif yük) aktarılır; tarak elektron alarak negatif, kumaş elektron vererek pozitif yüklenir. Yüklü tarak kâğıt parçalarını çeker.',
    rubric: [
      ['Sürtünme ile elektriklenme olduğunu yazdım.', 4],
      ['Elektron (negatif yük) aktarıldığını yazdım.', 3],
      ['Tarak ve kumaşın zıt yüklerle yüklendiğini yazdım.', 3],
    ],
  },
  {
    topic: 'Elektrik Yükleri ve Elektrik Enerjisi',
    context: '',
    prompt: 'Nötr bir cisim yüksüz müdür? Açıklayınız. Topraklamanın can ve mal güvenliği için önemini bir örnekle yazınız.',
    answer: 'Hayır. Nötr cisimde pozitif ve negatif yük miktarları eşittir; cisim yüksüz değildir.\nTopraklama, cisimdeki fazla yükün toprağa aktarılmasıdır. Örneğin çamaşır makinesinin topraklı prize takılması elektrik çarpmasını önler; binalardaki paratoner yıldırımı toprağa iletir.',
    rubric: [
      ['Nötr cisimde pozitif ve negatif yüklerin eşit olduğunu yazdım.', 5],
      ['Topraklamayı açıklayıp güvenlikle ilgili bir örnek verdim.', 5],
    ],
  },
  {
    topic: 'Elektrik Yükleri ve Elektrik Enerjisi',
    context: 'Elektrikli süpürge, ütü, ampul ve bisiklet dinamosu',
    prompt: 'Elektrikli süpürge, ütü ve ampulde elektrik enerjisi en çok hangi enerji türlerine dönüşür? Bisiklet dinamosunda hangi enerji dönüşümü olur?',
    answer: 'Elektrikli süpürge: hareket enerjisi. Ütü: ısı enerjisi. Ampul: ışık (ve ısı) enerjisi.\nDinamoda hareket enerjisi elektrik enerjisine dönüşür.',
    rubric: [
      ['Süpürge için hareket enerjisini yazdım.', 2],
      ['Ütü için ısı enerjisini yazdım.', 2],
      ['Ampul için ışık enerjisini yazdım.', 2],
      ['Dinamoda hareket enerjisinin elektrik enerjisine dönüştüğünü yazdım.', 4],
    ],
  },
];
