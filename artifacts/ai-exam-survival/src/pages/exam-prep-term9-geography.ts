// Stage 46A: grade 9 Coğrafya "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same learning
// outcome and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet; texts and questions are written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'COĞ.9.2.2',
    context:
      'Yurt dışındaki bir arkadaşınız size şu mesajı gönderiyor: “Türkiye’yi haritada buldum ama nerede olduğunu tam anlayamadım. Türkiye dünyanın neresinde ve bu konumun ülkenize ne gibi özellikler kazandırdığını anlatır mısın?”',
    prompt:
      'Arkadaşınıza yazacağınız cevapta a) Türkiye’nin matematik (mutlak) konumunu enlem ve boylam aralığıyla yazınız ve bu konumun Türkiye’ye kazandırdığı bir özelliği açıklayınız. b) Türkiye’nin özel (göreceli) konumunun iki özelliğini açıklayınız.',
    answer:
      'a) Türkiye 36°–42° kuzey enlemleri ile 26°–45° doğu boylamları arasındadır. Kuzey yarım kürede, Yengeç Dönencesi’nin kuzeyinde yer aldığı için güneş ışınları hiçbir zaman dik açıyla gelmez; dört mevsim belirgin yaşanır. (Doğu ile batı arasında yerel saat farkı olması da kabul edilir: 19 boylam × 4 dakika = 76 dakika.)\nb) Asya ile Avrupa arasında köprü konumundadır; İstanbul ve Çanakkale boğazları önemli deniz ticaret yollarıdır. Üç tarafı denizlerle çevrili bir yarımadadır. Enerji kaynakları zengin Orta Doğu ve Kafkasya’ya yakındır.',
    rubric: [
      ['Enlem aralığını (36°–42° K) doğru yazdım.', 4],
      ['Boylam aralığını (26°–45° D) doğru yazdım.', 4],
      ['Matematik konumun kazandırdığı bir özelliği açıkladım.', 4],
      ['Özel konumun birinci özelliğini açıkladım.', 4],
      ['Özel konumun ikinci özelliğini açıkladım.', 4],
    ],
  },
  {
    outcome: 'COĞ.9.2.3',
    context:
      'ORMAN YANGINI RİSK HARİTASI\nOrman bölge müdürlüğündeki uzmanlar, hangi alanların yangın açısından daha riskli olduğunu belirlemek istiyor. Bunun için uydu görüntülerinden bitki örtüsü, meteoroloji istasyonlarından sıcaklık, nem ve rüzgâr verileri, yol ağı ve yerleşme haritaları toplanıyor. Veriler, harita programı yüklü güçlü bilgisayarlarda ve sahada kullanılan GPS cihazlarıyla işleniyor. Her alana, belirlenen ölçütlere göre puan verilip katmanlar üst üste çakıştırılarak riskli bölgeler hesaplanıyor.',
    prompt:
      'Metinde coğrafi bilgi sistemlerinin (CBS) hangi bileşenlerine değinilmiştir? Her bileşeni metindeki ilgili ifadeyle eşleştirerek yazınız.',
    answer:
      'Kullanıcı: “orman bölge müdürlüğündeki uzmanlar”.\nVeri: “uydu görüntülerinden bitki örtüsü; sıcaklık, nem, rüzgâr verileri; yol ağı ve yerleşme haritaları”.\nYazılım: “harita programı”.\nDonanım: “güçlü bilgisayarlar, GPS cihazları”.\nYöntem: “ölçütlere göre puan verme, katmanları üst üste çakıştırma”.',
    rubric: [
      ['Kullanıcı bileşenini doğru ifadeyle eşleştirdim. (Yalnızca adını yazdıysam 1 puan.)', 4],
      ['Veri bileşenini doğru ifadeyle eşleştirdim. (Yalnızca adını yazdıysam 1 puan.)', 4],
      ['Yazılım bileşenini doğru ifadeyle eşleştirdim. (Yalnızca adını yazdıysam 1 puan.)', 4],
      ['Donanım bileşenini doğru ifadeyle eşleştirdim. (Yalnızca adını yazdıysam 1 puan.)', 4],
      ['Yöntem bileşenini doğru ifadeyle eşleştirdim. (Yalnızca adını yazdıysam 1 puan.)', 4],
    ],
  },
  {
    outcome: 'COĞ.9.3.1',
    context:
      'Meteoroloji, Erzurum için turuncu kodlu uyarı yayımladı: “Önümüzdeki iki gün boyunca yoğun kar yağışı bekleniyor. Kar kalınlığı yer yer 50 santimetreyi aşabilir. Gece sıcaklıklarının −25 °C’ye kadar düşmesi ve yollarda buzlanma olması bekleniyor.”',
    prompt:
      'Bu hava olaylarının Erzurum’da günlük hayatın farklı alanlarına üç etkisini tahmin ediniz. Her etkiyi hangi hava olayına dayanarak tahmin ettiğinizi belirterek açıklayınız.',
    answer:
      'Örnek tahminler:\n1. Ulaşım: Yoğun kar ve buzlanma nedeniyle yollar kapanabilir, trafik kazaları artabilir, uçak seferleri iptal edilebilir.\n2. Eğitim: Kar yağışı ve çok düşük sıcaklık nedeniyle okullar tatil edilebilir.\n3. Enerji: Çok düşük sıcaklıklar nedeniyle ısınma için yakıt ve doğal gaz tüketimi artar; su boruları donabilir.\n(Sağlık — soğuk çarpması, kayıp düşme; tarım ve hayvancılık — hayvanların barınakta tutulması gibi tahminler de kabul edilir.)',
    rubric: [
      ['Birinci etkiyi hava olayına dayanarak açıkladım.', 5],
      ['İkinci etkiyi, farklı bir alan için hava olayına dayanarak açıkladım.', 5],
      ['Üçüncü etkiyi, farklı bir alan için hava olayına dayanarak açıkladım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.3.2',
    context:
      'Kutuplardaki buzullar son yıllarda hızla eriyor. Beyaz buz, güneş ışınlarının çoğunu geri yansıtırken buzun eridiği yerlerde ortaya çıkan koyu renkli deniz suyu ve kara yüzeyi, güneş enerjisinin daha fazlasını emiyor. Bu durum ısınmayı daha da artırıyor. Eriyen buzullar deniz seviyesini yükseltirken kutup ayıları gibi canlıların yaşam alanları da daralıyor.',
    prompt: 'Metinde yer alan iklim sistemi bileşenlerinden üçünü belirleyiniz ve her birinin metindeki olaylarla ilişkisini açıklayınız.',
    answer:
      'Kriyosfer (buz küre): Kutuplardaki buzulların erimesi; buzun azalması yansıtılan güneş enerjisini azaltır.\nHidrosfer (su küre): Eriyen buzlar deniz seviyesini yükseltir; koyu deniz suyu daha çok enerji emer.\nAtmosfer: Emilen enerjinin artmasıyla hava daha da ısınır.\nBiyosfer (canlı küre): Kutup ayılarının yaşam alanının daralması.\nLitosfer (taş küre): Açığa çıkan koyu kara yüzeyinin enerji emmesi.\n(Herhangi üçü kabul edilir.)',
    rubric: [
      ['Birinci bileşeni belirleyip metindeki olayla ilişkilendirdim.', 4],
      ['İkinci bileşeni belirleyip metindeki olayla ilişkilendirdim.', 4],
      ['Üçüncü bileşeni belirleyip metindeki olayla ilişkilendirdim.', 4],
    ],
  },
  {
    outcome: 'COĞ.9.3.2',
    context:
      'Yazın bir sahil kasabasında tatil yapan bir aile, gündüz saatlerinde rüzgârın denizden karaya doğru, gece ise karadan denize doğru estiğini fark ediyor. Balıkçılar da tekneleriyle denize gece ya da sabaha karşı açılıp gündüz kıyıya dönmeyi tercih ediyor.',
    prompt:
      'Gündüz ve gece rüzgâr yönünün değişmesini sıcaklık, basınç ve rüzgâr değişkenleri arasındaki ilişkiyi kullanarak açıklayınız. Balıkçıların tercihini bu bilgiyle ilişkilendiriniz.',
    answer:
      'Gündüz: Kara denizden daha çabuk ısınır. Isınan hava genişleyip yükselir, karada alçak basınç oluşur; daha serin olan deniz üzerinde yüksek basınç vardır. Rüzgâr yüksek basınçtan alçak basınca, yani denizden karaya eser (deniz meltemi).\nGece: Kara denizden daha çabuk soğur. Karada yüksek basınç, daha ılık denizde alçak basınç oluşur; rüzgâr karadan denize eser (kara meltemi).\nBalıkçılar, gece ve sabaha karşı karadan denize esen rüzgârdan yararlanarak açılır, gündüz denizden karaya esen rüzgârla kıyıya döner.',
    rubric: [
      ['Gündüz durumunu sıcaklık-basınç-rüzgâr ilişkisiyle açıkladım.', 6],
      ['Gece durumunu sıcaklık-basınç-rüzgâr ilişkisiyle açıkladım.', 6],
      ['Balıkçıların tercihini rüzgâr yönüyle ilişkilendirdim.', 6],
    ],
  },
  {
    outcome: 'COĞ.9.3.3',
    context:
      'Bir istasyonun aylık ortalama sıcaklık (°C) ve yağış (mm) değerleri:\nOcak 10 °C – 230 mm · Şubat 11 °C – 150 mm · Mart 13 °C – 90 mm · Nisan 16 °C – 50 mm\nMayıs 20 °C – 30 mm · Haziran 25 °C – 10 mm · Temmuz 28 °C – 3 mm · Ağustos 28 °C – 2 mm\nEylül 25 °C – 12 mm · Ekim 20 °C – 60 mm · Kasım 15 °C – 130 mm · Aralık 12 °C – 240 mm',
    prompt:
      'Verileri kullanarak kâğıda bir sıcaklık-yağış grafiği çiziniz (yatay eksende aylar, sıcaklık çizgi, yağış sütun). Grafikten yararlanarak istasyonun iklim türünü belirleyiniz ve iki gerekçe yazınız.',
    answer:
      'Grafik: Yatay eksende Ocak–Aralık; sol dikey eksende sıcaklık (çizgi grafik), sağ dikey eksende yağış (sütun grafik).\nİklim türü: Akdeniz iklimi.\nGerekçeler: Yazlar sıcak ve kuraktır (Temmuz–Ağustos 28 °C, 2–3 mm yağış). Kışlar ılık ve yağışlıdır (en soğuk ay 10 °C, en çok yağış Aralık ve Ocak’ta).',
    rubric: [
      ['Grafiğin eksenlerini ve ayları doğru yerleştirdim.', 2],
      ['Sıcaklık değerlerini çizgi grafikle doğru gösterdim.', 2],
      ['Yağış değerlerini sütun grafikle doğru gösterdim.', 2],
      ['İklim türünü Akdeniz iklimi olarak belirledim.', 4],
      ['İki gerekçeyi verilerle yazdım.', 5],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'COĞ.9.2.2',
    context:
      'Bir gezi blogunda şu bilgiler yer alıyor:\nI. Kars’ta güneş, Edirne’den yaklaşık 76 dakika önce doğar.\nII. Türkiye’nin hiçbir yerinde güneş ışınları tam dik açıyla yere düşmez.\nIII. İstanbul ve Çanakkale boğazları, Karadeniz ile Akdeniz arasındaki gemi trafiğinin geçtiği yollardır.\nIV. Sinop’ta yaz ve kış günleri arasındaki gün uzunluğu farkı, Anamur’dan daha fazladır.',
    prompt:
      'Her bilginin Türkiye’nin matematik konumuyla mı yoksa özel konumuyla mı ilgili olduğunu belirleyiniz ve nedenini açıklayınız.',
    answer:
      'I. Matematik konum (boylam): Türkiye 26°–45° D boylamları arasındadır; 19 boylam farkı × 4 dakika = 76 dakika yerel saat farkı oluşur. Doğudaki Kars’ta güneş önce doğar.\nII. Matematik konum (enlem): Türkiye 36°–42° K enlemleri arasında, Yengeç Dönencesi’nin (23° 27′) kuzeyindedir; güneş ışınları hiçbir zaman dik gelmez.\nIII. Özel konum: Boğazlar, Türkiye’nin denizler ve kıtalar arasındaki köprü konumunun sonucudur.\nIV. Matematik konum (enlem): Kuzeye gidildikçe gün uzunluğu farkı artar; Sinop, Anamur’dan daha kuzeydedir.',
    rubric: [
      ['I. bilgiyi matematik konumla (boylam) ilişkilendirip açıkladım.', 5],
      ['II. bilgiyi matematik konumla (enlem) ilişkilendirip açıkladım.', 5],
      ['III. bilgiyi özel konumla ilişkilendirip açıkladım.', 5],
      ['IV. bilgiyi matematik konumla (enlem) ilişkilendirip açıkladım.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.2.3',
    context:
      'AKILLI DURAK UYGULAMASI\nBir belediye, otobüslerin durağa kaç dakika sonra geleceğini gösteren bir uygulama geliştirdi. Otobüslerdeki alıcı cihazlar, Dünya’nın çevresinde dolanan uydulardan gelen sinyallerle konumlarını belirliyor. Uyduların doğru çalışması, yerdeki kontrol istasyonları tarafından sürekli izleniyor. Konum bilgileri, şehir haritası ve trafik verileriyle birlikte belediyenin bilgisayarlarındaki harita programında işleniyor; tahmini varış süreleri hesaplanıp yolculara gösteriliyor.',
    prompt:
      'a) Metinde anlatılan küresel konum belirleme sisteminin (GNSS/GPS) üç bölümünü metindeki ifadelerle eşleştiriniz. b) Metinde coğrafi bilgi sistemlerinin hangi iki bileşenine değinildiğini ifadeleriyle yazınız.',
    answer:
      'a) Uzay bölümü: “Dünya’nın çevresinde dolanan uydular”. Kontrol bölümü: “yerdeki kontrol istasyonları”. Kullanıcı bölümü: “otobüslerdeki alıcı cihazlar”.\nb) Veri: “konum bilgileri, şehir haritası ve trafik verileri”. Yazılım: “harita programı”. Donanım: “belediyenin bilgisayarları”. (Herhangi ikisi kabul edilir.)',
    rubric: [
      ['Uzay bölümünü doğru ifadeyle eşleştirdim.', 4],
      ['Kontrol bölümünü doğru ifadeyle eşleştirdim.', 4],
      ['Kullanıcı bölümünü doğru ifadeyle eşleştirdim.', 4],
      ['CBS’nin bir bileşenini ifadesiyle yazdım.', 4],
      ['CBS’nin ikinci bir bileşenini ifadesiyle yazdım.', 4],
    ],
  },
  {
    outcome: 'COĞ.9.3.1',
    context:
      'Temmuz ayında İç Anadolu için “sıcak hava dalgası” uyarısı yapıldı: “Bir hafta boyunca gündüz sıcaklıklarının mevsim normallerinin 6–8 °C üzerinde, 40 °C civarında olması; nemin çok düşük, rüzgârın yer yer kuvvetli olması bekleniyor.”',
    prompt:
      'Bu hava koşullarının günlük hayatın farklı alanlarına üç etkisini tahmin ediniz. Her tahmininizi uyarıdaki bir bilgiyle gerekçelendiriniz.',
    answer:
      'Örnek tahminler:\n1. Sağlık: 40 °C’yi bulan sıcaklıklar nedeniyle güneş çarpması ve sıvı kaybı artabilir; yaşlılar ve çocuklar risk altındadır.\n2. Enerji: Klimaların çok kullanılması nedeniyle elektrik tüketimi artar, kesintiler yaşanabilir.\n3. Orman yangınları: Düşük nem ve kuvvetli rüzgâr, yangın çıkma ve yayılma riskini artırır.\n(Tarım — ürünlerin kuruması, sulama ihtiyacının artması; su tüketiminin artması gibi tahminler de kabul edilir.)',
    rubric: [
      ['Birinci etkiyi uyarıdaki bir bilgiyle gerekçelendirdim.', 5],
      ['İkinci etkiyi, farklı bir alan için uyarıdaki bir bilgiyle gerekçelendirdim.', 5],
      ['Üçüncü etkiyi, farklı bir alan için uyarıdaki bir bilgiyle gerekçelendirdim.', 5],
    ],
  },
  {
    outcome: 'COĞ.9.3.2',
    context:
      'Karadeniz’den gelen nemli hava kütleleri kıyıya paralel uzanan dağların kuzey yamaçlarına çarpıyor. Yamaç boyunca yükselen hava soğuyor, içindeki su buharı yoğunlaşarak bol yağış bırakıyor. Dağları aşıp güney yamaçlardan alçalan hava ise ısınıyor ve kuruyor. Bu yüzden Rize’de yıllık yağış 2000 mm’yi aşarken dağların hemen güneyindeki Bayburt’ta 450 mm civarında kalıyor.',
    prompt: 'Metinde geçen iklim değişkenlerinden üçünü belirleyiniz ve bu değişkenlerin birbirini nasıl etkilediğini açıklayınız.',
    answer:
      'Sıcaklık, nem ve yağış (rüzgâr/hava hareketi de kabul edilir).\nNemli hava yükseldikçe sıcaklığı düşer. Sıcaklık düşünce havanın taşıyabileceği nem azalır, fazla su buharı yoğunlaşıp yağışa dönüşür; bu yüzden kuzey yamaçlar bol yağış alır. Alçalan hava ısınır, bağıl nemi düşer; yağış azalır ve güney yamaçlar kurak kalır.',
    rubric: [
      ['Üç iklim değişkenini belirledim.', 3],
      ['Yükselen havada sıcaklığın düşmesi ile yoğunlaşma ve yağış arasındaki ilişkiyi açıkladım.', 5],
      ['Alçalan havada ısınma ile yağışın azalması arasındaki ilişkiyi açıkladım.', 4],
    ],
  },
  {
    outcome: 'COĞ.9.3.2',
    context:
      'Norveç, Kanada’nın Labrador kıyılarıyla aynı enlemlerde yer alır. Ancak kışın Norveç’in batı kıyısındaki limanlar donmazken Labrador kıyıları aylarca buzla kaplıdır. Norveç kıyılarına ekvator yakınlarından ılık sular taşıyan Gulf Stream (Golfstrim) akıntısı ulaşır. Labrador kıyıları boyunca ise kutup bölgesinden gelen soğuk Labrador akıntısı akar.',
    prompt:
      'Okyanus akıntılarının iklim üzerindeki etkisini bu iki kıyıyı karşılaştırarak açıklayınız. Bu durumu iklim sisteminin hangi bileşenleri arasındaki etkileşimle açıklayabileceğinizi yazınız.',
    answer:
      'Norveç: Ilık Gulf Stream akıntısı, ekvator bölgesinden ısı taşıyarak kıyı havasını ısıtır; kışlar aynı enlemdeki yerlere göre ılık geçer, limanlar donmaz.\nLabrador: Soğuk Labrador akıntısı, kutuplardan soğuk su taşır; kıyı havası soğur, deniz donar.\nBileşenler: Hidrosfer (okyanus suları ve akıntılar) ile atmosfer (hava) arasında ısı alışverişi olur; kriyosfer (deniz buzu) de bu etkileşimden etkilenir.',
    rubric: [
      ['Ilık akıntının Norveç kıyılarındaki etkisini açıkladım.', 6],
      ['Soğuk akıntının Labrador kıyılarındaki etkisini açıkladım.', 6],
      ['Hidrosfer ile atmosfer arasındaki ısı alışverişini belirttim.', 6],
    ],
  },
  {
    outcome: 'COĞ.9.3.3',
    context:
      'Bir istasyonun aylık ortalama sıcaklık (°C) ve yağış (mm) değerleri:\nOcak −5 °C – 35 mm · Şubat −3 °C – 32 mm · Mart 2 °C – 40 mm · Nisan 9 °C – 52 mm\nMayıs 14 °C – 58 mm · Haziran 18 °C – 35 mm · Temmuz 21 °C – 12 mm · Ağustos 21 °C – 8 mm\nEylül 16 °C – 15 mm · Ekim 10 °C – 30 mm · Kasım 4 °C – 38 mm · Aralık −2 °C – 40 mm',
    prompt:
      'Verileri kullanarak kâğıda bir sıcaklık-yağış grafiği çiziniz. Grafikten yararlanarak istasyonun iklim türünü belirleyiniz ve iki gerekçe yazınız.',
    answer:
      'Grafik: Yatay eksende aylar; sıcaklık çizgi, yağış sütun grafikle gösterilir.\nİklim türü: Karasal iklim (step iklimi).\nGerekçeler: Yıllık sıcaklık farkı çok fazladır (−5 °C ile 21 °C, 26 °C fark); kışlar soğuk ve 0 °C’nin altındadır. Yıllık yağış azdır (yaklaşık 395 mm) ve en çok yağış ilkbaharda (Mayıs) düşer.',
    rubric: [
      ['Grafiğin eksenlerini ve ayları doğru yerleştirdim.', 2],
      ['Sıcaklık değerlerini çizgi grafikle doğru gösterdim.', 2],
      ['Yağış değerlerini sütun grafikle doğru gösterdim.', 2],
      ['İklim türünü karasal iklim olarak belirledim.', 4],
      ['İki gerekçeyi verilerle yazdım.', 5],
    ],
  },
];

export const TERM9_GEOGRAPHY: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
