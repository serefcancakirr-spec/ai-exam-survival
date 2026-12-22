// Stage 33B-2: grade 10 Coğrafya open-ended "yazılı" questions, one per learning outcome (COĞ.10.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const GEOGRAPHY10_OPEN: MaarifSeed[] = [
  {
    outcome: 'COĞ.10.1.1',
    context: 'Rize’nin dik yamaçlarında çay bahçeleri, Konya Ovası’nda geniş buğday tarlaları vardır. Rize’de yağış her mevsim boldur; Konya’da ise yaz kurak geçer. İki şehrin konumu, iklimi ve insanların yaptığı faaliyetler birbirinden farklıdır.',
    prompt: 'Bu örneği mekân, konum, etkileşim ve bölge kavramlarıyla ilişkilendirerek açıklayınız.',
    answer: 'Mekân: İnsan faaliyetlerinin gerçekleştiği yer (Rize yamaçları, Konya Ovası). Konum: Rize’nin Karadeniz kıyısında ve nemli hava akımlarına açık, Konya’nın iç kesimde dağlarla çevrili olması iklimi farklılaştırır. Etkileşim: İnsanlar iklim ve yer şekline göre ürün seçmiş, mekânı değiştirmiştir (teraslar, tarlalar). Bölge: Benzer özellikler gösteren alanlar (Karadeniz kıyıları, İç Anadolu) ayrı bölgeler olarak ele alınır.',
    rubric: [
      ['Mekân ve konum kavramlarını ilişkilendirdim.', 5],
      ['Etkileşim kavramını ilişkilendirdim.', 5],
      ['Bölge kavramını ilişkilendirdim.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.2.1',
    context: 'Bir belediye yeni bir itfaiye istasyonunun yerini belirlemek için yol ağı, nüfus yoğunluğu ve yangın kayıtlarını Coğrafi Bilgi Sistemleri (CBS) ile çakıştırıyor. Bir başka kurum, uydu görüntüleriyle orman yangınlarını ve sel alanlarını izliyor.',
    prompt: 'a) CBS ve uzaktan algılamayı birer cümleyle tanımlayınız.\nb) Her birinin iki kullanım alanını yazınız.',
    answer: 'a) CBS: Konuma bağlı verilerin toplanması, saklanması, katmanlar hâlinde analiz edilip haritalanmasını sağlayan sistem. Uzaktan algılama: Yeryüzü hakkında uydu, uçak ve insansız hava araçlarıyla, dokunmadan veri toplama.\nb) CBS: kentsel planlama, ulaşım ve rota planlama, afet risk haritaları. Uzaktan algılama: orman yangını ve sel izleme, tarım ürün tahmini, kıyı ve buzul değişimlerini izleme.',
    rubric: [
      ['a) İki kavramı tanımladım.', 4],
      ['b) CBS için iki kullanım alanı yazdım.', 3],
      ['b) Uzaktan algılama için iki kullanım alanı yazdım.', 3],
    ],
  },
  {
    outcome: 'COĞ.10.2.2',
    context: 'Bir sınıf, okulun çevresindeki parkları, eczaneleri ve otobüs duraklarını telefonlarındaki konum uygulamasıyla işaretleyip okulun altlık haritası üzerine katman olarak eklemek istiyor.',
    prompt: 'Bu çalışmanın adımlarını sırayla yazınız. Oluşturulacak haritanın bir lejant örneğini veriniz ve bu haritanın kullanılabileceği bir amacı belirtiniz.',
    answer: 'Adımlar: 1) Altlık haritayı seçmek, 2) Noktaları konum verisi (koordinat) olarak toplamak, 3) Her veri türü için ayrı katman oluşturmak (park, eczane, durak), 4) Simge ve renk vermek, 5) Lejant, ölçek ve yön okunu eklemek.\nLejant: yeşil üçgen = park, kırmızı artı = eczane, mavi daire = otobüs durağı.\nAmaç: Öğrencilere en yakın durağı ya da nöbetçi eczaneye ulaşımı göstermek.',
    rubric: [
      ['Adımları doğru sırayla yazdım.', 7],
      ['Uygun bir lejant örneği verdim.', 4],
      ['Haritanın kullanım amacını yazdım.', 4],
    ],
  },
  {
    outcome: 'COĞ.10.3.1',
    context: 'Türkiye, Avrasya, Afrika ve Arap levhalarının etkileşim alanında yer alır. Kuzey Anadolu Fay Hattı boyunca sık deprem olur; Ağrı ve Erciyes dağları volkanik kökenlidir.',
    prompt: 'a) Levha hareketlerinin türlerini yazınız.\nb) Türkiye’de deprem ve volkanizmanın sık görülmesini tektonik yapıyla açıklayınız.',
    answer: 'a) Uzaklaşan (açılan), yaklaşan (çarpışan) ve yanal (yan yana kayan) levha hareketleri.\nb) Arap levhasının kuzeye itmesiyle Anadolu levhası batıya doğru sıkışarak kayar; fay hatlarında biriken enerji depremlerle boşalır. Levhaların çarpıştığı ve kabuğun kırıldığı alanlarda magma yeryüzüne çıkarak volkanik dağları oluşturmuştur.',
    rubric: [
      ['a) Üç levha hareketini yazdım.', 4],
      ['b) Depremleri tektonik yapıyla açıkladım.', 3],
      ['b) Volkanizmayı tektonik yapıyla açıkladım.', 3],
    ],
  },
  {
    outcome: 'COĞ.10.3.2',
    context: 'Antalya ve Muğla çevresinde kalker (kireç taşı) arazilerde mağaralar, düdenler ve obruklar görülür. Bu şekiller kurak çöllerde az görülür; Doğu Anadolu’nun soğuk yaylalarında ise donma-çözülme ile parçalanmış kaya blokları yaygındır.',
    prompt: 'Kayaç türü ve iklim ile aşınma-çözünme süreçleri arasındaki ilişkiyi iki örnekle açıklayınız.',
    answer: 'Karstik şekiller: Kalker gibi suda çözünebilen kayaçlarda, yağışın bol olduğu nemli iklimlerde kimyasal çözünme ile mağara, düden, obruk oluşur; kurak bölgelerde su az olduğundan çözünme zayıftır.\nMekanik çözülme: Soğuk ve gece-gündüz sıcaklık farkının büyük olduğu yerlerde kayaç çatlaklarındaki suyun donup çözülmesiyle kayalar parçalanır (Doğu Anadolu).',
    rubric: [
      ['Kayaç türünün etkisini açıkladım.', 5],
      ['İklimin etkisini açıkladım.', 5],
      ['İki uygun örnek verdim.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.3.3',
    context: 'Çoruh Nehri dar ve derin vadilerden akar. Kızılırmak, Karadeniz’e döküldüğü yerde Bafra Ovası’nı oluşturmuştur. Rüzgârın etkili olduğu kurak alanlarda mantar kayalar, kıyılarda ise kum setleri görülür.',
    prompt: 'Metindeki yer şekillerini aşınım ve birikim şekilleri olarak sınıflandırınız ve her birinin oluşumunda etkili olan dış kuvveti yazınız.',
    answer: 'Aşınım: dar ve derin vadi (akarsu), mantar kaya (rüzgâr).\nBirikim: delta ovası – Bafra (akarsu), kum setleri (dalga ve akıntı).',
    rubric: [
      ['Aşınım şekillerini doğru ayırdım.', 5],
      ['Birikim şekillerini doğru ayırdım.', 5],
      ['Dış kuvvetleri doğru yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.3.4',
    context: 'Bir sınıf Kapadokya’daki peribacalarını sanal saha çalışmasıyla (uydu görüntüleri, 360° fotoğraflar, belgeseller) inceleyecek.',
    prompt: 'Bu sanal saha çalışmasının planını üç adımda yazınız. Peribacalarının oluşumunu açıklarken hangi doğal süreçleri araştıracağınızı belirtiniz.',
    answer: 'Plan: 1) Araştırma sorusunu belirlemek (Peribacaları nasıl oluştu?), 2) Uydu görüntüleri ve fotoğraflarla gözlem yapıp not almak, 3) Bulguları raporlayıp harita ve görsellerle sunmak.\nSüreçler: Volkanik küllerin birikmesiyle tüf oluşması (iç kuvvet), sel suları ve yağmurun yumuşak tüfü aşındırması, sert bazalt şapkanın altındaki tüfü koruması, rüzgâr ve donma-çözülme.',
    rubric: [
      ['Üç adımlı bir plan yazdım.', 6],
      ['Volkanizmayı yazdım.', 4],
      ['Aşınma süreçlerini yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.3.5',
    context: 'Bir öğrencinin yaşadığı ilçede vadi tabanında tarım yapılıyor, yamaçlar taraçalanmış, akarsu üzerinde bir baraj kurulmuş ve dağ yamacında bir kayak merkezi açılmış.',
    prompt: 'Yeryüzü şekillerinin insan faaliyetlerini nasıl etkilediğine iki örnek, insanın yeryüzü şekillerini nasıl değiştirdiğine iki örnek veriniz.',
    answer: 'Yer şeklinin insana etkisi: Düz vadi tabanı tarımı kolaylaştırır; eğimli ve karlı dağ yamacı kayak turizmini mümkün kılar.\nİnsanın yer şekline etkisi: Yamaçlar taraçalanarak düzleştirilmiş; baraj ile vadi suyla doldurulup yapay göl oluşturulmuştur.',
    rubric: [
      ['Yer şeklinin insana etkisine iki örnek verdim.', 5],
      ['İnsanın yer şekline etkisine iki örnek verdim.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.4.1',
    context: 'Tarihte İstanbul boğaz kıyısında, Konya verimli bir ovada, Zonguldak kömür yataklarının yanında, Erzurum bir geçit üzerinde kurulmuş ve gelişmiştir.',
    prompt: 'Bu örneklerden yola çıkarak yerleşme yeri seçiminde etkili olan dört coğrafi faktörü yazınız. Günümüzde bu faktörlerden hangisinin önem kazandığını yorumlayınız.',
    answer: 'Faktörler: Ulaşım ve ticaret yollarına yakınlık (İstanbul, Erzurum), verimli tarım toprakları ve su (Konya), yer altı kaynakları (Zonguldak), savunma ve güvenlik, iklim.\nGünümüzde ulaşım, sanayi ve hizmet olanakları önem kazanmıştır; şehirler iş imkânı sunan yerlerde büyümektedir.',
    rubric: [
      ['Dört faktör yazdım.', 8],
      ['Günümüzdeki değişimi yorumladım.', 7],
    ],
  },
  {
    outcome: 'COĞ.10.4.2',
    context: 'Zonguldak, Antalya, Ankara, Mersin, Konya, Bursa, Rotterdam, Washington',
    prompt: 'Bu şehirleri öne çıkan fonksiyonlarına göre (sanayi, turizm, yönetim, liman/ticaret, tarım, maden) sınıflandırınız. Bir şehrin birden fazla fonksiyonu olabileceğini bir örnekle açıklayınız.',
    answer: 'Maden: Zonguldak. Turizm: Antalya. Yönetim: Ankara, Washington. Liman/ticaret: Mersin, Rotterdam. Tarım: Konya. Sanayi: Bursa.\nÇok fonksiyonluluk: Antalya hem turizm hem tarım (seracılık) şehridir; Bursa hem sanayi hem tarım şehridir.',
    rubric: [
      ['Şehirleri doğru sınıflandırdım.', 10],
      ['Çok fonksiyonluluğu örnekle açıkladım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.5.1',
    context: 'Bir köyde buğday yetiştiriliyor, un fabrikasında öğütülüyor, ekmek fırınlarında pişirilip marketlerde satılıyor; ürünlerin kalitesi bir laboratuvarda yazılımla analiz ediliyor.',
    prompt: 'Bu süreçteki faaliyetleri ekonomik sektörlere göre sınıflandırınız ve her sektörü bir cümleyle tanımlayınız.',
    answer: 'Birincil (doğadan doğrudan yararlanma): buğday tarımı. İkincil (hammaddeyi işleme): un fabrikası, ekmek fırını. Üçüncül (hizmet): marketlerde satış, taşımacılık. Dördüncül (bilgi ve teknoloji): laboratuvarda yazılımla analiz, araştırma-geliştirme.',
    rubric: [
      ['Birincil ve ikincil sektörü doğru ayırdım.', 5],
      ['Üçüncül ve dördüncül sektörü doğru ayırdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.5.2',
    context: 'Çalışan nüfusun sektörlere göre dağılımı (%):\nÜlke   Tarım   Sanayi   Hizmet\nA        65      10       25\nB         3      22       75\nC        18      27       55',
    prompt: 'Tabloyu yorumlayarak ülkeleri gelişmişlik düzeyine göre sıralayınız ve en az iki gerekçe yazınız.',
    answer: 'Sıralama (en gelişmişten): B, C, A.\nGerekçeler: Gelişmiş ülkelerde tarımda çalışanların oranı düşük, hizmet sektörünün payı yüksektir (B). Tarımda makineleşme arttıkça bu sektörde çalışan sayısı azalır. A’da nüfusun çoğu tarımda çalıştığından gelişmişlik düşüktür; C ise ikisinin arasında, gelişmekte olan bir ülkedir.',
    rubric: [
      ['Doğru sıralamayı yaptım.', 5],
      ['Birinci gerekçeyi yazdım.', 5],
      ['İkinci gerekçeyi yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.5.3',
    context: 'Bir öğrenci Türkiye ekonomisinde sektörlerin yerini gösteren bir grafik hazırlamak istiyor. Elinde sektörlerin çalışan nüfus içindeki payları (yüzde) var.',
    prompt: 'a) Bu veriler için en uygun grafik türünü gerekçesiyle seçiniz.\nb) Grafikte bulunması gereken üç ögeyi yazınız.\nc) Türkiye’de son yıllarda hangi sektörün payının arttığını ve nedenini yazınız.',
    answer: 'a) Daire (pasta) grafiği: Bir bütünün (toplam çalışan nüfus) parçalarının yüzde paylarını en iyi gösterir. (Yıllara göre değişim için sütun grafiği de uygundur.)\nb) Başlık, lejant/etiketler, veri kaynağı ve tarih.\nc) Hizmet sektörünün payı artmıştır; şehirleşme, turizm, ticaret ve tarımda makineleşme nedeniyle tarımdan hizmete geçiş olmuştur.',
    rubric: [
      ['a) Uygun grafiği gerekçesiyle seçtim.', 5],
      ['b) Üç ögeyi yazdım.', 5],
      ['c) Hizmet sektörünün arttığını gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.6.1',
    context: 'Japonya’da binalar depreme dayanıklı inşa ediliyor, okullarda düzenli tatbikat yapılıyor ve erken uyarı sistemi kullanılıyor. Türkiye’de AFAD toplanma alanlarını belirliyor ve “Afete Hazır Okul” eğitimleri veriyor.',
    prompt: 'Bu uygulamalardan ikisinin afet zararlarını nasıl azalttığını açıklayınız. Kendi okulunuzda uygulanabilecek bir iyi uygulama önerisi yazınız.',
    answer: 'Dayanıklı yapılar can ve mal kaybını azaltır; tatbikatlar insanların panik yapmadan doğru davranmasını sağlar; erken uyarı sistemleri saniyeler önceden uyararak trenlerin durmasını ve insanların korunmasını sağlar.\nÖneri: Okulda düzenli deprem tatbikatı, sınıf dolaplarının duvara sabitlenmesi, afet çantası hazırlanması.',
    rubric: [
      ['İki uygulamanın etkisini açıkladım.', 6],
      ['Okul için uygun bir öneri yazdım.', 4],
    ],
  },
  {
    outcome: 'COĞ.10.6.2',
    context: 'Bir yerleşim yeri için üç alan öneriliyor:\nA: Dere yatağına yakın düz alan\nB: Sağlam kaya zemin üzerinde, fay hattından uzak hafif eğimli alan\nC: Dolgu zemin üzerinde deniz kıyısı',
    prompt: 'Hangi alanın afete daha dirençli olduğunu belirleyiniz ve diğer iki alanın taşıdığı riskleri açıklayınız.',
    answer: 'En dirençli: B (sağlam zemin, fay hattından uzak, sel riski düşük).\nA: Taşkın ve sel riski yüksektir. C: Dolgu zemin depremde sıvılaşma riski taşır; kıyıda tsunami ve fırtına kabarmasından etkilenebilir.',
    rubric: [
      ['B alanını gerekçesiyle seçtim.', 5],
      ['A alanının riskini açıkladım.', 5],
      ['C alanının riskini açıkladım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.6.3',
    context: 'Karadeniz’in dik yamaçlarında heyelan, İç Anadolu’da kuraklık ve obruk, kıyı bölgelerinde orman yangını riski yüksektir.',
    prompt: 'Bu üç afetten ikisi için mekânın özelliklerine uygun birer korunma uygulaması öneriniz ve gerekçesini yazınız.',
    answer: 'Heyelan: Yamaçlar ağaçlandırılır, istinat duvarları yapılır, riskli yamaçlara yapılaşma yasaklanır (eğimli ve yağışlı alan).\nKuraklık/obruk: Damla sulama yapılır, yer altı suyunun aşırı çekilmesi sınırlandırılır.\nOrman yangını: Yangın şeritleri açılır, ormanda ateş yakmak yasaklanır, gözetleme kuleleri kurulur.',
    rubric: [
      ['Birinci afet için uygun uygulamayı gerekçesiyle yazdım.', 5],
      ['İkinci afet için uygun uygulamayı gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'COĞ.10.6.4',
    context: 'Bir mahallede afet bilinci eğitimine katılan aileler deprem çantası hazırlamış, ev eşyalarını duvara sabitlemiş ve toplanma alanını öğrenmiştir. Bir depremden sonra bu mahallede yaralanma sayısı çevre mahallelere göre daha az olmuştur.',
    prompt: 'Afet bilinci oluşturmanın üç faydasını yazınız. Afet bilincini yaymak için okul olarak yapabileceğiniz bir etkinliği tanıtınız.',
    answer: 'Faydalar: Can kaybı ve yaralanmalar azalır; afet anında panik azalır, doğru davranışlar sergilenir; afet sonrası toparlanma hızlanır; kurtarma ekiplerinin işi kolaylaşır.\nEtkinlik: Afet bilinci haftasında öğrencilerin hazırladığı afiş sergisi, ailelerle deprem çantası hazırlama günü ya da okulda düzenli tatbikat.',
    rubric: [
      ['Üç fayda yazdım.', 9],
      ['Uygun bir etkinlik tanıttım.', 6],
    ],
  },
  {
    outcome: 'COĞ.10.7.1',
    context: 'Nevruz; Türkiye, Azerbaycan, Kazakistan, Özbekistan ve Kırgızistan’da kutlanır. Bu ülkelerde misafirperverlik, büyüklere saygı, at ve hayvancılık kültürü, ortak destanlar (Manas, Dede Korkut) ve akraba diller görülür.',
    prompt: 'Türk dünyasının ortak kültürel özelliklerinden üçünü yazınız. Bu ortaklıkların coğrafi ve tarihî nedenlerini benzetme yoluyla açıklayınız.',
    answer: 'Ortak özellikler: Nevruz kutlamaları, akraba diller (Türk dilleri), ortak destanlar, misafirperverlik, hayvancılık kültürü.\nNedenler: Bu topluluklar aynı kökten gelir; tarih boyunca Orta Asya’dan göçlerle farklı coğrafyalara dağılmış, ama aynı ağacın dalları gibi ortak kültürel kökleri korumuşlardır. Bozkır ikliminde yaşamak hayvancılığı ortak bir yaşam biçimi yapmıştır.',
    rubric: [
      ['Üç ortak özellik yazdım.', 6],
      ['Coğrafi ve tarihî nedenleri açıkladım.', 6],
      ['Benzetme (analoji) kurdum.', 3],
    ],
  },
];
