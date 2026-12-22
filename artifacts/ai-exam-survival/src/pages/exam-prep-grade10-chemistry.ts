// Stage 33B-2: grade 10 Kimya open-ended "yazılı" questions, one per learning outcome (KİM.10.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const CHEMISTRY10_OPEN: MaarifSeed[] = [
  {
    outcome: 'KİM.10.1.1',
    context: 'Bir öğrenci şu olayları gözlemliyor:\nI. Demir çivinin nemli havada paslanması\nII. Buzun erimesi\nIII. Karbonat üzerine sirke dökülünce gaz çıkması\nIV. Şekerin suda çözünmesi\nV. Odunun yanması',
    prompt: 'a) Hangilerinin kimyasal değişim olduğunu yazınız.\nb) Kimyasal değişim olduğunu gösteren üç gözlemlenebilir kanıt yazınız.',
    answer: 'a) Kimyasal: I, III, V. Fiziksel: II, IV.\nb) Kanıtlar: gaz çıkışı, renk değişimi, ısı ve ışık açığa çıkması, çökelek oluşması, koku oluşması.',
    rubric: [
      ['a) Kimyasal değişimleri doğru seçtim.', 6],
      ['b) Üç kanıt yazdım.', 9],
    ],
  },
  {
    outcome: 'KİM.10.1.2',
    context: 'Hidrojen gazı (H₂) ile oksijen gazı (O₂) tepkimeye girerek su (H₂O) oluşturur.',
    prompt: 'a) Tepkimenin denkleştirilmiş denklemini yazınız.\nb) Tepkimeyi tanecik modeliyle açıklayınız: hangi bağlar kırılır, hangi bağlar oluşur?\nc) Tepkimede atom sayısının ve kütlenin korunduğunu gösteriniz.',
    answer: 'a) 2H₂ + O₂ → 2H₂O.\nb) H–H ve O=O bağları kırılır; atomlar yeniden düzenlenir ve O–H bağları oluşur.\nc) Girenlerde 4 H, 2 O; ürünlerde 4 H, 2 O atomu vardır. Atomlar yok olmadığı için toplam kütle korunur.',
    rubric: [
      ['a) Denklemi denkleştirdim.', 4],
      ['b) Kırılan ve oluşan bağları yazdım.', 6],
      ['c) Atom ve kütle korunumunu gösterdim.', 5],
    ],
  },
  {
    outcome: 'KİM.10.1.3',
    context: 'I. CH₄ + 2O₂ → CO₂ + 2H₂O\nII. HCl + NaOH → NaCl + H₂O\nIII. AgNO₃ + NaCl → AgCl(k) + NaNO₃\nIV. N₂ + 3H₂ → 2NH₃\nV. CaCO₃ → CaO + CO₂',
    prompt: 'Her tepkimenin türünü (yanma, asit-baz/nötralleşme, çözünme-çökelme, sentez, analiz) yazınız.',
    answer: 'I. Yanma. II. Asit-baz (nötralleşme). III. Çözünme-çökelme (AgCl çöker). IV. Sentez (oluşum). V. Analiz (ayrışma).',
    rubric: [
      ['I ve II doğru.', 4],
      ['III doğru.', 2],
      ['IV ve V doğru.', 4],
    ],
  },
  {
    outcome: 'KİM.10.1.4',
    context: 'Bir mol, 6,02 · 10²³ tanecik içeren madde miktarıdır. Su (H₂O) için mol kütlesi 18 g/mol’dür (H = 1, O = 16).',
    prompt: 'a) 36 g suyun kaç mol olduğunu bulunuz.\nb) Bu suda kaç tane su molekülü ve kaç tane hidrojen atomu bulunduğunu yazınız.\nc) Mol kavramına neden ihtiyaç duyulduğunu açıklayınız.',
    answer: 'a) n = 36/18 = 2 mol.\nb) 2 · 6,02 · 10²³ = 1,204 · 10²⁴ molekül; her molekülde 2 H olduğundan 2,408 · 10²⁴ H atomu.\nc) Atom ve moleküller tek tek sayılamayacak kadar küçüktür; mol, tanecik sayısını tartılabilir kütleyle ilişkilendirir.',
    rubric: [
      ['a) 2 mol buldum.', 4],
      ['b) Molekül ve H atomu sayısını buldum.', 6],
      ['c) Mol kavramının gerekliliğini açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.10.1.5',
    context: 'Aynı sıcaklıkta üç saf maddenin ölçümleri:\nMadde   Kütle (g)   Hacim (cm³)\nX        27          10\nY        54          20\nZ        19,3         1',
    prompt: 'a) Maddelerin özkütlelerini hesaplayınız.\nb) X ve Y aynı madde olabilir mi? Gerekçesiyle yazınız.\nc) Özkütlenin maddeyi tanımaya yarayan bir özellik olmasının nedenini açıklayınız.',
    answer: 'a) X: 2,7 g/cm³; Y: 2,7 g/cm³; Z: 19,3 g/cm³.\nb) Evet; özkütleleri aynı olduğundan aynı madde olabilir (kütle ve hacim miktara bağlıdır, oranları değişmez).\nc) Özkütle madde miktarına bağlı değildir; aynı koşullarda her saf madde için belirli bir değeri vardır, bu yüzden ayırt edicidir.',
    rubric: [
      ['a) Üç özkütleyi buldum.', 6],
      ['b) X ve Y’yi özkütleyle karşılaştırdım.', 4],
      ['c) Ayırt edici özellik olduğunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.10.1.6',
    context: 'Bir öğrenci propanın yanma tepkimesini şöyle yazmıştır: C₃H₈ + O₂ → CO₂ + H₂O. Arkadaşı “Bu denklem kütlenin korunumuna uymuyor.” diyor.',
    prompt: 'a) Arkadaşının neden haklı olduğunu atom sayılarıyla gösteriniz.\nb) Denklemi denkleştiriniz.',
    answer: 'a) Girenlerde 3 C, 8 H, 2 O; ürünlerde 1 C, 2 H, 3 O vardır; atom sayıları eşit değildir.\nb) C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (C: 3 = 3, H: 8 = 8, O: 10 = 6 + 4).',
    rubric: [
      ['a) Atom sayılarındaki tutarsızlığı gösterdim.', 4],
      ['b) Denklemi doğru denkleştirdim.', 6],
    ],
  },
  {
    outcome: 'KİM.10.1.7',
    context: 'Mutfak tüpündeki metan gazı (CH₄) şu tepkimeyle yanar: CH₄ + 2O₂ → CO₂ + 2H₂O (C = 12, H = 1, O = 16).',
    prompt: 'a) 32 g metan kaç mol’dür?\nb) Bu metanın tamamen yanması için kaç mol O₂ gerekir?\nc) Kaç gram CO₂ oluşur?',
    answer: 'a) CH₄ = 16 g/mol ⇒ 32/16 = 2 mol.\nb) 1 : 2 oranından 4 mol O₂.\nc) 1 : 1 oranından 2 mol CO₂ = 2 · 44 = 88 g.',
    rubric: [
      ['a) 2 mol buldum.', 4],
      ['b) 4 mol O₂ buldum.', 5],
      ['c) 88 g CO₂ buldum.', 6],
    ],
  },
  {
    outcome: 'KİM.10.1.8',
    context: 'Bir şırınganın ucu kapatılıp pistonu itildiğinde içindeki hava sıkışıyor. Sıcak bir odada şişirilen balon, dışarıdaki soğuk havaya çıkarılınca küçülüyor. Parfüm şişesi açılınca koku odaya yayılıyor.',
    prompt: 'Bu gözlemlere dayanarak gazların üç özelliğini yazınız ve her özelliği tanecik modeliyle açıklayınız.',
    answer: 'Sıkıştırılabilirlik: Gaz tanecikleri arasında büyük boşluklar vardır.\nSıcaklıkla hacim değişimi: Soğuyunca taneciklerin hızı azalır, çarpmalar azalır, hacim küçülür.\nYayılma (difüzyon): Tanecikler sürekli ve rastgele hareket eder, bulundukları kabı doldurur.',
    rubric: [
      ['Sıkıştırılabilirliği tanecik modeliyle açıkladım.', 5],
      ['Sıcaklık-hacim ilişkisini açıkladım.', 5],
      ['Yayılmayı açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.10.1.9',
    context: 'Bir otomobil lastiğinin basıncı sabah 27 °C’de 2,4 atm ölçülüyor. Uzun yolculuktan sonra lastiğin sıcaklığı 57 °C’ye çıkıyor (hacim sabit kabul edilecek).',
    prompt: 'a) Hacmi sabit bir gazda basınç ile mutlak sıcaklık arasındaki ilişkiyi yazınız.\nb) Yolculuk sonunda lastik basıncını bulunuz.',
    answer: 'a) Hacim ve miktar sabitken basınç mutlak sıcaklıkla doğru orantılıdır (P/T sabit).\nb) T₁ = 300 K, T₂ = 330 K ⇒ P₂ = 2,4 · 330/300 = 2,64 atm.',
    rubric: [
      ['a) Doğru orantıyı yazdım.', 4],
      ['b) Sıcaklıkları Kelvin’e çevirdim.', 2],
      ['b) 2,64 atm buldum.', 4],
    ],
  },
  {
    outcome: 'KİM.10.1.10',
    context: 'Boyle (P · V sabit), Charles (V/T sabit) ve Avogadro (V/n sabit) yasaları birleştirilerek ideal gaz denklemi elde edilir. R = 0,082 L·atm/(mol·K).',
    prompt: 'a) Bu yasalardan ideal gaz denklemini çıkarınız.\nb) 0 °C ve 1 atm’de 2 mol gazın hacmini bulunuz.',
    answer: 'a) V, 1/P, T ve n ile doğru orantılıdır ⇒ V = R · n · T / P ⇒ P · V = n · R · T.\nb) V = 2 · 0,082 · 273 / 1 ≈ 44,8 L.',
    rubric: [
      ['a) Yasaları birleştirip PV = nRT yazdım.', 7],
      ['b) Değerleri doğru yerine koydum.', 4],
      ['b) 44,8 L buldum.', 4],
    ],
  },
  {
    outcome: 'KİM.10.1.11',
    context: 'Bir cam borunun bir ucuna amonyak (NH₃, 17 g/mol), diğer ucuna hidrojen klorür (HCl, 36,5 g/mol) emdirilmiş pamuk aynı anda konuyor. Bir süre sonra boruda beyaz bir halka (NH₄Cl) oluşuyor.',
    prompt: 'a) Beyaz halkanın borunun hangi ucuna daha yakın oluşacağını gerekçesiyle yazınız.\nb) Deneyde sıcaklık artırılırsa halkanın oluşma süresi nasıl değişir?',
    answer: 'a) HCl ucuna daha yakın oluşur. Mol kütlesi küçük olan NH₃ daha hızlı yayılır, daha çok yol alır.\nb) Sıcaklık artınca tanecikler hızlanır, gazlar daha çabuk yayılır; halka daha kısa sürede oluşur.',
    rubric: [
      ['a) HCl ucuna yakın olacağını yazdım.', 3],
      ['a) Mol kütlesi-yayılma hızı ilişkisini açıkladım.', 4],
      ['b) Sürenin kısaldığını açıkladım.', 3],
    ],
  },
  {
    outcome: 'KİM.10.2.1',
    context: 'Sofra tuzu (NaCl) suya atılıp karıştırılınca görünmez hâle geliyor.',
    prompt: 'Tuzun suda çözünme sürecini tanecik düzeyinde açıklayınız. Bu süreçte oluşan etkileşimin adını yazınız.',
    answer: 'Polar su moleküllerinin kısmi negatif (O) uçları Na⁺ iyonlarını, kısmi pozitif (H) uçları Cl⁻ iyonlarını çeker. İyonlar kristalden koparak su molekülleriyle sarılır ve suya dağılır. Bu olaya hidratasyon (iyon-dipol etkileşimi) denir.',
    rubric: [
      ['Suyun polar olduğunu ve uçların iyonları çektiğini yazdım.', 5],
      ['İyonların kristalden ayrılıp dağıldığını açıkladım.', 5],
      ['Hidratasyon / iyon-dipol etkileşimini yazdım.', 5],
    ],
  },
  {
    outcome: 'KİM.10.2.2',
    context: 'Bir öğrenci üç deney yapıyor: Su ile etil alkol her oranda karışıyor. Su ile zeytinyağı iki ayrı faz oluşturuyor. İyot suda çok az, karbon tetraklorürde (CCl₄) çok iyi çözünüyor.',
    prompt: 'Bu deneylerden yola çıkarak “benzer benzeri çözer” ilkesini açıklayınız ve her deneyi bu ilkeyle kanıtlayınız.',
    answer: 'İlke: Polar maddeler polar çözücülerde, apolar maddeler apolar çözücülerde iyi çözünür.\nSu ve alkol polardır, hidrojen bağı kurar ⇒ karışır. Zeytinyağı apolardır ⇒ polar suda çözünmez. İyot apolardır ⇒ apolar CCl₄’te iyi, polar suda az çözünür.',
    rubric: [
      ['İlkeyi doğru açıkladım.', 6],
      ['Üç deneyi ilkeyle ilişkilendirdim.', 9],
    ],
  },
  {
    outcome: 'KİM.10.2.3',
    context: 'I. Şekerin suda çözünmesi\nII. Tuzun suda çözünmesi\nIII. HCl gazının suda çözünmesi\nIV. Alkolün suda çözünmesi',
    prompt: 'Çözünmeleri iyonik ve moleküler çözünme olarak sınıflandırınız; iyonik çözünmelerde çözeltinin elektriği iletip iletmediğini yazınız.',
    answer: 'İyonik: II (Na⁺ ve Cl⁻), III (H⁺ ve Cl⁻ iyonlarına ayrışır). Moleküler: I (şeker), IV (alkol) moleküller hâlinde dağılır.\nİyonik çözeltiler serbest iyon içerdiği için elektriği iletir; moleküler çözeltiler iletmez.',
    rubric: [
      ['İyonik çözünmeleri doğru seçtim.', 4],
      ['Moleküler çözünmeleri doğru seçtim.', 3],
      ['Elektrik iletkenliğini açıkladım.', 3],
    ],
  },
  {
    outcome: 'KİM.10.2.4',
    context: 'X tuzunun 20 °C’de çözünürlüğü 36 g / 100 g sudur. Bir öğrenci 20 °C’de 250 g suya 100 g X tuzu ekleyip karıştırıyor.',
    prompt: 'a) Çözünürlüğü tanımlayınız.\nb) Kaç gram tuzun çözüneceğini ve dipte kaç gram kalacağını bulunuz.\nc) Oluşan çözeltinin doymuş mu doymamış mı olduğunu yazınız.',
    answer: 'a) Belirli sıcaklık ve basınçta 100 g çözücüde çözünebilen en fazla madde miktarıdır.\nb) 250 g su ⇒ 36 · 2,5 = 90 g çözünür; 100 − 90 = 10 g dipte kalır.\nc) Doymuş çözelti.',
    rubric: [
      ['a) Çözünürlüğü tanımladım.', 4],
      ['b) 90 g ve 10 g buldum.', 7],
      ['c) Doymuş olduğunu yazdım.', 4],
    ],
  },
  {
    outcome: 'KİM.10.2.5',
    context: 'Soğuk gazlı içecek açıldığında az, ılık içecek açıldığında çok köpürüyor. Toz şeker sıcak çayda soğuk çaya göre daha çok çözünüyor.',
    prompt: 'a) Bu gözlemlere göre sıcaklığın katıların ve gazların çözünürlüğüne etkisini yazınız.\nb) Gazların çözünürlüğüne etki eden bir başka faktörü örnekle açıklayınız.',
    answer: 'a) Katıların çoğunda sıcaklık artınca çözünürlük artar; gazlarda sıcaklık artınca çözünürlük azalır.\nb) Basınç: Basınç artınca gazların çözünürlüğü artar. Kapalı şişede CO₂ yüksek basınçla çözünmüştür; kapak açılınca basınç azalır ve gaz kabarcık olarak çıkar.',
    rubric: [
      ['a) Katılar için sıcaklık etkisini yazdım.', 3],
      ['a) Gazlar için sıcaklık etkisini yazdım.', 3],
      ['b) Basınç etkisini örnekle açıkladım.', 4],
    ],
  },
  {
    outcome: 'KİM.10.2.6',
    context: 'Deniz suyu, şekerli su, alkollü su, cıva içinde çözünmüş altın (amalgam), hava, gazoz.',
    prompt: 'a) Bu çözeltileri çözücünün fiziksel hâline göre sınıflandırınız.\nb) Çözeltileri elektrik iletkenliğine göre elektrolit ve elektrolit olmayan diye ayırınız (hava ve amalgam hariç).',
    answer: 'a) Sıvı çözücülü: deniz suyu, şekerli su, alkollü su, gazoz, amalgam (çözücü cıva). Gaz çözücülü: hava.\nb) Elektrolit: deniz suyu, gazoz (iyon içerir). Elektrolit olmayan: şekerli su, alkollü su.',
    rubric: [
      ['a) Çözücünün hâline göre doğru sınıflandırdım.', 5],
      ['b) Elektrolit olanları ayırdım.', 5],
      ['b) Elektrolit olmayanları ayırdım.', 5],
    ],
  },
  {
    outcome: 'KİM.10.2.7',
    context: 'Bir laborant 11,7 g NaCl’yi (58,5 g/mol) suda çözüp çözeltiyi 500 mL’ye tamamlıyor.',
    prompt: 'a) Molar derişimi tanımlayınız.\nb) Çözeltinin molar derişimini bulunuz.\nc) Çözeltiye 500 mL su eklenirse yeni derişim ne olur?',
    answer: 'a) 1 litre çözeltide çözünmüş maddenin mol sayısıdır (M = n/V).\nb) n = 11,7/58,5 = 0,2 mol ⇒ M = 0,2/0,5 = 0,4 M.\nc) Hacim 1 L olur ⇒ M = 0,2/1 = 0,2 M.',
    rubric: [
      ['a) Molar derişimi tanımladım.', 3],
      ['b) 0,4 M buldum.', 7],
      ['c) 0,2 M buldum.', 5],
    ],
  },
  {
    outcome: 'KİM.10.2.8',
    context: 'Kışın yollara tuz serpilir; makarna suyuna tuz eklenince su daha yüksek sıcaklıkta kaynar. Bir öğrenci aynı miktar suya 0,1 mol şeker ve 0,1 mol NaCl ekleyerek iki çözelti hazırlıyor.',
    prompt: 'a) Çözünen maddenin kaynama ve donma noktasına etkisiyle ilgili bir hipotez yazınız.\nb) Hangi çözeltinin donma noktasının daha düşük olacağını gerekçesiyle tahmin ediniz.',
    answer: 'a) Hipotez: Suya madde çözündükçe kaynama noktası yükselir, donma noktası düşer; etki, çözünen tanecik sayısı arttıkça büyür.\nb) NaCl çözeltisi. NaCl, Na⁺ ve Cl⁻ olarak 0,2 mol tanecik verir; şeker moleküler çözündüğü için 0,1 mol tanecik verir.',
    rubric: [
      ['a) Sınanabilir bir hipotez yazdım.', 5],
      ['b) NaCl çözeltisini seçtim.', 4],
      ['b) Tanecik sayısıyla gerekçelendirdim.', 6],
    ],
  },
  {
    outcome: 'KİM.10.3.1',
    context: 'Bir okul kimya laboratuvarında aynı deney 50 mL çözeltiyle yapılıyordu. Öğretmen, deneyi damlalık ve küçük kuyucuklu plakalarla 1 mL çözeltiyle yapmaya (mikro ölçekli deney) karar veriyor.',
    prompt: 'Mikro ölçekli deneyi tercih etmenin ekosisteme ve okula iki yararını yazınız. Bu yöntemin bir sınırlılığını belirtiniz.',
    answer: 'Yararlar: Daha az kimyasal atık oluşur ve doğaya karışan zararlı madde azalır; daha az su ve enerji harcanır; kimyasal maliyeti düşer; kaza ve zehirlenme riski azalır.\nSınırlılık: Küçük miktarlarda gözlem zor olabilir; hassas ölçüm araçları gerekebilir.',
    rubric: [
      ['İki yarar yazdım.', 6],
      ['Bir sınırlılık yazdım.', 4],
    ],
  },
  {
    outcome: 'KİM.10.3.2',
    context: 'Bir sanayi kentinde fosil yakıtların yanmasıyla havaya karışan SO₂ ve NO₂ gazları yağmur suyuyla tepkimeye girerek asit yağmurlarına neden oluyor; göllerde balıklar azalıyor, tarihî mermer yapılar aşınıyor.',
    prompt: 'a) Asit yağmurunun oluşumunu bir kimyasal tepkimeyle gösteriniz.\nb) Ekosisteme ve yapılara iki etkisini yazınız.\nc) Bu soruna iki çözüm öneriniz.',
    answer: 'a) Örnek: SO₂ + H₂O → H₂SO₃ (ya da SO₃ + H₂O → H₂SO₄; NO₂ sudan HNO₃ oluşturur).\nb) Göl ve toprak asitlenir, canlılar zarar görür; ormanlar kurur; mermer (CaCO₃) aşınır.\nc) Baca filtreleri kullanmak, kükürdü az yakıt ve yenilenebilir enerjiye geçmek, toplu taşımayı artırmak.',
    rubric: [
      ['a) Uygun tepkimeyi yazdım.', 5],
      ['b) İki etkiyi yazdım.', 5],
      ['c) İki çözüm önerdim.', 5],
    ],
  },
];
