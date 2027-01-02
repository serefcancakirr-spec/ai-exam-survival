// Stage 46A: grade 9 Kimya "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same learning
// outcome and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet; texts and questions are written for the app.
// Orbital diagrams are written as text: [↑↓] = a full orbital, [↑ ] = one electron, [  ] = empty.
import type { MaarifSeed } from './exam-prep-maarif';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: 'KİM.9.1.5',
    context:
      'Bir öğrenci dört atomun temel hâl orbital şemalarını çiziyor:\n₆C: 1s [↑↓] 2s [↑↓] 2p [↑ ][↑ ][  ]\n₇N: 1s [↑↓] 2s [↑↓] 2p [↑ ][↑ ][↑ ]\n₈O: 1s [↑↓] 2s [↑↓] 2p [↑↓][↑ ][↑ ]\n₁₀Ne: 1s [↑↓] 2s [↑↓] 2p [↑↓][↑↓][↑↓]\nBilgi: Orbitallerin enerji sıralaması 1s < 2s < 2p’dir; üç 2p orbitalinin enerjisi eşittir.',
    prompt:
      'a) C, N ve O şemalarındaki örüntüden yararlanarak elektronların eş enerjili p orbitallerine nasıl yerleştiğine ilişkin bir genelleme yazınız. b) Bir arkadaşınız O atomunun 2p orbitallerini [↑↓][↑↓][  ] şeklinde çizmiştir. Bu çizimin neden yanlış olduğunu genellemenize dayanarak açıklayınız. c) Şemaların hiçbirinde bir orbitalde ikiden fazla elektron bulunmamasını ve aynı orbitaldeki elektronların zıt yönlü olmasını bir genelleme olarak yazınız.',
    answer:
      'a) Elektronlar eş enerjili orbitallere önce birer birer ve aynı yönlü (aynı spinli) yerleşir; eşleşme, bütün eş enerjili orbitaller yarı dolu olduktan sonra başlar (Hund kuralı).\nb) O’nun 4 tane 2p elektronu vardır. Önce üç orbitale birer elektron girmeli, dördüncü elektron birinciyle eşleşmelidir: [↑↓][↑ ][↑ ]. Arkadaşın çiziminde bir orbital boş kalırken diğer ikisi eşleşmiştir; bu Hund kuralına aykırıdır.\nc) Bir orbitalde en fazla iki elektron bulunabilir ve bu iki elektronun spinleri zıttır (Pauli ilkesi).',
    rubric: [
      ['a) Elektronların eş enerjili orbitallere önce tek tek ve aynı yönlü yerleştiğini yazdım.', 4],
      ['b) Çizimin yanlışlığını doğru yerleşimle birlikte açıkladım.', 4],
      ['c) Bir orbitalde en fazla iki, zıt spinli elektron bulunduğunu yazdım.', 3],
    ],
  },
  {
    outcome: 'KİM.9.1.6',
    context:
      'Elektron dizilimleri verilen elementler:\n₁₅P: 1s² 2s² 2p⁶ 3s² 3p³\n₂₀Ca: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s²\n₂₆Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶',
    prompt:
      'Her elementin periyodunu, grubunu (harf gösterimi veya IUPAC numarasıyla) ve bloğunu belirleyiniz. Elektron diziliminden periyot numarasının nasıl bulunduğuna ilişkin genellemenizi yazınız.',
    answer:
      'P: 3. periyot, 5A (15) grubu, p bloku.\nCa: 4. periyot, 2A (2) grubu, s bloku.\nFe: 4. periyot, 8B (8) grubu, d bloku.\nGenelleme: Periyot numarası, elektron diziliminde yer alan en büyük katman (baş kuantum) numarasına eşittir.',
    rubric: [
      ['P için periyot, grup ve bloğu doğru yazdım (her biri 1 puan).', 3],
      ['Ca için periyot, grup ve bloğu doğru yazdım (her biri 1 puan).', 3],
      ['Fe için periyot, grup ve bloğu doğru yazdım (her biri 1 puan).', 3],
      ['Periyot genellemesini doğru yazdım.', 2],
    ],
  },
  {
    outcome: 'KİM.9.1.7',
    context:
      'Bir öğrenci, aşağıdaki örnekleri inceliyor:\n₁₁Na: 1s² 2s² 2p⁶ 3s¹ → Na⁺: 1s² 2s² 2p⁶\n₉F: 1s² 2s² 2p⁵ → F⁻: 1s² 2s² 2p⁶\nSonra şu atomların oluşturacağı iyonları bulmak istiyor: ₃Li, ₂₀Ca, ₁₆S, ₇N.',
    prompt:
      'Li, Ca, S ve N atomlarının oluşturacağı kararlı iyonların gösterimini ve elektron dizilimini yazınız. Atomların iyon oluştururken elektron dizilimlerinin nasıl değiştiğine ilişkin genellemenizi yazınız.',
    answer:
      'Li⁺: 1s²\nCa²⁺: 1s² 2s² 2p⁶ 3s² 3p⁶\nS²⁻: 1s² 2s² 2p⁶ 3s² 3p⁶\nN³⁻: 1s² 2s² 2p⁶\nGenelleme: Metal atomları son katmanlarındaki elektronları vererek pozitif (katyon), ametal atomları elektron alarak negatif (anyon) iyon oluşturur. İyonlar, kendilerine en yakın soy gazın elektron dizilimine (dublet ya da oktet) ulaşır.',
    rubric: [
      ['Li⁺ gösterimini ve dizilimini doğru yazdım.', 2],
      ['Ca²⁺ gösterimini ve dizilimini doğru yazdım.', 2],
      ['S²⁻ gösterimini ve dizilimini doğru yazdım.', 2],
      ['N³⁻ gösterimini ve dizilimini doğru yazdım.', 2],
      ['Metallerin elektron verip ametallerin elektron aldığını ve soy gaz dizilimine ulaştıklarını genelledim.', 4],
    ],
  },
  {
    outcome: 'KİM.9.1.8',
    context:
      'Atom yarıçapları (pm):\n3. periyot: ₁₁Na 186 · ₁₂Mg 160 · ₁₃Al 143 · ₁₄Si 117 · ₁₅P 110 · ₁₆S 104 · ₁₇Cl 99\n2A grubu: ₄Be 112 · ₁₂Mg 160 · ₂₀Ca 197',
    prompt:
      'Atom yarıçapının aynı periyotta soldan sağa ve aynı grupta yukarıdan aşağıya nasıl değiştiğini verilerden ikişer elementle karşılaştırarak belirleyiniz. Her değişimin nedenini açıklayınız.',
    answer:
      'Periyotta soldan sağa: Atom yarıçapı azalır (Na 186 pm > Cl 99 pm). Neden: Katman sayısı aynı kalırken proton sayısı (çekirdek yükü) artar; çekirdek elektronları daha güçlü çeker.\nGrupta yukarıdan aşağıya: Atom yarıçapı artar (Be 112 pm < Ca 197 pm). Neden: Her periyotta bir katman eklenir; dış elektronlar çekirdekten uzaklaşır.',
    rubric: [
      ['Periyottaki değişimi (azalır) iki elementin değerleriyle gösterdim.', 2],
      ['Periyottaki değişimin nedenini (çekirdek yükünün artması) açıkladım.', 3],
      ['Gruptaki değişimi (artar) iki elementin değerleriyle gösterdim.', 2],
      ['Gruptaki değişimin nedenini (katman sayısının artması) açıkladım.', 3],
      ['Değerleri doğru okuyup karşılaştırmalarda birim (pm) kullandım.', 1],
    ],
  },
  {
    outcome: 'KİM.9.1.8',
    context:
      '3. periyot elementlerinin 1. iyonlaşma enerjileri (kJ/mol):\n₁₁Na 496 · ₁₂Mg 738 · ₁₃Al 578 · ₁₄Si 787 · ₁₅P 1012 · ₁₆S 1000 · ₁₇Cl 1251 · ₁₈Ar 1521\n7A grubu elektronegatiflikleri: ₉F 4,0 · ₁₇Cl 3,0 · ₃₅Br 2,8 · ₅₃I 2,5',
    prompt:
      'a) 3. periyotta 1. iyonlaşma enerjisinin genel olarak nasıl değiştiğini yazınız. b) Mg’nin iyonlaşma enerjisinin Al’den, P’ninkinin S’den büyük olmasını elektron dizilimleriyle açıklayınız. c) 7A grubunda elektronegatifliğin değişimini ve nedenini yazınız.',
    answer:
      'a) Soldan sağa genel olarak artar (Na 496 → Ar 1521), çünkü çekirdek yükü artar ve atom küçülür.\nb) Mg: …3s² (dolu s orbitali) küresel simetriktir, elektron koparmak zordur; Al’de 3p¹ elektronu daha yüksek enerjili ve kolay koparılır. P: …3p³ (yarı dolu p orbitalleri) kararlıdır; S’de 3p⁴ ile eşleşmiş elektronlar birbirini iter, bir elektron daha kolay kopar.\nc) Grupta yukarıdan aşağıya elektronegatiflik azalır (F 4,0 → I 2,5), çünkü katman sayısı artar; bağ elektronları çekirdekten uzaklaşır ve daha zayıf çekilir.',
    rubric: [
      ['a) Periyottaki genel artışı yazdım.', 3],
      ['b) Mg > Al durumunu dolu s orbitaliyle açıkladım.', 3],
      ['b) P > S durumunu yarı dolu p orbitalleriyle açıkladım.', 3],
      ['c) Gruptaki azalmayı ve nedenini yazdım.', 2],
    ],
  },
  {
    outcome: 'KİM.9.2.1',
    context:
      'Aynı gruptaki (1A) üç metalin erime noktaları:\nLityum (₃Li) 181 °C · Sodyum (₁₁Na) 98 °C · Potasyum (₁₉K) 63 °C\nÜçünün de metalik bağa katılan birer değerlik elektronu vardır. Bir modelde metal iyonları, aralarında serbestçe dolaşan elektron “denizi” içinde düzenli sıralanmış hâlde çizilmiştir.',
    prompt:
      'Metalik bağın nasıl oluştuğuna ilişkin genellemenizi yazınız. Verilen erime noktalarından yararlanarak, değerlik elektron sayısı aynı olan metallerde metalik bağın kuvvetinin iyon büyüklüğüyle nasıl değiştiğine ilişkin bir genelleme yapınız.',
    answer:
      'Oluşum: Metal atomları değerlik elektronlarını ortaya bırakarak pozitif iyonlara dönüşür. Serbest (delokalize) elektronlar bütün iyonlar arasında dolaşır; pozitif iyonlar ile elektron denizi arasındaki çekim metalik bağı oluşturur.\nKuvvet: Değerlik elektron sayısı aynı olduğunda iyon büyüdükçe (Li → Na → K) serbest elektronlar çekirdekten uzaklaşır, çekim zayıflar ve metalik bağ zayıflar. Bu yüzden erime noktası 181 °C’den 63 °C’ye düşer.',
    rubric: [
      ['Metalik bağın pozitif iyonlar ile serbest elektronlar arasındaki çekimle oluştuğunu yazdım.', 4],
      ['İyon büyüdükçe metalik bağın zayıfladığını genelledim.', 4],
      ['Genellemeyi erime noktası değerleriyle destekledim.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.2',
    context:
      'Bir öğrenci, sofra tuzunu (NaCl) mikroskopla ve basit deneylerle inceliyor:\n1. Tuz taneleri küp şeklinde kristallerdir.\n2. Kristale çekiçle vurulduğunda kristal dağılır, kırılır.\n3. Katı tuz elektrik akımını iletmez.\n4. Tuzlu su elektrik akımını iletir.\nÖnermeler:\nI. Tuzlu su elektrik akımını iletir.\nII. Sodyum atomu bir elektronunu klor atomuna vererek Na⁺ iyonuna dönüşür.\nIII. NaCl kristalleri kırılgandır.',
    prompt:
      'Her önermenin öğrencinin gözlemleriyle doğrudan desteklenip desteklenmediğini (gözleme dayalı olan / olmayan) belirleyiniz ve gerekçelendiriniz.',
    answer:
      'I. Gözleme dayalı olan: 4. gözlemde tuzlu suyun akımı ilettiği doğrudan görülmüştür.\nII. Gözleme dayalı olmayan: Elektron aktarımı gözle görülemez; bu önerme ön bilgiye (atom modeli, elektron dizilimi) dayanır.\nIII. Gözleme dayalı olan: 2. gözlemde kristalin çekiçle vurulunca dağıldığı görülmüştür.',
    rubric: [
      ['I. önermeyi doğru sınıflandırıp gerekçelendirdim.', 4],
      ['II. önermeyi doğru sınıflandırıp gerekçelendirdim.', 4],
      ['III. önermeyi doğru sınıflandırıp gerekçelendirdim.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.2',
    context:
      'İyonik bileşiklerin erime noktaları:\nNaCl (Na⁺ ve Cl⁻) 801 °C · MgO (Mg²⁺ ve O²⁻) 2852 °C\nAyrıca iki bileşik de katı hâlde elektrik akımını iletmez, eritildiklerinde iletir.',
    prompt:
      'a) Erime noktalarından yararlanarak NaCl ve MgO’daki iyonik bağların kuvvetini karşılaştırınız ve farkı iyon yükleriyle açıklayınız. b) İyonik bileşiklerin katı hâlde iletmeyip eriyince iletmesinin nedenini açıklayınız.',
    answer:
      'a) MgO’nun erime noktası çok daha yüksektir; bu, iyonlar arasındaki çekimin (iyonik bağın) daha kuvvetli olduğunu gösterir. MgO’da iyonların yükleri +2 ve −2, NaCl’de +1 ve −1’dir. İyon yükleri büyüdükçe zıt yüklü iyonlar arasındaki çekim artar.\nb) Katıda iyonlar kristal örgüde sabit durur, yer değiştiremez; yük taşınamaz. Eriyince iyonlar serbestçe hareket eder ve elektrik yükünü taşır.',
    rubric: [
      ['a) MgO’daki bağın daha kuvvetli olduğunu erime noktalarıyla belirttim.', 2],
      ['a) Farkı iyon yüklerinin büyüklüğüyle açıkladım.', 3],
      ['b) Katıda iyonların hareket edemediğini yazdım.', 3],
      ['b) Sıvıda iyonların serbestçe hareket edip yük taşıdığını yazdım.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.3',
    context:
      'Bir bilgisayar simülasyonunda iki klor atomunun birbirine yaklaşması ve sistemin enerjisi gösteriliyor:\n• Atomlar uzaktayken enerji sıfır kabul ediliyor.\n• Atomlar yaklaştıkça enerji azalıyor; çekirdekler arası uzaklık 199 pm olduğunda enerji en düşük değerine iniyor ve Cl₂ molekülü oluşuyor.\n• Atomlar daha da yaklaştırılınca enerji hızla artıyor.\n• Molekülde iki atomun arasında elektron yoğunluğunun yüksek olduğu bir bölge görülüyor.',
    prompt:
      'a) Simülasyondaki gözlemlerden hareketle kovalent bağın oluşumuna ilişkin iki önerme yazınız. b) “Cl₂ molekülündeki bağ elektronları iki atom tarafından eşit çekilir.” önermesinin simülasyondaki gözlemlere dayalı olup olmadığını gerekçesiyle belirleyiniz.',
    answer:
      'a) 1. Atomlar belirli bir uzaklıkta (199 pm) en düşük enerjili, yani en kararlı durumdadır; bağ bu uzaklıkta oluşur. 2. Bağ oluşurken elektronlar iki çekirdeğin arasında ortaklaşa kullanılır; bu bölgede elektron yoğunluğu artar. (Çok yaklaşınca çekirdekler birbirini iter, enerji artar önermesi de kabul edilir.)\nb) Gözleme dayalı değildir. Simülasyonda elektronların eşit çekildiği görülmez; bu, aynı tür atomların elektronegatifliklerinin eşit olduğu ön bilgisine (apolar kovalent bağ) dayanır.',
    rubric: [
      ['a) Enerji grafiğine dayanan birinci önermeyi yazdım.', 3],
      ['a) Gözleme dayanan ikinci önermeyi yazdım.', 3],
      ['b) Önermenin gözleme dayalı olmadığını belirttim.', 2],
      ['b) Gerekçesini ön bilgiye (elektronegatiflik) dayandırdım.', 3],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: 'KİM.9.1.5',
    context:
      'Üç öğrenci ₇N atomunun temel hâl orbital şemasını farklı çizmiştir:\nAli: 1s [↑↓] 2s [↑↓] 2p [↑↓][↑ ][  ]\nBora: 1s [↑↑] 2s [↑↓] 2p [↑ ][↑ ][  ]\nCan: 1s [↑↓] 2s [  ] 2p [↑↓][↑ ][↑ ]',
    prompt:
      'Her öğrencinin çiziminde hangi kuralın (Aufbau, Pauli, Hund) çiğnendiğini açıklayınız. N atomunun doğru orbital şemasını yazınız.',
    answer:
      'Ali: Hund kuralı çiğnenmiştir; eş enerjili 2p orbitallerinden biri boşken elektronlar eşleştirilmiştir.\nBora: Pauli ilkesi çiğnenmiştir; aynı orbitaldeki iki elektron aynı yönlü (aynı spinli) çizilmiştir.\nCan: Aufbau ilkesi çiğnenmiştir; düşük enerjili 2s orbitali boş bırakılıp yüksek enerjili 2p doldurulmuştur.\nDoğru şema: 1s [↑↓] 2s [↑↓] 2p [↑ ][↑ ][↑ ]',
    rubric: [
      ['Ali’nin çiziminde Hund kuralının çiğnendiğini açıkladım.', 3],
      ['Bora’nın çiziminde Pauli ilkesinin çiğnendiğini açıkladım.', 3],
      ['Can’ın çiziminde Aufbau ilkesinin çiğnendiğini açıkladım.', 3],
      ['N’nin doğru şemasını yazdım.', 2],
    ],
  },
  {
    outcome: 'KİM.9.1.6',
    context:
      'Periyodik tablodaki yerleri verilen üç element:\nX: 3. periyot, 3A (13) grubu\nY: 4. periyot, 1A (1) grubu\nZ: 4. periyot, 7B (7) grubu',
    prompt:
      'X, Y ve Z elementlerinin temel hâl elektron dizilimlerini ve atom numaralarını yazınız. Bir A grubu elementinin grup numarasının elektron diziliminden nasıl bulunduğuna ilişkin genellemenizi yazınız.',
    answer:
      'X: 1s² 2s² 2p⁶ 3s² 3p¹ → atom numarası 13 (Al).\nY: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ → atom numarası 19 (K).\nZ: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵ → atom numarası 25 (Mn).\nGenelleme: A grubu elementlerinde grup numarası, son katmandaki (değerlik) s ve p elektronlarının toplam sayısına eşittir.',
    rubric: [
      ['X’in dizilimini ve atom numarasını doğru yazdım.', 3],
      ['Y’nin dizilimini ve atom numarasını doğru yazdım.', 3],
      ['Z’nin dizilimini ve atom numarasını doğru yazdım.', 3],
      ['A grubu numarası genellemesini doğru yazdım.', 2],
    ],
  },
  {
    outcome: 'KİM.9.1.7',
    context:
      'Üç iyon hakkında bilgiler:\nX²⁺ iyonunun 18 elektronu vardır.\nY⁻ iyonunun 18 elektronu vardır.\nZ³⁺ iyonunun 10 elektronu vardır.',
    prompt:
      'X, Y ve Z atomlarının proton sayılarını bulunuz ve nötr atomların elektron dizilimlerini yazınız. İyon yükü ile atomun verdiği veya aldığı elektron sayısı arasındaki ilişkiyi genelleyiniz.',
    answer:
      'X²⁺: 2 elektron vermiştir → 20 proton. X: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² (Ca).\nY⁻: 1 elektron almıştır → 17 proton. Y: 1s² 2s² 2p⁶ 3s² 3p⁵ (Cl).\nZ³⁺: 3 elektron vermiştir → 13 proton. Z: 1s² 2s² 2p⁶ 3s² 3p¹ (Al).\nGenelleme: Pozitif iyonun yükü atomun verdiği, negatif iyonun yükü atomun aldığı elektron sayısına eşittir. Elektron sayısı = proton sayısı − iyon yükü. Üç iyon da bir soy gazın dizilimine ulaşmıştır.',
    rubric: [
      ['X’in proton sayısını ve dizilimini doğru yazdım.', 3],
      ['Y’nin proton sayısını ve dizilimini doğru yazdım.', 3],
      ['Z’nin proton sayısını ve dizilimini doğru yazdım.', 3],
      ['İyon yükü ile elektron alışverişi arasındaki ilişkiyi genelledim.', 3],
    ],
  },
  {
    outcome: 'KİM.9.1.8',
    context:
      'Elektronegatiflik değerleri:\n3. periyot: ₁₁Na 0,9 · ₁₂Mg 1,2 · ₁₃Al 1,5 · ₁₄Si 1,8 · ₁₅P 2,1 · ₁₆S 2,5 · ₁₇Cl 3,0\n1A grubu: ₃Li 1,0 · ₁₁Na 0,9 · ₁₉K 0,8',
    prompt:
      'Elektronegatifliğin periyotta ve grupta nasıl değiştiğini verilerle belirleyiniz. Bu değişimleri etkileyen iki temel etmeni açıklayınız. Verilen elementlerden metalik özelliği en fazla olanı gerekçesiyle yazınız.',
    answer:
      'Periyotta soldan sağa artar (Na 0,9 → Cl 3,0); grupta yukarıdan aşağıya azalır (Li 1,0 → K 0,8).\nEtmen 1 — Çekirdek yükü: Periyotta proton sayısı artar, bağ elektronları daha güçlü çekilir.\nEtmen 2 — Katman sayısı (atom yarıçapı): Grupta katman sayısı artar, bağ elektronları çekirdekten uzaklaşır ve daha zayıf çekilir.\nMetalik özelliği en fazla olan K’dir: Elektronegatifliği en düşüktür, elektron vermeye en yatkındır.',
    rubric: [
      ['Periyottaki ve gruptaki değişimi verilerle belirledim.', 3],
      ['Çekirdek yükü etmenini açıkladım.', 3],
      ['Katman sayısı (yarıçap) etmenini açıkladım.', 3],
      ['Metalik özelliği en fazla olan elementi (K) gerekçesiyle yazdım.', 2],
    ],
  },
  {
    outcome: 'KİM.9.1.8',
    context:
      '3. periyottaki bir X elementinin ardışık iyonlaşma enerjileri (kJ/mol):\n1. iyonlaşma 738 · 2. iyonlaşma 1451 · 3. iyonlaşma 7733 · 4. iyonlaşma 10 543\nAynı periyottaki ₁₁Na’nın 1. iyonlaşma enerjisi 496 kJ/mol’dür.',
    prompt:
      'a) X elementinin grubunu verilerden yararlanarak belirleyiniz ve nasıl karar verdiğinizi açıklayınız. b) 3. iyonlaşma enerjisindeki büyük artışın nedenini açıklayınız. c) X’in 1. iyonlaşma enerjisinin Na’dan büyük olmasının nedenini yazınız.',
    answer:
      'a) 2. ile 3. iyonlaşma enerjisi arasında çok büyük bir sıçrama vardır. Bu, X’in kolayca verebildiği iki değerlik elektronu olduğunu gösterir; X, 2A grubundadır (Mg).\nb) İki elektron verildikten sonra iyon, soy gaz düzenine (1s² 2s² 2p⁶) ulaşır. Üçüncü elektron çekirdeğe daha yakın, dolu bir iç katmandan koparılır; bu çok zordur.\nc) X (Mg), Na ile aynı periyotta ama daha sağdadır; çekirdek yükü daha büyük ve atomu daha küçüktür. Ayrıca 3s² dolu orbitali kararlıdır.',
    rubric: [
      ['a) X’in 2A grubunda olduğunu sıçramaya dayanarak belirledim.', 4],
      ['b) Sıçramayı soy gaz düzeni / iç katmandan elektron koparılmasıyla açıkladım.', 4],
      ['c) Na ile farkı çekirdek yükü veya dolu s orbitaliyle açıkladım.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.1',
    context:
      'Aynı periyottaki iki metalin bilgileri:\nPotasyum (₁₉K): 1 değerlik elektronu, erime noktası 63 °C, bıçakla kesilebilecek kadar yumuşak.\nKalsiyum (₂₀Ca): 2 değerlik elektronu, erime noktası 842 °C, potasyumdan çok daha sert.\nİki metal de elektrik akımını iyi iletir, dövülerek levha hâline getirilebilir.',
    prompt:
      'Metalik bağın modelinden yararlanarak a) metallerin elektrik akımını iletmesini ve dövülebilmesini açıklayınız. b) Değerlik elektron sayısı ile metalik bağın kuvveti arasındaki ilişkiye ilişkin bir genelleme yazınız ve verilerle destekleyiniz.',
    answer:
      'a) Metalik bağda değerlik elektronları belirli bir atoma bağlı değildir, bütün metal içinde serbestçe dolaşır; bu serbest elektronlar elektrik yükünü taşır. Metal dövülünce iyon katmanları birbiri üzerinden kayar ama elektron denizi iyonları bir arada tutmaya devam eder; metal kırılmadan şekil değiştirir.\nb) Değerlik elektron sayısı arttıkça metalik bağa katılan elektron ve iyon yükü artar, çekim kuvvetlenir. Ca’nın (2 elektron, 842 °C) erime noktası K’den (1 elektron, 63 °C) çok yüksektir ve Ca daha serttir.',
    rubric: [
      ['a) İletkenliği serbest elektronlarla açıkladım.', 2],
      ['a) Dövülebilirliği katmanların kayması ve elektron denizinin bağı korumasıyla açıkladım.', 2],
      ['b) Değerlik elektron sayısı arttıkça bağın kuvvetlendiğini genelledim.', 4],
      ['b) Genellemeyi erime noktası/sertlik verileriyle destekledim.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.2',
    context:
      'Bir deney videosunda lityum metali havada ısıtılıyor:\n1. Lityum kırmızı renkli bir alevle yanar.\n2. Yanma sonunda beyaz renkli bir katı (Li₂O) oluşur.\n3. Beyaz katı suda çözünür.\n4. Oluşan çözelti elektrik akımını iletir.\nÖnermeler:\nI. Lityum havada kırmızı alevle yanar.\nII. Lityum atomları 2s orbitalindeki elektronlarını oksijen atomlarına verir.\nIII. Oluşan beyaz katının sulu çözeltisi elektrik akımını iletir.',
    prompt:
      'Her önermenin deneydeki gözlemlerle doğrudan desteklenip desteklenmediğini belirleyiniz ve gerekçelendiriniz.',
    answer:
      'I. Gözleme dayalı olan: 1. gözlemde alevin rengi doğrudan görülmüştür.\nII. Gözleme dayalı olmayan: Elektronların aktarılması gözlenemez; bu önerme elektron dizilimi ve iyonik bağ ön bilgisine dayanır.\nIII. Gözleme dayalı olan: 4. gözlemde çözeltinin akımı ilettiği görülmüştür.',
    rubric: [
      ['I. önermeyi doğru sınıflandırıp gerekçelendirdim.', 4],
      ['II. önermeyi doğru sınıflandırıp gerekçelendirdim.', 4],
      ['III. önermeyi doğru sınıflandırıp gerekçelendirdim.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.2',
    context:
      'İyonik bileşiklerin erime noktaları:\nNaF (Na⁺, F⁻) 993 °C · NaCl (Na⁺, Cl⁻) 801 °C · CaO (Ca²⁺, O²⁻) 2613 °C\nBilgi: F⁻ iyonu Cl⁻ iyonundan küçüktür.',
    prompt:
      'a) NaF ile NaCl’nin erime noktası farkını iyon büyüklüğüyle açıklayınız. b) CaO’nun erime noktasının ikisinden de çok yüksek olmasını iyon yükleriyle açıklayınız ve iyonik bağın kuvvetine ilişkin bir genelleme yazınız.',
    answer:
      'a) F⁻ iyonu Cl⁻ iyonundan küçük olduğu için NaF’de zıt yüklü iyonların merkezleri birbirine daha yakındır; çekim daha güçlüdür. Bu yüzden NaF’nin erime noktası daha yüksektir.\nb) CaO’da iyon yükleri +2 ve −2’dir; NaF ve NaCl’de +1 ve −1’dir. Yükler büyüdükçe çekim çok artar.\nGenelleme: İyon yükleri büyüdükçe ve iyonlar küçüldükçe iyonik bağ kuvvetlenir, erime noktası yükselir.',
    rubric: [
      ['a) NaF > NaCl durumunu iyonların küçüklüğü / yakınlığıyla açıkladım.', 4],
      ['b) CaO’nun yüksek erime noktasını iyon yükleriyle açıkladım.', 4],
      ['b) İyon yükü ve büyüklüğüyle ilgili genellemeyi yazdım.', 3],
    ],
  },
  {
    outcome: 'KİM.9.2.3',
    context:
      'Bir öğrenci, molekül modeli setiyle su (H₂O) molekülünü oluşturuyor. Sette oksijen atomuna iki, hidrojen atomlarına birer bağ takılabiliyor. Öğretmen tahtaya suyun Lewis yapısını çiziyor:\nH – Ö – H (oksijenin üzerinde ve altında ikişer nokta: iki ortaklanmamış elektron çifti)\nBilgi: ₁H: 1s¹, ₈O: 1s² 2s² 2p⁴',
    prompt:
      'a) Lewis yapısından yararlanarak su molekülündeki bağ sayısını, ortaklanmamış elektron çifti sayısını yazınız ve oksijenin neden iki bağ yaptığını elektron dizilimiyle açıklayınız. b) “Oksijen ile hidrojen arasındaki bağlarda elektronlar oksijene daha yakındır.” önermesinin model setindeki gözlemlere dayalı olup olmadığını gerekçesiyle belirleyiniz.',
    answer:
      'a) 2 kovalent bağ (O–H) ve 2 ortaklanmamış elektron çifti vardır. Oksijenin son katmanında 6 elektron vardır (2s² 2p⁴); 2p orbitallerinden ikisi yarı doludur. Oksijen iki elektron ortaklaşarak okteti tamamlar; her hidrojen de bir elektron ortaklaşarak 2 elektrona (dublet) ulaşır.\nb) Gözleme dayalı değildir. Model setinde elektronların hangi atoma yakın olduğu görülmez; bu önerme oksijenin elektronegatifliğinin hidrojenden büyük olduğu ön bilgisine (polar kovalent bağ) dayanır.',
    rubric: [
      ['a) Bağ sayısını ve ortaklanmamış elektron çifti sayısını doğru yazdım.', 2],
      ['a) Oksijenin iki bağ yapmasını elektron dizilimi ve oktetle açıkladım.', 3],
      ['b) Önermenin gözleme dayalı olmadığını belirttim.', 3],
      ['b) Gerekçesini elektronegatiflik ön bilgisine dayandırdım.', 3],
    ],
  },
];

export const TERM9_CHEMISTRY: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
