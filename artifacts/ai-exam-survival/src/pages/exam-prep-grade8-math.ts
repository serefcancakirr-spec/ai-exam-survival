// Stage 33A: grade 8 Matematik open-ended "yazılı" questions, 3 per unit (2018 program, M.8.x outcomes). Written for the app.
import type { OpenSeed } from './exam-prep-grade8';

export const MATH_OPEN: OpenSeed[] = [
  // Çarpanlar ve Katlar (M.8.1.1)
  {
    topic: 'Çarpanlar ve Katlar',
    context: 'Bir bahçıvan 48 lale ve 60 gül fidanını sıralar hâlinde dikecektir. Her sırada yalnızca bir tür çiçek olacak ve bütün sıralarda eşit sayıda fidan bulunacaktır.',
    prompt: 'Sıra sayısının en az olması için her sıraya kaç fidan dikilmelidir? Bu durumda toplam kaç sıra oluşur? İşlemlerinizi göstererek bulunuz.',
    answer: '48 = 2⁴ · 3 ve 60 = 2² · 3 · 5 olduğundan EBOB(48, 60) = 2² · 3 = 12’dir.\nHer sıraya 12 fidan dikilir.\nLale sırası: 48 : 12 = 4, gül sırası: 60 : 12 = 5.\nToplam 4 + 5 = 9 sıra oluşur.',
    rubric: [
      ['48 ve 60’ı asal çarpanlarına ayırdım (ya da bölenlerini yazdım).', 5],
      ['Her sıradaki fidan sayısını EBOB = 12 olarak buldum.', 5],
      ['Toplam sıra sayısını 4 + 5 = 9 olarak buldum.', 5],
    ],
  },
  {
    topic: 'Çarpanlar ve Katlar',
    context: 'İki otobüs aynı duraktan saat 07.00’de birlikte kalkmıştır. Birinci otobüs bu duraktan 12 dakikada bir, ikinci otobüs 18 dakikada bir kalkmaktadır.',
    prompt: 'İki otobüs bu duraktan ilk kez saat kaçta yeniden birlikte kalkar? İşlemlerinizi göstererek bulunuz.',
    answer: '12 = 2² · 3 ve 18 = 2 · 3² olduğundan EKOK(12, 18) = 2² · 3² = 36’dır.\nOtobüsler 36 dakika sonra yeniden birlikte kalkar: 07.00 + 36 dakika = 07.36.',
    rubric: [
      ['12 ve 18’i asal çarpanlarına ayırdım (ya da katlarını yazdım).', 4],
      ['EKOK(12, 18) = 36 olarak buldum.', 6],
      ['Saati 07.36 olarak buldum.', 5],
    ],
  },
  {
    topic: 'Çarpanlar ve Katlar',
    context: 'a) 14 ve 25\nb) 21 ve 35',
    prompt: 'Yukarıdaki sayı çiftlerinin aralarında asal olup olmadığını gerekçesiyle yazınız.',
    answer: 'a) 14 = 2 · 7 ve 25 = 5 · 5; 1’den başka ortak bölenleri yoktur. Bu sayılar aralarında asaldır.\nb) 21 = 3 · 7 ve 35 = 5 · 7; 7 ortak bölenleridir. Bu sayılar aralarında asal değildir.',
    rubric: [
      ['a) şıkkı için “aralarında asal” dedim ve ortak bölenin yalnızca 1 olduğunu gösterdim.', 5],
      ['b) şıkkı için “aralarında asal değil” dedim ve 7 ortak böleni gösterdim.', 5],
    ],
  },

  // Üslü İfadeler (M.8.1.2)
  {
    topic: 'Üslü İfadeler',
    context: 'Bir laboratuvarda incelenen bakteri türü her saat sonunda sayısını 2 katına çıkarmaktadır. Gözleme başlandığında kapta 2³ bakteri vardır.',
    prompt: '5 saat sonra kapta kaç bakteri olur? Sonucu önce 2’nin bir kuvveti olarak, sonra bir doğal sayı olarak yazınız.',
    answer: '5 saatte bakteri sayısı 2 · 2 · 2 · 2 · 2 = 2⁵ katına çıkar.\n2³ · 2⁵ = 2³⁺⁵ = 2⁸ = 256 bakteri olur.',
    rubric: [
      ['5 saatteki artışı 2⁵ kat olarak yazdım.', 5],
      ['Tabanları aynı üslü ifadeleri çarparak 2⁸ sonucuna ulaştım.', 5],
      ['Sonucu 256 olarak buldum.', 5],
    ],
  },
  {
    topic: 'Üslü İfadeler',
    context: 'Güneş ile Dünya arasındaki uzaklık yaklaşık 150 000 000 km’dir. Bir kırmızı kan hücresinin çapı ise yaklaşık 0,000008 m’dir.',
    prompt: 'Bu iki ölçüyü bilimsel gösterimle yazınız.',
    answer: '150 000 000 km = 1,5 × 10⁸ km\n0,000008 m = 8 × 10⁻⁶ m',
    rubric: [
      ['Güneş–Dünya uzaklığını 1,5 × 10⁸ km olarak yazdım.', 5],
      ['Hücre çapını 8 × 10⁻⁶ m olarak yazdım.', 5],
    ],
  },
  {
    topic: 'Üslü İfadeler',
    context: '',
    prompt: '304,06 sayısını basamak değerlerine göre 10’un tam sayı kuvvetlerini kullanarak çözümleyiniz.',
    answer: '304,06 = 3 · 10² + 0 · 10¹ + 4 · 10⁰ + 0 · 10⁻¹ + 6 · 10⁻²\n(Sıfır olan basamaklar yazılmayabilir: 3 · 10² + 4 · 10⁰ + 6 · 10⁻²)',
    rubric: [
      ['Tam kısmı 3 · 10² + 4 · 10⁰ olarak doğru yazdım.', 5],
      ['Ondalık kısmı 6 · 10⁻² olarak doğru yazdım.', 5],
    ],
  },

  // Kareköklü İfadeler (M.8.1.3)
  {
    topic: 'Kareköklü İfadeler',
    context: '',
    prompt: '√50 sayısı hangi iki ardışık doğal sayı arasındadır? Bu iki sayıdan hangisine daha yakındır? Gerekçesiyle yazınız.',
    answer: '7² = 49 ve 8² = 64’tür; 49 < 50 < 64 olduğundan 7 < √50 < 8’dir.\n50 sayısı 49’a daha yakın olduğundan √50, 7’ye daha yakındır.',
    rubric: [
      ['50’nin 49 ile 64 tam kareleri arasında olduğunu yazdım.', 5],
      ['√50’nin 7 ile 8 arasında olduğunu yazdım.', 3],
      ['7’ye daha yakın olduğunu gerekçesiyle yazdım.', 2],
    ],
  },
  {
    topic: 'Kareköklü İfadeler',
    context: 'Kare biçimindeki bir mendilin alanı 72 cm²’dir.',
    prompt: 'Mendilin bir kenar uzunluğunu a√b biçiminde yazınız. Mendilin çevresini bulunuz.',
    answer: 'Bir kenar = √72 = √(36 · 2) = 6√2 cm.\nÇevre = 4 · 6√2 = 24√2 cm.',
    rubric: [
      ['Kenar uzunluğunu √72 olarak yazdım.', 3],
      ['√72’yi 6√2 biçiminde yazdım.', 6],
      ['Çevreyi 24√2 cm olarak buldum.', 6],
    ],
  },
  {
    topic: 'Kareköklü İfadeler',
    context: '',
    prompt: '√12 + √27 − √3 işleminin sonucunu bulunuz. İşlemlerinizi gösteriniz.',
    answer: '√12 = √(4 · 3) = 2√3 ve √27 = √(9 · 3) = 3√3’tür.\n2√3 + 3√3 − √3 = 4√3 bulunur.',
    rubric: [
      ['√12’yi 2√3 olarak yazdım.', 5],
      ['√27’yi 3√3 olarak yazdım.', 5],
      ['Sonucu 4√3 olarak buldum.', 5],
    ],
  },

  // Veri Analizi (M.8.4.1)
  {
    topic: 'Veri Analizi',
    context: 'Bir kırtasiyenin yılın ilk dört ayında sattığı defter sayıları:\nOcak: 40 · Şubat: 55 · Mart: 50 · Nisan: 70',
    prompt: 'Satışların en çok arttığı ardışık iki ayı ve artış miktarını bulunuz. Bu veriyi göstermek için hangi grafik türü uygundur? Nedenini yazınız.',
    answer: 'Ocak→Şubat 15 artış, Şubat→Mart 5 azalış, Mart→Nisan 20 artış vardır. En çok artış Mart’tan Nisan’a 20 defterdir.\nVerinin zamana göre değişimini göstermek için çizgi grafiği uygundur.',
    rubric: [
      ['En çok artışı Mart–Nisan, 20 defter olarak buldum.', 5],
      ['Çizgi grafiğini seçtim.', 5],
      ['Zamana bağlı değişimi gösterdiği için seçtiğimi yazdım.', 5],
    ],
  },
  {
    topic: 'Veri Analizi',
    context: '30 öğrencinin en sevdiği spor dalı:\nFutbol: 12 · Voleybol: 9 · Basketbol: 6 · Yüzme: 3',
    prompt: 'Bu veriyi sütun grafiğiyle göstermek için yatay ve dikey eksende neler yazılmalıdır? Futbolu seçenlerin sayısı yüzmeyi seçenlerin kaç katıdır?',
    answer: 'Yatay eksende spor dalları, dikey eksende öğrenci sayısı yazılır (ya da tam tersi; eksenlere ad verilir).\nFutbol 12, yüzme 3 olduğundan 12 : 3 = 4 katıdır.',
    rubric: [
      ['Eksenlere spor dalları ve öğrenci sayısını doğru yerleştirdim.', 5],
      ['Futbolun yüzmenin 4 katı olduğunu buldum.', 5],
    ],
  },
  {
    topic: 'Veri Analizi',
    context: 'Bir şehirde bir haftanın beş gününde ölçülen en yüksek sıcaklıklar (°C):\nPazartesi 12 · Salı 14 · Çarşamba 11 · Perşembe 9 · Cuma 13',
    prompt: 'Sıcaklığın bir önceki güne göre düştüğü günleri yazınız. En büyük düşüş hangi iki gün arasında ve kaç derecedir?',
    answer: 'Sıcaklık Çarşamba (14 → 11) ve Perşembe (11 → 9) günleri düşmüştür.\nEn büyük düşüş Salı’dan Çarşamba’ya 3 °C’dir.',
    rubric: [
      ['Düşüşün olduğu günleri Çarşamba ve Perşembe olarak yazdım.', 5],
      ['En büyük düşüşü Salı–Çarşamba arasında 3 °C olarak buldum.', 5],
    ],
  },

  // Basit Olayların Olma Olasılığı (M.8.5.1)
  {
    topic: 'Basit Olayların Olma Olasılığı',
    context: 'Bir torbada aynı büyüklükte 4 kırmızı, 6 mavi ve 5 yeşil bilye vardır.',
    prompt: 'Torbadan rastgele çekilen bir bilyenin mavi olma olasılığını en sade kesir biçiminde bulunuz.',
    answer: 'Toplam bilye sayısı 4 + 6 + 5 = 15’tir.\nMavi olma olasılığı 6/15 = 2/5’tir.',
    rubric: [
      ['Tüm olası durumları 15 olarak buldum.', 4],
      ['Olasılığı 6/15 olarak yazdım.', 4],
      ['Kesri 2/5 olarak sadeleştirdim.', 2],
    ],
  },
  {
    topic: 'Basit Olayların Olma Olasılığı',
    context: 'Yüzlerinde 1’den 6’ya kadar sayılar yazılı bir zar bir kez atılıyor.',
    prompt: 'Üst yüze asal sayı gelme olasılığını ve 6’dan büyük bir sayı gelme olasılığını bulunuz. İkinci olay nasıl bir olaydır?',
    answer: 'Asal sayılar 2, 3, 5’tir: olasılık 3/6 = 1/2.\n6’dan büyük sayı yoktur: olasılık 0’dır. Bu olay imkânsız olaydır.',
    rubric: [
      ['Asal sayı gelme olasılığını 1/2 (3/6) olarak buldum.', 5],
      ['6’dan büyük sayı gelme olasılığını 0 olarak buldum.', 3],
      ['Bu olayın imkânsız olay olduğunu yazdım.', 2],
    ],
  },
  {
    topic: 'Basit Olayların Olma Olasılığı',
    context: 'Bir çark 8 eş parçaya bölünmüştür: 3 parça sarı, 3 parça kırmızı, 2 parça mavidir.',
    prompt: 'Çark çevrildiğinde ok işaretinin sarı ve kırmızı parçada durma olasılıkları eşit midir? Gelme olasılığı en az olan renk hangisidir? Gerekçesiyle yazınız.',
    answer: 'Sarı: 3/8, kırmızı: 3/8; olasılıkları eşittir (eş olasılıklı).\nMavi: 2/8 = 1/4; parça sayısı en az olduğu için olasılığı en azdır.',
    rubric: [
      ['Sarı ve kırmızının olasılıklarını 3/8 bulup eşit olduğunu yazdım.', 5],
      ['Mavinin olasılığını 2/8 bulup en az olduğunu yazdım.', 5],
    ],
  },

  // Cebirsel İfadeler ve Özdeşlikler (M.8.2.1)
  {
    topic: 'Cebirsel İfadeler ve Özdeşlikler',
    context: 'Dikdörtgen biçimindeki bir bahçenin kısa kenarı (x + 2) m, uzun kenarı (x + 5) m’dir.',
    prompt: 'Bahçenin alanını veren cebirsel ifadeyi en sade biçimde yazınız.',
    answer: 'Alan = (x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10 m².',
    rubric: [
      ['Alanı (x + 2)(x + 5) çarpımı olarak yazdım.', 5],
      ['Çarpma işlemini terim terim yaptım.', 5],
      ['Sonucu x² + 7x + 10 olarak buldum.', 5],
    ],
  },
  {
    topic: 'Cebirsel İfadeler ve Özdeşlikler',
    context: '',
    prompt: 'x² − 49 ifadesini çarpanlarına ayırınız. Bu çarpanları kullanarak ifadenin x = 10 için değerini bulunuz.',
    answer: 'x² − 49 = x² − 7² = (x − 7)(x + 7) (iki kare farkı).\nx = 10 için (10 − 7)(10 + 7) = 3 · 17 = 51.',
    rubric: [
      ['İfadenin iki kare farkı olduğunu gördüm.', 5],
      ['(x − 7)(x + 7) olarak çarpanlarına ayırdım.', 5],
      ['x = 10 için değeri 51 buldum.', 5],
    ],
  },
  {
    topic: 'Cebirsel İfadeler ve Özdeşlikler',
    context: '',
    prompt: '(2a + 3)² ifadesinin açılımını yazınız. Hangi özdeşliği kullandığınızı belirtiniz.',
    answer: '(a + b)² = a² + 2ab + b² özdeşliği kullanılır.\n(2a + 3)² = (2a)² + 2 · 2a · 3 + 3² = 4a² + 12a + 9.',
    rubric: [
      ['Kullandığım özdeşliği (iki terimin toplamının karesi) yazdım.', 3],
      ['Orta terimi 12a olarak buldum.', 4],
      ['Sonucu 4a² + 12a + 9 olarak yazdım.', 3],
    ],
  },

  // Doğrusal Denklemler (M.8.2.2)
  {
    topic: 'Doğrusal Denklemler',
    context: 'Bir taksinin açılış ücreti 40 TL, gidilen her kilometre için ücret 25 TL’dir. Ödenecek ücret y TL, gidilen yol x km’dir.',
    prompt: 'Ücreti veren doğrusal denklemi yazınız. 8 km yol için ödenecek ücreti bulunuz. Bu ilişkide bağımlı değişken hangisidir?',
    answer: 'y = 25x + 40\nx = 8 için y = 25 · 8 + 40 = 240 TL.\nÜcret gidilen yola bağlı olarak değiştiği için bağımlı değişken y’dir (x bağımsız değişkendir).',
    rubric: [
      ['Denklemi y = 25x + 40 olarak yazdım.', 5],
      ['8 km için ücreti 240 TL buldum.', 5],
      ['Bağımlı değişkenin y (ücret) olduğunu yazdım.', 5],
    ],
  },
  {
    topic: 'Doğrusal Denklemler',
    context: '',
    prompt: '3(x − 2) + 4 = 2x + 7 denklemini çözünüz. İşlemlerinizi gösteriniz.',
    answer: '3x − 6 + 4 = 2x + 7\n3x − 2 = 2x + 7\n3x − 2x = 7 + 2\nx = 9',
    rubric: [
      ['Parantezi doğru açtım (3x − 6).', 4],
      ['Bilinenleri ve bilinmeyenleri ayrı taraflarda topladım.', 3],
      ['x = 9 buldum.', 3],
    ],
  },
  {
    topic: 'Doğrusal Denklemler',
    context: '',
    prompt: 'y = 2x − 4 doğrusunun x eksenini ve y eksenini kestiği noktaları bulunuz. Doğrunun eğimi kaçtır?',
    answer: 'x = 0 için y = −4: y eksenini (0, −4) noktasında keser.\ny = 0 için 2x − 4 = 0, x = 2: x eksenini (2, 0) noktasında keser.\nEğim, x’in katsayısı olan 2’dir.',
    rubric: [
      ['y eksenini kestiği noktayı (0, −4) buldum.', 5],
      ['x eksenini kestiği noktayı (2, 0) buldum.', 5],
      ['Eğimi 2 olarak yazdım.', 5],
    ],
  },

  // Eşitsizlikler (M.8.2.3)
  {
    topic: 'Eşitsizlikler',
    context: 'Bir yük asansörü en fazla 480 kg taşıyabilir. Asansöre 75 kg’lık bir görevli ve her biri 30 kg olan koliler binecektir.',
    prompt: 'Asansör en fazla kaç koli taşıyabilir? Bir eşitsizlik kurarak bulunuz.',
    answer: 'Koli sayısı x olsun: 75 + 30x ≤ 480\n30x ≤ 405\nx ≤ 13,5\nKoli sayısı tam sayı olduğundan en fazla 13 koli taşınabilir.',
    rubric: [
      ['75 + 30x ≤ 480 eşitsizliğini kurdum.', 5],
      ['x ≤ 13,5 sonucunu buldum.', 5],
      ['En fazla 13 koli olduğunu yazdım.', 5],
    ],
  },
  {
    topic: 'Eşitsizlikler',
    context: '',
    prompt: '−2x + 5 > 11 eşitsizliğini çözünüz. Çözüm kümesinin sayı doğrusunda nasıl gösterileceğini açıklayınız.',
    answer: '−2x > 6\nİki taraf −2’ye bölünürken eşitsizlik yön değiştirir: x < −3.\nSayı doğrusunda −3’ün üzerine içi boş bir daire konur ve sola doğru ok çizilir.',
    rubric: [
      ['Negatif sayıya bölerken yönü değiştirip x < −3 buldum.', 6],
      ['−3’te içi boş daire ve sola ok ile gösterimi açıkladım.', 4],
    ],
  },
  {
    topic: 'Eşitsizlikler',
    context: 'Bir yüzme kursuna katılabilmek için yaşın en az 15 olması gerekmektedir.',
    prompt: 'Bu durumu yaş x olmak üzere bir eşitsizlikle yazınız. 14 ve 15 yaşındaki iki kardeşten hangisi kursa katılabilir?',
    answer: 'x ≥ 15\n14 ≥ 15 doğru olmadığından 14 yaşındaki katılamaz; 15 ≥ 15 doğru olduğundan 15 yaşındaki katılabilir.',
    rubric: [
      ['Eşitsizliği x ≥ 15 olarak yazdım.', 5],
      ['15 yaşındakinin katılabileceğini, 14 yaşındakinin katılamayacağını yazdım.', 5],
    ],
  },

  // Üçgenler (M.8.3.1)
  {
    topic: 'Üçgenler',
    context: '13 m uzunluğundaki bir merdiven bir duvara dayanmıştır. Merdivenin yerdeki ucu duvardan 5 m uzaktadır.',
    prompt: 'Merdivenin duvara dayanan ucu yerden kaç metre yüksektedir? İşlemlerinizi gösteriniz.',
    answer: 'Duvar, yer ve merdiven bir dik üçgen oluşturur; hipotenüs 13 m’dir.\nh² + 5² = 13² → h² = 169 − 25 = 144 → h = 12 m.',
    rubric: [
      ['Pisagor bağıntısını h² + 5² = 13² olarak kurdum.', 5],
      ['h² = 144 buldum.', 5],
      ['Yüksekliği 12 m olarak buldum.', 5],
    ],
  },
  {
    topic: 'Üçgenler',
    context: 'Bir üçgenin iki kenarının uzunlukları 4 cm ve 9 cm’dir.',
    prompt: 'Üçüncü kenarın uzunluğu santimetre cinsinden tam sayı ise kaç farklı değer alabilir? Gerekçesiyle yazınız.',
    answer: 'Üçgen eşitsizliğine göre 9 − 4 < x < 9 + 4, yani 5 < x < 13.\nx tam sayı olarak 6, 7, 8, 9, 10, 11, 12 olabilir: 7 farklı değer.',
    rubric: [
      ['Üçgen eşitsizliğini 5 < x < 13 olarak yazdım.', 5],
      ['Alabileceği değerleri 6’dan 12’ye kadar yazdım.', 3],
      ['7 farklı değer olduğunu buldum.', 2],
    ],
  },
  {
    topic: 'Üçgenler',
    context: 'ABC üçgeninde m(Â) = 50° ve m(B̂) = 70°’dir.',
    prompt: 'Bu üçgenin en uzun kenarı hangisidir? Gerekçesiyle yazınız.',
    answer: 'm(Ĉ) = 180° − (50° + 70°) = 60°’dir.\nEn büyük açı 70° ile B açısıdır. Bir üçgende en büyük açının karşısındaki kenar en uzundur; bu yüzden en uzun kenar AC’dir.',
    rubric: [
      ['C açısını 60° buldum.', 3],
      ['En büyük açının B olduğunu belirledim.', 3],
      ['En uzun kenarın AC olduğunu gerekçesiyle yazdım.', 4],
    ],
  },

  // Eşlik ve Benzerlik (M.8.3.2)
  {
    topic: 'Eşlik ve Benzerlik',
    context: 'Kısa kenarı 4 cm, uzun kenarı 6 cm olan dikdörtgen biçimindeki bir fotoğraf, benzerlik oranı 3 olacak biçimde büyütülmüştür.',
    prompt: 'Büyütülen fotoğrafın kenar uzunluklarını ve çevresini bulunuz.',
    answer: 'Kenarlar 3 katına çıkar: 4 · 3 = 12 cm ve 6 · 3 = 18 cm.\nÇevre = 2 · (12 + 18) = 60 cm.',
    rubric: [
      ['Yeni kenarları 12 cm ve 18 cm buldum.', 6],
      ['Çevreyi 60 cm buldum.', 4],
    ],
  },
  {
    topic: 'Eşlik ve Benzerlik',
    context: 'Boyu 1,5 m olan Ece’nin gölgesi 2 m uzunluğundadır. Aynı anda yakındaki bir ağacın gölgesi 8 m’dir.',
    prompt: 'Ağacın boyunu bulunuz. Hangi bilgiyi kullandığınızı yazınız.',
    answer: 'Güneş ışınları aynı açıyla geldiği için oluşan üçgenler benzerdir; boyların oranı gölgelerin oranına eşittir.\n1,5 / 2 = h / 8 → h = 1,5 · 4 = 6 m.',
    rubric: [
      ['Üçgenlerin benzer olduğunu ve oranı (1,5 / 2 = h / 8) yazdım.', 5],
      ['Ağacın boyunu 6 m buldum.', 5],
    ],
  },
  {
    topic: 'Eşlik ve Benzerlik',
    context: '',
    prompt: 'İki üçgenin eş olması ile benzer olması arasındaki farkı yazınız. Benzer ama eş olmayan iki üçgene kenar uzunluklarıyla bir örnek veriniz.',
    answer: 'Eş üçgenlerde karşılıklı kenarların uzunlukları ve karşılıklı açıların ölçüleri eşittir. Benzer üçgenlerde karşılıklı açılar eşit, karşılıklı kenarlar orantılıdır.\nÖrnek: kenarları 3, 4, 5 cm ve 6, 8, 10 cm olan üçgenler (benzerlik oranı 2).',
    rubric: [
      ['Eşlik ile benzerlik arasındaki farkı doğru yazdım.', 5],
      ['Kenarları orantılı, eşit olmayan iki üçgen örneği verdim.', 5],
    ],
  },

  // Dönüşüm Geometrisi (M.8.3.3)
  {
    topic: 'Dönüşüm Geometrisi',
    context: 'Koordinat düzleminde A(2, 3) noktası önce x eksenine göre yansıtılıyor, sonra elde edilen nokta 4 birim sola öteleniyor.',
    prompt: 'Her adımdan sonra noktanın koordinatlarını yazınız.',
    answer: 'x eksenine göre yansıma: (2, −3).\n4 birim sola öteleme: (2 − 4, −3) = (−2, −3).',
    rubric: [
      ['Yansımadan sonra (2, −3) noktasını buldum.', 5],
      ['Ötelemeden sonra (−2, −3) noktasını buldum.', 5],
    ],
  },
  {
    topic: 'Dönüşüm Geometrisi',
    context: '',
    prompt: 'A(−1, 4) noktasının y eksenine göre yansımasını yazınız. B(3, −2) noktası 2 birim yukarı ötelenirse hangi noktaya gelir?',
    answer: 'y eksenine göre yansımada x’in işareti değişir: A′(1, 4).\n2 birim yukarı ötelemede y, 2 artar: B′(3, 0).',
    rubric: [
      ['A noktasının yansımasını (1, 4) buldum.', 5],
      ['B noktasının görüntüsünü (3, 0) buldum.', 5],
    ],
  },
  {
    topic: 'Dönüşüm Geometrisi',
    context: '',
    prompt: 'Bir şekil ötelendiğinde ya da yansıtıldığında boyutu ve biçimi değişir mi? Ötelemede ve yansımada şeklin duruşu (yönelimi) nasıl olur?',
    answer: 'Öteleme ve yansımada şeklin boyutu ve biçimi değişmez; görüntü şekle eştir.\nÖtelemede şeklin duruşu aynı kalır. Yansımada şekil aynadaki görüntüsü gibi ters döner.',
    rubric: [
      ['Boyut ve biçimin değişmediğini (eş olduğunu) yazdım.', 4],
      ['Ötelemede duruşun aynı kaldığını yazdım.', 3],
      ['Yansımada şeklin ters döndüğünü yazdım.', 3],
    ],
  },

  // Geometrik Cisimler (M.8.3.4)
  {
    topic: 'Geometrik Cisimler',
    context: 'Silindir biçimindeki bir bardağın taban yarıçapı 5 cm, yüksekliği 10 cm’dir. (π = 3 alınız.)',
    prompt: 'Bardağın hacmini bulunuz.',
    answer: 'Hacim = π · r² · h = 3 · 5² · 10 = 3 · 25 · 10 = 750 cm³.',
    rubric: [
      ['Silindirin hacim bağıntısını (π · r² · h) yazdım.', 5],
      ['Hacmi 750 cm³ buldum.', 5],
    ],
  },
  {
    topic: 'Geometrik Cisimler',
    context: 'Taban ayrıtı 4 cm, yüksekliği 6 cm olan bir kare dik prizma biçimindeki kutunun tüm yüzeyleri kâğıtla kaplanacaktır.',
    prompt: 'Kaplamak için gereken kâğıdın alanını (prizmanın yüzey alanını) bulunuz.',
    answer: 'İki taban: 2 · (4 · 4) = 32 cm².\nDört yan yüz: 4 · (4 · 6) = 96 cm².\nYüzey alanı = 32 + 96 = 128 cm².',
    rubric: [
      ['Tabanların alanını 32 cm² buldum.', 4],
      ['Yan yüzlerin alanını 96 cm² buldum.', 4],
      ['Yüzey alanını 128 cm² buldum.', 2],
    ],
  },
  {
    topic: 'Geometrik Cisimler',
    context: '',
    prompt: 'Dik koninin üç temel elemanını yazınız. Dik koninin açınımında hangi düzlemsel şekiller bulunur?',
    answer: 'Elemanlar: tepe noktası, taban (daire), yükseklik ve ana doğru (yanal yüzü oluşturan doğru parçası).\nAçınımda taban için bir daire ve yanal yüz için bir daire dilimi bulunur.',
    rubric: [
      ['En az üç elemanı (tepe noktası, taban, yükseklik, ana doğru) yazdım.', 5],
      ['Açınımda daire ve daire dilimi olduğunu yazdım.', 5],
    ],
  },
];
