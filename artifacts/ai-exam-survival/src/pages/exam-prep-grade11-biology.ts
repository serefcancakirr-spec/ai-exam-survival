// Stage 33B-3: grade 11 Biyoloji open-ended "yazılı" questions, one per learning outcome (BİY.11.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const BIOLOGY11_OPEN: MaarifSeed[] = [
  // Tepki
  {
    outcome: 'BİY.11.1.1',
    context: 'Gözlemler: Küstüm otu dokunulunca yapraklarını kapatıyor. Öglena ışığa doğru yüzüyor. Bir kedi yaklaşan köpeği görünce kaçıyor.',
    prompt: 'Bu örneklerden yola çıkarak canlıların uyaranlara tepki vermesinin ortak özelliğini genelleyiniz. Bitki ve hayvanlardaki tepki mekanizmalarını bir yönden karşılaştırınız.',
    answer: 'Ortak özellik: Bütün canlılar çevreden gelen uyaranları algılar ve hayatta kalmalarını sağlayacak bir tepki verir.\nKarşılaştırma: Hayvanlarda tepkiler sinir ve kas sistemiyle çoğunlukla hızlıdır. Bitkilerde sinir sistemi yoktur; tepkiler hormonlar ve hücrelerdeki su (turgor) değişimiyle gerçekleşir ve genellikle daha yavaştır.',
    rubric: [
      ['Ortak özelliği genelledim.', 4],
      ['Bitki ve hayvan tepkilerini karşılaştırdım.', 6],
    ],
  },
  {
    outcome: 'BİY.11.1.2',
    context: 'Bir çiftçi: (1) Kestiği gülleri köklendirmek için dal ucuna toz bir hormon sürüyor. (2) Ham muzları olgun elmalarla aynı kutuya koyuyor. (3) Kuraklıkta bitkilerin gözeneklerini kapattığını fark ediyor.',
    prompt: 'Her uygulamada etkili olan bitkisel hormonu yazınız ve etkisini açıklayınız.',
    answer: '(1) Oksin: Kök oluşumunu ve hücre uzamasını uyarır.\n(2) Etilen: Olgun elmanın saldığı gaz hormon meyvenin olgunlaşmasını hızlandırır.\n(3) Absisik asit: Su kıtlığında stomaların kapanmasını sağlar, su kaybını azaltır.',
    rubric: [
      ['(1) Oksin ve etkisi', 5],
      ['(2) Etilen ve etkisi', 5],
      ['(3) Absisik asit ve etkisi', 5],
    ],
  },
  {
    outcome: 'BİY.11.1.3',
    context: 'Bitki hareketleri: ayçiçeğinin güneşe dönmesi, lalenin sıcakta açılıp soğukta kapanması, bezelye sülüğünün desteğe sarılması, kökün yer çekimi yönünde büyümesi.',
    prompt: 'Bu hareketleri “tropizma (yönelme)” ve “nasti (irkilme)” olarak sınıflandırınız. İki grup arasındaki farkı yazınız.',
    answer: 'Tropizma: ayçiçeğinin güneşe dönmesi (fototropizma), sülüğün desteğe sarılması (tigmotropizma), kökün yer çekimi yönünde büyümesi (gravitropizma).\nNasti: lalenin açılıp kapanması (termonasti).\nFark: Tropizmada hareketin yönü uyaranın geldiği yöne bağlıdır ve genellikle büyümeyle olur. Nastide hareket uyaranın yönünden bağımsızdır.',
    rubric: [
      ['Hareketleri doğru sınıflandırdım.', 6],
      ['Farkı açıkladım.', 4],
    ],
  },
  {
    outcome: 'BİY.11.1.4',
    context: 'Bir öğrenci, saksıda çimlenen fasulye fidelerini yalnızca bir yanında küçük bir delik bulunan karanlık bir kutuya koyuyor. Bir hafta sonra gövdelerin deliğe doğru büküldüğünü görüyor.',
    prompt: 'a) Deneyin bağımsız ve bağımlı değişkenini yazınız.\nb) Gözlenen hareketin adını yazınız ve oksin hormonuyla açıklayınız.\nc) Deneyin güvenilirliği için gerekli bir kontrol düzeneğini yazınız.',
    answer: 'a) Bağımsız değişken: ışığın geliş yönü. Bağımlı değişken: gövdenin bükülme yönü.\nb) Fototropizma. Oksin gövdenin gölgede kalan tarafında birikir; o taraftaki hücreler daha çok uzar ve gövde ışığa doğru bükülür.\nc) Aynı fidelerin her yönden eşit ışık alan bir ortamda (ya da tamamen karanlıkta) yetiştirilmesi.',
    rubric: [
      ['a) Değişkenleri doğru yazdım.', 4],
      ['b) Fototropizmayı oksinle açıkladım.', 7],
      ['c) Kontrol düzeneğini yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.11.1.5',
    context: 'Bir öğrenci sıcak bir çaya dokunuyor, limonun kokusunu alıyor, ekşi tadını hissediyor ve aynı anda bir zil sesi duyuyor.',
    prompt: 'Bu uyaranları algılayan reseptör türlerini ve bulundukları duyu organlarını sınıflandırınız.',
    answer: 'Sıcaklık: termoreseptörler – deri.\nKoku: kemoreseptörler – burun (koku epiteli).\nTat: kemoreseptörler – dil (tat tomurcukları).\nSes: mekanoreseptörler – kulak (iç kulaktaki salyangoz/korti organı).\nAyrıca dokunma: mekanoreseptörler – deri.',
    rubric: [
      ['Sıcaklık ve dokunma reseptörlerini yazdım.', 4],
      ['Koku ve tat reseptörlerini yazdım.', 6],
      ['Ses reseptörünü ve organını yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.11.1.6',
    context: 'Hidra, planarya ve insanın sinir sistemleri karşılaştırılıyor: Hidrada ağ şeklinde sinir hücreleri, planaryada baş bölgesinde gangliyonlar ve iki sinir kordonu, insanda beyin ve omurilik bulunuyor.',
    prompt: 'Bu canlıların sinir sistemlerini bir “şehir ulaşım ağı” benzetmesiyle karşılaştırınız. Merkezîleşmenin canlıya sağladığı bir üstünlüğü yazınız.',
    answer: 'Hidra: merkezi olmayan, her yöne dağılan bir sokak ağı gibidir; uyarı her yöne yayılır. Planarya: ana caddelere (sinir kordonları) ve küçük meydanlara (gangliyonlar) sahip bir kasaba gibidir. İnsan: her şeyi yöneten bir merkez (beyin) ve ana otoyolu (omurilik) olan büyük bir şehir gibidir.\nÜstünlük: Merkezîleşme bilgilerin tek merkezde işlenmesini, daha hızlı ve karmaşık tepkileri, öğrenme ve hafızayı sağlar.',
    rubric: [
      ['Üç sinir sistemini benzetmeyle karşılaştırdım.', 6],
      ['Merkezîleşmenin bir üstünlüğünü yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.11.1.7',
    context: 'Bir trafik kazası sonrası hastanın beyincik bölgesi, başka bir hastanın beyin sapı (omurilik soğanı) zarar görüyor.',
    prompt: 'a) İnsan sinir sisteminin bölümlerini (merkezi ve çevresel) yazınız.\nb) Beyincik ve omurilik soğanının görevlerini yazıp hastalarda görülebilecek birer sorunu tahmin ediniz.',
    answer: 'a) Merkezi sinir sistemi: beyin ve omurilik. Çevresel sinir sistemi: beyinden ve omurilikten çıkan sinirler (somatik ve otonom sinir sistemi).\nb) Beyincik denge ve hareketlerin uyumunu sağlar; hasta yürürken dengesini kaybedebilir. Omurilik soğanı solunum, kalp atışı ve yutkunma gibi hayati olayları düzenler; hastada solunum ya da kalp atışı sorunları görülebilir.',
    rubric: [
      ['a) Bölümleri doğru yazdım.', 5],
      ['b) Beyinciğin görevi ve sorun', 5],
      ['b) Omurilik soğanının görevi ve sorun', 5],
    ],
  },
  {
    outcome: 'BİY.11.1.8',
    context: 'Bir kişi yanlışlıkla sıcak bir tencereye dokunuyor ve elini düşünmeden hemen çekiyor. Bir saniye sonra acıyı hissediyor.',
    prompt: 'Refleks yayını oluşturan yapıları sırasıyla yazınız. Kişinin elini acıyı hissetmeden önce çekmesini açıklayınız.',
    answer: 'Refleks yayı: reseptör (deri) → duyu nöronu → omurilik (ara nöron) → motor nöron → efektör (kol kası).\nRefleksin merkezi omuriliktir; uyarı beyne gitmeden omurilikte değerlendirilip kaslara iletilir, bu yüzden tepki çok hızlıdır. Acı duygusu ise uyarının omurilikten beyne ulaşmasıyla daha sonra fark edilir.',
    rubric: [
      ['Refleks yayını sırasıyla yazdım.', 5],
      ['Omuriliğin merkez olmasıyla açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.11.1.9',
    context: 'Bir arkadaşınız “Kolumuzu bükmek için yalnızca kaslar yeterlidir, kemiklerin bir görevi yoktur.” diyor.',
    prompt: 'Bu iddiayı değerlendiriniz. Kolun bükülmesinde kemik, eklem ve kasların eş güdümlü çalışmasını örnekle açıklayınız.',
    answer: 'İddia yanlıştır. Kaslar yalnızca kasılıp çekme kuvveti uygular; hareketin oluşması için bir kaldıraç (kemik) ve dönme noktası (eklem) gerekir.\nKol bükülürken ön koldaki pazı (biseps) kasılır, arkadaki triseps gevşer (zıt çalışan kaslar). Kirişlerle kemiğe bağlı olan biseps ön kol kemiğini çeker; dirsek eklemi dönme noktası olur ve kol bükülür. Sinir sistemi bu işleri birlikte yönetir.',
    rubric: [
      ['İddianın yanlış olduğunu gerekçesiyle yazdım.', 5],
      ['Zıt çalışan kasları açıkladım.', 5],
      ['Kemik ve eklemin görevini açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.11.1.10',
    context: 'İskelet kası liflerinde aktin ve miyozin iplikleri bulunur. Kasılma sırasında sarkomer kısalır ama ipliklerin boyu değişmez.',
    prompt: 'Kayan iplikler modeline göre kasılma ve gevşemeyi açıklayınız. Bu süreçte ATP ve kalsiyum iyonlarının görevini yazınız.',
    answer: 'Kasılmada miyozin başları aktin ipliklerine tutunup onları sarkomerin ortasına doğru çeker; iplikler birbiri üzerinde kayar, sarkomer kısalır. Gevşemede iplikler eski konumlarına döner.\nKalsiyum (Ca²⁺): Sinir uyarısıyla sarkoplazmik retikulumdan salınır, aktin üzerindeki bağlanma bölgelerini açar. ATP: Miyozin başının hareketi ve aktinden ayrılması için enerji sağlar; Ca²⁺’nin geri pompalanmasında da kullanılır.',
    rubric: [
      ['Kayan iplikler modelini açıkladım.', 7],
      ['Kalsiyumun görevini yazdım.', 4],
      ['ATP’nin görevini yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.11.1.11',
    context: 'Durumlar: (1) Bebeğin anne sütüyle antikor alması (2) Çocuğun kızamık aşısı olması (3) Kızamık geçiren birinin bir daha yakalanmaması (4) Yılan sokmasında hazır antikor (serum) verilmesi.',
    prompt: 'Her durumu doğal/yapay ve aktif/pasif bağışıklık olarak sınıflandırınız. Aktif ve pasif bağışıklık arasındaki farkı yazınız.',
    answer: '(1) Doğal pasif. (2) Yapay aktif. (3) Doğal aktif. (4) Yapay pasif.\nFark: Aktif bağışıklıkta vücut antikoru kendisi üretir, hafıza hücreleri oluşur ve koruma uzun sürer. Pasif bağışıklıkta antikor hazır alınır, hemen etki eder ama kısa sürer.',
    rubric: [
      ['Dört durumu doğru sınıflandırdım.', 8],
      ['Aktif ve pasif farkını yazdım.', 7],
    ],
  },
  {
    outcome: 'BİY.11.1.12',
    context: 'Bahar aylarında bazı kişilerde polen nedeniyle hapşırma, burun akıntısı ve gözlerde kaşıntı görülüyor; aynı ortamdaki başka kişilerde hiçbir şey olmuyor.',
    prompt: 'Alerjiyi tanımlayınız ve bu belirtilerin nasıl oluştuğunu açıklayınız. Herkesin aynı tepkiyi vermemesinin olası nedenini yazınız.',
    answer: 'Alerji: Bağışıklık sisteminin normalde zararsız olan bir maddeye (alerjen, örneğin polen) aşırı tepki vermesidir.\nOluşum: İlk karşılaşmada vücut alerjene karşı antikor üretir. Sonraki karşılaşmalarda bu antikorlara bağlı mast hücrelerinden histamin salınır; histamin kılcal damarları genişletir, mukus salgısını ve kaşıntıyı artırır.\nNeden: Kişilerin genetik yapısı ve bağışıklık sisteminin duyarlılığı farklıdır.',
    rubric: [
      ['Alerjiyi tanımladım.', 3],
      ['Histaminle belirtileri açıkladım.', 4],
      ['Kişisel farkın nedenini yazdım.', 3],
    ],
  },
  // Homeostazi
  {
    outcome: 'BİY.11.2.1',
    context: 'Bir koşucunun vücut sıcaklığı yarış boyunca 36,5–37,5 °C arasında, kan şekeri ise belli sınırlar içinde kalıyor.',
    prompt: 'Homeostaziyi tanımlayınız. İç ortamın sabit tutulamamasının hücrelere iki olası etkisini yazınız.',
    answer: 'Homeostazi: Dış ortam değişse de vücudun iç ortamını (sıcaklık, su, pH, kan şekeri vb.) belirli sınırlar içinde sabit tutmasıdır.\nEtkiler: Sıcaklık çok yükselirse enzimler yapısını kaybeder, metabolizma bozulur. Su dengesi bozulursa hücreler su kaybedip büzülür ya da şişer. Kan şekeri düşerse hücreler (özellikle beyin) yeterli enerji alamaz.',
    rubric: [
      ['Homeostaziyi tanımladım.', 4],
      ['İki olası etki yazdım.', 6],
    ],
  },
  {
    outcome: 'BİY.11.2.2',
    context: 'Sıcak bir yaz günü dışarıda futbol oynayan bir öğrencinin terlediği, yüzünün kızardığı ve çok su içtiği görülüyor.',
    prompt: 'Bu belirtileri vücut sıcaklığının ve su dengesinin düzenlenmesi açısından açıklayınız. Hangi yapının bu süreçleri yönettiğini yazınız.',
    answer: 'Terleme: Ter buharlaşırken vücuttan ısı alır ve vücudu serinletir. Yüzün kızarması: Derideki kılcal damarlar genişler, kandan dışarıya daha fazla ısı verilir. Su içme: Terle kaybedilen su ve tuzlar yerine konur, susama hissi bunu sağlar.\nBu süreçleri hipotalamus yönetir (sıcaklık ve susama merkezi).',
    rubric: [
      ['Terlemeyi açıkladım.', 3],
      ['Damarların genişlemesini açıkladım.', 3],
      ['Su içmeyi açıkladım.', 2],
      ['Hipotalamusu yazdım.', 2],
    ],
  },
  {
    outcome: 'BİY.11.2.3',
    context: '(1) Kan şekeri yükselince insülin salgılanır, kan şekeri düşer, insülin salgısı azalır. (2) Doğum sırasında oksitosin rahim kasılmasını artırır; kasılma arttıkça daha çok oksitosin salgılanır.',
    prompt: 'Her durumun geri bildirim türünü yazınız. Negatif ve pozitif geri bildirimi homeostazideki rolleri açısından karşılaştırınız.',
    answer: '(1) Negatif geri bildirim. (2) Pozitif geri bildirim.\nNegatif geri bildirim, değişikliği tersine çevirerek değeri normal aralığa döndürür; homeostazinin temel mekanizmasıdır. Pozitif geri bildirim, değişikliği büyütür; doğum ve kanın pıhtılaşması gibi hızla tamamlanması gereken, belli bir sonla biten olaylarda görülür.',
    rubric: [
      ['İki durumun türünü doğru yazdım.', 4],
      ['Negatif geri bildirimi açıkladım.', 3],
      ['Pozitif geri bildirimi açıkladım.', 3],
    ],
  },
  {
    outcome: 'BİY.11.2.4',
    context: 'Bir öğrenci sınav sabahı heyecanlanıyor: kalbi hızlanıyor, ağzı kuruyor, nefes alıp verişi sıklaşıyor. Sınav bitince rahatlıyor ve belirtiler geçiyor.',
    prompt: 'Bu iki durumu otonom sinir sisteminin bölümleriyle açıklayınız. Bu iki bölümün çalışmasının homeostaziye katkısını yazınız.',
    answer: 'Heyecan anı: Sempatik sinir sistemi etkindir; kalp atışı ve solunum hızlanır, sindirim ve tükürük salgısı azalır (vücut “savaş ya da kaç” durumuna hazırlanır).\nRahatlama: Parasempatik sinir sistemi etkindir; kalp atışı ve solunum yavaşlar, sindirim normale döner.\nKatkı: İki bölüm birbirine zıt (antagonist) çalışarak organların etkinliğini ihtiyaca göre ayarlar ve iç dengeyi korur.',
    rubric: [
      ['Sempatik sistemi açıkladım.', 5],
      ['Parasempatik sistemi açıkladım.', 5],
      ['Zıt çalışmanın homeostaziye katkısını yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.11.2.5',
    context: 'Bir hastanın kan tahlilinde kan şekeri çok yüksek çıkıyor ve idrarında şeker bulunuyor. Doktor, pankreasın bir hormonu yeterli üretmediğini söylüyor.',
    prompt: 'Kan şekerinin düzenlenmesinde insülin ve glukagonun görevlerini yazınız. Hastanın sorununu açıklayınız.',
    answer: 'İnsülin: Kan şekeri yükselince salgılanır; glikozun hücrelere girişini ve karaciğerde glikojen olarak depolanmasını sağlar, kan şekerini düşürür. Glukagon: Kan şekeri düşünce salgılanır; karaciğerdeki glikojeni glikoza çevirir, kan şekerini yükseltir.\nHastada insülin yetersizdir (şeker hastalığı/diyabet). Glikoz hücrelere giremez, kanda birikir; böbrek fazla şekeri geri ememediği için şeker idrara geçer.',
    rubric: [
      ['İnsülinin görevini yazdım.', 4],
      ['Glukagonun görevini yazdım.', 4],
      ['Hastanın sorununu açıkladım.', 7],
    ],
  },
  {
    outcome: 'BİY.11.2.6',
    context: 'Sıcak havada vücuttaki kan, deri yüzeyine yakın damarlara daha çok yönlendirilir. Kan ayrıca oksijen, besin, hormon ve atık maddeleri taşır.',
    prompt: 'Dolaşım sisteminin homeostazideki rolünü gösteren basit bir model (akış şeması) oluşturunuz: kalp, akciğer, doku ve böbrek arasında kanın taşıdığı maddeleri yazınız.',
    answer: 'Örnek model:\nAkciğer → (O₂ alır, CO₂ bırakır) → kalp → doku hücreleri (O₂, besin, hormon bırakır; CO₂ ve atık alır) → böbrek (üre ve fazla suyu bırakır) → kalp → akciğer.\nKan ayrıca ısıyı vücuda dağıtır; deri damarları genişleyip daralarak sıcaklık dengesine katkı sağlar. Böylece iç ortamın madde, gaz ve sıcaklık dengesi korunur.',
    rubric: [
      ['Akciğer-kalp-doku arasındaki taşınmayı modelledim.', 6],
      ['Böbrek ve atık taşınmasını ekledim.', 5],
      ['Sıcaklık dengesine katkısını yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.11.2.7',
    context: 'Bir sporcu koşarken kanındaki CO₂ miktarı artıyor ve nefes alıp verme hızı yükseliyor. Koşu bitince solunum yavaş yavaş normale dönüyor.',
    prompt: 'Solunum sisteminin homeostazideki rolünü bu durumdan kanıt göstererek açıklayınız. CO₂ artışının kanın pH’sine etkisini yazınız.',
    answer: 'Kasların çalışmasıyla CO₂ üretimi artar. Omurilik soğanı kandaki CO₂ artışını algılar ve solunum hızını artırır; fazla CO₂ akciğerlerden atılır, O₂ alımı artar. CO₂ normale dönünce solunum yavaşlar (negatif geri bildirim).\nCO₂ suyla karbonik asit oluşturduğu için kanda CO₂ artışı pH’yi düşürür (asitleştirir); hızlı solunum pH’yi normale döndürür.',
    rubric: [
      ['Kanıtla solunumun hızlanmasını açıkladım.', 5],
      ['pH etkisini yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.11.2.8',
    context: 'Çok su içen bir kişinin idrarı açık renkli ve bol; terleyip az su içen bir kişinin idrarı koyu renkli ve az oluyor.',
    prompt: 'Bu farkı böbreklerin ve ADH hormonunun işleviyle açıklayınız. Böbreklerin homeostaziye bir başka katkısını yazınız.',
    answer: 'Vücutta su azaldığında hipofizden ADH salgılanır; ADH böbrek kanalcıklarından suyun geri emilimini artırır, idrar az ve koyu olur. Çok su içildiğinde ADH salgısı azalır, su geri emilmez, bol ve açık renkli idrar oluşur.\nBaşka katkı: Kandaki üre gibi azotlu atıkları uzaklaştırır; tuz (Na⁺, K⁺) dengesini ve kan pH’sini düzenler.',
    rubric: [
      ['ADH ile su geri emilimini açıkladım.', 6],
      ['İki durumdaki farkı ilişkilendirdim.', 5],
      ['Başka bir katkıyı yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.11.2.9',
    context: 'Bir öğrenci “Homeostaziyi tek bir sistem sağlar; vücut ısısını yalnızca deri, su dengesini yalnızca böbrek düzenler.” diyor.',
    prompt: 'Bu görüşü eleştiriniz. Uzun bir koşu sırasında en az üç sistemin eş güdümlü çalışmasını örnekle açıklayınız.',
    answer: 'Görüş yanlıştır; homeostazi sistemlerin birlikte çalışmasıyla sağlanır.\nKoşu örneği: Sinir sistemi (hipotalamus) sıcaklık artışını algılar ve terlemeyi başlatır; dolaşım sistemi kanı kaslara ve deriye yönlendirir; solunum sistemi daha çok O₂ alıp CO₂ atar; boşaltım sistemi ADH etkisiyle su kaybını azaltır; endokrin sistem (glukagon, adrenalin) kan şekerini yükseltir.',
    rubric: [
      ['Görüşün yanlışlığını gerekçesiyle yazdım.', 4],
      ['Üç sistemin birlikte çalışmasını örnekle açıkladım.', 6],
    ],
  },
  {
    outcome: 'BİY.11.2.10',
    context: 'Bir kişi kızgın güneş altında uzun süre su içmeden çalıştıktan sonra baş dönmesi, bulantı ve aşırı yorgunluk yaşıyor; vücut sıcaklığı 40 °C’ye çıkıyor.',
    prompt: 'Bu durumda homeostazinin hangi yönlerden bozulduğunu açıklayan bir hipotez kurunuz. Ortaya çıkabilecek bir sağlık sorununu ve korunma önerisini yazınız.',
    answer: 'Hipotez: “Uzun süre su içmeden terleyen kişinin vücudunda su ve tuz kaybı arttığı için terleme ile serinleme yetersiz kalmış, vücut sıcaklığı düzenlenemediği için belirtiler ortaya çıkmıştır.”\nSorun: Sıcak çarpması (ve sıvı kaybı/dehidrasyon); yüksek sıcaklık enzimlere ve beyne zarar verebilir.\nKorunma: Sıcak saatlerde güneşten korunmak, sık sık su içmek, açık renkli ince giysiler giymek, ara vermek.',
    rubric: [
      ['Homeostazinin bozulmasıyla ilgili hipotez kurdum.', 6],
      ['Bir sağlık sorununu yazdım.', 5],
      ['Korunma önerisini yazdım.', 4],
    ],
  },
];
