// Stage 33B-1: grade 9 Biyoloji open-ended "yazılı" questions, one per learning outcome (BİY.9.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const BIOLOGY9_OPEN: MaarifSeed[] = [
  {
    outcome: 'BİY.9.1.1',
    context: '1928’de Alexander Fleming, unuttuğu bir bakteri kültüründe küf mantarının çevresinde bakterilerin üremediğini fark etti. Bu gözlem penisilinin bulunmasını sağladı.',
    prompt: 'Bu buluşun insan hayatına iki katkısını yazınız. Biyolojideki başka bir dönüm noktasını ve insan hayatına katkısını açıklayınız.',
    answer: 'Penisilin: bakteriyel enfeksiyonların tedavi edilebilmesi, ameliyat ve yaralanmalardan sonra ölümlerin azalması, ortalama yaşam süresinin uzaması.\nBaşka dönüm noktaları: mikroskobun icadı (hücrenin keşfi), aşının bulunması (Jenner, Pasteur), DNA’nın yapısının bulunması (genetik hastalıkların tanısı), insan genom projesi.',
    rubric: [
      ['Penisilinin iki katkısını yazdım.', 6],
      ['Başka bir dönüm noktası yazdım.', 4],
      ['Onun insan hayatına katkısını açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.2',
    context: 'Bir öğrenci “Bitkiler ışıkta daha hızlı büyür.” düşüncesini sınamak için aynı türden 10 fasulye fidesinin 5’ini aydınlık, 5’ini karanlık bir dolaba koyuyor. Her gün aynı miktar su veriyor ve boylarını ölçüyor.',
    prompt: 'Bu araştırmadaki hipotezi, bağımlı ve bağımsız değişkeni, kontrol (sabit) değişkenleri yazınız. Elde edilen sonucun neden kesin bir gerçek olarak kabul edilmemesi gerektiğini bilimin doğasıyla açıklayınız.',
    answer: 'Hipotez: Işık alan fideler, almayanlardan daha hızlı büyür.\nBağımsız değişken: ışık. Bağımlı değişken: fidenin boyu (büyüme). Sabit: tür, su miktarı, toprak, sıcaklık, süre.\nBilimsel bilgi yeni kanıtlarla değişebilir; deneyin tekrarlanması, daha çok örnekle doğrulanması gerekir. Tek deneyle kesin genelleme yapılamaz.',
    rubric: [
      ['Hipotezi yazdım.', 3],
      ['Bağımlı ve bağımsız değişkeni yazdım.', 4],
      ['Kontrol değişkenlerini yazdım.', 3],
      ['Bilimsel bilginin değişebilir/sınanabilir olduğunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.3',
    context: 'Bir ilaç firması yeni bir ilacı, gönüllülere ilacın yan etkilerini anlatmadan denemek istiyor. Başka bir araştırmacı ise deney hayvanlarını gereğinden çok kullanıyor.',
    prompt: 'Bu iki durumda hangi bilim etiği ilkelerinin çiğnendiğini açıklayınız. Bilimsel araştırmaların etiğe uygun olması için üç kural yazınız.',
    answer: 'İlaç denemesi: Gönüllülerin bilgilendirilmiş onamı alınmamıştır; katılımcıların sağlığı ve hakları korunmamaktadır.\nHayvan deneyi: Hayvanların gereksiz kullanılması ve acı çektirilmesi etiğe aykırıdır (azaltma, iyileştirme, yerine koyma ilkeleri).\nKurallar: Etik kurul onayı almak, katılımcıları bilgilendirip yazılı onam almak, verileri dürüstçe raporlamak (uydurmamak, çarpıtmamak), başkalarının çalışmalarına kaynak göstermek, kişisel verileri gizli tutmak.',
    rubric: [
      ['İlaç denemesindeki etik ihlali açıkladım.', 4],
      ['Hayvan deneyindeki etik ihlali açıkladım.', 4],
      ['Üç bilim etiği kuralı yazdım.', 7],
    ],
  },
  {
    outcome: 'BİY.9.1.4',
    context: 'Okul bahçesinde bir öğrenci bir mantar, bir kertenkele, bir çam ağacı ve bir taş inceliyor.',
    prompt: 'Canlıların ortak özelliklerinden dördünü yazınız. Bu özelliklerden yararlanarak taşın neden cansız olduğunu açıklayınız.',
    answer: 'Ortak özellikler: hücreden oluşma, beslenme, solunum (enerji üretme), büyüme ve gelişme, üreme, uyarılara tepki verme, boşaltım, hareket, metabolizma, homeostazi.\nTaş hücreden oluşmaz, beslenmez, solunum yapmaz, üremez ve uyarılara tepki vermez; bu yüzden cansızdır.',
    rubric: [
      ['Dört ortak özellik yazdım.', 8],
      ['Taşın cansız olduğunu bu özelliklerle açıkladım.', 7],
    ],
  },
  {
    outcome: 'BİY.9.1.5',
    context: 'Sporcular uzun antrenmanlardan sonra sadece su değil, mineral içeren içecekler de tüketir. Hekimler kemik sağlığı için kalsiyum, kansızlık için demir önerebilir.',
    prompt: 'Suyun canlılar için iki önemini yazınız. Kalsiyum ve demir minerallerinin vücuttaki görevlerini açıklayınız. Terlemeyle kaybedilen minerallerin neden yerine konması gerektiğini yazınız.',
    answer: 'Su: çözücüdür, maddelerin taşınmasını sağlar, vücut ısısını düzenler, kimyasal tepkimelerin ortamıdır.\nKalsiyum: kemik ve diş yapısına katılır, kas kasılması ve kanın pıhtılaşmasında görev alır. Demir: hemoglobinin yapısına katılır, oksijen taşınmasını sağlar.\nTerlemeyle sodyum, potasyum gibi mineraller kaybedilir; bunlar sinir iletimi, kas çalışması ve su dengesi için gerekli olduğundan yerine konmalıdır.',
    rubric: [
      ['Suyun iki önemini yazdım.', 4],
      ['Kalsiyumun görevini yazdım.', 3],
      ['Demirin görevini yazdım.', 3],
      ['Kaybedilen minerallerin önemini açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.6',
    context: 'Bir öğrencinin kahvaltısı: ekmek, zeytinyağı, peynir, yumurta ve bal.',
    prompt: 'Bu besinlerde baskın olan organik molekülleri (karbohidrat, lipit, protein) belirleyiniz. Bu üç molekülün yapı birimlerini ve vücuttaki temel görevlerini yazınız.',
    answer: 'Ekmek ve bal: karbohidrat. Zeytinyağı: lipit. Peynir ve yumurta: protein (ve lipit).\nKarbohidrat: yapı birimi monosakkarit (glikoz), temel görev enerji sağlamak.\nLipit: yağ asidi ve gliserol; enerji deposu, ısı yalıtımı, hücre zarının yapısı.\nProtein: amino asit; yapıcı-onarıcı, enzim ve hormonların yapısı.',
    rubric: [
      ['Besinlerdeki baskın molekülleri belirledim.', 5],
      ['Üç molekülün yapı birimlerini yazdım.', 5],
      ['Üç molekülün görevlerini yazdım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.1.7',
    context: 'Laboratuvarda iyot çözeltisi, Biüret çözeltisi ve beyaz kâğıt kullanılarak patates, yumurta akı ve ceviz test ediliyor.',
    prompt: 'Her besinde hangi organik molekülün nasıl belirleneceğini ve gözlenecek sonucu yazınız. Deneyde kontrol grubu olarak ne kullanılabileceğini açıklayınız.',
    answer: 'Patates + iyot: mavi-mor renk → nişasta (karbohidrat).\nYumurta akı + Biüret: mor renk → protein.\nCeviz beyaz kâğıda sürtülür: kâğıtta yarı saydam yağ lekesi → lipit.\nKontrol: Aynı ayıraçlar saf suya damlatılır; renk değişmediği görülür ve sonuçlar karşılaştırılır.',
    rubric: [
      ['Nişasta testini ve sonucunu yazdım.', 4],
      ['Protein testini ve sonucunu yazdım.', 4],
      ['Lipit testini ve sonucunu yazdım.', 4],
      ['Kontrol grubunu açıkladım.', 3],
    ],
  },
  {
    outcome: 'BİY.9.1.8',
    context: 'Bir öğrenci, mideden alınmış pepsin enziminin proteini sindirme hızını farklı koşullarda ölçüyor:\npH 2, 37 °C: çok hızlı\npH 7, 37 °C: çok yavaş\npH 2, 5 °C: yavaş\npH 2, 70 °C: tepkime yok',
    prompt: 'Sonuçlara göre pepsinin en iyi çalıştığı koşulları yazınız. 5 °C ve 70 °C’deki sonuçları enzimin yapısıyla açıklayınız.',
    answer: 'Pepsin en iyi pH 2 (asidik) ve 37 °C’de çalışır.\n5 °C: Moleküllerin hareketi azalır, enzim–substrat karşılaşması seyrekleşir; tepkime yavaşlar ama enzim bozulmaz.\n70 °C: Protein yapısındaki enzim yüksek sıcaklıkta bozulur (denatüre olur), aktif bölgesi değişir ve çalışmaz.',
    rubric: [
      ['En uygun koşulları (pH 2, 37 °C) yazdım.', 5],
      ['Düşük sıcaklığın etkisini açıkladım.', 5],
      ['Yüksek sıcaklıkta enzimin bozulduğunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.2.1',
    context: 'Kas hücrelerinde mitokondri sayısı, pankreasın sindirim enzimi üreten hücrelerinde ise ribozom ve granüllü endoplazmik retikulum miktarı fazladır.',
    prompt: 'Bu organellerin görevlerini yazınız. Bu hücrelerde neden bu organellerin fazla olduğunu hücrenin işleviyle ilişkilendirerek açıklayınız.',
    answer: 'Mitokondri: hücresel solunumla ATP (enerji) üretir. Ribozom: protein sentezler. Granüllü ER: sentezlenen proteinleri taşır ve işler.\nKas hücresi kasılmak için çok enerji harcar; bu yüzden mitokondri fazladır. Pankreas hücreleri protein yapılı enzim salgılar; bu yüzden ribozom ve granüllü ER fazladır (Golgi ile paketlenip salgılanır).',
    rubric: [
      ['Üç organelin görevini yazdım.', 6],
      ['Kas hücresindeki durumu açıkladım.', 4],
      ['Pankreas hücresindeki durumu açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.2.2',
    context: 'a) Oksijenin akciğerdeki hava keseciklerinden kana geçmesi\nb) Bağırsak hücresinin glikozu düşük derişimden yüksek derişime alması\nc) Ak yuvarların bakteriyi yutması\nç) Suyun bitki kökü hücrelerine girmesi',
    prompt: 'Her madde geçişinin türünü yazınız. Hangilerinde ATP harcandığını belirtiniz.',
    answer: 'a) Difüzyon (pasif). b) Aktif taşıma (ATP harcanır). c) Endositoz/fagositoz (ATP harcanır). ç) Osmoz (pasif).\nATP harcananlar: b ve c.',
    rubric: [
      ['Dört geçişin türünü doğru yazdım.', 10],
      ['ATP harcananları (b, c) belirttim.', 5],
    ],
  },
  {
    outcome: 'BİY.9.2.3',
    context: 'Bir öğrenci üç dilim patatesi saf su, %0,9’luk tuzlu su ve %10’luk tuzlu suya koyuyor. Bir saat sonra dilimlerin kütlesini ölçüyor.',
    prompt: 'Her ortamdaki patates diliminin kütlesinin nasıl değişeceğini tahmin ediniz ve suyun hareketiyle açıklayınız. Deneyin bağımsız ve bağımlı değişkenini yazınız.',
    answer: 'Saf su (hipotonik ortam): su hücreye girer, kütle artar.\n%0,9 tuzlu su (yaklaşık izotonik): belirgin değişim olmaz (patates hücreleri için yaklaşık).\n%10 tuzlu su (hipertonik): hücreden su çıkar, kütle azalır.\nSu, osmozla az yoğun çözeltiden çok yoğun çözeltiye geçer.\nBağımsız değişken: ortamın tuz derişimi; bağımlı değişken: kütle değişimi.',
    rubric: [
      ['Üç ortam için kütle değişimini doğru tahmin ettim.', 6],
      ['Osmozla açıkladım.', 5],
      ['Değişkenleri doğru yazdım.', 4],
    ],
  },
  {
    outcome: 'BİY.9.2.4',
    context: 'Kurt, köpek ve tilki aynı familyadan (Canidae); kurt ve köpek aynı cinstendir (Canis). Kurdun bilimsel adı Canis lupus’tur.',
    prompt: 'Sınıflandırma basamaklarını büyükten küçüğe sıralayınız. Bilimsel adlandırmada (ikili adlandırma) kullanılan kuralları açıklayınız. Kurt ile köpek mi, kurt ile tilki mi daha çok ortak özellik taşır? Gerekçesiyle yazınız.',
    answer: 'Basamaklar: üst âlem (domain), âlem, şube, sınıf, takım, familya, cins, tür.\nİkili adlandırma: birinci kelime cins adı (büyük harfle), ikinci kelime tür adı (küçük harfle); Latince yazılır, italik veya altı çizili gösterilir.\nKurt ile köpek aynı cinstedir; daha küçük ortak basamak daha çok ortak özellik demektir. Bu yüzden kurt ile köpek daha çok ortak özellik taşır.',
    rubric: [
      ['Basamakları doğru sıraladım.', 5],
      ['İkili adlandırma kurallarını yazdım.', 5],
      ['Kurt–köpek benzerliğini gerekçesiyle açıkladım.', 5],
    ],
  },
  {
    outcome: 'BİY.9.2.5',
    context: 'Bir sıcak su kaynağında yaşayan tek hücreli bir canlıda çekirdek zarı yoktur ve hücre duvarında peptidoglikan bulunmaz. Bir bağırsak canlısında da çekirdek zarı yoktur ama hücre duvarında peptidoglikan vardır. Bir mayada ise çekirdek zarı vardır.',
    prompt: 'Bu üç canlının hangi üst âleme (bakteriler, arkeler, ökaryotlar) ait olduğunu gerekçeleriyle yazınız.',
    answer: 'Sıcak su kaynağındaki canlı: arke (prokaryot, çekirdek zarı yok; hücre duvarında peptidoglikan yok, çoğu zor koşullarda yaşar).\nBağırsak canlısı: bakteri (prokaryot, hücre duvarında peptidoglikan var).\nMaya: ökaryot (çekirdek zarı var; mantarlar âlemi).',
    rubric: [
      ['Arkeyi gerekçesiyle belirledim.', 5],
      ['Bakteriyi gerekçesiyle belirledim.', 5],
      ['Ökaryotu gerekçesiyle belirledim.', 5],
    ],
  },
  {
    outcome: 'BİY.9.2.6',
    context: 'Türkiye; üç tarafının denizlerle çevrili olması, farklı iklim tipleri ve yükselti farkları nedeniyle 3000’den fazla endemik bitki türüne sahiptir. Sulak alanların kurutulması ve aşırı otlatma bu zenginliği tehdit etmektedir.',
    prompt: 'Biyoçeşitliliği oluşturan üç unsuru (genetik, tür, ekosistem çeşitliliği) kısaca açıklayınız. Türkiye’nin biyoçeşitliliğinin zengin olmasının iki nedenini ve biyoçeşitliliği korumak için iki öneriyi yazınız.',
    answer: 'Genetik çeşitlilik: aynı tür içindeki bireylerin farklılıkları. Tür çeşitliliği: bir bölgedeki farklı türlerin sayısı. Ekosistem çeşitliliği: orman, sulak alan, step gibi farklı yaşam ortamları.\nNedenler: farklı iklim tipleri, yükselti farkı, üç kıtanın birleştiği yerde olması, denizlerle çevrili olması.\nÖneriler: sulak alanları ve doğal alanları koruma altına almak, aşırı otlatma ve avlanmayı denetlemek, tohum bankaları kurmak, yerli türlerle ağaçlandırma yapmak.',
    rubric: [
      ['Üç unsuru açıkladım.', 6],
      ['İki neden yazdım.', 4],
      ['İki koruma önerisi yazdım.', 5],
    ],
  },
];
