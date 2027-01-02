// Stage 46A: grade 9 Matematik "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same learning
// outcome and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet; texts and questions are written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'MAT.9.1.3',
    context:
      'Matematik kulübünde iki öğrenci sayı kümeleriyle ilgili şu görüşleri ileri sürüyor:\nAyşe: “İki irrasyonel sayının toplamı her zaman irrasyoneldir.”\nKerem: “Bir rasyonel sayı ile bir irrasyonel sayının toplamı her zaman irrasyoneldir.”',
    prompt:
      'a) Ayşe’nin görüşünün doğru olup olmadığını belirleyiniz ve kararınızı gerekçelendiriniz. (4 puan)\nb) Kerem’in görüşünün doğru olduğunu gösteriniz. (İpucu: Toplamın rasyonel olduğunu varsayıp bir çelişki bulunuz.) (8 puan)',
    answer:
      'a) Yanlıştır. Karşı örnek: √2 ve −√2 irrasyoneldir ama toplamları √2 + (−√2) = 0 rasyoneldir. (√2 ve 3 − √2 gibi başka karşı örnekler de kabul edilir.)\nb) a rasyonel, b irrasyonel olsun. a + b = c rasyonel olsaydı b = c − a olurdu. İki rasyonel sayının farkı rasyoneldir; bu durumda b rasyonel olurdu. Bu, b’nin irrasyonel olmasıyla çelişir. O hâlde a + b irrasyoneldir; Kerem haklıdır.',
    rubric: [
      ['a) Görüşün yanlış olduğunu belirttim.', 1],
      ['a) Doğru bir karşı örnek verdim.', 3],
      ['b) Toplamın rasyonel olduğunu varsaydım ve b = c − a yazdım.', 3],
      ['b) Rasyonel sayıların farkının rasyonel olduğunu kullandım.', 2],
      ['b) Çelişkiyi belirtip sonuca ulaştım.', 3],
    ],
  },
  {
    outcome: 'MAT.9.1.4',
    context: 'a ve b, a > b > 0 olan gerçek sayılardır. (a + b) · (a − b) = a² − b² özdeşliği veriliyor.',
    prompt:
      'a) Bu özdeşliğin doğruluğunu çarpmanın toplama üzerine dağılma özelliğini kullanarak cebirsel olarak gösteriniz. (6 puan)\nb) Kenar uzunluğu a birim olan bir karenin bir köşesinden kenar uzunluğu b birim olan bir kare kesilip çıkarılıyor. Kalan L biçimindeki bölge iki dikdörtgene ayrılıp bu dikdörtgenler yan yana getiriliyor. Alanlardan yararlanarak özdeşliğin doğruluğunu gösteriniz. (8 puan)',
    answer:
      'a) (a + b)(a − b) = a · a − a · b + b · a − b · b = a² − ab + ab − b² = a² − b².\nb) Kalan bölgenin alanı a² − b²’dir. L biçimli bölge, a × (a − b) ve b × (a − b) boyutlarında iki dikdörtgene ayrılır. Bu dikdörtgenler (a − b) kenarları çakışacak şekilde yan yana konunca kenarları (a + b) ve (a − b) olan bir dikdörtgen oluşur; alanı (a + b)(a − b)’dir. Alan değişmediği için (a + b)(a − b) = a² − b².',
    rubric: [
      ['a) Dağılma özelliğini doğru uyguladım.', 4],
      ['a) Sadeleştirip a² − b² sonucuna ulaştım.', 2],
      ['b) Kalan bölgenin alanını a² − b² olarak yazdım.', 2],
      ['b) İki dikdörtgenin boyutlarını doğru belirledim.', 3],
      ['b) Yeni dikdörtgenin alanını (a + b)(a − b) yazıp özdeşliği gösterdim.', 3],
    ],
  },
  {
    outcome: 'MAT.9.2.1',
    context:
      'Bir mum yakıldıktan sonra sabit hızla kısalmaktadır. Yakıldıktan t saat sonra mumun boyu h(t) cm’dir. Mum tamamen bitince ölçüm sona ermektedir.\nGeçen süre (saat) | Mumun boyu (cm)\n2 | 21\n5 | 12',
    prompt:
      'a) h fonksiyonunu, f(x) = x referans fonksiyonuna uyguladığınız dönüşümleri belirterek oluşturunuz. h fonksiyonunun tanım kümesini yazınız. (9 puan)\nb) Saat kaydedilmeden yalnızca mumun boyu kaydedilirse her kaydın mum yakıldıktan kaç saat sonra alındığı belirlenebilir mi? Kararınızı h fonksiyonunun nitel özelliklerinden yararlanarak gerekçelendiriniz. Boyun 15 cm olduğu anı bulunuz. (5 puan)',
    answer:
      'a) Mumun boyu her saatte (21 − 12) ÷ 3 = 3 cm kısalır. Başlangıç boyu 21 + 2 · 3 = 27 cm’dir, yani h(t) = −3t + 27.\nDönüşümler: f’nin grafiği x eksenine göre yansıtılır, dikeyde 3 kat uzatılır ve 27 birim yukarı ötelenir.\nMum, −3t + 27 = 0 anında, yani t = 9 saatte biter. Tanım kümesi [0, 9].\nb) h azalan bir doğrusal fonksiyondur, bu yüzden bire birdir. Her boy değeri tek bir zamana karşılık gelir, yani zaman belirlenebilir. −3t + 27 = 15 ⇒ t = 4 saat.',
    rubric: [
      ['a) Eğimi (saatte −3 cm) buldum.', 2],
      ['a) Başlangıç boyunu 27 cm buldum.', 2],
      ['a) Dönüşümleri (yansıtma, 3 kat uzatma, 27 birim öteleme) yazdım.', 3],
      ['a) Tanım kümesini [0, 9] yazdım.', 2],
      ['b) “Belirlenebilir” kararını verdim.', 1],
      ['b) Azalan ve bire bir olmasını gerekçe gösterdim.', 2],
      ['b) t = 4 saat buldum.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.1',
    context:
      'Bir şehirde taksi ücreti şöyle hesaplanıyor: 40 TL açılış ücreti ve gidilen her kilometre için 25 TL. Gidilen yol x km olmak üzere ödenecek ücret T(x) TL’dir.',
    prompt:
      'a) T fonksiyonunu, f(x) = x referans fonksiyonuna uyguladığınız dönüşümleri belirterek oluşturunuz. 8 km’lik bir yolculuğun ücretini bulunuz. (6 puan)\nb) 240 TL’si olan bir yolcunun taksiyle en fazla kaç km gidebileceğini bulunuz. T fonksiyonunun eğiminin bu durumdaki anlamını yazınız. (6 puan)',
    answer:
      'a) T(x) = 25x + 40. Dönüşümler: f’nin grafiği dikeyde 25 kat uzatılır ve 40 birim yukarı ötelenir. T(8) = 25 · 8 + 40 = 240 TL.\nb) 25x + 40 ≤ 240 ⇒ 25x ≤ 200 ⇒ x ≤ 8. Yolcu en fazla 8 km gidebilir. Eğim 25, her ek kilometrenin ücreti 25 TL artırdığını gösterir.',
    rubric: [
      ['a) T(x) = 25x + 40 fonksiyonunu dönüşümleriyle yazdım.', 4],
      ['a) 8 km’nin ücretini 240 TL buldum.', 2],
      ['b) Eşitsizliği kurup en fazla 8 km buldum.', 4],
      ['b) Eğimin anlamını (km başına 25 TL) yazdım.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.1',
    context:
      'Gerçek sayılarda tanımlı f(x) = x fonksiyonunun grafiğine sırasıyla şu dönüşümler uygulanarak g fonksiyonu elde ediliyor: x eksenine göre yansıtma, dikeyde 3 kat uzatma, 6 birim yukarı öteleme.',
    prompt:
      'a) g fonksiyonunun cebirsel ifadesini yazınız. g’nin grafiğinin eksenleri kestiği noktaları bulunuz. (6 puan)\nb) Aşağıdaki önermelerin doğru olup olmadığını belirleyiniz ve her kararınızı gerekçelendiriniz.\nb.1) g(x) < 0 eşitsizliğinin çözüm kümesi (2, ∞)’dur. (2 puan)\nb.2) g azalan bir fonksiyondur. (2 puan)\nb.3) g(1) = 4’tür. (2 puan)',
    answer:
      'a) Yansıtma: −x; 3 kat uzatma: −3x; 6 birim yukarı: g(x) = −3x + 6. y eksenini (0, 6), x eksenini −3x + 6 = 0 ⇒ x = 2, yani (2, 0) noktasında keser.\nb.1) Doğru: −3x + 6 < 0 ⇒ x > 2.\nb.2) Doğru: Eğim −3 < 0 olduğundan x arttıkça g(x) azalır.\nb.3) Yanlış: g(1) = −3 + 6 = 3.',
    rubric: [
      ['a) g(x) = −3x + 6 yazdım.', 3],
      ['a) Eksenleri kestiği (0, 6) ve (2, 0) noktalarını buldum.', 3],
      ['b.1) Doğru kararı gerekçesiyle yazdım.', 2],
      ['b.2) Doğru kararı gerekçesiyle yazdım.', 2],
      ['b.3) Yanlış kararını g(1) = 3 ile gösterdim.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.2',
    context:
      'Bir fabrikada üretilen metal çubukların uzunluğunun 50 mm olması hedefleniyor. Uzunluğu x mm olan bir çubuğun hedeften sapması m(x) = |x − 50| fonksiyonuyla hesaplanıyor. Sapması 0,2 mm’yi geçmeyen çubuklar kaliteli sayılıyor.',
    prompt:
      'a) m fonksiyonunun grafiğinin f(x) = |x| fonksiyonunun grafiğinden nasıl elde edileceğini açıklayınız; m’nin en küçük değerini ve bu değeri aldığı x değerini yazınız. (4 puan)\nb) m fonksiyonunu parçalı fonksiyon olarak yazınız ve m’nin azalan ve artan olduğu aralıkları belirleyiniz. (4 puan)\nc) Kaliteli sayılan çubukların uzunluk aralığını bulunuz. (4 puan)',
    answer:
      'a) f(x) = |x|’in grafiği 50 birim sağa ötelenir. En küçük değer 0’dır ve x = 50’de alınır (tepe noktası (50, 0)).\nb) m(x) = x − 50 (x ≥ 50) ve m(x) = 50 − x (x < 50). m, (−∞, 50] aralığında azalan, [50, ∞) aralığında artandır.\nc) |x − 50| ≤ 0,2 ⇒ −0,2 ≤ x − 50 ≤ 0,2 ⇒ 49,8 ≤ x ≤ 50,2. Kaliteli çubukların uzunluğu [49,8; 50,2] mm aralığındadır.',
    rubric: [
      ['a) 50 birim sağa ötelemeyi yazdım.', 2],
      ['a) En küçük değeri (0) ve x = 50’yi yazdım.', 2],
      ['b) Parçalı fonksiyonu doğru yazdım.', 2],
      ['b) Azalan ve artan aralıkları doğru belirledim.', 2],
      ['c) Eşitsizliği kurdum.', 2],
      ['c) [49,8; 50,2] aralığını buldum.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.3',
    context:
      'Bir telefon şirketinin iki tarifesi var:\nTarife A: Aylık 150 TL ve kullanılan her GB internet için 20 TL.\nTarife B: Aylık 300 TL ve kullanılan her GB internet için 5 TL.\nBir ayda kullanılan internet miktarı x GB’dir.',
    prompt:
      'a) İki tarifenin aylık ücretini veren A(x) ve B(x) fonksiyonlarını yazınız. (5 puan)\nb) Aylık kaç GB’tan fazla internet kullanan birinin B tarifesini seçmesinin daha ucuz olacağını eşitsizlik kurarak bulunuz. İşlem adımlarınızı gösteriniz. (7 puan)',
    answer:
      'a) A(x) = 20x + 150, B(x) = 5x + 300.\nb) B daha ucuz: 5x + 300 < 20x + 150 ⇒ 150 < 15x ⇒ x > 10. Ayda 10 GB’tan fazla internet kullanan biri için B tarifesi daha ucuzdur (10 GB’ta iki tarife eşittir: 350 TL).',
    rubric: [
      ['a) A(x) = 20x + 150 yazdım.', 2],
      ['a) B(x) = 5x + 300 yazdım.', 3],
      ['b) B(x) < A(x) eşitsizliğini kurdum.', 3],
      ['b) Eşitsizliği çözüp x > 10 buldum.', 3],
      ['b) Sonucu problem bağlamında yorumladım.', 1],
    ],
  },
  {
    outcome: 'MAT.9.2.3',
    context:
      'Birinci havuzda 800 L su vardır ve havuz dakikada 40 L su boşaltılmaktadır. Aynı anda, içinde 200 L su bulunan ikinci havuza dakikada 20 L su doldurulmaktadır. Birinci havuz boşalınca işlem durmaktadır.',
    prompt:
      'a) Kaçıncı dakikada iki havuzdaki su miktarlarının eşit olacağını işlem adımlarını göstererek bulunuz. (6 puan)\nb) Birinci havuzdaki suyun ikinci havuzdakinden en az 120 L fazla olduğu zaman aralığını bulunuz. (6 puan)',
    answer:
      'a) t dakika sonra birinci havuz: 800 − 40t, ikinci havuz: 200 + 20t. 800 − 40t = 200 + 20t ⇒ 600 = 60t ⇒ t = 10. 10. dakikada ikisinde de 400 L su vardır.\nb) (800 − 40t) − (200 + 20t) ≥ 120 ⇒ 600 − 60t ≥ 120 ⇒ 60t ≤ 480 ⇒ t ≤ 8. Süre 0’dan başladığı için aralık [0, 8] dakikadır. (Birinci havuz 20. dakikada boşalır; bu aralık bunun içindedir.)',
    rubric: [
      ['a) İki havuzun su miktarını t’ye bağlı yazdım.', 2],
      ['a) Denklemi kurup t = 10 buldum.', 4],
      ['b) Eşitsizliği doğru kurdum.', 3],
      ['b) [0, 8] aralığını buldum.', 3],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'MAT.9.1.3',
    context:
      'Bir öğretmen tahtaya şu iki ifadeyi yazıyor:\nI. “Tam sayılar kümesi bölme işlemine göre kapalıdır.”\nII. “0,333… (3 devirli) ondalık sayısı rasyonel bir sayıdır.”',
    prompt:
      'a) I. ifadenin doğru olup olmadığını belirleyiniz ve kararınızı gerekçelendiriniz. (4 puan)\nb) II. ifadenin doğru olduğunu, sayıyı iki tam sayının oranı olarak yazarak gösteriniz. Ayrıca √2 ve √8 sayılarının çarpımını bularak “İki irrasyonel sayının çarpımı her zaman irrasyoneldir.” önermesini değerlendiriniz. (8 puan)',
    answer:
      'a) Yanlıştır. 1 ve 2 tam sayıdır ama 1 ÷ 2 = 0,5 tam sayı değildir. (Ayrıca 0’a bölme tanımsızdır.)\nb) x = 0,333… olsun. 10x = 3,333… ⇒ 10x − x = 3 ⇒ 9x = 3 ⇒ x = 3/9 = 1/3. İki tam sayının oranı olduğu için rasyoneldir.\n√2 · √8 = √16 = 4 rasyoneldir. √2 ve √8 irrasyonel olduğu hâlde çarpımları rasyonel çıktığından önerme yanlıştır.',
    rubric: [
      ['a) Yanlış kararını verdim.', 1],
      ['a) Doğru bir karşı örnek verdim.', 3],
      ['b) 0,333… = 1/3 olduğunu işlemle gösterdim.', 4],
      ['b) √2 · √8 = 4 buldum.', 2],
      ['b) Önermenin yanlış olduğunu bu örnekle açıkladım.', 2],
    ],
  },
  {
    outcome: 'MAT.9.1.4',
    context: 'a ve b, a > b > 0 olan gerçek sayılardır. (a − b)² = a² − 2ab + b² özdeşliği veriliyor.',
    prompt:
      'a) Bu özdeşliğin doğruluğunu çarpmanın toplama üzerine dağılma özelliğini kullanarak cebirsel olarak gösteriniz. (6 puan)\nb) Kenar uzunluğu a birim olan bir kare çiziliyor. Karenin bir köşesinde kenar uzunluğu a − b birim olan bir kare, karşı köşesinde kenar uzunluğu b birim olan bir kare, kalan yerlerde de iki dikdörtgen oluşacak şekilde bölmeler yapılıyor. Alanlardan yararlanarak özdeşliğin doğruluğunu gösteriniz. (8 puan)',
    answer:
      'a) (a − b)² = (a − b)(a − b) = a² − ab − ba + b² = a² − 2ab + b².\nb) Büyük karenin alanı a²’dir ve dört parçadan oluşur: (a − b)² alanlı kare, b² alanlı kare ve kenarları b ile (a − b) olan iki dikdörtgen. a² = (a − b)² + b² + 2 · b(a − b) = (a − b)² + b² + 2ab − 2b². Buradan (a − b)² = a² − 2ab + b² bulunur.',
    rubric: [
      ['a) Dağılma özelliğini doğru uyguladım.', 4],
      ['a) Sadeleştirip a² − 2ab + b² sonucuna ulaştım.', 2],
      ['b) Dört parçanın alanlarını doğru yazdım.', 4],
      ['b) Alanların toplamını a²’ye eşitleyip özdeşliği gösterdim.', 4],
    ],
  },
  {
    outcome: 'MAT.9.2.1',
    context:
      'Bir telefon şarja takıldıktan sonra şarj seviyesi sabit hızla artmaktadır. Şarja takıldıktan t dakika sonra şarj seviyesi S(t) yüzdedir (%). Şarj %100 olunca dolum durmaktadır.\nGeçen süre (dk) | Şarj seviyesi (%)\n5 | 30\n20 | 60',
    prompt:
      'a) S fonksiyonunu, f(x) = x referans fonksiyonuna uyguladığınız dönüşümleri belirterek oluşturunuz. S fonksiyonunun tanım kümesini yazınız. (9 puan)\nb) Yalnızca şarj seviyesi kaydedilirse her kaydın şarja takıldıktan kaç dakika sonra alındığı belirlenebilir mi? Kararınızı S’nin nitel özelliklerinden yararlanarak gerekçelendiriniz. Şarjın %76 olduğu anı bulunuz. (5 puan)',
    answer:
      'a) Şarj her dakika (60 − 30) ÷ 15 = 2 puan artar. Başlangıç seviyesi 30 − 5 · 2 = %20’dir, yani S(t) = 2t + 20.\nDönüşümler: f’nin grafiği dikeyde 2 kat uzatılır ve 20 birim yukarı ötelenir.\nŞarj 2t + 20 = 100 ⇒ t = 40 dakikada dolar. Tanım kümesi [0, 40].\nb) S artan bir doğrusal fonksiyondur, bu yüzden bire birdir; her şarj değeri tek bir zamana karşılık gelir, zaman belirlenebilir. 2t + 20 = 76 ⇒ t = 28 dakika.',
    rubric: [
      ['a) Eğimi (dakikada 2) buldum.', 2],
      ['a) Başlangıç seviyesini %20 buldum.', 2],
      ['a) Dönüşümleri (2 kat uzatma, 20 birim öteleme) yazdım.', 3],
      ['a) Tanım kümesini [0, 40] yazdım.', 2],
      ['b) “Belirlenebilir” kararını verdim.', 1],
      ['b) Artan ve bire bir olmasını gerekçe gösterdim.', 2],
      ['b) t = 28 dakika buldum.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.1',
    context:
      'Dağcılar, yükseklere çıktıkça havanın soğuduğunu biliyor: Bir bölgede deniz seviyesinde sıcaklık 24 °C’dir ve her 100 m yükselişte sıcaklık 0,6 °C düşmektedir. Yükseklik x yüz metre (örneğin 1500 m için x = 15) olmak üzere sıcaklık T(x) °C’dir.',
    prompt:
      'a) T fonksiyonunu, f(x) = x referans fonksiyonuna uyguladığınız dönüşümleri belirterek oluşturunuz. 1500 m yükseklikteki sıcaklığı bulunuz. (6 puan)\nb) Dağcılar 500 m ile 2500 m arasındaki yüksekliklerde kamp yapacaktır. Bu yüksekliklerde karşılaşabilecekleri sıcaklık aralığını bulunuz. (6 puan)',
    answer:
      'a) T(x) = −0,6x + 24. Dönüşümler: f’nin grafiği x eksenine göre yansıtılır, dikeyde 0,6 katına daraltılır ve 24 birim yukarı ötelenir. T(15) = −9 + 24 = 15 °C.\nb) x, 5 ile 25 arasındadır. T azalan olduğundan T(25) = −15 + 24 = 9 ve T(5) = −3 + 24 = 21. Sıcaklık aralığı [9, 21] °C’dir.',
    rubric: [
      ['a) T(x) = −0,6x + 24 fonksiyonunu dönüşümleriyle yazdım.', 4],
      ['a) 1500 m’deki sıcaklığı 15 °C buldum.', 2],
      ['b) x’in aralığını 5 ile 25 olarak belirledim.', 2],
      ['b) Sıcaklık aralığını [9, 21] °C buldum.', 4],
    ],
  },
  {
    outcome: 'MAT.9.2.1',
    context:
      'Gerçek sayılarda tanımlı f(x) = x fonksiyonunun grafiğine sırasıyla şu dönüşümler uygulanarak g fonksiyonu elde ediliyor: 2 birim sağa öteleme, dikeyde 2 kat uzatma, 4 birim aşağı öteleme.',
    prompt:
      'a) g fonksiyonunun cebirsel ifadesini yazınız. g’nin grafiğinin eksenleri kestiği noktaları bulunuz. (6 puan)\nb) Aşağıdaki önermelerin doğru olup olmadığını belirleyiniz ve her kararınızı gerekçelendiriniz.\nb.1) g(x) ≤ 0 eşitsizliğinin çözüm kümesi (−∞, 4]’tür. (2 puan)\nb.2) g fonksiyonunun en küçük değeri −8’dir. (2 puan)\nb.3) g artan bir fonksiyondur. (2 puan)',
    answer:
      'a) 2 birim sağa: x − 2; 2 kat uzatma: 2(x − 2); 4 birim aşağı: g(x) = 2(x − 2) − 4 = 2x − 8. y eksenini (0, −8), x eksenini 2x − 8 = 0 ⇒ x = 4, yani (4, 0) noktasında keser.\nb.1) Doğru: 2x − 8 ≤ 0 ⇒ x ≤ 4.\nb.2) Yanlış: g gerçek sayılarda tanımlı ve artan bir doğrusal fonksiyondur; x küçüldükçe g(x) sınırsız küçülür, en küçük değeri yoktur (−8, g(0) değeridir).\nb.3) Doğru: Eğim 2 > 0 olduğundan g artandır.',
    rubric: [
      ['a) g(x) = 2x − 8 yazdım.', 3],
      ['a) Eksenleri kestiği (0, −8) ve (4, 0) noktalarını buldum.', 3],
      ['b.1) Doğru kararı gerekçesiyle yazdım.', 2],
      ['b.2) Yanlış kararını gerekçesiyle yazdım.', 2],
      ['b.3) Doğru kararı gerekçesiyle yazdım.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.2',
    context:
      'Düz bir yol boyunca ilerleyen bir kurye, yolun x. kilometresindedir. Kuryenin, yolun 6. kilometresindeki depoya uzaklığı u(x) = |x − 6| km’dir. Kurye, depoya uzaklığı en fazla 2 km olan yerlerde bir mesaj alabilmektedir.',
    prompt:
      'a) u fonksiyonunun grafiğinin f(x) = |x| fonksiyonunun grafiğinden nasıl elde edileceğini açıklayınız; u’nun en küçük değerini yazınız. (4 puan)\nb) u fonksiyonunu parçalı fonksiyon olarak yazınız; kurye yolun başından sonuna ilerlerken depoya uzaklığının hangi aralıkta azalıp hangi aralıkta arttığını belirleyiniz. (4 puan)\nc) Kuryenin mesaj alabildiği konum aralığını bulunuz. (4 puan)',
    answer:
      'a) f(x) = |x|’in grafiği 6 birim sağa ötelenir. En küçük değer 0’dır (x = 6, kurye depodadır).\nb) u(x) = x − 6 (x ≥ 6) ve u(x) = 6 − x (x < 6). Uzaklık x ≤ 6 iken azalır, x ≥ 6 iken artar.\nc) |x − 6| ≤ 2 ⇒ −2 ≤ x − 6 ≤ 2 ⇒ 4 ≤ x ≤ 8. Kurye yolun 4. ile 8. kilometreleri arasında mesaj alabilir.',
    rubric: [
      ['a) 6 birim sağa ötelemeyi yazdım.', 2],
      ['a) En küçük değeri 0 olarak yazdım.', 2],
      ['b) Parçalı fonksiyonu doğru yazdım.', 2],
      ['b) Azalan ve artan aralıkları doğru belirledim.', 2],
      ['c) Eşitsizliği kurdum.', 2],
      ['c) [4, 8] aralığını buldum.', 2],
    ],
  },
  {
    outcome: 'MAT.9.2.3',
    context:
      'Bir spor salonunun iki üyelik seçeneği var:\nSeçenek A: Aylık 600 TL, sınırsız giriş.\nSeçenek B: Aylık 150 TL ve her giriş için 50 TL.\nBir ayda salona gidilen gün sayısı x’tir.',
    prompt:
      'a) İki seçeneğin aylık ücretini veren A(x) ve B(x) fonksiyonlarını yazınız. (5 puan)\nb) Ayda kaç günden az salona giden birinin B seçeneğini seçmesinin daha ucuz olacağını eşitsizlik kurarak bulunuz. İşlem adımlarınızı gösteriniz. (7 puan)',
    answer:
      'a) A(x) = 600 (sabit fonksiyon), B(x) = 50x + 150.\nb) B daha ucuz: 50x + 150 < 600 ⇒ 50x < 450 ⇒ x < 9. Ayda 9 günden az (en fazla 8 gün) salona giden biri için B seçeneği daha ucuzdur. 9 günde iki seçenek eşittir (600 TL).',
    rubric: [
      ['a) A(x) = 600 yazdım.', 2],
      ['a) B(x) = 50x + 150 yazdım.', 3],
      ['b) B(x) < A(x) eşitsizliğini kurdum.', 3],
      ['b) Eşitsizliği çözüp x < 9 buldum.', 3],
      ['b) Sonucu problem bağlamında yorumladım.', 1],
    ],
  },
  {
    outcome: 'MAT.9.2.3',
    context:
      'A ve B araçları düz bir yolda aynı anda ve aynı yönde hareket etmeye başlıyor. Başlangıçta B aracı, A aracının 60 km önündedir. A aracı saatte 90 km, B aracı saatte 70 km sabit hızla gitmektedir.',
    prompt:
      'a) A aracının B aracına kaç saat sonra yetişeceğini ve araçlar arasındaki uzaklığın kaç saat sonra 20 km olacağını bulunuz. (6 puan)\nb) Araçlardaki telsizler, aradaki uzaklık en fazla 20 km iken çalışmaktadır. Hareketin başlamasından sonra telsizlerin çalıştığı zaman aralığını bulunuz. İşlem adımlarınızı gösteriniz. (6 puan)',
    answer:
      'a) t saat sonra A, 90t km; B, 60 + 70t km yol almış (başlangıca göre) olur. Aradaki uzaklık |60 + 70t − 90t| = |60 − 20t|.\nYetişme: 60 − 20t = 0 ⇒ t = 3 saat.\nUzaklık 20 km: 60 − 20t = 20 ⇒ t = 2 saat; 60 − 20t = −20 ⇒ t = 4 saat (A, B’yi geçtikten sonra).\nb) |60 − 20t| ≤ 20 ⇒ −20 ≤ 60 − 20t ≤ 20 ⇒ 40 ≤ 20t ≤ 80 ⇒ 2 ≤ t ≤ 4. Telsizler 2. ile 4. saatler arasında çalışır.',
    rubric: [
      ['a) Aradaki uzaklığı t’ye bağlı yazdım.', 2],
      ['a) Yetişme anını 3 saat buldum.', 2],
      ['a) Uzaklığın 20 km olduğu iki anı (2 ve 4 saat) buldum.', 2],
      ['b) Eşitsizliği doğru kurdum.', 3],
      ['b) [2, 4] saat aralığını buldum.', 3],
    ],
  },
];

export const TERM9_MATH: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
