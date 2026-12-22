// Stage 33B-1: grade 9 Coğrafya open-ended "yazılı" questions, one per learning outcome (COĞ.9.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const GEOGRAPHY9_OPEN: MaarifSeed[] = [
  {
    outcome: 'COĞ.9.1.1',
    context: 'a) Karadeniz kıyılarında heyelanların sık görülmesi\nb) İstanbul’a başka illerden göç edilmesi\nc) Konya Ovası’nda tahıl tarımı yapılması\nç) Bir dağın yamacında sıcaklığın yükseldikçe azalması',
    prompt: 'Coğrafyanın konusunu kısaca tanımlayınız. Bu örnekleri fiziki coğrafya ve beşerî ve ekonomik coğrafya bölümlerine göre sınıflandırınız.',
    answer: 'Coğrafya; insan ile doğal çevre arasındaki karşılıklı etkileşimi, doğa olaylarının ve insan faaliyetlerinin mekândaki dağılışını ve nedenlerini inceleyen bilimdir.\nFiziki coğrafya: a (jeomorfoloji/afet), ç (klimatoloji).\nBeşerî ve ekonomik coğrafya: b (nüfus/göç), c (tarım).',
    rubric: [
      ['Coğrafyanın konusunu tanımladım.', 5],
      ['Fiziki coğrafya örneklerini doğru ayırdım.', 5],
      ['Beşerî ve ekonomik coğrafya örneklerini doğru ayırdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.1.2',
    context: 'Bir belediye, yeni bir okul yapmak için şehir haritası üzerinde nüfusun yoğun olduğu, ulaşımın kolay olduğu ve deprem riskinin düşük olduğu alanları araştırıyor.',
    prompt: '“Mekânsal düşünme” nedir? Belediyenin okul yeri seçerken mekânsal düşünmeyi nasıl kullandığını açıklayınız ve dikkate alınabilecek iki ölçüt daha yazınız.',
    answer: 'Mekânsal düşünme; olayların ve nesnelerin nerede olduğunu, neden orada olduğunu ve diğer yerlerle ilişkisini harita ve konum bilgisiyle değerlendirmektir.\nBelediye nüfus dağılışı, ulaşım ağı ve afet riskini harita üzerinde birlikte değerlendirerek en uygun yeri seçiyor.\nDiğer ölçütler: arazinin eğimi ve zemini, gürültü ve hava kirliliği kaynaklarına uzaklık, diğer okullara uzaklık, arsa büyüklüğü, sel riski.',
    rubric: [
      ['Mekânsal düşünmeyi tanımladım.', 5],
      ['Örnekte nasıl kullanıldığını açıkladım.', 5],
      ['İki ölçüt daha yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.1.3',
    context: 'Eratosthenes, Mısır’da iki şehirde aynı gün Güneş ışınlarının geliş açısını karşılaştırarak Dünya’nın çevresini hesaplamıştır. Kâşgarlı Mahmud “Divanü Lügati’t-Türk” eserine Türk dünyasını gösteren bir harita eklemiştir. Piri Reis “Kitab-ı Bahriye”yi yazmıştır.',
    prompt: 'Bu bilim insanlarının coğrafya bilimine katkılarını yazınız. Günümüzde coğrafya biliminin gelişmesini sağlayan iki teknolojiyi açıklayınız.',
    answer: 'Eratosthenes: Dünya’nın çevresini ölçmüş, “coğrafya” terimini kullanmıştır. Kâşgarlı Mahmud: Türk dünyasını gösteren ilk Türk haritasını çizmiştir. Piri Reis: Akdeniz kıyılarını ve limanları ayrıntılı anlatan denizcilik kitabı ve dünya haritası hazırlamıştır.\nGünümüz: Uydu ve uzaktan algılama (yeryüzünün sürekli izlenmesi), CBS (verilerin harita üzerinde analizi), GPS/GNSS (hassas konum belirleme).',
    rubric: [
      ['Üç bilim insanının katkısını yazdım.', 9],
      ['İki günümüz teknolojisini açıkladım.', 6],
    ],
  },
  {
    outcome: 'COĞ.9.2.1',
    context: 'Ölçeği 1 : 200 000 olan bir haritada iki şehir arasındaki uzaklık 6 cm’dir. Aynı haritada eş yükselti eğrileri bir dağın batı yamacında sık, doğu yamacında seyrek çizilmiştir.',
    prompt: 'İki şehir arasındaki gerçek uzaklığı km olarak bulunuz. Dağın hangi yamacının daha eğimli olduğunu gerekçesiyle yazınız.',
    answer: 'Gerçek uzaklık = 6 · 200 000 = 1 200 000 cm = 12 km.\nBatı yamacında eş yükselti eğrileri sık olduğu için kısa yatay mesafede yükselti hızla değişir; batı yamacı daha eğimlidir.',
    rubric: [
      ['Gerçek uzaklığı 12 km buldum.', 7],
      ['Batı yamacının daha eğimli olduğunu gerekçesiyle yazdım.', 8],
    ],
  },
  {
    outcome: 'COĞ.9.2.2',
    context: 'Türkiye yaklaşık 36°–42° kuzey enlemleri ile 26°–45° doğu boylamları arasındadır. Asya, Avrupa ve Afrika kıtalarının birbirine yakın olduğu bir yerdedir; üç tarafı denizlerle çevrilidir.',
    prompt: 'Türkiye’nin matematik konumunun iki sonucunu yazınız. Özel konumunun ekonomik ve siyasi önemini birer örnekle açıklayınız.',
    answer: 'Matematik konumunun sonuçları: Kuzey yarım kürede ve orta kuşakta yer alır, dört mevsim belirgindir; güneyden kuzeye sıcaklık azalır; doğu ile batı arasında 76 dakikalık yerel saat farkı vardır; Güneş ışınları hiçbir zaman dik gelmez.\nEkonomik: Ticaret ve enerji yolları (boru hatları) üzerinde olması, boğazların önemi, turizm. Siyasi: Kıtalar arası köprü olması, boğazların stratejik değeri.',
    rubric: [
      ['Matematik konumunun iki sonucunu yazdım.', 6],
      ['Ekonomik önemi örnekle açıkladım.', 5],
      ['Siyasi önemi örnekle açıkladım.', 4],
    ],
  },
  {
    outcome: 'COĞ.9.2.3',
    context: 'Bir il afet ve acil durum müdürlüğü, sel riskli alanları belirlemek için uydu görüntülerini, akarsu yataklarını, yağış verilerini ve yerleşim alanlarını bilgisayar programında üst üste koyarak bir harita hazırlıyor.',
    prompt: 'Bu çalışmada kullanılan Coğrafi Bilgi Sistemleri’nin (CBS) bileşenlerini (donanım, yazılım, veri, insan, yöntem) örnekten hareketle açıklayınız. CBS’nin afet yönetimindeki önemini yazınız.',
    answer: 'Donanım: bilgisayar, uydu ve GPS cihazları. Yazılım: haritaları ve katmanları işleyen CBS programı. Veri: uydu görüntüleri, akarsu, yağış ve yerleşim verileri. İnsan: verileri toplayıp analiz eden uzmanlar. Yöntem: katmanları üst üste koyma (çakıştırma) ve analiz.\nÖnemi: Riskli alanların önceden belirlenmesi, yerleşim ve planlama kararlarının doğru verilmesi, afet sırasında hızlı müdahale.',
    rubric: [
      ['Beş bileşeni örnekle açıkladım.', 10],
      ['Afet yönetimindeki önemini yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.3.1',
    context: 'Meteoroloji: “Yarın Marmara’da kuzeyli rüzgârlar kuvvetlenecek, sıcaklık 8 °C düşecek, kar yağışı bekleniyor. Hava sıcaklığı geceleri sıfırın altında olacak.”',
    prompt: 'Bu hava tahmininin günlük hayata (ulaşım, sağlık, tarım) üç etkisini tahmin ediniz. Hava durumu ile iklim arasındaki farkı açıklayınız.',
    answer: 'Ulaşım: Yollarda buzlanma, uçak ve deniz seferlerinde iptal ve gecikmeler. Sağlık: Soğuk algınlığı, kayma sonucu yaralanmalar. Tarım: Don olayı nedeniyle ürünlerin zarar görmesi. Ayrıca okulların tatil edilmesi, enerji tüketiminin artması.\nHava durumu, kısa süreli (günlük) atmosfer olaylarıdır. İklim, geniş bir alanda uzun yıllar boyunca gözlenen ortalama hava koşullarıdır.',
    rubric: [
      ['Üç etki yazdım.', 9],
      ['Hava durumu ile iklim farkını açıkladım.', 6],
    ],
  },
  {
    outcome: 'COĞ.9.3.2',
    context: 'Antalya ile Erzurum arasındaki enlem farkı yalnızca yaklaşık 3°’dir. Ocak ayı ortalama sıcaklığı Antalya’da yaklaşık 10 °C, Erzurum’da yaklaşık −9 °C’dir.',
    prompt: 'İklim sisteminin bileşenlerini (atmosfer, hidrosfer, litosfer, biyosfer, kriyosfer) kısaca yazınız. Antalya ile Erzurum arasındaki sıcaklık farkını iki iklim değişkeniyle açıklayınız.',
    answer: 'Bileşenler: atmosfer (hava), hidrosfer (sular), litosfer (kara), biyosfer (canlılar), kriyosfer (buzullar).\nFark: Yükselti — Erzurum yaklaşık 1900 m yükseklikte, Antalya deniz kıyısındadır; yükselti arttıkça sıcaklık azalır. Denize uzaklık (karasallık) — Antalya’da deniz ılımanlaştırıcı etki yapar, Erzurum iç kesimde ve karasaldır.',
    rubric: [
      ['Beş bileşeni yazdım.', 5],
      ['Yükseltinin etkisini açıkladım.', 5],
      ['Denize uzaklığın etkisini açıkladım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.3.3',
    context: 'Bir şehrin aylık ortalama sıcaklıkları (°C): Oca 4, Şub 5, Mar 8, Nis 13, May 18, Haz 23, Tem 26, Ağu 26, Eyl 21, Eki 16, Kas 10, Ara 6.\nAylık yağış (mm): Oca 110, Şub 90, Mar 70, Nis 45, May 30, Haz 10, Tem 5, Ağu 5, Eyl 15, Eki 50, Kas 85, Ara 120.',
    prompt: 'Bu verilerle sıcaklık-yağış grafiğinin nasıl çizileceğini açıklayınız. Grafikten hareketle şehrin iklim tipini gerekçesiyle belirleyiniz.',
    answer: 'Yatay eksene aylar yazılır; yağış sütun grafikle (sol eksen, mm), sıcaklık çizgi grafikle (sağ eksen, °C) gösterilir.\nYazlar sıcak ve kurak (Temmuz–Ağustos 26 °C, 5 mm), kışlar ılık ve yağışlı (Ocak 4 °C, kış en yağışlı mevsim). Bu özellikler Akdeniz iklimidir.',
    rubric: [
      ['Grafiğin nasıl çizileceğini açıkladım.', 6],
      ['İklim tipini Akdeniz olarak belirledim.', 4],
      ['Sıcaklık ve yağış verileriyle gerekçelendirdim.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.3.4',
    context: 'Son 50 yılda Türkiye’de yıllık ortalama sıcaklık artmış, bazı bölgelerde kuraklık sıklaşmıştır. Ağrı Dağı’ndaki buzul alanı küçülmüştür.',
    prompt: 'Küresel iklim değişikliğinin iki nedenini ve Türkiye’ye üç olası etkisini yazınız. İklim değişikliğini yavaşlatmak için bireysel iki öneri veriniz.',
    answer: 'Nedenler: Fosil yakıtların kullanımıyla sera gazlarının artması, ormansızlaşma, sanayi ve ulaşımın yaygınlaşması.\nEtkiler: Kuraklık ve su kıtlığı, buzulların erimesi, aşırı yağış ve sel, orman yangınlarının artması, tarım ürünlerinin ve yetiştirme alanlarının değişmesi.\nÖneriler: Enerji ve suyu tasarruflu kullanmak, toplu taşıma veya bisiklet kullanmak, geri dönüşüm yapmak, ağaç dikmek.',
    rubric: [
      ['İki neden yazdım.', 4],
      ['Üç etki yazdım.', 6],
      ['İki bireysel öneri yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.4.1',
    context: 'Türkiye’nin nüfusu (yaklaşık, milyon): 1927: 13,6 · 1950: 20,9 · 1980: 44,7 · 2000: 67,8 · 2024: 85,7.\nYıllık nüfus artış hızı 1950’lerde yaklaşık ‰28 iken son yıllarda ‰5’in altına düşmüştür.',
    prompt: 'Tablodan Türkiye’nin nüfus değişimi hakkında iki çıkarım yapınız. Nüfus artış hızının azalmasının iki nedenini yazınız.',
    answer: 'Çıkarımlar: Nüfus 1927’den bu yana altı kattan fazla artmıştır; nüfus artmaya devam etse de artış hızı yavaşlamıştır.\nNedenler: Doğum oranlarının düşmesi, kentleşme, kadınların eğitim düzeyinin ve iş hayatına katılımının artması, evlilik yaşının yükselmesi, yaşam maliyetinin artması.',
    rubric: [
      ['İki çıkarım yazdım.', 8],
      ['İki neden yazdım.', 7],
    ],
  },
  {
    outcome: 'COĞ.9.4.2',
    context: 'Türkiye nüfus yoğunluğu haritasında Marmara kıyıları, Çukurova ve Karadeniz kıyıları yoğun; Tuz Gölü çevresi ve Doğu Anadolu’nun yüksek kesimleri seyrek nüfusludur.',
    prompt: 'Nüfusun yoğun ve seyrek olduğu alanların nedenlerini doğal ve beşerî faktörlerle açıklayınız. İç göçün yönünü ve bir nedenini yazınız.',
    answer: 'Yoğun alanlar: Sanayi ve ticaretin gelişmiş olması (Marmara), verimli ovalar ve tarım (Çukurova), kıyıların ılıman iklimi, ulaşım kolaylığı.\nSeyrek alanlar: Kuraklık ve tuzlu topraklar (Tuz Gölü), yükselti ve sert iklim, engebeli arazi (Doğu Anadolu), iş olanaklarının az olması.\nİç göç genellikle kırdan kente ve doğudan batıya (Marmara, İç Anadolu ve Akdeniz’deki büyük şehirlere) doğrudur; iş, eğitim ve sağlık olanakları başlıca nedenlerdir.',
    rubric: [
      ['Yoğun alanların nedenlerini açıkladım.', 5],
      ['Seyrek alanların nedenlerini açıkladım.', 5],
      ['İç göçün yönünü ve bir nedenini yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.4.3',
    context: 'A ülkesinin nüfus piramidi geniş tabanlı ve dar tepelidir. B ülkesinin piramidi ise tabanı daralmış, orta ve üst kısımları genişlemiş bir görünümdedir.',
    prompt: 'İki ülkenin doğum oranı, ortalama yaşam süresi ve gelişmişlik düzeyi hakkında çıkarım yapınız. B ülkesinin gelecekte karşılaşabileceği iki sorunu yazınız.',
    answer: 'A: Doğum oranı yüksek, ortalama yaşam süresi kısa, genç nüfus fazla; az gelişmiş ya da gelişmekte olan ülke.\nB: Doğum oranı düşük, yaşam süresi uzun, yaşlı nüfus oranı yüksek; gelişmiş ülke (demografik dönüşümün son aşamaları).\nSorunlar: Çalışma çağındaki nüfusun azalması ve iş gücü açığı, emeklilik ve sağlık harcamalarının artması, nüfusun azalmaya başlaması.',
    rubric: [
      ['A ülkesi için çıkarımları yazdım.', 5],
      ['B ülkesi için çıkarımları yazdım.', 5],
      ['B ülkesinin iki olası sorununu yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.4.4',
    context: 'Türkiye’de 1960’larda nüfus artışını azaltmaya yönelik politikalar uygulanmıştır. Son yıllarda ise doğurganlık hızının nüfusun kendini yenileme düzeyinin (yaklaşık 2,1 çocuk) altına düşmesi nedeniyle aileyi destekleyen politikalar gündeme gelmiştir.',
    prompt: 'Türkiye’nin nüfus politikalarının zaman içinde neden değiştiğini açıklayınız. Genç nüfusun bir ülke için bir fırsatını ve bir sorununu yazınız.',
    answer: 'O dönemde nüfus hızla arttığı için eğitim, sağlık ve iş olanakları yetersiz kalıyordu; nüfus artışı yavaşlatılmak istendi. Bugün doğurganlık yenileme düzeyinin altına indiği ve nüfus yaşlanmaya başladığı için doğumları destekleyen politikalar öne çıkmıştır.\nFırsat: Geniş ve dinamik iş gücü, üretim ve yenilikçilik potansiyeli. Sorun: Eğitim, sağlık ve konut ihtiyacının artması, işsizlik riski.',
    rubric: [
      ['Politikaların değişme nedenini açıkladım.', 7],
      ['Genç nüfusun bir fırsatını yazdım.', 4],
      ['Genç nüfusun bir sorununu yazdım.', 4],
    ],
  },
  {
    outcome: 'COĞ.9.5.1',
    context: 'Rize’de çay, Çukurova’da pamuk, Erzurum’da büyükbaş hayvancılık, Kocaeli’de otomotiv ve petrokimya sanayisi gelişmiştir.',
    prompt: 'Her örnekte ekonomik faaliyeti etkileyen doğal ya da beşerî faktörü açıklayınız. Ekonomik faaliyetleri birincil, ikincil ve üçüncül olarak sınıflandırıp her birine bir örnek veriniz.',
    answer: 'Rize çay: Bol yağış ve nemli iklim, asitli topraklar (doğal). Çukurova pamuk: Sıcak ve uzun yaz, verimli ova, sulama (doğal). Erzurum hayvancılık: Yüksek platolardaki geniş çayırlar (doğal). Kocaeli sanayi: Liman, ulaşım ağı, sermaye, nitelikli iş gücü ve büyük pazara yakınlık (beşerî).\nBirincil: tarım, hayvancılık, madencilik. İkincil: sanayi (otomotiv). Üçüncül: hizmet (ticaret, turizm, eğitim).',
    rubric: [
      ['Dört örneğin faktörünü açıkladım.', 8],
      ['Faaliyetleri sınıflandırıp örnek verdim.', 7],
    ],
  },
  {
    outcome: 'COĞ.9.6.1',
    context: 'Aynı büyüklükte bir deprem iki farklı şehirde meydana gelmiştir. Depreme dayanıklı binaların bulunduğu ve halkın deprem eğitimi aldığı A şehrinde can kaybı yaşanmamış; çarpık yapılaşmanın yoğun olduğu B şehrinde ağır kayıplar olmuştur.',
    prompt: 'Tehlike, risk ve afet kavramlarını bu örnekten hareketle açıklayınız. Riskin nasıl azaltılabileceğini yazınız.',
    answer: 'Tehlike: İnsanlara zarar verme olasılığı olan doğa olayı (deprem). Risk: Tehlikenin ne kadar kayba yol açabileceği; tehlike ile zarar görebilirliğin birleşimi (B şehrinde yüksek). Afet: Toplumun baş edemeyeceği büyüklükte can ve mal kaybına yol açan olay (B şehrinde yaşanan durum).\nRiski azaltmak: Dayanıklı yapılar, zemin etüdü, afet eğitimi ve tatbikatlar, imar planına uyulması.',
    rubric: [
      ['Tehlike kavramını açıkladım.', 4],
      ['Risk kavramını açıkladım.', 4],
      ['Afet kavramını açıkladım.', 4],
      ['Riskin nasıl azaltılacağını yazdım.', 3],
    ],
  },
  {
    outcome: 'COĞ.9.6.2',
    context: 'Deprem, sel, orman yangını, kuraklık, heyelan, çığ, salgın hastalık, endüstriyel kaza (kimyasal sızıntı)',
    prompt: 'Bu afetleri doğal ve insan kaynaklı olarak sınıflandırınız. Doğal afetleri oluşum hızına göre (ani / yavaş gelişen) ayırınız.',
    answer: 'Doğal: deprem, sel, kuraklık, heyelan, çığ (orman yangını doğal da olabilir, çoğunlukla insan kaynaklıdır; salgınlar biyolojik afettir).\nİnsan kaynaklı: endüstriyel kaza, insan kaynaklı orman yangını.\nAni: deprem, sel, heyelan, çığ. Yavaş gelişen: kuraklık.',
    rubric: [
      ['Doğal ve insan kaynaklı afetleri doğru ayırdım.', 8],
      ['Ani ve yavaş gelişen afetleri doğru ayırdım.', 7],
    ],
  },
  {
    outcome: 'COĞ.9.6.3',
    context: 'Bütüncül afet yönetimi döngüsü: Zarar azaltma → Hazırlık → Müdahale → İyileştirme',
    prompt: 'Döngünün her aşamasına bir örnek etkinlik yazınız. Afet öncesi aşamaların (zarar azaltma ve hazırlık) neden en önemli aşamalar olduğunu açıklayınız.',
    answer: 'Zarar azaltma: Binaları güçlendirmek, dere yataklarına yapı yapmamak. Hazırlık: Afet çantası hazırlamak, tatbikat yapmak, toplanma alanlarını belirlemek. Müdahale: Arama-kurtarma, ilk yardım, barınma ve beslenme. İyileştirme: Hasarlı yapıların yeniden yapılması, ekonomik ve psikolojik destek.\nAfet öncesinde alınan önlemler can ve mal kaybını önler veya azaltır; afetten sonra yapılacak harcamaları ve kayıpları küçültür.',
    rubric: [
      ['Dört aşamaya uygun örnek yazdım.', 8],
      ['Afet öncesi aşamaların önemini açıkladım.', 7],
    ],
  },
  {
    outcome: 'COĞ.9.7.1',
    context: 'Bölgeler doğal (iklim, yer şekilleri, bitki örtüsü), beşerî (nüfus, kültür, ekonomik faaliyet) ya da işlevsel (bir merkeze bağlı alan) ölçütlere göre belirlenebilir. Örneğin “Akdeniz iklim bölgesi”, “Türk dünyası” ve “bir havalimanının hizmet alanı” farklı ölçütlerle oluşturulmuş bölgelerdir.',
    prompt: 'Bu üç örneğin hangi ölçüte göre belirlendiğini yazınız. Bir bölgenin sınırlarının neden kesin çizgilerle değil, geçiş alanlarıyla ayrıldığını açıklayınız.',
    answer: 'Akdeniz iklim bölgesi: doğal (iklim) ölçüt. Türk dünyası: beşerî (kültür, dil) ölçüt. Havalimanının hizmet alanı: işlevsel ölçüt.\nCoğrafi özellikler bir yerden diğerine yavaş yavaş değişir (örneğin iklim ve bitki örtüsü); bu yüzden bölgeler arasında özelliklerin karıştığı geçiş alanları bulunur.',
    rubric: [
      ['Üç örneğin ölçütünü doğru yazdım.', 9],
      ['Geçiş alanlarını açıkladım.', 6],
    ],
  },
];
