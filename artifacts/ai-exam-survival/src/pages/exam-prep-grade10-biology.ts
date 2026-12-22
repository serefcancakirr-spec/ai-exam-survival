// Stage 33B-2: grade 10 Biyoloji open-ended "yazılı" questions, one per learning outcome (BİY.10.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const BIOLOGY10_OPEN: MaarifSeed[] = [
  {
    outcome: 'BİY.10.1.1',
    context: 'Kış uykusuna yatan bir ayı aylarca beslenmeden yaşayabiliyor, ancak uyandığında çok zayıflamış oluyor. Uyurken bile kalbi atıyor, nefes alıyor ve vücut sıcaklığını belirli bir düzeyde tutuyor.',
    prompt: 'a) Ayının uyurken enerjiyi hangi yaşamsal olaylar için kullandığını üç örnekle yazınız.\nb) Bu enerjinin nereden karşılandığını ve ayının neden zayıfladığını açıklayınız.',
    answer: 'a) Kalbin çalışması, solunum kaslarının çalışması, vücut sıcaklığının korunması, hücrelerin yenilenmesi, aktif taşıma.\nb) Önceden depoladığı yağların hücresel solunumla yıkılmasından karşılanır. Depolar harcandıkça vücut kütlesi azalır.',
    rubric: [
      ['a) Üç yaşamsal olay yazdım.', 6],
      ['b) Enerjinin depolanan besinlerden karşılandığını yazdım.', 5],
      ['b) Zayıflamanın nedenini açıkladım.', 4],
    ],
  },
  {
    outcome: 'BİY.10.1.2',
    context: 'Fotosentezin genel denklemi: 6CO₂ + 6H₂O + ışık enerjisi → C₆H₁₂O₆ + 6O₂ (klorofil, enzimler)',
    prompt: 'a) Fotosentezin gerçekleştiği organeli ve ışığı soğuran pigmenti yazınız.\nb) Işığa bağımlı ve ışıktan bağımsız tepkimelerde neler olduğunu kısaca açıklayınız.\nc) Açığa çıkan oksijenin hangi molekülden geldiğini yazınız.',
    answer: 'a) Kloroplast; klorofil.\nb) Işığa bağımlı tepkimeler (tilakoit zarlarda): ışık enerjisi soğurulur, su parçalanır, O₂ açığa çıkar, ATP ve NADPH üretilir. Işıktan bağımsız tepkimeler (stromada): ATP ve NADPH kullanılarak CO₂’den glikoz üretilir.\nc) Sudan (H₂O).',
    rubric: [
      ['a) Kloroplast ve klorofili yazdım.', 3],
      ['b) Işığa bağımlı tepkimeleri açıkladım.', 5],
      ['b) Işıktan bağımsız tepkimeleri açıkladım.', 4],
      ['c) Oksijenin sudan geldiğini yazdım.', 3],
    ],
  },
  {
    outcome: 'BİY.10.1.3',
    context: 'Bir öğrenci su bitkisi (elodea) bulunan iki deney tüpü hazırlıyor. A tüpünü lambanın 10 cm, B tüpünü 50 cm uzağına koyuyor ve 5 dakikada çıkan gaz kabarcıklarını sayıyor. A’da 42, B’de 9 kabarcık sayılıyor.',
    prompt: 'a) Deneyin bağımsız ve bağımlı değişkenlerini yazınız.\nb) Sonuçlardan bir yargı çıkarınız.\nc) Kabarcıklardaki gazın oksijen olduğunu nasıl kanıtlayabileceğinizi yazınız.',
    answer: 'a) Bağımsız değişken: ışık kaynağına uzaklık (ışık şiddeti). Bağımlı değişken: kabarcık (O₂) sayısı.\nb) Işık şiddeti arttıkça fotosentez hızı artar.\nc) Gaz bir tüpte toplanır; içine közü (alevi sönmüş ama kızgın) kibrit çöpü sokulunca alevlenirse gaz oksijendir.',
    rubric: [
      ['a) Değişkenleri doğru yazdım.', 5],
      ['b) Işık şiddeti-fotosentez hızı yargısını yazdım.', 5],
      ['c) Oksijeni kanıtlama yolunu yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.1.4',
    context: 'Derin okyanus tabanındaki sıcak su bacalarının çevresinde güneş ışığı hiç ulaşmadığı hâlde yoğun bir canlı topluluğu yaşamaktadır. Bu topluluğun temelinde bazı bakteriler vardır.',
    prompt: 'a) Bu bakterilerin besin üretme yolunu adlandırıp açıklayınız.\nb) Bu yolu fotosentezle bir benzerlik ve bir farklılık yönünden karşılaştırınız.',
    answer: 'a) Kemosentez: Bakteriler hidrojen sülfür, amonyak, demir gibi inorganik maddeleri yükseltgeyerek açığa çıkan kimyasal enerjiyle CO₂’den organik besin üretir.\nb) Benzerlik: İkisinde de inorganik maddelerden (CO₂) organik besin üretilir, canlı üreticidir. Farklılık: Fotosentezde ışık enerjisi, kemosentezde kimyasal enerji kullanılır; kemosentezde klorofil yoktur.',
    rubric: [
      ['a) Kemosentezi adlandırıp açıkladım.', 5],
      ['b) Bir benzerlik yazdım.', 5],
      ['b) Bir farklılık yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.1.5',
    context: 'Amip, hidra, solucan, kuş ve insan farklı sindirim yollarına sahiptir.',
    prompt: 'a) Hücre içi ve hücre dışı sindirimi tanımlayınız.\nb) Verilen canlıları sindirim türüne göre sınıflandırınız.\nc) Kuşların sindirim sistemine özgü bir yapıyı ve görevini yazınız.',
    answer: 'a) Hücre içi sindirim: Besin hücreye alınıp besin kofulunda lizozom enzimleriyle sindirilir. Hücre dışı sindirim: Besin hücre dışında, sindirim boşluğu ya da kanalında enzimlerle sindirilir.\nb) Yalnız hücre içi: amip. Hücre içi ve hücre dışı: hidra. Hücre dışı (sindirim kanalı): solucan, kuş, insan.\nc) Kursak: besini depolayıp yumuşatır; taşlık (mekanik mide): besini öğütür.',
    rubric: [
      ['a) İki sindirim türünü tanımladım.', 5],
      ['b) Canlıları doğru sınıflandırdım.', 5],
      ['c) Kuşlara özgü bir yapı ve görevini yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.1.6',
    context: 'Bir öğrenci kahvaltıda peynirli ekmek yiyor. Besinler ağızdan başlayarak sindirim kanalında ilerliyor.',
    prompt: 'a) Ekmekteki nişastanın ve peynirdeki proteinin sindiriminin başladığı yerleri yazınız.\nb) Sindirilen besinlerin ince bağırsakta emilimini kolaylaştıran yapıyı açıklayınız.\nc) Emilen besinlerin hücrelere taşınmasının enerji eldesi için neden gerekli olduğunu açıklayınız.',
    answer: 'a) Nişasta: ağızda (tükürük amilazı). Protein: midede (pepsin).\nb) İnce bağırsaktaki villus ve mikrovilluslar emilim yüzeyini çok artırır; kılcal damarlar ve lenf damarları besinleri alır.\nc) Enerji, hücrelerde hücresel solunumla elde edilir; glikoz gibi besinler kan yoluyla hücrelere ulaşmazsa enerji üretilemez.',
    rubric: [
      ['a) Nişasta ve protein sindiriminin başladığı yeri yazdım.', 5],
      ['b) Villusları ve emilim yüzeyini açıkladım.', 5],
      ['c) Taşımanın enerji eldesindeki önemini açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.1.7',
    context: 'Oksijenli solunumun genel denklemi: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + enerji (ATP)',
    prompt: 'a) Oksijenli solunumun evrelerini ve hücrede gerçekleştiği yerleri yazınız.\nb) Solunumla fotosentez arasındaki ilişkiyi madde döngüsü açısından açıklayınız.',
    answer: 'a) Glikoliz (sitoplazma), Krebs döngüsü (mitokondri matriksi), elektron taşıma sistemi ve oksidatif fosforilasyon (mitokondri iç zarı).\nb) Fotosentezin ürünleri (glikoz ve O₂) solunumda kullanılır; solunumun ürünleri (CO₂ ve H₂O) fotosentezde kullanılır. İki olay birbirini tamamlar.',
    rubric: [
      ['a) Evreleri doğru yazdım.', 5],
      ['a) Gerçekleştiği yerleri doğru yazdım.', 5],
      ['b) İki olay arasındaki madde döngüsünü açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.1.8',
    context: 'Bir sporcu maratondan önce makarna (karbonhidrat) yiyor. Uzun süre aç kalan bir kişide önce karbonhidrat, sonra yağ, en son protein depoları kullanılıyor.',
    prompt: 'a) Karbonhidrat, yağ ve proteinlerin enerji eldesi için yıkıldıklarında hangi küçük birimlere ayrıldığını yazınız.\nb) Proteinlerin neden en son kullanıldığını açıklayınız.',
    answer: 'a) Karbonhidrat → glikoz; yağ → yağ asidi ve gliserol; protein → amino asit.\nb) Proteinler hücrenin yapısında, enzimlerde ve hormonlarda görev alır; enerji için kullanılırsa doku kaybı olur. Ayrıca yıkımında azotlu zehirli atıklar (amonyak) oluşur.',
    rubric: [
      ['a) Üç besinin birimlerini doğru yazdım.', 6],
      ['b) Yapısal görevini açıkladım.', 5],
      ['b) Azotlu atık oluşumunu yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.10.1.9',
    context: 'Bir öğrenci ılık şekerli suya maya ekleyip ağzına balon geçirdiği bir şişeye koyuyor. Bir süre sonra balon şişiyor ve şişeden alkol kokusu geliyor. Aynı deneyi soğuk suyla yapınca balon çok az şişiyor.',
    prompt: 'a) Şişede gerçekleşen olayın adını ve denklemini yazınız.\nb) Soğuk suyla yapılan deneyin sonucunu açıklayınız.\nc) Bu olayın günlük hayatta kullanıldığı iki alanı yazınız.',
    answer: 'a) Etil alkol fermantasyonu: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2ATP. Balonu CO₂ şişirir.\nb) Düşük sıcaklıkta mayanın enzimleri yavaş çalışır, fermantasyon yavaşlar ve az CO₂ oluşur.\nc) Ekmek hamurunun kabarması, yoğurt ve turşu yapımı (laktik asit fermantasyonu), sirke ve biyoyakıt üretimi.',
    rubric: [
      ['a) Fermantasyonu ve denklemini yazdım.', 5],
      ['b) Sıcaklığın enzim etkisini açıkladım.', 5],
      ['c) İki kullanım alanı yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.1.10',
    context: 'Hücrede üretilen ATP; kas kasılması, sinir iletimi, aktif taşıma, protein sentezi ve vücut ısısının korunması gibi olaylarda kullanılır.',
    prompt: 'ATP’nin hücre için neden “enerji para birimi” olarak adlandırıldığını açıklayınız ve ATP’nin kullanıldığı iki metabolik olayı örnekleyiniz.',
    answer: 'Besinlerdeki enerji doğrudan kullanılamaz; önce ATP’ye aktarılır. ATP, fosfat bağlarındaki enerjiyi ihtiyaç duyulan yerde hızlı ve küçük paylar hâlinde verir; tüm hücreler aynı molekülü kullanır.\nÖrnekler: Kas kasılması, aktif taşıma (sodyum-potasyum pompası), protein sentezi, sinir iletimi.',
    rubric: [
      ['ATP’nin enerji aktarımındaki rolünü açıkladım.', 6],
      ['İki metabolik olay örnekledim.', 4],
    ],
  },
  {
    outcome: 'BİY.10.2.1',
    context: 'Bir göl ekosisteminde su, ışık, sıcaklık, mineraller, algler, balıklar, kurbağalar, kuşlar ve bakteriler bulunmaktadır.',
    prompt: 'a) Ekosistemin canlı ve cansız bileşenlerini ayırınız.\nb) Cansız bir bileşenin canlılar üzerindeki etkisini ve bir canlının cansız çevre üzerindeki etkisini birer örnekle açıklayınız.',
    answer: 'a) Cansız: su, ışık, sıcaklık, mineraller. Canlı: algler, balıklar, kurbağalar, kuşlar, bakteriler.\nb) Işık azalırsa alglerin fotosentezi azalır, oksijen düşer. Bakteriler ölü canlıları ayrıştırarak suya mineral kazandırır (ya da algler suya oksijen verir).',
    rubric: [
      ['a) Bileşenleri doğru ayırdım.', 5],
      ['b) Cansızın canlıya etkisini örnekledim.', 5],
      ['b) Canlının cansıza etkisini örnekledim.', 5],
    ],
  },
  {
    outcome: 'BİY.10.2.2',
    context: 'Bir ormanda tilki ile tavşan sayıları yıllara göre birlikte inip çıkıyor. Aynı ormanda bir mantar türü ile bir alg türü birlikte liken oluşturuyor; bir bitki türü ise ağaçların gövdesine tutunarak ışığa ulaşıyor.',
    prompt: 'a) Bu metindeki türler arası ilişkileri adlandırınız.\nb) Tilki ve tavşan sayılarının neden birlikte değiştiğini açıklayınız.',
    answer: 'a) Tilki-tavşan: av-avcı ilişkisi. Mantar ile alg (liken): mutualizm (iki taraf yararlanır). Ağaca tutunan bitki: kommensalizm (biri yararlanır, ağaç etkilenmez).\nb) Tavşan artınca tilkinin besini artar, tilki sayısı artar; tilki artınca tavşanlar azalır, ardından besini azalan tilki sayısı da düşer. Popülasyonlar birbirini dengeler.',
    rubric: [
      ['a) Üç ilişkiyi doğru adlandırdım.', 6],
      ['b) Popülasyonların birlikte değişimini açıkladım.', 4],
    ],
  },
  {
    outcome: 'BİY.10.2.3',
    context: 'Bir besin zincirinde: Ot (10 000 kJ) → Çekirge → Kurbağa → Yılan → Kartal',
    prompt: 'a) Her basamağa bir önceki basamağın enerjisinin yaklaşık %10’u aktarılıyorsa kartala kaç kJ enerji ulaşır?\nb) Enerjinin geri kalanının nereye gittiğini açıklayınız.\nc) Besin zincirlerinin neden genellikle 4–5 basamaktan uzun olmadığını açıklayınız.',
    answer: 'a) Çekirge 1000, kurbağa 100, yılan 10, kartal 1 kJ.\nb) Her basamakta enerjinin çoğu solunumla ısı olarak kaybedilir, yaşamsal faaliyetlerde harcanır, sindirilmeyen kısımlar atılır.\nc) Üst basamaklara ulaşan enerji çok azaldığı için daha fazla basamağı besleyecek enerji kalmaz.',
    rubric: [
      ['a) 1 kJ buldum.', 5],
      ['b) Enerji kaybını açıkladım.', 5],
      ['c) Zincirin kısa olmasının nedenini açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.10.2.4',
    context: 'Bir tarlada baklagil bitkileri yetiştirildikten sonra toprağın verimi artıyor. Baklagillerin köklerinde nodül adı verilen yumrular vardır.',
    prompt: 'a) Bu olayı azot döngüsü modeliyle açıklayınız.\nb) Azot döngüsünde görev alan iki bakteri grubunu ve görevlerini yazınız.',
    answer: 'a) Nodüllerdeki azot bağlayıcı bakteriler havadaki N₂’yi bitkilerin kullanabileceği azotlu bileşiklere (amonyak) çevirir; bitki öldüğünde ayrıştırıcılar bu azotu toprağa kazandırır, toprak azotça zenginleşir.\nb) Azot bağlayıcı bakteriler (N₂ → NH₃); nitrifikasyon bakterileri (NH₃ → nitrit → nitrat); denitrifikasyon bakterileri (nitrat → N₂); ayrıştırıcılar (organik azot → amonyak).',
    rubric: [
      ['a) Azot bağlamayı ve toprağın zenginleşmesini açıkladım.', 7],
      ['b) İki bakteri grubunu ve görevlerini yazdım.', 8],
    ],
  },
  {
    outcome: 'BİY.10.2.5',
    context: 'Bir köyde yıllarca aynı tarlaya aynı ürün ekiliyor, aşırı gübre ve ilaç kullanılıyor; yakındaki dere kirleniyor, arı sayısı azalıyor.',
    prompt: 'Ekolojik sürdürülebilirliği tanımlayınız. Bu köydeki uygulamaların sürdürülebilirliğe iki zararını ve iki çözüm önerisini yazınız.',
    answer: 'Tanım: Doğal kaynakları, gelecek kuşakların ihtiyaçlarını tehlikeye atmadan ve ekosistemin dengesini bozmadan kullanmaktır.\nZararlar: Toprak verimi düşer, su kirlenir, tozlaşan böcekler azalır, biyoçeşitlilik azalır.\nÇözümler: Ekim nöbeti, kontrollü gübre ve ilaç kullanımı, biyolojik mücadele, organik tarım.',
    rubric: [
      ['Sürdürülebilirliği tanımladım.', 5],
      ['İki zararı yazdım.', 5],
      ['İki çözüm önerdim.', 5],
    ],
  },
  {
    outcome: 'BİY.10.2.6',
    context: 'Bir öğrenci okul çevresinde bir hafta gözlem yapıyor: kantinde tek kullanımlık plastik bardaklar, sınıflarda boş yere yanan lambalar, bahçede kuruyan ağaçlar ve ayrı toplanmayan çöpler görüyor.',
    prompt: 'Gözlemlerden sürdürülebilirliği kısıtlayan iki durumu seçiniz. Her durum değişmezse 10 yıl sonra ne olabileceğini tahmin ediniz.',
    answer: 'Örnek: Plastik bardaklar ⇒ atık miktarı artar, plastikler doğada yüzlerce yıl kalır, mikroplastik kirliliği oluşur. Boş yanan lambalar ⇒ enerji israfı ve fosil yakıt kullanımı artar, karbon salımı yükselir. Ayrı toplanmayan çöpler ⇒ geri dönüşüm yapılamaz, depolama alanları dolar.',
    rubric: [
      ['İki uygun durum seçtim.', 4],
      ['Birinci duruma gerekçeli tahmin yazdım.', 3],
      ['İkinci duruma gerekçeli tahmin yazdım.', 3],
    ],
  },
  {
    outcome: 'BİY.10.2.7',
    context: 'Ekolojik ayak izi, bir kişinin tükettiği kaynakları üretmek ve oluşturduğu atıkları yok etmek için gereken biyolojik verimli alanı gösterir. Bir öğrencinin günlük alışkanlıkları: okula özel araçla gitmek, uzun duş almak, çok et tüketmek, sık sık kıyafet almak.',
    prompt: 'Bu öğrencinin ekolojik ayak izini küçültmesi için üç öneri yazınız ve her önerinin hangi kaynağı koruduğunu açıklayınız.',
    answer: 'Örnekler: Toplu taşıma, bisiklet ya da yürüyüş ⇒ fosil yakıt ve karbon salımı azalır. Duş süresini kısaltmak ⇒ su ve suyu ısıtmak için harcanan enerji korunur. Bitkisel besinleri artırmak ⇒ hayvancılık için gereken arazi ve su azalır. Kıyafetleri uzun kullanmak, ikinci el almak ⇒ su, enerji ve hammadde korunur.',
    rubric: [
      ['Üç öneri yazdım.', 9],
      ['Korunan kaynakları açıkladım.', 6],
    ],
  },
  {
    outcome: 'BİY.10.2.8',
    context: 'Türkiye’de bazı alanlar milli park ve tabiatı koruma alanı ilan edilmiştir; Caretta caretta kaplumbağalarının yumurtladığı kumsallarda gece ışık ve şemsiye yasağı uygulanmaktadır. Tohum gen bankalarında yerli bitki tohumları saklanmaktadır.',
    prompt: 'Metindeki koruma önlemlerinden ikisinin biyoçeşitliliği nasıl koruduğunu açıklayınız. Bu önlemlerin yetersiz kalabileceği bir durumu yazınız.',
    answer: 'Kumsal yasakları: Yavruların denize yönelmesini bozan ışığı ve yumurtaların zarar görmesini önler, nesli tehlikedeki türü korur. Gen bankaları: Yerli türlerin genetik çeşitliliğini saklar, yok olurlarsa yeniden yetiştirilmesini sağlar. Milli parklar: Yaşam alanlarını bütün olarak korur.\nYetersizlik: Kurallara uyulmaması ve denetim eksikliği, iklim değişikliği ve kirlilik gibi koruma alanının dışından gelen etkiler.',
    rubric: [
      ['İki önlemin etkisini açıkladım.', 6],
      ['Yetersiz kalabileceği bir durumu yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.10.2.9',
    context: 'Bir belediye “Sıfır Atık” uygulamasıyla kâğıt, plastik, cam, metal ve organik atıkları ayrı topluyor; organik atıklardan kompost yapıyor, atık pilleri ayrı kutularda biriktiriyor.',
    prompt: 'a) Atıkların kaynağında ayrı toplanmasının iki yararını yazınız.\nb) Kompostun ve atık pillerin ayrı toplanmasının çevre açısından önemini açıklayınız.',
    answer: 'a) Geri dönüşüm kolaylaşır, hammadde ve enerji tasarrufu sağlanır, çöp depolama alanlarına giden atık azalır.\nb) Kompost organik atıkları gübreye çevirir, toprağı besler ve çöpten metan gazı çıkışını azaltır. Piller ağır metaller (cıva, kadmiyum) içerir; ayrı toplanmazsa toprağa ve suya karışarak canlılara zarar verir.',
    rubric: [
      ['a) İki yarar yazdım.', 5],
      ['b) Kompostun önemini açıkladım.', 5],
      ['b) Atık pillerin önemini açıkladım.', 5],
    ],
  },
];
