// Stage 33B-3: grade 11 Kimya open-ended "yazılı" questions, one per learning outcome (KİM.11.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const CHEMISTRY11_OPEN: MaarifSeed[] = [
  // Etkileşim
  {
    outcome: 'KİM.11.1.1',
    context: 'Bir öğrenci üç deney yapıyor: (1) suya amonyum nitrat ekleyince kap soğuyor, (2) magnezyum şeridi yanarken çevreye ışık ve ısı veriyor, (3) buz eriyor.',
    prompt: 'a) Her olayı ekzotermik ya da endotermik olarak sınıflandırınız.\nb) Hangilerinin fiziksel, hangisinin kimyasal olay olduğunu gerekçesiyle yazınız.',
    answer: 'a) (1) endotermik (çevreden ısı alır, kap soğur), (2) ekzotermik (ısı ve ışık verir), (3) endotermik (erime ısı alır).\nb) (1) çözünme ve (3) erime fiziksel olaydır; maddenin kimliği değişmez. (2) yanma kimyasal olaydır; magnezyum oksit adlı yeni madde oluşur.',
    rubric: [
      ['a) Üç olayı doğru sınıflandırdım.', 6],
      ['b) Fiziksel ve kimyasal olayları gerekçesiyle ayırdım.', 4],
    ],
  },
  {
    outcome: 'KİM.11.1.2',
    context: 'Bir mahalle konseyi ısınma için odun, doğal gaz ve hidrojen yakıtlarını karşılaştırıyor. Hidrojenin yanma ürünü yalnızca sudur; 1 gram hidrojen yandığında aynı kütledeki doğal gazdan yaklaşık 2,5 kat fazla enerji açığa çıkar.',
    prompt: 'Bir maddenin iyi bir enerji kaynağı olup olmadığını belirleyen iki ölçüt yazınız. Hidrojenin iyi bir yakıt olabileceğine ilişkin bir hipotez kurup bir sınırlılığını belirtiniz.',
    answer: 'Ölçütler: birim kütle başına açığa çıkan enerji (yanma entalpisi), çevreye etkisi (yanma ürünleri), elde edilme ve depolama kolaylığı, maliyet.\nHipotez: “Hidrojen, birim kütle başına çok enerji verdiği ve yanma ürünü yalnızca su olduğu için çevre dostu iyi bir yakıttır.” Sınırlılık: Üretimi enerji gerektirir; depolanması ve taşınması zordur, kolay alev alır.',
    rubric: [
      ['İki ölçüt yazdım.', 4],
      ['Gerekçeli bir hipotez kurdum.', 3],
      ['Bir sınırlılık belirttim.', 3],
    ],
  },
  {
    outcome: 'KİM.11.1.3',
    context: 'Bağ enerjileri (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432.\nH₂(g) + Cl₂(g) → 2HCl(g)',
    prompt: 'a) Tepkimenin entalpi değişimini bağ enerjilerinden hesaplayınız.\nb) Tepkimenin ekzotermik mi endotermik mi olduğunu bağ kırılması ve oluşumu ile açıklayınız.',
    answer: 'a) ΔH = kırılan bağlar − oluşan bağlar = (436 + 243) − (2 · 432) = 679 − 864 = −185 kJ.\nb) Ekzotermiktir: Bağ kırmak enerji gerektirir, bağ oluşurken enerji açığa çıkar; oluşan bağlarda açığa çıkan enerji, kırılan bağlar için harcanandan fazladır.',
    rubric: [
      ['a) Kırılan ve oluşan bağları doğru topladım.', 6],
      ['a) −185 kJ buldum.', 4],
      ['b) Ekzotermik olduğunu bağlarla açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.11.1.4',
    context: 'Standart oluşum entalpileri (kJ/mol): CH₄(g) −75, CO₂(g) −394, H₂O(s) −286, O₂(g) 0.\nCH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(s)',
    prompt: 'a) Tepkimenin standart entalpi değişimini hesaplayınız.\nb) O₂’nin standart oluşum entalpisinin neden sıfır olduğunu açıklayınız.\nc) 2 mol metan yandığında açığa çıkan ısıyı bulunuz.',
    answer: 'a) ΔH° = [−394 + 2(−286)] − [−75 + 0] = −966 + 75 = −891 kJ.\nb) Elementlerin standart koşullardaki en kararlı hâllerinin oluşum entalpisi sıfır kabul edilir.\nc) 2 · 891 = 1782 kJ ısı açığa çıkar.',
    rubric: [
      ['a) −891 kJ buldum.', 7],
      ['b) Sıfır olmasını açıkladım.', 4],
      ['c) 1782 kJ buldum.', 4],
    ],
  },
  {
    outcome: 'KİM.11.1.5',
    context: 'Kibrit çöpü sürtünmeden yanmıyor. Bir odadaki hidrojen ve oksijen gazları karışık hâlde dururken tepkime vermiyor ama bir kıvılcımla patlıyor.',
    prompt: 'Çarpışma teorisine göre bir tepkimenin gerçekleşmesi için gereken iki koşulu yazınız. Kıvılcımın görevini aktifleşme enerjisi kavramıyla açıklayınız.',
    answer: 'Koşullar: Tanecikler çarpışmalı; çarpışma uygun doğrultuda (geometride) olmalı ve tanecikler en az aktifleşme enerjisi kadar kinetik enerjiye sahip olmalıdır (etkin çarpışma).\nKıvılcım, taneciklerin bir kısmına aktifleşme enerjisini aşacak kadar enerji verir. Tepkime başlayınca açığa çıkan ısı diğer taneciklere bu enerjiyi sağlar ve tepkime sürer.',
    rubric: [
      ['İki koşulu yazdım.', 5],
      ['Kıvılcımın görevini aktifleşme enerjisiyle açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.11.1.6',
    context: 'Mermer parçaları hidroklorik asitle tepkimeye giriyor. Açığa çıkan CO₂ gazının hacmi her dakika ölçülüyor:\nt (dk):     0   1   2   3   4   5\nV (mL):     0  40  70  90 100 100',
    prompt: 'a) Hızın zamanla nasıl değiştiğini tablodan açıklayınız.\nb) Tepkime hızının neden azaldığını yazınız.\nc) 0–2. dakikalar arasındaki ortalama hızı bulunuz.',
    answer: 'a) İlk dakikada 40 mL, ikincide 30, üçüncüde 20, dördüncüde 10 mL gaz çıkıyor; hız giderek azalıyor ve 4. dakikadan sonra tepkime duruyor.\nb) Tepkimeye girenler harcandıkça derişimleri azalır; birim zamandaki etkin çarpışma sayısı azalır.\nc) 70 mL / 2 dk = 35 mL/dk.',
    rubric: [
      ['a) Hızın azaldığını verilerle açıkladım.', 5],
      ['b) Derişimin azalmasıyla açıkladım.', 5],
      ['c) 35 mL/dk buldum.', 5],
    ],
  },
  {
    outcome: 'KİM.11.1.7',
    context: 'Mutfakta yapılan gözlemler: (1) Toz şeker çayda kesme şekerden hızlı çözünüyor. (2) Buzdolabındaki süt dışarıdakinden geç bozuluyor. (3) Hidrojen peroksit, içine biraz patates konunca hızla köpürüyor.',
    prompt: 'Her gözlemde tepkime hızını etkileyen faktörü yazınız ve tanecik düzeyinde açıklayınız.',
    answer: '(1) Temas yüzeyi: Toz şekerin yüzeyi büyüktür, daha çok tanecik aynı anda etkileşir.\n(2) Sıcaklık: Soğukta taneciklerin kinetik enerjisi azalır, etkin çarpışma sayısı ve bozulma tepkimelerinin hızı düşer.\n(3) Katalizör: Patatesteki enzim (katalaz) aktifleşme enerjisi daha düşük yeni bir yol sağlar ve tepkimeyi hızlandırır.',
    rubric: [
      ['(1) Temas yüzeyini açıkladım.', 5],
      ['(2) Sıcaklığı açıkladım.', 5],
      ['(3) Katalizörü açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.11.1.8',
    context: '2NO(g) + O₂(g) → 2NO₂(g) tepkimesi için aynı sıcaklıkta yapılan deneyler:\nDeney  [NO] (M)  [O₂] (M)  Hız (M/s)\n1       0,1       0,1       2 · 10⁻³\n2       0,2       0,1       8 · 10⁻³\n3       0,1       0,2       4 · 10⁻³',
    prompt: 'a) Tepkimenin hız denklemini yazınız.\nb) Tepkimenin toplam derecesini bulunuz.\nc) Hız sabitini (k) hesaplayınız.',
    answer: 'a) [NO] 2 katına çıkınca hız 4 kat ⇒ NO’ya göre 2. dereceden; [O₂] 2 katına çıkınca hız 2 kat ⇒ O₂’ye göre 1. dereceden. Hız = k[NO]²[O₂].\nb) 2 + 1 = 3.\nc) 2 · 10⁻³ = k · (0,1)² · 0,1 ⇒ k = 2 · 10⁻³ / 10⁻³ = 2 M⁻²·s⁻¹.',
    rubric: [
      ['a) Dereceleri verilerden buldum.', 6],
      ['b) Toplam derece 3.', 3],
      ['c) k = 2 buldum.', 6],
    ],
  },
  // Çeşitlilik
  {
    outcome: 'KİM.11.2.1',
    context: 'Kapalı bir şişedeki gazlı içecekte karbondioksit hem suda çözünmüş hâlde hem de şişenin üst kısmında gaz olarak bulunur. Şişe açılınca gaz kabarcıkları çıkar.',
    prompt: 'Tersinir tepkimeyi tanımlayınız. Kapalı şişedeki CO₂’nin durumunu ileri ve geri tepkime ile açıklayınız. Açık şişede neden denge kurulamadığını yazınız.',
    answer: 'Tersinir tepkime: Ürünlerin yeniden girenlere dönüşebildiği, iki yönde de yürüyen tepkimedir.\nKapalı şişede CO₂(g) ⇌ CO₂(suda): gaz suda çözünür (ileri), çözünmüş gaz yeniden gaz hâline geçer (geri); iki yönün hızı eşitlenince denge kurulur.\nAçık şişede gaz ortamdan uzaklaşır; sistem kapalı olmadığı için geri tepkime yeterince gerçekleşemez ve denge kurulamaz.',
    rubric: [
      ['Tersinir tepkimeyi tanımladım.', 3],
      ['Kapalı şişeyi iki yönle açıkladım.', 4],
      ['Açık şişeyi açıkladım.', 3],
    ],
  },
  {
    outcome: 'KİM.11.2.2',
    context: 'Kapalı bir kapta N₂O₄(g) ⇌ 2NO₂(g) tepkimesi başlatılıyor. Başta yalnızca renksiz N₂O₄ var; kap zamanla kahverengileşiyor, bir süre sonra renk artık değişmiyor.',
    prompt: 'a) Renk değişiminin durmasını ileri ve geri tepkime hızlarıyla açıklayınız.\nb) Dengedeki sistem için “tepkime durmuştur” demek doğru mudur? Açıklayınız.',
    answer: 'a) Başta ileri tepkime hızlıdır, NO₂ (kahverengi) oluşur. NO₂ arttıkça geri tepkime hızlanır. İki hız eşitlenince derişimler sabit kalır ve renk değişmez.\nb) Doğru değildir. Denge dinamiktir: İleri ve geri tepkimeler eşit hızla sürer; yalnızca gözlenebilir özellikler (renk, derişim) sabit kalır.',
    rubric: [
      ['a) Hızların eşitlenmesini açıkladım.', 5],
      ['b) Dengenin dinamik olduğunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.11.2.3',
    context: 'Aşağıdaki tepkimeler dengededir:\n(1) N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\n(2) CaCO₃(k) ⇌ CaO(k) + CO₂(g)',
    prompt: 'a) Her iki tepkime için derişimler cinsinden denge sabiti (Kc) ifadesini yazınız.\nb) İkinci tepkimede katıların ifadeye neden yazılmadığını açıklayınız.',
    answer: 'a) (1) Kc = [NH₃]² / ([N₂][H₂]³). (2) Kc = [CO₂].\nb) Saf katıların (ve saf sıvıların) derişimi sabittir, tepkime boyunca değişmez; bu yüzden denge sabitinin içine katılır, ifadeye yazılmaz.',
    rubric: [
      ['a) Birinci ifadeyi doğru yazdım.', 4],
      ['a) İkinci ifadeyi doğru yazdım.', 3],
      ['b) Katıların yazılmamasını açıkladım.', 3],
    ],
  },
  {
    outcome: 'KİM.11.2.4',
    context: 'H₂(g) + I₂(g) ⇌ 2HI(g) tepkimesi için belirli bir sıcaklıkta Kc = 49’dur. Bir anda kaptaki derişimler: [H₂] = 0,1 M, [I₂] = 0,1 M, [HI] = 0,5 M.',
    prompt: 'a) Tepkime bölümünü (Qc) hesaplayınız.\nb) Sistem dengede mi? Dengede değilse tepkime hangi yönde ilerler?',
    answer: 'a) Qc = (0,5)² / (0,1 · 0,1) = 0,25 / 0,01 = 25.\nb) Qc (25) < Kc (49) olduğundan sistem dengede değildir. Ürün oranı azdır; tepkime ileri yönde (HI oluşumu yönünde) ilerler.',
    rubric: [
      ['a) Qc = 25 buldum.', 7],
      ['b) Dengede olmadığını ve ileri yönü yazdım.', 8],
    ],
  },
  {
    outcome: 'KİM.11.2.5',
    context: 'Amonyak üretiminde N₂(g) + 3H₂(g) ⇌ 2NH₃(g) tepkimesi kullanılır; tepkime ekzotermiktir.',
    prompt: 'Le Chatelier ilkesine göre aşağıdaki değişikliklerin dengeyi hangi yöne kaydıracağını açıklayınız:\na) Ortama N₂ eklenmesi\nb) Kabın hacminin küçültülmesi (basıncın artırılması)\nc) Sıcaklığın artırılması\nd) Katalizör eklenmesi',
    answer: 'a) N₂ derişimi artar; denge bu artışı azaltmak için ürünler (ileri) yönüne kayar.\nb) Gaz mol sayısı az olan tarafa kayar: 4 mol → 2 mol olduğundan ileri yöne.\nc) Tepkime ekzotermik olduğu için sıcaklık artınca denge geri (girenler) yönüne kayar.\nd) Katalizör dengeyi kaydırmaz; yalnızca dengeye daha hızlı ulaşılmasını sağlar.',
    rubric: [
      ['a) Doğru yön ve gerekçe', 4],
      ['b) Doğru yön ve gerekçe', 4],
      ['c) Doğru yön ve gerekçe', 4],
      ['d) Katalizörün dengeyi kaydırmadığını yazdım.', 3],
    ],
  },
  {
    outcome: 'KİM.11.2.6',
    context: 'Saf su çok az da olsa elektriği iletir. 25 °C’de saf suda [H₃O⁺] = 1 · 10⁻⁷ M’dir.',
    prompt: 'a) Suyun otoiyonizasyon denklemini yazınız.\nb) 25 °C’de saf suyun [OH⁻] derişimini, Ksu değerini ve pH’sini bulunuz.\nc) Saf suyun neden nötr olduğunu açıklayınız.',
    answer: 'a) 2H₂O(s) ⇌ H₃O⁺(suda) + OH⁻(suda).\nb) Her H₃O⁺ için bir OH⁻ oluşur: [OH⁻] = 1 · 10⁻⁷ M; Ksu = 10⁻⁷ · 10⁻⁷ = 1 · 10⁻¹⁴; pH = 7.\nc) Saf suda H₃O⁺ ve OH⁻ derişimleri birbirine eşit olduğu için nötrdür.',
    rubric: [
      ['a) Denklemi yazdım.', 4],
      ['b) [OH⁻], Ksu ve pH değerlerini buldum.', 7],
      ['c) Nötrlüğü eşit derişimlerle açıkladım.', 4],
    ],
  },
  {
    outcome: 'KİM.11.2.7',
    context: 'NH₃ suda çözündüğünde NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ tepkimesi gerçekleşir. Amonyağın yapısında OH⁻ iyonu yoktur.',
    prompt: 'a) Arrhenius ve Brønsted-Lowry asit-baz tanımlarını yazınız.\nb) NH₃’ün bazlığını hangi tanımın daha iyi açıkladığını gerekçesiyle belirtiniz.\nc) Tepkimedeki eşlenik asit-baz çiftlerini yazınız.',
    answer: 'a) Arrhenius: Asit suda H⁺ (H₃O⁺), baz suda OH⁻ iyonu veren maddedir. Brønsted-Lowry: Asit proton (H⁺) veren, baz proton alan türdür.\nb) Brønsted-Lowry: NH₃ yapısında OH⁻ olmadığından Arrhenius tanımı yetersiz kalır; NH₃ sudan proton aldığı için Brønsted-Lowry bazıdır.\nc) NH₃ / NH₄⁺ ve H₂O / OH⁻.',
    rubric: [
      ['a) İki tanımı yazdım.', 5],
      ['b) Brønsted-Lowry tanımını gerekçesiyle seçtim.', 5],
      ['c) Eşlenik çiftleri yazdım.', 5],
    ],
  },
  {
    outcome: 'KİM.11.2.8',
    context: 'Aynı derişimdeki (0,1 M) HCl ve CH₃COOH çözeltilerinin elektrik iletkenliği ölçülüyor. HCl çözeltisindeki lamba parlak, CH₃COOH çözeltisindeki lamba sönük yanıyor.',
    prompt: 'Gözlemi asit kuvveti ve iyonlaşma yüzdesiyle açıklayınız. Hangi asidin pH’sinin daha küçük olduğunu gerekçesiyle yazınız.',
    answer: 'HCl kuvvetli asittir, suda tamamen iyonlaşır; çözeltide çok iyon bulunur, iletkenlik yüksektir. CH₃COOH zayıf asittir, ancak küçük bir kısmı iyonlaşır; az iyon vardır, lamba sönük yanar.\nHCl çözeltisinde [H₃O⁺] daha büyük olduğu için pH’si daha küçüktür.',
    rubric: [
      ['Kuvvetli asidin tamamen iyonlaştığını açıkladım.', 4],
      ['Zayıf asidin kısmen iyonlaştığını açıkladım.', 3],
      ['pH karşılaştırmasını gerekçesiyle yaptım.', 3],
    ],
  },
  {
    outcome: 'KİM.11.2.9',
    context: '25 °C’de iki çözelti hazırlanıyor: 0,01 M HCl ve 0,1 M CH₃COOH (Ka = 1 · 10⁻⁵).',
    prompt: 'a) HCl çözeltisinin pH’sini bulunuz.\nb) CH₃COOH çözeltisinin [H₃O⁺] derişimini ve pH’sini bulunuz.\nc) İki hesaplama yolu arasındaki farkı açıklayınız.',
    answer: 'a) Tamamen iyonlaşır: [H₃O⁺] = 0,01 = 10⁻² M ⇒ pH = 2.\nb) [H₃O⁺] = √(Ka · C) = √(10⁻⁵ · 10⁻¹) = √10⁻⁶ = 10⁻³ M ⇒ pH = 3.\nc) Kuvvetli asitte [H₃O⁺] doğrudan asit derişimine eşittir. Zayıf asitte iyonlaşma kısmi olduğundan Ka ile denge hesabı yapılır.',
    rubric: [
      ['a) pH = 2 buldum.', 4],
      ['b) [H₃O⁺] = 10⁻³ M ve pH = 3 buldum.', 7],
      ['c) Farkı açıkladım.', 4],
    ],
  },
  {
    outcome: 'KİM.11.2.10',
    context: 'Mide ekşimesi yaşayan biri, içinde magnezyum hidroksit bulunan bir antiasit ilaç içiyor.',
    prompt: 'a) Nötralleşmeyi tanımlayınız.\nb) Mide asidi (HCl) ile Mg(OH)₂ arasındaki tepkimenin denklemini yazınız.\nc) Günlük hayattan başka bir nötralleşme örneği veriniz.',
    answer: 'a) Bir asit ile bir bazın tepkimeye girerek tuz ve su oluşturmasıdır; H₃O⁺ ile OH⁻ birleşerek su oluşur.\nb) 2HCl + Mg(OH)₂ → MgCl₂ + 2H₂O.\nc) Asidik toprağa kireç eklenmesi; arı sokmasında (asidik) karbonat sürülmesi; şampuandan sonra saç kreminin kullanılması vb.',
    rubric: [
      ['a) Nötralleşmeyi tanımladım.', 3],
      ['b) Denklemi denkleştirerek yazdım.', 4],
      ['c) Bir örnek verdim.', 3],
    ],
  },
  {
    outcome: 'KİM.11.2.11',
    context: 'Derişimi bilinmeyen 20 mL HCl çözeltisi, 0,1 M NaOH çözeltisi ile titre ediliyor. İndikatörün rengi 30 mL NaOH eklendiğinde değişiyor.',
    prompt: 'a) Titrasyonda dönüm noktasını ve indikatörün görevini açıklayınız.\nb) HCl çözeltisinin derişimini hesaplayınız.',
    answer: 'a) Dönüm (eşdeğerlik) noktası, asitteki H₃O⁺ iyonlarının tamamının eklenen OH⁻ ile tepkimeye girdiği noktadır. İndikatör, bu noktada rengini değiştirerek titrasyonun bittiğini gösterir.\nb) n(H₃O⁺) = n(OH⁻) ⇒ M · 20 = 0,1 · 30 ⇒ M = 0,15 M.',
    rubric: [
      ['a) Dönüm noktası ve indikatörü açıkladım.', 6],
      ['b) Mol eşitliğini kurdum.', 4],
      ['b) 0,15 M buldum.', 5],
    ],
  },
  {
    outcome: 'KİM.11.2.12',
    context: 'Bir aile banyodaki kireç lekeleri için ürün seçiyor. Raftaki ürünler: sirke (zayıf asit), çamaşır suyu (bazik, NaOCl içerir), tuz ruhu (kuvvetli asit, HCl).',
    prompt: 'Kireç lekesini (CaCO₃) temizlemek için en uygun ürünü gerekçesiyle seçiniz. Çamaşır suyu ile tuz ruhunun neden karıştırılmaması gerektiğini açıklayınız.',
    answer: 'Kireç bazik özellikte bir karbonattır; asitlerle tepkimeye girerek çözünür. Sirke hem kireci çözer hem de zayıf asit olduğu için yüzeye ve sağlığa daha az zarar verir; en uygun seçimdir (tuz ruhu da çözer ama tahriş edicidir).\nÇamaşır suyu ile tuz ruhu karışınca zehirli klor gazı açığa çıkar; solunum yollarına ciddi zarar verir.',
    rubric: [
      ['Uygun ürünü asit-baz ilişkisiyle seçtim.', 5],
      ['Güvenlik gerekçesini yazdım.', 2],
      ['Klor gazı tehlikesini açıkladım.', 3],
    ],
  },
  {
    outcome: 'KİM.11.2.13',
    context: 'AgCl suda az çözünen bir tuzdur. 25 °C’de doygun çözeltide [Ag⁺] = 1 · 10⁻⁵ M’dir.',
    prompt: 'a) AgCl’nin çözünme denge denklemini ve Kçç ifadesini yazınız.\nb) AgCl’nin Kçç değerini bulunuz.\nc) Doygun çözeltinin dibinde katı varken “çözünme durmuştur” demek doğru mudur?',
    answer: 'a) AgCl(k) ⇌ Ag⁺(suda) + Cl⁻(suda); Kçç = [Ag⁺][Cl⁻].\nb) [Cl⁻] = [Ag⁺] = 10⁻⁵ M ⇒ Kçç = 10⁻⁵ · 10⁻⁵ = 1 · 10⁻¹⁰.\nc) Doğru değildir: Katı çözünmeye, çözünmüş iyonlar da çökmeye devam eder; iki hız eşit olduğu için derişim sabit kalır (dinamik denge).',
    rubric: [
      ['a) Denklemi ve Kçç ifadesini yazdım.', 5],
      ['b) 1 · 10⁻¹⁰ buldum.', 5],
      ['c) Dinamik dengeyi açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.11.2.14',
    context: 'Az çözünen CaF₂ tuzunun çözünürlüğü üç durumda ölçülüyor: saf suda, içinde NaF çözünmüş suda ve daha sıcak suda.',
    prompt: 'a) Saf suya göre NaF çözeltisinde çözünürlüğün nasıl değişeceğini ortak iyon etkisiyle açıklayınız.\nb) Az çözünen tuzların çözünürlüğüne etki eden başka bir faktörü yazınız.',
    answer: 'a) NaF ortama F⁻ iyonu katar. CaF₂(k) ⇌ Ca²⁺ + 2F⁻ dengesi, artan F⁻’yi azaltmak için sola kayar; çözünürlük azalır (ortak iyon etkisi). Kçç değişmez.\nb) Sıcaklık (çoğu tuzda sıcaklık artınca çözünürlük artar); ortamın pH’si; farklı iyon (tuz) etkisi.',
    rubric: [
      ['a) Ortak iyon etkisiyle azalmayı açıkladım.', 6],
      ['b) Başka bir faktör yazdım.', 4],
    ],
  },
  // Sürdürülebilirlik
  {
    outcome: 'KİM.11.3.1',
    context: 'Bir belediye, sebze-meyve atıklarını bakterilerle oksijensiz ortamda parçalayarak hidrojen gazı elde etmeyi planlıyor.',
    prompt: 'a) Bu sürecin neden “yeşil” hidrojen üretimi sayılabileceğini açıklayınız.\nb) Hidrojen verimini etkileyebilecek bir değişken seçip bununla ilgili bir hipotez kurunuz.',
    answer: 'a) Hidrojen, fosil yakıt yerine çöpe gidecek evsel atıklardan elde edilir; atık miktarı azalır, sera gazı salınımı ve fosil kaynak kullanımı düşer.\nb) Değişken: sıcaklık, pH, atık türü, bekleme süresi. Örnek hipotez: “Fermantasyon ortamının sıcaklığı 35 °C’ye çıkarılırsa bakteriler daha etkin çalışır ve elde edilen hidrojen miktarı artar.”',
    rubric: [
      ['a) Yeşil sayılma nedenini açıkladım.', 6],
      ['b) Değişkeni ve test edilebilir hipotezi yazdım.', 9],
    ],
  },
  {
    outcome: 'KİM.11.3.2',
    context: 'Bir mağaza “nano gümüşlü, bakteri öldüren” çorap ve “nano kaplamalı, kir tutmayan” cam satıyor.',
    prompt: 'Nanoteknolojik ürünleri tanımlayınız. Bu ürünlerden birini satın almadan önce sorulması gereken iki eleştirel soru yazınız.',
    answer: 'Nanoteknolojik ürün: 1–100 nanometre boyutundaki taneciklerin farklı özelliklerinden yararlanılarak üretilen üründür (nano boyutta yüzey alanı büyür, özellikler değişir).\nEleştirel sorular: “Yıkandığında nano gümüş taneleri suya ve doğaya karışıp canlılara zarar verir mi?” “Bu iddiayı destekleyen bilimsel bir test ya da sertifika var mı?” “Ürün sağlığa zarar verebilir mi, ömrü ne kadar?”',
    rubric: [
      ['Nanoteknolojik ürünü tanımladım.', 4],
      ['Birinci eleştirel soruyu yazdım.', 3],
      ['İkinci eleştirel soruyu yazdım.', 3],
    ],
  },
  {
    outcome: 'KİM.11.3.3',
    context: 'Araştırmalar, plastik şişelerden ve sentetik giysilerin yıkanmasından suya mikroplastik karıştığını ve bunların deniz canlılarında biriktiğini gösteriyor.',
    prompt: 'Mikroplastik ve nanoplastiği tanımlayınız. İnsan sağlığına ulaşma yollarından birini açıklayınız ve azaltmak için iki öneri yazınız.',
    answer: 'Mikroplastik 5 mm’den küçük, nanoplastik ise nanometre boyutunda (yaklaşık 1 mikrometreden küçük) plastik parçacıklardır.\nYol: Denizdeki mikroplastikler balıklar ve midye gibi canlılarda birikir; besin zinciri yoluyla insana ulaşır (ayrıca içme suyu ve havayla).\nÖneriler: Tek kullanımlık plastiği azaltmak, cam/çelik şişe kullanmak, çamaşır makinelerine filtre takmak, plastik atıkları geri dönüşüme ayırmak.',
    rubric: [
      ['İki kavramı tanımladım.', 4],
      ['Bir ulaşma yolunu açıkladım.', 5],
      ['İki öneri yazdım.', 6],
    ],
  },
];
