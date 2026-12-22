// Stage 33B-2: grade 10 Fizik open-ended "yazılı" questions, one per learning outcome (FİZ.10.x.y). Written for the app.
// FİZ.10.1.3 is the sample the teacher approved in the Stage 33B plan.
import type { MaarifSeed } from './exam-prep-maarif';

export const PHYSICS10_OPEN: MaarifSeed[] = [
  {
    outcome: 'FİZ.10.1.1',
    context: 'Düz bir yolda sabit hızla giden bir aracın konumu her 2 saniyede bir ölçülüyor:\nt (s):  0   2   4   6   8\nx (m):  10  30  50  70  90',
    prompt: 'a) Tablodaki ölçümlerden yola çıkarak aracın hızını bulunuz.\nb) Konum-zaman ilişkisini bir denklemle yazınız.\nc) Aracın t = 15 s’deki konumunu tahmin ediniz.',
    answer: 'a) Her 2 s’de konum 20 m artıyor ⇒ v = 20/2 = 10 m/s.\nb) x = 10 + 10t (m).\nc) x = 10 + 10 · 15 = 160 m.',
    rubric: [
      ['a) Hızı 10 m/s buldum.', 4],
      ['b) Denklemi doğru yazdım.', 6],
      ['c) 160 m buldum.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.1.2',
    context: 'Bir otomobil 20 m/s hızla giderken sürücü fren yapıyor ve otomobil 4 saniyede duruyor. Başka bir otomobil durgun hâlden 5 saniyede 25 m/s hıza ulaşıyor.',
    prompt: 'a) İki otomobilin ivmesini işaretleriyle bulunuz.\nb) İvme ile hız değişimi arasındaki ilişkiyi bu iki örnekten genelleyerek yazınız.',
    answer: 'a) Birinci: a = (0 − 20)/4 = −5 m/s² (yavaşlıyor). İkinci: a = (25 − 0)/5 = 5 m/s² (hızlanıyor).\nb) İvme, birim zamandaki hız değişimidir (a = Δv/Δt). İvme hızla aynı yöndeyse cisim hızlanır, zıt yöndeyse yavaşlar.',
    rubric: [
      ['a) Birinci otomobilin ivmesi −5 m/s².', 3],
      ['a) İkinci otomobilin ivmesi 5 m/s².', 3],
      ['b) a = Δv/Δt ilişkisini ve işaretin anlamını yazdım.', 4],
    ],
  },
  {
    outcome: 'FİZ.10.1.3',
    context: 'Bir bisikletin hız-zaman grafiğinde hız, 0–4 s arasında 0’dan 12 m/s’ye düzgün artıyor; 4–10 s arasında 12 m/s’de sabit kalıyor.',
    prompt: 'a) 0–4 s aralığındaki ivmeyi bulunuz.\nb) 0–10 s’de alınan yolu bulunuz.\nc) İki aralıktaki hareketin türünü yazınız.',
    answer: 'a) a = 12 ÷ 4 = 3 m/s².\nb) Grafiğin altındaki alan: ½ · 4 · 12 + 6 · 12 = 24 + 72 = 96 m.\nc) 0–4 s düzgün hızlanan hareket, 4–10 s sabit hızlı hareket.',
    rubric: [
      ['a) İvmeyi 3 m/s² buldum.', 5],
      ['b) Yolu alanla 96 m buldum.', 6],
      ['c) İki hareket türünü yazdım.', 4],
    ],
  },
  {
    outcome: 'FİZ.10.2.1',
    context: 'Bir kutuya yatay doğrultuda uygulanan kuvvet, kutunun yer değiştirmesine göre şöyle değişiyor: 0–4 m arasında 20 N sabit, 4–8 m arasında 20 N’dan 0’a düzgün azalıyor.',
    prompt: 'a) Kuvvet-yer değiştirme grafiğini sözle betimleyip yapılan toplam işi grafiğin alanından bulunuz.\nb) İşin grafikteki hangi büyüklüğe karşılık geldiğini genel olarak yazınız.',
    answer: 'a) 0–4 m dikdörtgen: 20 · 4 = 80 J; 4–8 m üçgen: ½ · 4 · 20 = 40 J. Toplam iş 120 J.\nb) Kuvvet-yer değiştirme grafiğinin altında kalan alan yapılan işe eşittir.',
    rubric: [
      ['a) Dikdörtgen alanını 80 J buldum.', 4],
      ['a) Üçgen alanını 40 J ve toplamı 120 J buldum.', 6],
      ['b) Alan = iş ilişkisini yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.2.2',
    context: 'İki vinç 500 kg’lık yükleri 12 m yükseğe çıkarıyor. A vinci bu işi 30 s’de, B vinci 60 s’de yapıyor (g = 10 m/s²).',
    prompt: 'a) Her vincin yaptığı işi bulunuz.\nb) Vinçlerin güçlerini bulup karşılaştırınız.\nc) Yükün kazandığı enerjinin hangi enerji türü olduğunu yazınız.',
    answer: 'a) W = m · g · h = 500 · 10 · 12 = 60 000 J (ikisi için de aynı).\nb) P_A = 60 000/30 = 2000 W; P_B = 60 000/60 = 1000 W. A vincinin gücü B’nin 2 katıdır.\nc) Yer çekimi potansiyel enerjisi.',
    rubric: [
      ['a) İşi 60 000 J buldum.', 5],
      ['b) Güçleri bulup karşılaştırdım.', 6],
      ['c) Potansiyel enerji olduğunu yazdım.', 4],
    ],
  },
  {
    outcome: 'FİZ.10.2.3',
    context: 'Bir hidroelektrik santralde baraj gölündeki su yüksekten düşer, türbinleri döndürür ve elektrik üretilir. Elektrik evlerde lamba, ütü ve hoparlörde kullanılır.',
    prompt: 'a) Santralde gerçekleşen enerji dönüşümlerini sırayla yazınız.\nb) Lamba, ütü ve hoparlörde elektrik enerjisinin hangi enerji biçimlerine dönüştüğünü yazınız.',
    answer: 'a) Potansiyel enerji → kinetik enerji (akan su) → türbinin dönme (mekanik) enerjisi → elektrik enerjisi.\nb) Lamba: ışık (ve ısı); ütü: ısı; hoparlör: ses (mekanik titreşim) enerjisi.',
    rubric: [
      ['a) Dönüşümleri doğru sırayla yazdım.', 6],
      ['b) Üç araçtaki enerji biçimlerini yazdım.', 9],
    ],
  },
  {
    outcome: 'FİZ.10.2.4',
    context: 'Kütlesi 2 kg olan bir top 20 m yükseklikten serbest bırakılıyor. Hava direnci önemsizdir (g = 10 m/s²).',
    prompt: 'a) Topun başlangıçtaki mekanik enerjisini bulunuz.\nb) Top 5 m yüksekliğe indiğinde kinetik enerjisini bulunuz.\nc) Hava direnci olsaydı mekanik enerjinin nasıl değişeceğini açıklayınız.',
    answer: 'a) E = mgh = 2 · 10 · 20 = 400 J (tamamı potansiyel).\nb) 5 m’de potansiyel enerji 2 · 10 · 5 = 100 J ⇒ kinetik enerji 400 − 100 = 300 J.\nc) Mekanik enerji azalır; azalan kısım sürtünmeyle ısıya (iç enerjiye) dönüşür. Toplam enerji yine korunur.',
    rubric: [
      ['a) 400 J buldum.', 4],
      ['b) Kinetik enerjiyi 300 J buldum.', 6],
      ['c) Mekanik enerjinin azalıp ısıya dönüştüğünü açıkladım.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.2.5',
    context: 'Bir ilçe belediyesi yeni bir enerji santrali kurmak istiyor. Seçenekler: kömür santrali, güneş enerjisi santrali, rüzgâr santrali.',
    prompt: 'a) Seçenekleri yenilenebilen ve yenilenemeyen olarak sınıflandırınız.\nb) Yenilenebilen kaynakların iki üstünlüğünü ve bir sınırlılığını yazınız.\nc) Belediyeye bir öneride bulununuz.',
    answer: 'a) Yenilenemeyen: kömür. Yenilenebilen: güneş, rüzgâr.\nb) Üstünlükler: tükenmez, sera gazı salımı çok azdır, dışa bağımlılığı azaltır. Sınırlılık: hava koşullarına bağlıdır (gece, rüzgârsız gün), geniş alan gerekir.\nc) Örnek: Bölgenin güneşlenme süresi ve rüzgâr verileri incelenerek güneş ve rüzgârın birlikte kullanılması.',
    rubric: [
      ['a) Doğru sınıflandırdım.', 3],
      ['b) İki üstünlük ve bir sınırlılık yazdım.', 4],
      ['c) Gerekçeli bir öneri yazdım.', 3],
    ],
  },
  {
    outcome: 'FİZ.10.3.1',
    context: 'Bir su tesisatında depo yükseğe konmuştur; su borulardan akar, borudaki daralmalar akışı zorlaştırır. Bir elektrik devresinde ise pil, kablolar ve lamba vardır.',
    prompt: 'Su tesisatı ile elektrik devresi arasında benzetme kurarak potansiyel fark, elektrik akımı ve direncin neye karşılık geldiğini açıklayınız.',
    answer: 'Potansiyel fark (gerilim) ↔ depodaki yükseklik farkı / su basıncı farkı: akışı sağlayan “itici” etki.\nElektrik akımı ↔ borudan birim zamanda geçen su miktarı.\nDirenç ↔ borudaki daralma: akışı zorlaştıran etki.',
    rubric: [
      ['Potansiyel farkın karşılığını açıkladım.', 5],
      ['Akımın karşılığını açıkladım.', 5],
      ['Direncin karşılığını açıkladım.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.3.2',
    context: 'Bir iletkenin kesitinden 5 saniyede 10 C’luk yük geçmektedir.',
    prompt: 'a) İletkendeki akım şiddetini bulunuz.\nb) Metal bir iletkende akımı oluşturan taneciklerin hangileri olduğunu ve hareket yönlerini yazınız.',
    answer: 'a) I = q/t = 10/5 = 2 A.\nb) Metallerde serbest elektronlar hareket eder. Elektronlar üretecin (−) kutbundan (+) kutbuna doğru gider; akımın yönü bunun tersi kabul edilir.',
    rubric: [
      ['a) 2 A buldum.', 4],
      ['b) Serbest elektronları yazdım.', 3],
      ['b) Elektron ve akım yönünü açıkladım.', 3],
    ],
  },
  {
    outcome: 'FİZ.10.3.3',
    context: 'Bir öğrenci aynı direncin uçlarına farklı gerilimler uygulayıp akımı ölçüyor:\nV (V):  2    4    6    8\nI (A):  0,5  1    1,5  2',
    prompt: 'a) Gerilim ile akım arasındaki ilişkiyi tablodan çıkarınız.\nb) Direncin değerini bulunuz.\nc) 10 V uygulanırsa akım ne olur?',
    answer: 'a) Gerilim kaç katına çıkarsa akım da o kadar katına çıkıyor; V ile I doğru orantılıdır (Ohm Yasası, V = I · R).\nb) R = V/I = 2/0,5 = 4 Ω.\nc) I = 10/4 = 2,5 A.',
    rubric: [
      ['a) Doğru orantıyı ve Ohm Yasasını yazdım.', 5],
      ['b) 4 Ω buldum.', 5],
      ['c) 2,5 A buldum.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.3.4',
    context: 'Elimizde 6 Ω’luk iki direnç ve 12 V’luk bir üreteç vardır.',
    prompt: 'a) Dirençler seri bağlanırsa eşdeğer direnci ve devre akımını bulunuz.\nb) Paralel bağlanırsa eşdeğer direnci ve ana koldan geçen akımı bulunuz.\nc) Evlerdeki prizlerin neden paralel bağlandığını açıklayınız.',
    answer: 'a) Seri: R = 6 + 6 = 12 Ω; I = 12/12 = 1 A.\nb) Paralel: 1/R = 1/6 + 1/6 ⇒ R = 3 Ω; I = 12/3 = 4 A.\nc) Paralel bağlamada her araç aynı gerilimi alır ve biri kapatılınca diğerleri çalışmaya devam eder.',
    rubric: [
      ['a) Seri bağlamayı doğru hesapladım.', 5],
      ['b) Paralel bağlamayı doğru hesapladım.', 5],
      ['c) Paralel bağlamanın nedenini açıkladım.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.3.5',
    context: 'Bir el fenerinde her biri 1,5 V olan üç pil kullanılabiliyor.',
    prompt: 'a) Üç pil seri bağlanırsa devreye sağlanan potansiyel farkı bulunuz.\nb) Üç pil paralel bağlanırsa potansiyel fark ne olur?\nc) Paralel bağlamanın bir üstünlüğünü yazınız.',
    answer: 'a) Seri: 1,5 · 3 = 4,5 V.\nb) Paralel (özdeş piller): 1,5 V.\nc) Gerilim artmaz ama piller daha uzun süre dayanır (lamba daha uzun süre yanar).',
    rubric: [
      ['a) 4,5 V buldum.', 4],
      ['b) 1,5 V buldum.', 3],
      ['c) Uzun ömür üstünlüğünü yazdım.', 3],
    ],
  },
  {
    outcome: 'FİZ.10.3.6',
    context: 'Bir evde aynı prize çoklu fişle ısıtıcı, ütü ve su ısıtıcısı takılmıştır. Banyoda ıslak elle saç kurutma makinesi kullanılıyor.',
    prompt: 'Bu durumlardaki iki tehlikeyi açıklayınız ve elektrik kazalarına karşı alınabilecek üç önlem yazınız.',
    answer: 'Tehlikeler: Aynı prize çok güçlü araç bağlamak kabloların aşırı ısınmasına ve yangına yol açabilir. Islak elle kullanım vücuttan akım geçmesine (elektrik çarpması) neden olabilir.\nÖnlemler: Kaçak akım rölesi ve sigorta kullanmak, ıslak elle elektrikli araçlara dokunmamak, hasarlı kabloları değiştirmek, prizleri aşırı yüklememek, topraklı priz kullanmak.',
    rubric: [
      ['İki tehlikeyi açıkladım.', 6],
      ['Üç uygun önlem yazdım.', 9],
    ],
  },
  {
    outcome: 'FİZ.10.3.7',
    context: 'Çamaşır makinesinin metal gövdesine dokunan bir kişi hafif bir elektrik çarpması hissediyor. Teknisyen, prizin topraklama hattının bağlı olmadığını söylüyor.',
    prompt: 'Topraklamanın nasıl çalıştığını ve bu olayda neden önemli olduğunu açıklayınız.',
    answer: 'Topraklama, aracın metal gövdesini bir iletkenle toprağa bağlar. Gövdeye kaçan akım, direnci çok küçük olan bu yoldan toprağa akar; kişinin vücudundan geçmez ve kaçak akım rölesi devreyi keser. Topraklama olmadığı için kaçak akım dokunan kişinin üzerinden toprağa geçmiştir.',
    rubric: [
      ['Topraklamanın gövdeyi toprağa bağladığını yazdım.', 3],
      ['Akımın düşük dirençli yoldan toprağa aktığını açıkladım.', 4],
      ['Olaydaki tehlikeyi topraklamayla ilişkilendirdim.', 3],
    ],
  },
  {
    outcome: 'FİZ.10.4.1',
    context: 'Bir salıncak 20 saniyede 10 tam salınım yapıyor. Duvar saatinin sarkacı, kalp atışı ve dönme dolap da benzer hareketler yapar.',
    prompt: 'a) Salıncağın periyodunu ve frekansını bulunuz.\nb) Periyodik hareketi tanımlayıp günlük hayattan iki örnek veriniz.',
    answer: 'a) T = 20/10 = 2 s; f = 1/T = 0,5 Hz.\nb) Kendini eşit zaman aralıklarında tekrar eden harekettir. Örnek: saat sarkacı, kalp atışı, Dünya’nın kendi ekseni etrafında dönmesi, dikiş makinesi iğnesi.',
    rubric: [
      ['a) Periyodu 2 s buldum.', 3],
      ['a) Frekansı 0,5 Hz buldum.', 3],
      ['b) Tanım ve iki örnek yazdım.', 4],
    ],
  },
  {
    outcome: 'FİZ.10.4.2',
    context: 'Bir ipte oluşturulan dalgada iki ardışık tepe arası 40 cm, tepe ile denge konumu arası 5 cm’dir. Kaynak saniyede 4 dalga üretiyor.',
    prompt: 'Dalganın dalga boyunu, genliğini, frekansını, periyodunu ve yayılma süratini bulunuz.',
    answer: 'Dalga boyu λ = 40 cm = 0,4 m; genlik = 5 cm; frekans f = 4 Hz; periyot T = 1/4 = 0,25 s; sürat v = λ · f = 0,4 · 4 = 1,6 m/s.',
    rubric: [
      ['Dalga boyu ve genlik doğru.', 5],
      ['Frekans ve periyot doğru.', 5],
      ['Yayılma sürati 1,6 m/s.', 5],
    ],
  },
  {
    outcome: 'FİZ.10.4.3',
    context: 'Ses dalgası, ışık dalgası, gerilmiş ipteki dalga, yay dalgası (sıkıştırılıp bırakılan), deprem P dalgası, deprem S dalgası',
    prompt: 'a) Bu dalgaları titreşim doğrultusuna göre enine ve boyuna olarak sınıflandırınız.\nb) Yayılmak için ortama ihtiyaç duyup duymamalarına göre mekanik ve elektromanyetik dalgaları ayırınız.',
    answer: 'a) Enine: ışık, gerilmiş ipteki dalga, deprem S dalgası. Boyuna: ses, sıkıştırılan yay dalgası, deprem P dalgası.\nb) Mekanik (ortam gerekir): ses, ip, yay, P ve S dalgaları. Elektromanyetik (boşlukta da yayılır): ışık.',
    rubric: [
      ['a) Enine dalgaları doğru ayırdım.', 4],
      ['a) Boyuna dalgaları doğru ayırdım.', 4],
      ['b) Mekanik ve elektromanyetik dalgaları ayırdım.', 7],
    ],
  },
  {
    outcome: 'FİZ.10.4.4',
    context: 'Bir öğrenci aynı ipi önce az, sonra daha çok gererek ipte atma oluşturuyor; ikinci durumda atmanın daha hızlı ilerlediğini gözlüyor. Kalın bir ipte ise atma daha yavaş ilerliyor.',
    prompt: 'a) Gözlemlere göre ipteki dalganın süratini etkileyen iki etkeni yazınız.\nb) Frekansı artırmanın sürati değiştirip değiştirmediğini açıklayınız.',
    answer: 'a) İpin gerginliği (gerginlik arttıkça sürat artar) ve ipin birim uzunluğunun kütlesi (kalın/ağır ipte sürat azalır).\nb) Değiştirmez; sürat yalnızca ortama bağlıdır. Frekans artınca dalga boyu kısalır (v = λ · f).',
    rubric: [
      ['a) Gerginlik etkisini yazdım.', 3],
      ['a) Kütle/kalınlık etkisini yazdım.', 3],
      ['b) Süratin ortama bağlı olduğunu, dalga boyunun değiştiğini açıkladım.', 4],
    ],
  },
  {
    outcome: 'FİZ.10.4.5',
    context: 'Bir dalga leğeninde derin bölümden sığ bölüme geçen düz su dalgalarının dalga boyu 2 cm’den 1 cm’ye iniyor. Dalgalar engelle karşılaşınca geri dönüyor.',
    prompt: 'a) Dalgalar sığ bölüme geçince sürat ve frekansın nasıl değiştiğini açıklayınız.\nb) Derin bölümde sürat 20 cm/s ise sığ bölümdeki sürati bulunuz.\nc) Engelde gerçekleşen olayın adını yazınız.',
    answer: 'a) Frekans kaynağa bağlı olduğundan değişmez. Dalga boyu azaldığı için sürat azalır (sığ suda dalgalar yavaşlar).\nb) f = 20/2 = 10 Hz ⇒ v = 1 · 10 = 10 cm/s.\nc) Yansıma.',
    rubric: [
      ['a) Frekansın değişmediğini, süratin azaldığını açıkladım.', 6],
      ['b) 10 cm/s buldum.', 6],
      ['c) Yansıma olduğunu yazdım.', 3],
    ],
  },
  {
    outcome: 'FİZ.10.4.6',
    context: 'Bir depremde aynı mahalledeki 5 katlı binalar ağır hasar görürken 2 ve 15 katlı binalar daha az etkileniyor. Uzmanlar bunun nedenini rezonans olarak açıklıyor.',
    prompt: 'a) Rezonansı tanımlayınız.\nb) Bu olayda belirli kat sayısındaki binaların neden daha çok hasar gördüğünü açıklayınız.',
    answer: 'a) Bir sistemin kendi doğal frekansına eşit frekansla titreştirilmesi sonucu genliğinin çok büyümesidir.\nb) Deprem dalgalarının frekansı 5 katlı binaların doğal frekansına yakın olduğundan bu binalar rezonansa girip çok büyük genlikle salınmıştır. Doğal frekansı farklı olan binalar daha az etkilenmiştir.',
    rubric: [
      ['a) Rezonansı doğru tanımladım.', 4],
      ['b) Doğal frekans ile deprem frekansının eşleştiğini açıkladım.', 6],
    ],
  },
  {
    outcome: 'FİZ.10.4.7',
    context: 'Bir sismograf istasyonu depremin P dalgasını S dalgasından 10 saniye önce kaydediyor. P dalgasının sürati 6 km/s, S dalgasının sürati 4 km/s kabul ediliyor.',
    prompt: 'a) Depremin istasyona uzaklığını bulunuz.\nb) Deprem merkezinin yerini belirlemek için en az kaç istasyon gerektiğini ve nedenini açıklayınız.',
    answer: 'a) d/4 − d/6 = 10 ⇒ d(3 − 2)/12 = 10 ⇒ d = 120 km.\nb) En az 3 istasyon. Her istasyon yalnızca uzaklığı verir (merkezi bir çember üzerinde gösterir); üç çemberin kesiştiği nokta deprem merkezidir.',
    rubric: [
      ['a) Denklemi kurdum.', 5],
      ['a) 120 km buldum.', 4],
      ['b) Üç istasyon ve çember kesişimini açıkladım.', 6],
    ],
  },
];
