// Stage 46A: grade 9 Fizik "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same learning
// outcome and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet; texts and questions are written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'FİZ.9.2.1',
    context:
      'Bir bisiklet yarışında şu ölçümler yapılıyor ve SI birimleriyle kaydediliyor:\nyarış süresi (s) · bisikletçinin kütlesi (kg) · ortalama sürat (m/s) · lastik basıncı (Pa) · harcanan enerji (J) · hava sıcaklığı (K) · far lambasından geçen akım (A) · yol uzunluğu (m) · su şişesinin hacmi (m³) · farın ışık şiddeti (cd)',
    prompt: 'Ölçülen nicelikleri temel nicelikler ve türetilmiş nicelikler olarak sınıflandırınız.',
    answer:
      'Temel nicelikler: süre (s), kütle (kg), sıcaklık (K), elektrik akımı (A), uzunluk (m), ışık şiddeti (cd).\nTüretilmiş nicelikler: sürat (m/s), basınç (Pa), enerji (J), hacim (m³).',
    rubric: [
      ['Altı temel niceliği doğru sınıflandırdım (her biri 1 puan).', 6],
      ['Dört türetilmiş niceliği doğru sınıflandırdım (her biri 1 puan).', 4],
    ],
  },
  {
    outcome: 'FİZ.9.2.2',
    context:
      'İki öğrenci, aynı model iki drone’a aynı komutu veriyor: “10 saniye boyunca 2 m/s süratle düz uç.” Kalkıştan sonra birinci drone kuzeye, ikinci drone doğuya uçuyor. Öğrenciler uçuş sonunda iki drone için süreyi, sürati, alınan yolu, yer değiştirmeyi, hızı ve drone’ların kütlesini karşılaştırıyor.',
    prompt:
      'a) Ölçülen niceliklerden hangilerinin iki drone için eşit, hangilerinin eşit olmadığını yazınız. b) Verilen komutta hangi bilginin eksik olduğunu, skaler ve vektörel niceliklerin özelliklerinden yararlanarak açıklayınız.',
    answer:
      'a) Eşit olanlar: süre (10 s), sürat (2 m/s), alınan yol (20 m), kütle. Eşit olmayanlar: yer değiştirme ve hız (büyüklükleri eşit ama yönleri farklı).\nb) Komutta yön bilgisi eksiktir. Skaler nicelikler yalnızca büyüklükle tanımlanır; vektörel nicelikler (hız, yer değiştirme) için büyüklüğün yanında yön de gerekir. Yön verilmediği için drone’lar farklı yerlere gitmiştir.',
    rubric: [
      ['a) Eşit olan nicelikleri doğru yazdım.', 3],
      ['a) Eşit olmayan nicelikleri (yer değiştirme, hız) doğru yazdım.', 3],
      ['b) Eksik bilginin yön olduğunu yazdım.', 3],
      ['b) Skaler ve vektörel niceliklerin farkıyla açıkladım.', 5],
    ],
  },
  {
    outcome: 'FİZ.9.2.3',
    context:
      'Doğu-batı doğrultusundaki düz bir koşu yolunda beş koşucunun hızları ölçülüyor (doğu yönü +):\nK: 3 m/s doğu · L: 3 m/s batı · M: 6 m/s doğu · N: 3 m/s doğu · P: 6 m/s batı',
    prompt:
      'a) Koşucuların hız vektörlerini kâğıda, 1 kare = 1 m/s olacak şekilde aynı doğrultu üzerinde çiziniz. b) Hız vektörlerinden yararlanarak şunları belirleyiniz: birbirine eşit vektörler; büyüklükleri eşit, yönleri zıt vektörler; M vektörünün K vektörü cinsinden ifadesi; P vektörünün N vektörü cinsinden ifadesi.',
    answer:
      'a) K ve N: sağa (doğuya) 3 kare; L: sola (batıya) 3 kare; M: sağa 6 kare; P: sola 6 kare.\nb) Eşit vektörler: K ve N (büyüklük ve yön aynı).\nBüyüklükleri eşit, yönleri zıt: K ile L, N ile L, M ile P.\nM = 2K.\nP = −2N.',
    rubric: [
      ['a) Vektörlerin yönlerini doğru çizdim.', 5],
      ['a) Vektörlerin uzunluklarını ölçeğe uygun çizdim.', 5],
      ['b) Eşit vektörleri (K, N) belirledim.', 3],
      ['b) Büyüklükleri eşit, yönleri zıt vektörleri belirledim.', 3],
      ['b) M = 2K ifadesini yazdım.', 2],
      ['b) P = −2N ifadesini yazdım.', 2],
    ],
  },
  {
    outcome: 'FİZ.9.2.4',
    context:
      'Kareli zeminde hareket eden bir robot önce 4 kare doğuya, sonra 3 kare kuzeye gidiyor (1 kare = 1 m).\nBir başka robotun yer değiştirme vektörü ise başlangıç noktası (0, 0) ve bitiş noktası (−6, 8) olan bir vektördür (x ekseni doğu, y ekseni kuzey).',
    prompt:
      'a) Birinci robotun yer değiştirme vektörlerini uç uca ekleme yöntemiyle toplayarak bileşke yer değiştirmenin büyüklüğünü bulunuz. b) İkinci robotun yer değiştirme vektörünü x ve y bileşenlerine ayırınız, bileşenlerin yönlerini yazınız ve vektörün büyüklüğünü hesaplayınız.',
    answer:
      'a) 4 m doğu vektörünün ucuna 3 m kuzey vektörü eklenir. Bileşke, ilk vektörün başlangıcından son vektörün ucuna çizilir. Dik üçgen: √(4² + 3²) = √25 = 5 m (kuzeydoğu yönünde).\nb) x bileşeni: 6 m batı yönünde (−6); y bileşeni: 8 m kuzey yönünde (+8). Büyüklük: √(6² + 8²) = √100 = 10 m.',
    rubric: [
      ['a) Uç uca ekleme yöntemini doğru uyguladım.', 3],
      ['a) Bileşkenin büyüklüğünü 5 m buldum.', 3],
      ['b) x ve y bileşenlerini yönleriyle doğru yazdım.', 4],
      ['b) Vektörün büyüklüğünü 10 m buldum.', 4],
    ],
  },
  {
    outcome: 'FİZ.9.2.5',
    context:
      'Bir öğrenci doğadaki dört temel kuvveti karşılaştırmak için bir tablo hazırlıyor: kütle çekim kuvveti, elektromanyetik kuvvet, güçlü nükleer kuvvet, zayıf nükleer kuvvet.',
    prompt:
      'a) Dört temel kuvveti büyüklükleri (şiddetleri) bakımından en güçlüden en zayıfa sıralayınız ve etki uzaklıkları bakımından karşılaştırınız. b) Her temel kuvvet için doğadan veya günlük hayattan birer örnek yazınız.',
    answer:
      'a) Güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim. Güçlü ve zayıf nükleer kuvvetler yalnızca atom çekirdeği boyutlarında (çok kısa mesafede) etkilidir; elektromanyetik ve kütle çekim kuvvetlerinin etki uzaklığı sonsuzdur (uzaklıkla azalır).\nb) Kütle çekim: Ay’ın Dünya çevresinde dolanması, elmanın yere düşmesi. Elektromanyetik: saça sürtülen balonun kâğıt parçalarını çekmesi, mıknatısın çiviyi çekmesi. Güçlü nükleer: çekirdekte protonların ve nötronların bir arada tutulması. Zayıf nükleer: radyoaktif beta bozunması.',
    rubric: [
      ['a) Kuvvetleri büyüklüklerine göre doğru sıraladım.', 3],
      ['a) Etki uzaklıklarını doğru karşılaştırdım.', 3],
      ['b) Dört kuvvetin her biri için doğru bir örnek yazdım (her biri 2 puan).', 8],
    ],
  },
  {
    outcome: 'FİZ.9.2.6',
    context:
      'Bir öğrenci parkta önce 300 m doğuya, ardından 400 m kuzeye yürüyor. Yürüyüşün tamamı 250 saniye sürüyor.',
    prompt:
      'a) Öğrencinin ortalama süratini işlem adımlarını göstererek bulunuz. b) Öğrencinin ortalama hızının büyüklüğünü işlem adımlarını göstererek bulunuz ve sürat ile hızın neden farklı çıktığını açıklayınız.',
    answer:
      'a) Alınan yol = 300 + 400 = 700 m. Ortalama sürat = alınan yol / süre = 700 / 250 = 2,8 m/s.\nb) Yer değiştirme: başlangıç ile bitiş noktasını birleştiren vektör; √(300² + 400²) = 500 m (kuzeydoğu). Ortalama hız = yer değiştirme / süre = 500 / 250 = 2 m/s.\nSürat alınan yola, hız yer değiştirmeye bağlıdır; öğrenci yön değiştirdiği için yer değiştirme alınan yoldan küçüktür.',
    rubric: [
      ['a) Alınan yolu 700 m buldum.', 3],
      ['a) Ortalama sürati 2,8 m/s buldum.', 5],
      ['b) Yer değiştirmeyi 500 m ve ortalama hızı 2 m/s buldum.', 4],
      ['b) Farkın nedenini açıkladım.', 2],
    ],
  },
  {
    outcome: 'FİZ.9.2.6',
    context:
      'Doğu-batı doğrultusundaki düz bir yolda bir bisikletli önce 120 m doğuya gidiyor, sonra geri dönüp 40 m batıya gidiyor.\nAynı yolda doğuya doğru giden bir otobüsün hızı 4 saniyede 20 m/s’den 8 m/s’ye düşüyor.',
    prompt:
      'a) Bisikletlinin aldığı yolu ve yer değiştirmesini bulunuz. Aldığı yol ile yer değiştirmenin büyüklüğü arasındaki ilişkiyi yazınız; bu ikisinin ne zaman eşit olacağını açıklayınız. b) Otobüsün ivmesinin büyüklüğünü hesaplayınız ve yönünü belirtiniz.',
    answer:
      'a) Alınan yol = 120 + 40 = 160 m. Yer değiştirme = 120 − 40 = 80 m doğu. Yer değiştirmenin büyüklüğü alınan yoldan küçük ya da ona eşittir. İkisi ancak cisim düz bir çizgide, yön değiştirmeden hareket ederse eşit olur.\nb) a = Δv / Δt = (8 − 20) / 4 = −3 m/s². İvmenin büyüklüğü 3 m/s², yönü batıdır (hareketin tersi; otobüs yavaşlar).',
    rubric: [
      ['a) Alınan yolu 160 m buldum.', 2],
      ['a) Yer değiştirmeyi 80 m doğu buldum.', 2],
      ['a) İlişkiyi ve eşit olma koşulunu açıkladım.', 4],
      ['b) İvmenin büyüklüğünü 3 m/s² buldum.', 4],
      ['b) İvmenin yönünü batı olarak belirttim.', 2],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'FİZ.9.2.1',
    context:
      'Bir hastanede şu ölçümler SI birimleriyle kaydediliyor:\nhastanın vücut sıcaklığı (K) · ilacın madde miktarı (mol) · serum torbasının hacmi (m³) · iki kalp atışı arasındaki süre (s) · hastanın kütlesi (kg) · kan basıncı (Pa) · cihazdan geçen elektrik akımı (A) · ameliyat lambasının ışık şiddeti (cd) · hasta yatağının alanı (m²) · serumun yoğunluğu (kg/m³)',
    prompt: 'Ölçülen nicelikleri temel nicelikler ve türetilmiş nicelikler olarak sınıflandırınız.',
    answer:
      'Temel nicelikler: sıcaklık (K), madde miktarı (mol), süre (s), kütle (kg), elektrik akımı (A), ışık şiddeti (cd).\nTüretilmiş nicelikler: hacim (m³), basınç (Pa), alan (m²), yoğunluk (kg/m³).',
    rubric: [
      ['Altı temel niceliği doğru sınıflandırdım (her biri 1 puan).', 6],
      ['Dört türetilmiş niceliği doğru sınıflandırdım (her biri 1 puan).', 4],
    ],
  },
  {
    outcome: 'FİZ.9.2.2',
    context:
      'Bir kıyı güvenlik merkezine şu bilgiler ulaşıyor:\n1. Hava sıcaklığı 18 °C.\n2. Rüzgâr kuzeydoğudan 20 km/h hızla esiyor.\n3. Bir tekne 5 km yol aldı.\n4. Tekne limandan 5 km güneye yer değiştirdi.\n5. Teknenin kütlesi 2 ton.\n6. Tekneye batıya doğru 300 N’luk bir kuvvet etki ediyor.\nMerkez, kayıp bir tekneye telsizle yalnızca “Limandan 12 km uzaklaşın.” mesajını gönderiyor.',
    prompt:
      'a) Verilen altı niceliği skaler ve vektörel olarak sınıflandırınız. b) Merkezin mesajının teknenin güvenli bir yere ulaşması için neden yetersiz olduğunu skaler ve vektörel niceliklerin özellikleriyle açıklayınız.',
    answer:
      'a) Skaler: sıcaklık (1), alınan yol (3), kütle (5). Vektörel: rüzgâr hızı (2), yer değiştirme (4), kuvvet (6).\nb) “12 km uzaklaşın” yalnızca büyüklük bildirir. Limandan 12 km uzaktaki noktalar bir çember oluşturur; tekne hangi yöne gideceğini bilemez. Gidilecek yeri belirlemek için yer değiştirme vektörel olarak, yani yönüyle birlikte verilmelidir.',
    rubric: [
      ['a) Üç skaler niceliği doğru sınıflandırdım.', 3],
      ['a) Üç vektörel niceliği doğru sınıflandırdım.', 3],
      ['b) Mesajın yalnızca büyüklük içerdiğini, yönün eksik olduğunu yazdım.', 4],
      ['b) Yer değiştirmenin vektörel olduğunu ve yön gerektirdiğini açıkladım.', 4],
    ],
  },
  {
    outcome: 'FİZ.9.2.3',
    context:
      'Yatay ve düz bir zeminde bir kasaya aynı doğrultuda beş kuvvet uygulanıyor (doğu yönü +):\nF₁: 300 N doğu · F₂: 300 N batı · F₃: 600 N doğu · F₄: 300 N doğu · F₅: 150 N batı',
    prompt:
      'a) Kuvvet vektörlerinden birbirine eşit olanları, büyüklükleri eşit ve yönleri zıt olanları belirleyiniz; F₃’ü F₁ cinsinden, F₅’i F₄ cinsinden ifade ediniz. b) Beş kuvvetin bileşkesini işlem adımlarını göstererek bulunuz ve yönünü belirtiniz.',
    answer:
      'a) Eşit vektörler: F₁ ve F₄. Büyüklükleri eşit, yönleri zıt: F₁ ile F₂, F₄ ile F₂. F₃ = 2F₁. F₅ = −½F₄ (büyüklüğü yarısı, yönü zıt).\nb) Doğu yönü + alınırsa: R = 300 − 300 + 600 + 300 − 150 = 750 N. Bileşke 750 N, doğu yönünde.',
    rubric: [
      ['a) Eşit vektörleri (F₁, F₄) belirledim.', 3],
      ['a) Büyüklükleri eşit, yönleri zıt vektörleri belirledim.', 3],
      ['a) F₃ = 2F₁ ve F₅ = −½F₄ ifadelerini yazdım.', 4],
      ['b) Yönleri işaretle göstererek toplama yaptım.', 5],
      ['b) Bileşkeyi 750 N doğu olarak buldum.', 5],
    ],
  },
  {
    outcome: 'FİZ.9.2.4',
    context:
      'Bir kutuya aynı noktadan iki kuvvet uygulanıyor: 6 N doğuya ve 8 N kuzeye.\nBaşka bir kutuya uygulanan kuvvet ise kareli düzlemde başlangıcı (0, 0), ucu (−3, −4) olan bir vektörle gösteriliyor (1 kare = 1 N; x ekseni doğu, y ekseni kuzey).',
    prompt:
      'a) İlk kutuya etki eden iki kuvvetin bileşkesini paralelkenar yöntemiyle nasıl bulacağınızı anlatınız ve bileşkenin büyüklüğünü hesaplayınız. b) İkinci kutuya uygulanan kuvveti bileşenlerine ayırınız, bileşenlerin yönlerini yazınız ve kuvvetin büyüklüğünü bulunuz.',
    answer:
      'a) İki vektör başlangıç noktaları aynı yerde olacak şekilde çizilir. Her vektörün ucundan diğerine paralel çizgiler çizilerek paralelkenar (burada dikdörtgen) tamamlanır. Bileşke, ortak başlangıç noktasından köşegenin ucuna çizilir. Büyüklük: √(6² + 8²) = √100 = 10 N.\nb) x bileşeni: 3 N batı (−3); y bileşeni: 4 N güney (−4). Büyüklük: √(3² + 4²) = 5 N.',
    rubric: [
      ['a) Paralelkenar yönteminin adımlarını doğru anlattım.', 3],
      ['a) Bileşkenin büyüklüğünü 10 N buldum.', 3],
      ['b) Bileşenleri yönleriyle doğru yazdım.', 4],
      ['b) Kuvvetin büyüklüğünü 5 N buldum.', 4],
    ],
  },
  {
    outcome: 'FİZ.9.2.5',
    context:
      'Aşağıdaki olaylar veriliyor:\n1. Ay’ın Dünya’nın çevresinde dolanması\n2. Saça sürtülen balonun küçük kâğıt parçalarını çekmesi\n3. Atom çekirdeğindeki protonların birbirini itmesine rağmen çekirdeğin dağılmaması\n4. Bazı çekirdeklerin beta bozunmasıyla başka bir çekirdeğe dönüşmesi\n5. Pusula iğnesinin kuzeyi göstermesi\n6. Ağaçtan kopan elmanın yere düşmesi',
    prompt:
      'a) Her olayı ilgili temel kuvvetle eşleştiriniz. b) Güçlü nükleer kuvvet ile kütle çekim kuvvetini şiddet ve etki uzaklığı bakımından karşılaştırınız; 3. olayı bu karşılaştırmayla açıklayınız.',
    answer:
      'a) 1. kütle çekim · 2. elektromanyetik · 3. güçlü nükleer · 4. zayıf nükleer · 5. elektromanyetik · 6. kütle çekim.\nb) Güçlü nükleer kuvvet, temel kuvvetlerin en güçlüsüdür ama yalnızca çekirdek boyutlarında (çok kısa mesafede) etkilidir. Kütle çekim en zayıf kuvvettir ama etki uzaklığı sonsuzdur. Çekirdekte güçlü nükleer kuvvet, protonlar arasındaki elektriksel itmeden çok daha güçlü olduğu için çekirdek dağılmaz.',
    rubric: [
      ['a) Altı olayı doğru kuvvetle eşleştirdim (her biri 1 puan).', 6],
      ['b) İki kuvveti şiddet bakımından karşılaştırdım.', 3],
      ['b) İki kuvveti etki uzaklığı bakımından karşılaştırdım.', 3],
      ['b) 3. olayı güçlü nükleer kuvvetin itmeyi yenmesiyle açıkladım.', 2],
    ],
  },
  {
    outcome: 'FİZ.9.2.6',
    context:
      'Bir atlet, yarıçapı 50 m olan dairesel bir koşu pistinin yarısını (A noktasından tam karşısındaki B noktasına) 20 saniyede koşuyor. (π = 3 alınız.)',
    prompt:
      'a) Atletin aldığı yolu ve ortalama süratini işlem adımlarını göstererek bulunuz. b) Atletin yer değiştirmesini ve ortalama hızının büyüklüğünü bulunuz.',
    answer:
      'a) Yarım çemberin uzunluğu = π · r = 3 · 50 = 150 m. Ortalama sürat = 150 / 20 = 7,5 m/s.\nb) A ile B çemberin çapının iki ucudur; yer değiştirme = 2r = 100 m (A’dan B’ye doğru). Ortalama hız = 100 / 20 = 5 m/s.',
    rubric: [
      ['a) Alınan yolu 150 m buldum.', 4],
      ['a) Ortalama sürati 7,5 m/s buldum.', 4],
      ['b) Yer değiştirmeyi 100 m buldum.', 3],
      ['b) Ortalama hızın büyüklüğünü 5 m/s buldum.', 3],
    ],
  },
  {
    outcome: 'FİZ.9.2.6',
    context:
      'Doğu-batı doğrultusundaki bir sayı doğrusunda (doğu yönü +) bir oyuncak araba x = +20 m noktasından harekete başlıyor, önce x = −40 m noktasına gidiyor, oradan geri dönüp x = +10 m noktasında duruyor.\nDoğuya doğru 30 m/s hızla giden bir tren, frene basıldıktan 10 saniye sonra duruyor.',
    prompt:
      'a) Oyuncak arabanın aldığı yolu ve yer değiştirmesini (büyüklüğü ve yönüyle) bulunuz. b) Trenin ivmesinin büyüklüğünü hesaplayınız ve yönünü belirtiniz.',
    answer:
      'a) Alınan yol = |−40 − 20| + |10 − (−40)| = 60 + 50 = 110 m. Yer değiştirme = son konum − ilk konum = 10 − 20 = −10 m, yani 10 m batı yönünde.\nb) a = (0 − 30) / 10 = −3 m/s². Büyüklüğü 3 m/s², yönü batıdır (hareketin tersi).',
    rubric: [
      ['a) Alınan yolu 110 m buldum.', 4],
      ['a) Yer değiştirmeyi 10 m batı buldum.', 4],
      ['b) İvmenin büyüklüğünü 3 m/s² buldum.', 4],
      ['b) İvmenin yönünü batı olarak belirttim.', 2],
    ],
  },
];

export const TERM9_PHYSICS: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
