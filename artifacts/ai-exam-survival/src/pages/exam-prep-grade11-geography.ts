// Stage 33B-3: grade 11 Coğrafya open-ended "yazılı" questions, one per learning outcome (COĞ.11.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const GEOGRAPHY11_OPEN: MaarifSeed[] = [
  {
    outcome: 'COĞ.11.1.1',
    context: 'Bir ilçede her yağmurdan sonra dere taşıyor ve dere yatağına yapılmış evleri su basıyor. Belediye bir coğrafyacıdan yardım istiyor.',
    prompt: 'Coğrafyacının bu sorunun çözümüne katkı sağlamak için izleyebileceği adımları (veri toplama, analiz, öneri) yazınız. Coğrafyanın mekânsal sorunlara bakışını bir cümleyle açıklayınız.',
    answer: 'Adımlar: Derenin akım ve yağış verilerini, eğimi, bitki örtüsünü ve yerleşmelerin dağılışını toplamak (arazi gözlemi, harita, uydu görüntüsü); taşkın riskli alanları haritada belirlemek; dere yatağına yapılaşmanın yasaklanması, ağaçlandırma ve set yapımı gibi öneriler sunmak.\nCoğrafya, sorunu doğal ve beşerî etmenlerin bir mekândaki etkileşimi olarak bütüncül biçimde ele alır.',
    rubric: [
      ['Veri toplama adımını yazdım.', 5],
      ['Analiz adımını yazdım.', 4],
      ['Çözüm önerisi yazdım.', 3],
      ['Coğrafyanın bakışını açıkladım.', 3],
    ],
  },
  {
    outcome: 'COĞ.11.2.1',
    context: 'Bir öğrenci, web tabanlı bir harita uygulamasında okulunun çevresindeki parkları, eczaneleri ve otobüs duraklarını katman olarak eklemek istiyor.',
    prompt: 'CBS’nin (Coğrafi Bilgi Sistemleri) katman mantığını açıklayınız. Öğrencinin yapacağı harita ile hangi soruya cevap bulabileceğini bir örnekle yazınız.',
    answer: 'CBS’de her veri türü (park, eczane, durak) ayrı bir katmanda konum bilgisiyle saklanır; katmanlar üst üste bindirilerek birlikte incelenir ve sorgulanabilir.\nÖrnek soru: “Okula 500 metreden yakın olan eczaneler ve duraklar hangileridir?” ya da “Hangi mahallede park eksikliği var?” Katmanlar birleştirilerek bu sorular haritada cevaplanır.',
    rubric: [
      ['Katman mantığını açıkladım.', 5],
      ['Haritayla cevaplanabilecek bir soru yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.3.1',
    context: 'Dünyadaki suyun yaklaşık %97’si okyanus ve denizlerde, %2’si buzullarda, geri kalanı yer altı suları, göller, akarsular ve atmosferde bulunur.',
    prompt: 'Yeryüzündeki su kaynaklarını tuzlu ve tatlı su olarak sınıflandırınız. İnsanların kullanabileceği tatlı suyun neden çok az olduğunu açıklayınız.',
    answer: 'Tuzlu su: okyanuslar, denizler, bazı göller (Van Gölü, Tuz Gölü gibi). Tatlı su: buzullar, yer altı suları, tatlı su gölleri, akarsular, atmosferdeki su buharı.\nTatlı suyun büyük kısmı buzullarda donmuş hâldedir ya da derin yer altı sularındadır. Kolayca kullanılabilen göl ve akarsu suyu, toplam suyun çok küçük bir bölümüdür.',
    rubric: [
      ['Kaynakları doğru sınıflandırdım.', 5],
      ['Kullanılabilir suyun azlığını açıkladım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.3.2',
    context: 'Fırat ve Dicle nehirleri Türkiye’den doğup Suriye ve Irak’tan geçerek Basra Körfezi’ne ulaşır. Bu nehirler üzerinde Atatürk Barajı gibi büyük barajlar kurulmuştur.',
    prompt: 'Fırat ve Dicle’nin Türkiye için ekonomik ve politik önemini yazınız. Barajların çevresel bir olumlu ve bir olumsuz etkisini sorgulayınız.',
    answer: 'Ekonomik önem: Hidroelektrik enerji üretimi, sulu tarım (GAP), balıkçılık ve iş olanakları. Politik önem: Sınır aşan sular olduğu için komşu ülkelerle suyun paylaşımı konusunda iş birliği ve görüşme gerektirir.\nOlumlu çevresel etki: Taşkınlar kontrol edilir, temiz (yenilenebilir) enerji sağlanır. Olumsuz etki: Baraj gölleri tarım alanlarını ve tarihi yerleri sular altında bırakabilir, yerel iklimi ve ekosistemi değiştirebilir.',
    rubric: [
      ['Ekonomik önemi yazdım.', 4],
      ['Politik önemi yazdım.', 4],
      ['Bir olumlu ve bir olumsuz çevresel etki yazdım.', 7],
    ],
  },
  {
    outcome: 'COĞ.11.4.1',
    context: 'Haritada: bir ovada birbirine yakın, düzenli dağılmış köyler; dağlık bir bölgede birbirinden uzak, dağınık evler; bir liman kentinde kıyı boyunca uzanan yerleşme görülüyor.',
    prompt: 'Bu yerleşmelerin dağılış biçimlerini adlandırınız. Her birinin bu biçimde olmasının coğrafi nedenini açıklayınız.',
    answer: 'Ova: toplu (düzenli/yoğun) yerleşme; düz arazi, verimli toprak ve su kaynakları tarım ve ulaşımı kolaylaştırır.\nDağlık bölge: dağınık yerleşme; engebeli arazi, dağınık tarım alanları ve otlaklar evlerin birbirinden uzak kurulmasına yol açar.\nLiman kenti: kıyı boyunca uzanan (çizgisel) yerleşme; deniz ticareti, ulaşım ve dar kıyı ovası yerleşmeyi kıyıya paralel uzatır.',
    rubric: [
      ['Üç dağılış biçimini adlandırdım.', 6],
      ['Coğrafi nedenleri açıkladım.', 9],
    ],
  },
  {
    outcome: 'COĞ.11.4.2',
    context: 'Çevre köylerden insanlar alışveriş, hastane ve okul için ilçe merkezine geliyor. İlçedeki öğrenciler üniversite için büyük şehre, büyük şehrin şirketleri ise başka ülkelerle iş yapıyor.',
    prompt: 'Yerleşmelerin etki alanını tanımlayınız. Bu örnekteki köy, ilçe ve büyük şehrin etki alanlarını karşılaştırıp etki alanını genişleten iki etmen yazınız.',
    answer: 'Etki alanı: Bir yerleşmenin sunduğu hizmet ve işlevlerle çevresindeki yerleri etkilediği alandır.\nKarşılaştırma: Köyün etki alanı çok dardır; ilçe çevresindeki köylere hizmet verir; büyük şehir ülkenin büyük bir bölümünü, hatta başka ülkeleri etkiler.\nEtmenler: Nüfus büyüklüğü, ekonomik faaliyetlerin çeşitliliği, ulaşım olanakları, eğitim-sağlık hizmetleri, yönetim merkezi olması.',
    rubric: [
      ['Etki alanını tanımladım.', 4],
      ['Üç yerleşmeyi karşılaştırdım.', 6],
      ['İki etmen yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.5.1',
    context: 'Bir ülkede kuraklık nedeniyle buğday üretimi düşüyor; ülke buğday ithal etmek zorunda kalıyor ve ekmek fiyatları artıyor.',
    prompt: 'Gıda güvencesini tanımlayınız. Bu durumun gıda güvencesini nasıl etkilediğini sorgulayıp tarımsal üretimi güvenceye almak için iki öneri yazınız.',
    answer: 'Gıda güvencesi: Herkesin her zaman yeterli, güvenli ve besleyici gıdaya ulaşabilmesidir.\nEtki: Üretimin düşmesi dışa bağımlılığı artırır; fiyatlar yükselince yoksul kesimin gıdaya erişimi zorlaşır.\nÖneriler: Suyu verimli kullanan damla sulama yaygınlaştırılmalı; kuraklığa dayanıklı tohumlar geliştirilmeli; tarım arazilerinin yapılaşmaya açılması önlenmeli; gıda israfı azaltılmalı.',
    rubric: [
      ['Gıda güvencesini tanımladım.', 4],
      ['Durumun etkisini sorguladım.', 5],
      ['İki öneri yazdım.', 6],
    ],
  },
  {
    outcome: 'COĞ.11.5.2',
    context: 'Çiftçi A aynı tarlaya her yıl mısır ekip yoğun kimyasal gübre ve salma sulama kullanıyor. Çiftçi B ürün nöbetleşmesi (münavebe) yapıyor, damla sulama ve organik gübre kullanıyor.',
    prompt: 'İki tarım uygulamasını sürdürülebilirlik ölçütlerine (toprak, su, çevre, ekonomi) göre değerlendiriniz.',
    answer: 'Çiftçi A: Tek ürün toprağın besinini tüketir; aşırı kimyasal gübre toprak ve yer altı sularını kirletir; salma sulama suyu boşa harcar ve tuzlanmaya yol açabilir. Kısa vadede ürün fazla olsa da uzun vadede verim düşer; sürdürülebilir değildir.\nÇiftçi B: Ürün nöbetleşmesi toprağın verimini korur; damla sulama suyu tasarruflu kullanır; organik gübre çevreyi daha az kirletir. Uzun vadede üretimi korur; sürdürülebilirdir.',
    rubric: [
      ['Çiftçi A’yı ölçütlere göre değerlendirdim.', 7],
      ['Çiftçi B’yi ölçütlere göre değerlendirdim.', 8],
    ],
  },
  {
    outcome: 'COĞ.11.5.3',
    context: 'Lityum, kobalt ve nadir toprak elementleri elektrikli araç pilleri ve telefonlar için gereklidir. Bu madenlerin büyük bölümü az sayıda ülkede çıkarılıyor. Türkiye’de Eskişehir’de nadir toprak elementi rezervleri bulunuyor; Türkiye dünyanın en büyük bor rezervlerine sahip.',
    prompt: 'Stratejik-kritik madeni tanımlayınız. Bu madenlerin ülkeler arası ilişkilerdeki yerine yönelik iki çıkarım yapınız.',
    answer: 'Stratejik-kritik maden: Teknoloji, enerji ve savunma sanayisi için vazgeçilmez olan, yerine bir başkası kolayca konulamayan ve kaynakları sınırlı ya da az sayıda ülkede yoğunlaşmış madendir.\nÇıkarımlar: Bu madenlere sahip ülkeler ekonomik ve siyasi güç kazanır; ülkeler tedarik güvenliği için anlaşmalar yapar ve rekabet eder; maden çıkaran ülkelerle ithal eden ülkeler arasında bağımlılık ve gerginlikler doğabilir. Türkiye’nin bor ve nadir toprak rezervleri ona stratejik bir avantaj sağlayabilir.',
    rubric: [
      ['Stratejik-kritik madeni tanımladım.', 5],
      ['Birinci çıkarımı yazdım.', 5],
      ['İkinci çıkarımı yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.5.4',
    context: '19. yüzyılda dünyada en çok kullanılan enerji kaynağı kömürdü; 20. yüzyılda petrol ve doğal gaz öne çıktı. Bugün güneş ve rüzgâr enerjisinin payı hızla artıyor, ancak fosil yakıtlar hâlâ en büyük payı oluşturuyor.',
    prompt: 'Enerji kaynaklarının kullanımındaki bir değişimi ve bir sürekliliği yazınız. Yenilenebilir enerjinin payının artmasının iki nedenini açıklayınız.',
    answer: 'Değişim: Kömürden petrole ve doğal gaza, son yıllarda yenilenebilir kaynaklara doğru bir geçiş vardır.\nSüreklilik: Fosil yakıtlar hâlâ dünya enerji tüketiminde en büyük paya sahiptir.\nNedenler: İklim değişikliği ve hava kirliliğiyle mücadele; teknolojinin gelişmesiyle güneş panelleri ve rüzgâr türbinlerinin ucuzlaması; dışa bağımlılığı azaltma isteği; fosil kaynakların tükenebilir olması.',
    rubric: [
      ['Bir değişimi yazdım.', 3],
      ['Bir sürekliliği yazdım.', 3],
      ['İki nedeni açıkladım.', 4],
    ],
  },
  {
    outcome: 'COĞ.11.5.5',
    context: 'Bir kıyı kasabasına büyük bir tersane ve ona bağlı fabrikalar kuruluyor. Birkaç yıl içinde kasabanın nüfusu iki katına çıkıyor.',
    prompt: 'Sanayi faaliyetlerinin bu kasabaya ikisi olumlu, ikisi olumsuz dört mekânsal etkisini yazınız.',
    answer: 'Olumlu: İş olanakları artar, göç alır ve ekonomi canlanır; yol, liman, okul, hastane gibi altyapı gelişir.\nOlumsuz: Hava, deniz ve gürültü kirliliği artar; tarım alanları ve kıyılar sanayi ve konut alanlarına dönüşür; plansız yapılaşma, trafik ve konut sorunları ortaya çıkar.',
    rubric: [
      ['İki olumlu etki yazdım.', 6],
      ['İki olumsuz etki yazdım.', 6],
      ['Etkileri mekânla ilişkilendirdim.', 3],
    ],
  },
  {
    outcome: 'COĞ.11.6.1',
    context: 'Bilim insanları dokuz “gezegen sınırı” tanımlamıştır; iklim değişikliği, biyoçeşitlilik kaybı ve azot döngüsünün bozulması bunlardan bazılarıdır. Bazı sınırların aşıldığı bildiriliyor.',
    prompt: 'Gezegen sınırı kavramını açıklayınız. Okul panosu için bu sınırlardan birinin zorlanmasıyla ilgili kısa bir bilgi metni (başlık, sorun, neden, öneri) hazırlayınız.',
    answer: 'Gezegen sınırı: İnsanlığın, Dünya’nın dengesini bozmadan güvenle yaşayabileceği çevresel sınırdır; aşıldığında geri dönüşü zor değişimler başlayabilir.\nÖrnek metin: “Başlık: Kaybolan Türler. Sorun: Biyoçeşitlilik hızla azalıyor. Neden: Ormanların kesilmesi, kirlilik, aşırı avlanma ve şehirleşme. Öneri: Yerel bitkileri koruyalım, plastik kullanımını azaltalım, doğal alanlara çöp bırakmayalım.”',
    rubric: [
      ['Gezegen sınırını açıkladım.', 5],
      ['Bilgi metninde sorun ve nedeni yazdım.', 5],
      ['Bilgi metninde öneri yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.6.2',
    context: 'Bir belediye iklim eylem planı hazırlıyor. Önerilen uygulamalar: (1) toplu taşımanın elektrikli otobüslerle yenilenmesi, (2) taşkın riskli dere yataklarından yerleşmelerin taşınması, (3) çatılara güneş paneli kurulması, (4) sıcak hava dalgaları için şehirde gölgelik ve yeşil alanların artırılması.',
    prompt: 'Uygulamaları “azaltma (etkileri azaltma)” ve “uyum” stratejileri olarak sınıflandırınız. İki strateji türü arasındaki farkı tartışınız.',
    answer: 'Azaltma: (1) elektrikli otobüsler, (3) güneş panelleri – sera gazı salınımını azaltır.\nUyum: (2) dere yataklarından taşınma, (4) gölgelik ve yeşil alanlar – iklim değişikliğinin etkilerine karşı hazırlanır.\nFark: Azaltma, değişimin nedenine (sera gazlarına) yönelir ve uzun vadeli sonuç verir. Uyum, değişimin artık kaçınılmaz etkilerinden korunmayı amaçlar ve kısa vadede can ve mal kaybını önler. İkisi birlikte uygulanmalıdır.',
    rubric: [
      ['Uygulamaları doğru sınıflandırdım.', 8],
      ['İki strateji türünün farkını tartıştım.', 7],
    ],
  },
  {
    outcome: 'COĞ.11.6.3',
    context: 'Konya Ovası’nda yer altı suları aşırı çekildiği için düdenler (obruklar) oluşuyor. Bazı göllerde su seviyesi düşüyor ve sulak alanlar kuruyor.',
    prompt: 'Bu sorunun nedenlerini sorgulayınız. Türkiye’de su kaynaklarının sürdürülebilir kullanımı için iki öneri yazınız.',
    answer: 'Nedenler: Kurak bir bölgede çok su isteyen ürünlerin (mısır, şeker pancarı vb.) yetiştirilmesi; kaçak ve aşırı kuyu açılması; salma sulama ile suyun boşa harcanması; iklim değişikliği nedeniyle yağışın azalması.\nÖneriler: Damla ve yağmurlama sulamaya geçilmesi; bölgenin iklimine uygun ürünlerin seçilmesi; kuyuların denetlenmesi; atık suların arıtılıp yeniden kullanılması; evlerde su tasarrufu.',
    rubric: [
      ['Nedenleri sorguladım.', 6],
      ['İki öneri yazdım.', 4],
    ],
  },
  {
    outcome: 'COĞ.11.7.1',
    context: 'Türkiye ile Azerbaycan, Kazakistan, Bosna-Hersek ve Kuzey Makedonya arasında ortak dil, tarih ve kültür bağları bulunur. Bu ülkelerle öğrenci değişimi, ticaret ve kültür etkinlikleri yapılıyor.',
    prompt: 'Türkiye’nin kültürel bağları güçlü olduğu yerlerle etkileşimini iki örnekle sorgulayınız. Bu etkileşimin iki tarafa sağladığı bir yararı yazınız.',
    answer: 'Örnekler: Azerbaycan ile ortak dil ve kültür, enerji boru hatları (Bakü-Tiflis-Ceyhan) ve ticaretle desteklenir. Balkan ülkelerinde Osmanlı döneminden kalan köprü, cami gibi eserler restore edilir; bu ülkelerden gelen öğrenciler Türkiye’de okur. Türk dizileri ve Türkçe eğitim kültürel etkileşimi artırır.\nYarar: Ekonomik iş birliği ve ticaret artar; insanlar arasında dostluk ve karşılıklı anlayış güçlenir; turizm gelişir.',
    rubric: [
      ['İki etkileşim örneği verdim.', 6],
      ['Bir yararı yazdım.', 4],
    ],
  },
  {
    outcome: 'COĞ.11.7.2',
    context: 'Örnek ülke Hollanda: Kara yüzölçümü küçük, toprakların bir kısmı deniz seviyesinin altında, iklimi ılıman ve yağışlı. Dünyanın en büyük tarım ürünü ihracatçılarından biri; seracılık, süt hayvancılığı ve çiçekçilik çok gelişmiş.',
    prompt: 'Hollanda’nın tarımsal üretim özelliklerini doğal ve beşerî etmenlerle özetleyiniz.',
    answer: 'Doğal etmenler: Ilıman ve yağışlı iklim çayır ve meraların gelişmesini sağlar; bu da süt hayvancılığını destekler. Düz araziler tarım ve ulaşımı kolaylaştırır; denizden kazanılan topraklar (polderler) tarıma açılmıştır.\nBeşerî etmenler: Sınırlı alanı verimli kullanmak için ileri teknolojiyle seracılık yapılır; bilimsel araştırmalar ve iyi eğitimli çiftçiler verimi artırır; gelişmiş limanlar (Rotterdam) ve ulaşım ağı ihracatı kolaylaştırır.',
    rubric: [
      ['Doğal etmenleri yazdım.', 5],
      ['Beşerî etmenleri yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.7.3',
    context: 'Almanya 19. yüzyılda kömür ve demir yataklarına dayanarak Ruhr bölgesinde sanayileşti. Güney Kore ise 1960’lardan sonra doğal kaynakları az olmasına rağmen eğitime ve ihracata yönelerek elektronik ve otomotivde hızla sanayileşti.',
    prompt: 'İki ülkenin sanayileşme süreçlerini başlangıç zamanı, dayandığı kaynaklar ve öne çıkan sektörler yönünden karşılaştırınız.',
    answer: 'Başlangıç: Almanya erken (19. yüzyıl), Güney Kore geç (20. yüzyılın ikinci yarısı) sanayileşti.\nKaynaklar: Almanya zengin kömür ve demir yataklarına dayandı. Güney Kore’nin doğal kaynakları azdır; nitelikli işgücü, eğitim, teknoloji ve devlet destekli ihracat politikasına dayandı.\nSektörler: Almanya’da demir-çelik, makine, kimya ve otomotiv; Güney Kore’de elektronik, gemi yapımı ve otomotiv öne çıkar.',
    rubric: [
      ['Başlangıç zamanını karşılaştırdım.', 4],
      ['Dayandığı kaynakları karşılaştırdım.', 6],
      ['Sektörleri karşılaştırdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.7.4',
    context: 'Örnek ülke Şili: Dünya bakır üretiminde birinci sırada, lityum üretiminde de ilk sıralardadır. Madenlerin çoğu kurak Atacama Çölü’nde çıkarılır ve limanlardan ihraç edilir. Bakır, Şili’nin ihracat gelirinin önemli bir bölümünü oluşturur.',
    prompt: 'Bu bilgileri göstermek için hazırlayacağınız bir tablo ya da diyagramın sütunlarını/başlıklarını yazınız. Madenciliğin Şili ekonomisine bir yararını ve bir riskini belirtiniz.',
    answer: 'Örnek tablo: “Maden | Çıkarıldığı bölge | Dünya sıralaması | Kullanım alanı | İhracattaki önemi” (bakır – Atacama – 1. – elektrik kabloları – çok yüksek; lityum – Atacama tuz düzlükleri – ilk sıralar – piller – artıyor). Ya da akış diyagramı: maden ocağı → işleme → liman → ihracat.\nYarar: Büyük ihracat geliri ve iş olanağı sağlar. Risk: Ekonomi tek bir ürünün dünya fiyatına bağımlı olur; kurak bölgede su tüketimi ve çevre kirliliği artar.',
    rubric: [
      ['Uygun bir tablo/diyagram yapısı yazdım.', 5],
      ['Bir yarar yazdım.', 5],
      ['Bir risk yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.11.7.5',
    context: 'Norveç elektriğinin büyük bölümünü hidroelektrik santrallerden üretir ve Kuzey Denizi’nden petrol ve doğal gaz çıkarıp ihraç eder. Japonya’nın enerji kaynakları çok sınırlıdır; enerjisinin büyük bölümünü ithal eder ve nükleer enerjiye de yer verir.',
    prompt: 'İki ülkenin enerji kaynaklarını sahip olunan kaynaklar ve dışa bağımlılık yönünden coğrafi nedenleriyle karşılaştırınız.',
    answer: 'Norveç: Dağlık arazi, bol yağış ve akarsular hidroelektrik için çok uygundur; Kuzey Denizi’ndeki yataklar petrol ve doğal gaz sağlar. Enerjide dışa bağımlı değildir, aksine enerji ihraç eder.\nJaponya: Ada ülkesidir, fosil yakıt yatakları çok azdır; sanayisi büyük olduğu için ihtiyacı yüksektir. Enerjide büyük ölçüde dışa bağımlıdır; bu yüzden ithalat ve nükleer enerji gibi seçeneklere yönelmiştir (deprem riski nedeniyle nükleer enerji tartışmalıdır).',
    rubric: [
      ['Norveç’in kaynaklarını coğrafi nedenleriyle açıkladım.', 5],
      ['Japonya’nın kaynaklarını coğrafi nedenleriyle açıkladım.', 5],
      ['Dışa bağımlılık yönünden karşılaştırdım.', 5],
    ],
  },
];
