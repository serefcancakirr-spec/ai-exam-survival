// Stage 46A: grade 9 Biyoloji "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same learning
// outcome and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet; texts and questions are written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'BİY.9.1.1',
    context:
      'Çiçek hastalığı yüzyıllar boyunca milyonlarca insanın ölümüne yol açtı. 1796’da Edward Jenner, inek çiçeği geçiren sağıcıların çiçek hastalığına yakalanmadığını gözlemledi ve ilk aşıyı geliştirdi. Dünya genelinde yapılan aşılama kampanyaları sonucunda Dünya Sağlık Örgütü 1980’de çiçek hastalığının dünyadan tamamen silindiğini ilan etti.',
    prompt:
      '1.1. Aşının geliştirilmesinin insan hayatına iki katkısını açıklayınız. (10 puan)\n1.2. Bir kişi “Bugün birçok hastalık artık görülmüyor; bu yüzden çocuklara aşı yapmaya gerek kalmadı.” diyor. Bu görüşü bilimsel gerekçelerle sorgulayınız. (10 puan)',
    answer:
      '1.1. Aşılar bulaşıcı hastalıklardan ölümleri ve sakatlıkları büyük ölçüde azaltmış, insan ömrünü uzatmıştır. Hastalıkların salgın hâlinde yayılması önlenmiş, çiçek hastalığı gibi bir hastalık tamamen ortadan kaldırılmıştır. (Tedavi masraflarının azalması, koruyucu sağlık anlayışının gelişmesi de kabul edilir.)\n1.2. Görüş yanlıştır. Birçok hastalığın görülmemesi, toplumun büyük bölümünün aşılı olmasının sonucudur. Aşılama azalırsa mikroplar dünyanın başka yerlerinden yeniden gelebilir ve hastalıklar tekrar yayılabilir (örneğin kızamık salgınları). Ayrıca aşı olamayan bebekler ve hastalar, çevrelerindekilerin aşılı olmasıyla korunur (toplum bağışıklığı).',
    rubric: [
      ['1.1. Birinci katkıyı açıkladım.', 5],
      ['1.1. İkinci katkıyı açıkladım.', 5],
      ['1.2. Görüşün yanlış olduğunu belirttim.', 3],
      ['1.2. Hastalıkların geri dönebileceğini / toplum bağışıklığını gerekçe olarak açıkladım.', 7],
    ],
  },
  {
    outcome: 'BİY.9.1.2',
    context:
      'Bir 9. sınıf çalışma grubu “Işığın rengi marul fidelerinin büyümesini etkiler mi?” sorusunu araştırıyor. Grup, aynı boydaki 30 fideyi üç gruba ayırıp kırmızı, mavi ve beyaz ışık altında, aynı toprak, su ve sıcaklıkta üç hafta yetiştiriyor. Fidelerin boylarını her hafta ölçüp tabloya kaydediyorlar. Sonuçlarını, aynı konuda yapılmış başka çalışmalarla karşılaştırıyorlar. Öğretmenleri, deneyi bir sınıfın daha tekrar etmesini öneriyor.',
    prompt:
      '2.1. Bu araştırma sürecinde bilimin doğasına ilişkin iki özelliği belirleyerek her birini süreçteki bir durumla ilişkilendiriniz. (10 puan)\n2.2. Gruptaki iki öğrenci şu iddiaları ileri sürüyor. Her iddianın bilimsel açıdan doğru olup olmadığını gerekçesiyle değerlendiriniz. (10 puan)\nDeniz: “Deneyi bir kez yaptık; çıkan sonuç artık kesin ve değişmez bir bilgidir.”\nEmre: “Bilimsel bilgi, gözlem ve deneylerden elde edilen kanıtlara dayanır.”',
    answer:
      '2.1. Örnekler: Bilimsel bilgi gözlem ve deneye dayanır (fidelerin boyları ölçülüp kaydediliyor). Bilimsel çalışmalar tekrarlanabilir olmalıdır (öğretmenin deneyin tekrar edilmesini önermesi). Bilim insanları çalışmalarını paylaşır ve karşılaştırır (sonuçların başka çalışmalarla karşılaştırılması). Kontrollü deneylerde tek değişken değiştirilir (yalnızca ışık rengi farklı).\n2.2. Deniz’in iddiası yanlıştır: Bilimsel bilgi kesin değildir; yeni kanıtlarla değişebilir. Tek bir deney yeterli değildir, sonuçların tekrarlanması gerekir.\nEmre’nin iddiası doğrudur: Bilimsel bilgi, gözlem ve deneylerden elde edilen, tekrar edilebilen kanıtlara dayanır.',
    rubric: [
      ['2.1. Birinci özelliği süreçteki bir durumla ilişkilendirdim.', 5],
      ['2.1. İkinci özelliği süreçteki bir durumla ilişkilendirdim.', 5],
      ['2.2. Deniz’in iddiasının yanlış olduğunu gerekçesiyle yazdım.', 5],
      ['2.2. Emre’nin iddiasının doğru olduğunu gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context:
      'Bir öğrenci, evlerine yeni gelen yavru kediyi bir hafta gözlemleyip not alıyor:\nA. Kedi her gün mama yiyor ve su içiyor.\nB. Bir haftada 150 gram kilo alıyor.\nC. Kum kabına dışkı ve idrar bırakıyor.\nÇ. Uyurken göğsü düzenli olarak inip kalkıyor.\nD. Tüy yumağı önüne atılınca hemen zıplayıp yakalıyor.\nÖğrenci ayrıca, mayalanmaya bırakılan hamurun kabardığını, hamurda küçük gaz boşlukları oluştuğunu ve sıcak ortamda hamurun daha hızlı kabardığını gözlemliyor.',
    prompt:
      '3.1. A–D gözlemlerini canlıların ortak özellikleriyle eşleştiriniz. (10 puan)\n3.2. Hamurdaki gözlemlerin, hamurda canlı bir organizma (maya mantarı) bulunduğunu nasıl desteklediğini canlıların ortak özelliklerinden yararlanarak açıklayınız. (10 puan)',
    answer:
      '3.1. A: beslenme · B: büyüme ve gelişme · C: boşaltım · Ç: solunum · D: uyarılara tepki.\n3.2. Maya mantarları hamurdaki şekeri besin olarak kullanır (beslenme ve metabolizma). Bu sırada solunum (fermantasyon) yaparak karbondioksit gazı çıkarır; gaz boşlukları hamuru kabartır. Sıcak ortamda kabarmanın hızlanması, canlıdaki enzimli tepkimelerin sıcaklıkla hızlanmasıyla ve mayaların çoğalmasıyla açıklanır. Bunlar canlılığa özgü özelliklerdir.',
    rubric: [
      ['3.1. Beş gözlemi doğru özellikle eşleştirdim (her biri 2 puan).', 10],
      ['3.2. Gaz oluşumunu mayanın beslenmesi ve solunumuyla ilişkilendirdim.', 6],
      ['3.2. Sıcaklıkla hızlanmayı metabolizma veya çoğalmayla açıkladım.', 4],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context:
      'I. Pencere kenarındaki bir saksı bitkisinin gövdesi birkaç gün içinde ışığa doğru eğiliyor.\nII. Bir müzede 2000 yıllık olduğu tahmin edilen hurma tohumları, uygun koşullarda ekildiğinde çimlenerek fideye dönüşüyor.',
    prompt:
      '4.1. I. gözlem canlıların hangi ortak özelliğini göstermektedir? Gözleme dayanarak açıklayınız. (5 puan)\n4.2. II. gözlemdeki tohumların yıllarca hiç büyümeden beklemesine rağmen canlı sayılmasının nedenini açıklayınız. (5 puan)',
    answer:
      '4.1. Uyarılara tepki: Bitki, ışık uyarısına gövdesini ışığa doğru büyüterek (eğilerek) tepki verir.\n4.2. Tohumun içinde canlı bir embriyo vardır. Kuru tohumda metabolizma durmaz, çok yavaşlar; uygun su ve sıcaklık koşulları oluşunca metabolizma hızlanır, tohum çimlenip büyür. Bu yüzden tohum canlıdır.',
    rubric: [
      ['4.1. Uyarılara tepki özelliğini gözlemle açıkladım.', 5],
      ['4.2. Tohumda metabolizmanın yavaşladığını, uygun koşulda hızlandığını açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context:
      'I. Su ayıları (tardigradlar), kuraklıkta vücut suyunun neredeyse tamamını kaybedip kuru bir topa dönüşür. Bu hâlde yıllarca bekleyebilir, su bulunca yeniden hareket etmeye ve beslenmeye başlar.\nII. Tuzlu suya bırakılan bir ip üzerinde günler içinde tuz kristalleri oluşuyor ve kristaller giderek büyüyor.',
    prompt:
      '5.1. Su ayısının kuru hâldeyken de canlı kabul edilmesinin nedenini açıklayınız. (5 puan)\n5.2. Tuz kristallerinin büyümesine rağmen canlı sayılmamasının nedenini canlıların ortak özelliklerinden yararlanarak açıklayınız. (5 puan)',
    answer:
      '5.1. Su ayısı hücresel yapıya sahiptir; kuru hâlde metabolizması durma noktasına gelecek kadar yavaşlar ama hücreleri ve kalıtım maddesi korunur. Uygun koşullarda beslenme, hareket, üreme gibi canlılık özelliklerini yeniden gösterir.\n5.2. Kristaller yalnızca dışarıdan madde eklenerek büyür. Hücreleri, metabolizmaları yoktur; beslenme, solunum, boşaltım yapmaz, uyarılara tepki vermez ve kendine benzer yavru oluşturmazlar. Bu yüzden büyüme tek başına canlılık ölçütü değildir.',
    rubric: [
      ['5.1. Hücresel yapının korunduğunu ve uygun koşulda canlılık özelliklerinin geri geldiğini açıkladım.', 5],
      ['5.2. Kristalin hücre ve metabolizmaya sahip olmadığını açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.5',
    context:
      'I. Sıcak bir yaz gününde koşu yapan bir öğrenci terliyor; ter buharlaştıkça serinlediğini hissediyor.\nII. 30 metre boyundaki bir çam ağacında su, köklerden en üstteki yapraklara kadar ince borucuklar içinde kesintisiz bir sütun hâlinde taşınıyor.',
    prompt:
      '6.1. I. durum suyun hangi özelliğiyle ilgilidir? Açıklayınız. (5 puan)\n6.2. II. durum suyun hangi özellikleriyle açıklanabilir? (5 puan)',
    answer:
      '6.1. Suyun buharlaşma ısısının yüksek olması: Suyun buharlaşması için çok ısı gerekir. Deri üzerindeki ter buharlaşırken vücuttan ısı alır ve vücut serinler.\n6.2. Kohezyon ve adezyon: Su molekülleri birbirini çeker (kohezyon), bu yüzden su sütunu kopmaz. Su molekülleri borucukların duvarına da tutunur (adezyon). Bu iki özellik, yapraklardan buharlaşan suyun yerine yenisinin yukarı çekilmesini sağlar.',
    rubric: [
      ['6.1. Yüksek buharlaşma ısısını ve vücuttan ısı alınmasını açıkladım.', 5],
      ['6.2. Kohezyon ve adezyon özelliklerini açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.5',
    context:
      'Bir sağlık dergisinde şu bilgiler yer alıyor:\n• İyot, tiroit bezinin hormon üretmesi için gereklidir. İyot eksikliğinde tiroit bezi büyüyebilir (guatr), yorgunluk ve çocuklarda gelişme geriliği görülebilir.\n• Kalsiyum, kemik ve dişlerin yapısına katılır; kasların kasılmasında ve kanın pıhtılaşmasında görev alır.',
    prompt:
      'İyot ve kalsiyum minerallerinin vücuttaki görevlerini, eksikliklerinde ortaya çıkabilecek sorunlarla ilişkilendirerek açıklayınız. Her mineral için bir besin kaynağı yazınız.',
    answer:
      'İyot: Tiroit hormonlarının yapısına katılır; bu hormonlar metabolizma hızını düzenler. Eksikliğinde hormon yeterince üretilemez; guatr, yorgunluk ve çocuklarda gelişme geriliği görülür. Kaynak: iyotlu tuz, deniz ürünleri.\nKalsiyum: Kemik ve dişleri sağlamlaştırır, kas kasılması ve kanın pıhtılaşması için gereklidir. Eksikliğinde kemik erimesi (osteoporoz), diş sorunları, kas krampları ve kanamanın geç durması görülebilir. Kaynak: süt, yoğurt, peynir, yeşil yapraklı sebzeler.',
    rubric: [
      ['İyodun görevini eksikliğindeki sorunla ilişkilendirdim.', 4],
      ['Kalsiyumun görevini eksikliğindeki sorunla ilişkilendirdim.', 4],
      ['Her iki mineral için doğru bir besin kaynağı yazdım.', 2],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'BİY.9.1.1',
    context:
      'I. 1665’te Robert Hooke, kendi yaptığı mikroskopla mantarı inceleyip “hücre” kavramını kullandı. Birkaç yıl sonra Antonie van Leeuwenhoek, bir damla suda gözle görülemeyen canlılar (mikroorganizmalar) olduğunu gösterdi.\nII. 1953’te Rosalind Franklin’in X-ışını görüntülerinden de yararlanılarak DNA’nın çift sarmal yapısı ortaya konuldu. Bugün DNA testleriyle kalıtsal hastalıklar önceden belirlenebiliyor.',
    prompt:
      '1.1. Mikroskobun geliştirilmesinin insan hayatına iki katkısını açıklayınız. (10 puan)\n1.2. DNA’nın yapısının çözülmesinin insan hayatına bir katkısını yazınız. Kişilerin DNA bilgilerinin kullanılmasıyla ilgili ortaya çıkabilecek bir sorunu sorgulayınız. (10 puan)',
    answer:
      '1.1. Hastalıklara mikroorganizmaların yol açtığı anlaşıldı; hijyen, sterilizasyon ve aşı gibi korunma yöntemleri gelişti. Hücrelerin incelenmesiyle hastalıkların teşhisi (kan, doku incelemesi) kolaylaştı. (Besinlerin bozulmasının nedeninin anlaşılması da kabul edilir.)\n1.2. Katkı: Kalıtsal hastalıkların erken teşhisi, suçluların ve kayıp kişilerin kimliğinin belirlenmesi, ilaç ve tedavi geliştirilmesi. Sorgulama: DNA bilgisi kişiye özeldir. İzin alınmadan kullanılması ya da sigorta şirketleri, işverenler gibi kurumlarla paylaşılması kişilerin ayrımcılığa uğramasına yol açabilir; bu bilgilerin gizliliği korunmalıdır.',
    rubric: [
      ['1.1. Birinci katkıyı açıkladım.', 5],
      ['1.1. İkinci katkıyı açıkladım.', 5],
      ['1.2. DNA’nın yapısının çözülmesinin bir katkısını yazdım.', 4],
      ['1.2. DNA bilgisinin kullanımıyla ilgili bir sorunu (gizlilik, ayrımcılık) sorguladım.', 6],
    ],
  },
  {
    outcome: 'BİY.9.1.2',
    context:
      '1840’larda Viyana’daki bir hastanede doktor Ignaz Semmelweis, doktorların çalıştığı doğum bölümünde annelerin ölüm oranının, ebelerin çalıştığı bölüme göre çok yüksek olduğunu fark etti. Doktorların otopsiden çıkıp ellerini yıkamadan doğuma girdiğini gözlemledi. Ellerin klorlu suyla yıkanmasını zorunlu tuttuğunda ölüm oranı hızla düştü. Ancak birçok doktor bu fikri uzun süre kabul etmedi. Yıllar sonra mikropların hastalığa yol açtığı başka bilim insanlarınca kanıtlanınca Semmelweis’ın haklı olduğu anlaşıldı.',
    prompt:
      '2.1. Bu olayda bilimin doğasına ilişkin iki özelliği belirleyerek her birini olaydaki bir durumla ilişkilendiriniz. (10 puan)\n2.2. Aşağıdaki ifadelerin gözlem mi çıkarım mı olduğunu gerekçesiyle belirleyiniz. (10 puan)\nI. “Doktorların bölümünde ölüm oranı ebelerin bölümünden yüksektir.”\nII. “Doktorların ellerinde ölüme yol açan bir madde taşınmaktadır.”',
    answer:
      '2.1. Örnekler: Bilimsel bilgi gözlem ve kanıta dayanır (ölüm oranlarının karşılaştırılması, el yıkamayla oranın düşmesi). Bilimsel bilgi değişebilir, yeni kanıtlarla kabul görür (fikrin önce reddedilmesi, mikropların kanıtlanmasıyla kabul edilmesi). Bilim toplumsal ve kültürel etkilerden etkilenir (doktorların alışkanlıkları nedeniyle fikri reddetmesi). Bilim insanları yaratıcıdır ve sorgular (Semmelweis’ın farkı fark edip nedenini araştırması).\n2.2. I. Gözlemdir: Kayıtlardan doğrudan elde edilen, ölçülebilen bir bilgidir.\nII. Çıkarımdır: Gözlemlere dayanılarak yapılan bir yorumdur; madde o dönemde görülmemiştir.',
    rubric: [
      ['2.1. Birinci özelliği olaydaki bir durumla ilişkilendirdim.', 5],
      ['2.1. İkinci özelliği olaydaki bir durumla ilişkilendirdim.', 5],
      ['2.2. I. ifadenin gözlem olduğunu gerekçesiyle belirttim.', 5],
      ['2.2. II. ifadenin çıkarım olduğunu gerekçesiyle belirttim.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context:
      'Bir öğrenci, ıslak pamuk üzerine koyduğu fasulye tohumunu bir hafta gözlemliyor:\nA. Tohum su alıp şişiyor, kabuğu çatlıyor.\nB. Kapalı kapta tutulan çimlenen tohumların bulunduğu kabın havasında oksijen azalıyor, karbondioksit artıyor.\nC. Kök aşağıya, gövde yukarıya doğru uzuyor; kap yan yatırılınca kök yine aşağıya doğru kıvrılıyor.\nÇ. Bir haftada fidenin boyu 8 cm oluyor, ilk yapraklar açılıyor.\nÖğrenci ayrıca bir mumun yanışını inceliyor: Mum yanarken oksijen harcıyor, karbondioksit ve su buharı çıkarıyor, ısı veriyor.',
    prompt:
      '3.1. B, C ve Ç gözlemlerini canlıların ortak özellikleriyle eşleştirerek açıklayınız. (10 puan)\n3.2. Mumun yanışı da oksijen harcayıp karbondioksit çıkardığı hâlde mumun canlı sayılmamasının nedenlerini açıklayınız. (10 puan)',
    answer:
      '3.1. B: Solunum — tohum hücreleri oksijen kullanarak enerji üretir, karbondioksit verir. C: Uyarılara tepki — kök yer çekimine, gövde ışığa ve yer çekimine göre yönelir. Ç: Büyüme ve gelişme — boy uzar, yeni organlar (yapraklar) oluşur.\n3.2. Mum hücrelerden oluşmaz. Yanma kontrolsüz bir olaydır; mum beslenmez, büyümez, kendini onaramaz, uyarılara tepki vermez, çoğalmaz. Canlıda ise enerji hücre içinde enzimlerle, kontrollü ve basamaklı olarak üretilir. Tek bir özellik (oksijen harcama) canlılık için yeterli değildir.',
    rubric: [
      ['3.1. B gözlemini solunumla açıkladım.', 3],
      ['3.1. C gözlemini uyarılara tepkiyle açıkladım.', 4],
      ['3.1. Ç gözlemini büyüme ve gelişmeyle açıkladım.', 3],
      ['3.2. Mumun hücresel yapısı olmadığını yazdım.', 4],
      ['3.2. Mumun diğer canlılık özelliklerini göstermediğini / tek özelliğin yeterli olmadığını açıkladım.', 6],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context:
      'Yoğurt yapımında ılık süte biraz yoğurt (maya) eklenir. Bir öğrenci, mayalanan sütten saat başı birer damla alıp mikroskopta inceliyor. Bakterilerin sayısının her saat arttığını, sütün zamanla koyulaştığını ve tadının ekşidiğini gözlemliyor.',
    prompt:
      '4.1. Bakteri sayısının artması canlıların hangi ortak özelliğini gösterir? Açıklayınız. (5 puan)\n4.2. Sütün ekşimesi bakterilerin hangi ortak özelliğinin sonucudur? Açıklayınız. (5 puan)',
    answer:
      '4.1. Üreme (çoğalma): Bakteriler bölünerek çoğalır; kendilerine benzer yeni bireyler oluşturur.\n4.2. Beslenme ve metabolizma: Bakteriler sütteki şekeri (laktoz) besin olarak kullanır ve bu sırada laktik asit üretir; asit sütü ekşitip koyulaştırır.',
    rubric: [
      ['4.1. Üreme özelliğini gözlemle açıkladım.', 5],
      ['4.2. Beslenme/metabolizma ile asit oluşumunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context:
      'I. Bir öğrenci, ormanda gördüğü şapkalı mantar için “Hareket etmediği ve yeşil olmadığı için mantar canlı değildir.” diyor.\nII. Virüsler yalnızca canlı bir hücrenin içine girdiklerinde çoğalabilir; hücre dışında hiçbir canlılık belirtisi göstermez ve kristal hâline getirilebilir.',
    prompt:
      '5.1. Öğrencinin mantarla ilgili görüşünü bilimsel olarak değerlendiriniz. (5 puan)\n5.2. Virüslerin canlılık özelliği gösterdiği ve göstermediği birer durumu yazınız. (5 puan)',
    answer:
      '5.1. Görüş yanlıştır. Hareket etmek ve yeşil olmak canlılık ölçütü değildir. Mantarlar hücrelerden oluşur, beslenir (çürükçül), solunum yapar, büyür ve sporlarla çoğalır; bu yüzden canlıdır.\n5.2. Canlılık özelliği gösterdiği durum: Canlı bir hücrenin içinde kalıtım maddesini kullanarak çoğalır. Göstermediği durum: Hücre dışında beslenmez, solunum yapmaz, metabolizması yoktur; kristal hâline getirilebilir. Hücresel yapıları yoktur.',
    rubric: [
      ['5.1. Görüşün yanlış olduğunu mantarın canlılık özellikleriyle açıkladım.', 5],
      ['5.2. Virüslerin canlılık özelliği gösterdiği ve göstermediği birer durumu yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.5',
    context:
      'I. Kışın bir gölün yüzeyi buzla kaplanıyor ama buzun altındaki suda balıklar yaşamaya devam ediyor.\nII. Kanda taşınan besinlerin, minerallerin ve atık maddelerin büyük bölümü suda çözünmüş hâlde taşınır.',
    prompt:
      '6.1. I. durumu suyun hangi özelliğiyle açıklarsınız? (5 puan)\n6.2. II. durum suyun hangi özelliğiyle ilgilidir? Canlılar için önemini açıklayınız. (5 puan)',
    answer:
      '6.1. Buzun yoğunluğu sıvı sudan küçüktür; buz suyun üstünde yüzer ve yalıtım tabakası oluşturarak alttaki suyun donmasını önler. (Suyun özgül ısısının yüksek olması, sıcaklığın yavaş değişmesini sağlar; bu da kabul edilir.)\n6.2. Su iyi bir çözücüdür: Birçok madde suda çözünür. Bu sayede besinler ve mineraller hücrelere taşınır, atıklar vücuttan uzaklaştırılır; hücredeki tepkimeler suda gerçekleşir.',
    rubric: [
      ['6.1. Buzun yoğunluğunun küçük olup yüzmesini ve yalıtım sağlamasını açıkladım.', 5],
      ['6.2. Suyun iyi bir çözücü olmasını ve taşımadaki önemini açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.5',
    context:
      'Bir bilim dergisindeki “Vücudumuzun Küçük Yardımcıları” başlıklı yazıda şu bilgiler veriliyor:\n• Demir, kırmızı kan hücrelerindeki hemoglobinin yapısına katılır.\n• Sodyum ve potasyum, sinir hücrelerinde uyarıların iletilmesinde ve vücudun su dengesinde görev alır.',
    prompt:
      'Demir ile sodyum-potasyum minerallerinin görevlerini, eksikliklerinde ortaya çıkabilecek sorunlarla ilişkilendirerek açıklayınız. Her biri için bir besin kaynağı yazınız.',
    answer:
      'Demir: Hemoglobinin yapısına katılarak oksijenin kanla taşınmasını sağlar. Eksikliğinde kansızlık (anemi), yorgunluk, halsizlik ve solgunluk görülür. Kaynak: kırmızı et, baklagiller, yeşil yapraklı sebzeler.\nSodyum-potasyum: Sinir uyarılarının iletilmesini, kasların çalışmasını ve su dengesini sağlar. Eksikliğinde kas krampları, kas güçsüzlüğü, kalp ritminde düzensizlik, su dengesinin bozulması görülebilir. Kaynak: sodyum için tuz; potasyum için muz, patates, kuru meyveler.',
    rubric: [
      ['Demirin görevini eksikliğindeki sorunla ilişkilendirdim.', 4],
      ['Sodyum-potasyumun görevini eksikliğindeki sorunla ilişkilendirdim.', 4],
      ['Her biri için doğru bir besin kaynağı yazdım.', 2],
    ],
  },
];

export const TERM9_BIOLOGY: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
