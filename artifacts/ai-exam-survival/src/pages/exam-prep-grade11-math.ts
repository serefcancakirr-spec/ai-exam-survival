// Stage 33B-3: grade 11 Matematik open-ended "yazılı" questions, one per learning outcome (MAT.11.x.y). Written for the app.
// MAT.11.3.6 is the sample the teacher approved in the Stage 33B-3 plan.
import type { MaarifSeed } from './exam-prep-maarif';

export const MATH11_OPEN: MaarifSeed[] = [
  {
    outcome: 'MAT.11.1.1',
    context: 'Bir sınıftaki 6 öğrencinin haftalık çalışma süreleri (saat) ve deneme sınavı netleri:\nÖğrenci:  A   B   C   D   E   F\nSüre:     2   4   5   7   8   10\nNet:     30  42  45  60  62  75',
    prompt: 'a) Bu verileri bir serpme (saçılım) grafiğinde gösterdiğinizde noktaların nasıl bir eğilim izleyeceğini yazınız.\nb) İki değişken arasındaki ilişkinin yönünü ve gücünü yorumlayınız.\nc) Haftada 6 saat çalışan bir öğrencinin netini tahmin ediniz.',
    answer: 'a) Noktalar soldan sağa yükselen, bir doğruya yakın bir eğilim gösterir.\nb) Pozitif (doğru yönlü) ve güçlü bir ilişki vardır: çalışma süresi arttıkça net de artma eğilimindedir.\nc) 5 saat ≈ 45, 7 saat ≈ 60 arasında olduğundan yaklaşık 52–53 net tahmin edilir.',
    rubric: [
      ['a) Artan doğrusal eğilimi yazdım.', 4],
      ['b) İlişkinin pozitif ve güçlü olduğunu yorumladım.', 5],
      ['c) Uygun bir tahmin yaptım.', 6],
    ],
  },
  {
    outcome: 'MAT.11.1.2',
    context: 'Bir gazete şu haberi yapıyor: “Bir ilçede dondurma satışı arttıkça boğulma vakaları da artıyor. Dondurma boğulmaya yol açıyor olabilir!”',
    prompt: 'Bu yorumu tartışınız. İki değişkenin birlikte artmasının olası nedenini açıklayınız.',
    answer: 'İki değişken arasında ilişki (korelasyon) olması neden-sonuç ilişkisi olduğunu göstermez. Her ikisini de etkileyen üçüncü bir değişken vardır: hava sıcaklığı. Yazın hava ısındıkça hem dondurma satışı hem denize girenlerin sayısı, dolayısıyla boğulma vakaları artar.',
    rubric: [
      ['İlişkinin neden-sonuç olmadığını belirttim.', 5],
      ['Üçüncü değişkeni (sıcaklık) açıkladım.', 5],
    ],
  },
  {
    outcome: 'MAT.11.2.1',
    context: 'ABCD dörtgeninde m(Â) = 80°, m(B̂) = 110°, m(Ĉ) = 75°’tir. [AC] köşegeni dörtgeni iki üçgene ayırır.',
    prompt: 'a) Dörtgenin iç açıları toplamının neden 360° olduğunu üçgenlerden yararlanarak açıklayınız.\nb) m(D̂) değerini bulunuz.',
    answer: 'a) Bir köşegen dörtgeni iki üçgene ayırır; her üçgenin iç açıları toplamı 180° olduğundan dörtgeninki 2 · 180° = 360°’dir.\nb) m(D̂) = 360° − (80° + 110° + 75°) = 95°.',
    rubric: [
      ['a) İki üçgenle 360°’yi açıkladım.', 5],
      ['b) 95° buldum.', 5],
    ],
  },
  {
    outcome: 'MAT.11.2.2',
    context: 'Kare, dikdörtgen, eşkenar dörtgen ve paralelkenar özel dörtgenlerdir.',
    prompt: 'a) Köşegenleri birbirine dik olan özel dörtgenleri yazınız.\nb) Köşegenlerinin uzunlukları eşit olan özel dörtgenleri yazınız.\nc) “Her kare bir eşkenar dörtgendir ama her eşkenar dörtgen bir kare değildir.” ifadesini açıklayınız.',
    answer: 'a) Kare ve eşkenar dörtgen.\nb) Kare ve dikdörtgen.\nc) Kare, eşkenar dörtgenin bütün özelliklerini taşır (dört kenarı eşit). Eşkenar dörtgenin açıları 90° olmak zorunda değildir; açıları dik olmadığında kare olmaz.',
    rubric: [
      ['a) Kare ve eşkenar dörtgen', 4],
      ['b) Kare ve dikdörtgen', 4],
      ['c) İfadeyi açıları kullanarak açıkladım.', 7],
    ],
  },
  {
    outcome: 'MAT.11.2.3',
    context: 'Bir öğrenci defterine iki çokgen çiziyor: Birinci çokgenin bütün iç açıları 180°’den küçük. İkinci çokgen bir “ok başı” biçiminde ve bir iç açısı 180°’den büyük.',
    prompt: 'Bu çokgenleri dışbükey ve içbükey olarak sınıflandırınız. İki türü ayırt etmek için kullanılabilecek iki ölçütü yazınız.',
    answer: 'Birinci çokgen dışbükey, ikinci (ok başı) içbükeydir.\nÖlçütler: Dışbükey çokgende bütün iç açılar 180°’den küçüktür; içbükeyde en az bir iç açı 180°’den büyüktür. Dışbükey çokgende iki iç noktayı birleştiren her doğru parçası çokgenin içinde kalır; içbükeyde dışarı taşan doğru parçası vardır (köşegenlerden biri dışarıda kalır).',
    rubric: [
      ['İki çokgeni doğru sınıflandırdım.', 4],
      ['Birinci ölçütü yazdım.', 3],
      ['İkinci ölçütü yazdım.', 3],
    ],
  },
  {
    outcome: 'MAT.11.2.4',
    context: 'Bir düzgün sekizgen biçimindeki parkın çevresine bank yerleştirilecek.',
    prompt: 'a) Düzgün sekizgenin bir iç açısını bulunuz.\nb) Köşegen sayısını bulunuz.\nc) Kaç simetri ekseni olduğunu yazınız.',
    answer: 'a) İç açılar toplamı (8 − 2) · 180° = 1080° ⇒ bir iç açı 1080°/8 = 135°.\nb) n(n − 3)/2 = 8 · 5/2 = 20 köşegen.\nc) Düzgün n-genin n simetri ekseni vardır ⇒ 8.',
    rubric: [
      ['a) 135° buldum.', 5],
      ['b) 20 köşegen buldum.', 5],
      ['c) 8 simetri ekseni yazdım.', 5],
    ],
  },
  {
    outcome: 'MAT.11.2.5',
    context: 'Kenar uzunluğu 4 m olan düzgün altıgen biçiminde bir havuz yapılacak. Havuzun tabanı karo ile kaplanacaktır (√3 ≈ 1,7).',
    prompt: 'a) Düzgün altıgenin alanını, onu altı eşkenar üçgene ayırarak bulunuz.\nb) 1 m² karo 250 TL ise taban kaplama maliyetini yaklaşık olarak hesaplayınız.',
    answer: 'a) Bir eşkenar üçgenin alanı (4²√3)/4 = 4√3 m² ⇒ altıgen 6 · 4√3 = 24√3 ≈ 40,8 m².\nb) 40,8 · 250 ≈ 10 200 TL.',
    rubric: [
      ['a) Altıgeni altı eşkenar üçgene ayırdım.', 4],
      ['a) Alanı 24√3 m² buldum.', 6],
      ['b) Maliyeti hesapladım.', 5],
    ],
  },
  {
    outcome: 'MAT.11.3.1',
    context: 'Bir dönme dolabın bir kabininin yerden yüksekliği h(t) = 20 + 15 sin(t) metredir (t radyan cinsinden açıdır).',
    prompt: 'a) Kabinin en büyük ve en küçük yüksekliğini bulunuz.\nb) sin fonksiyonunun periyodunu ve bu durumda ne anlama geldiğini yazınız.\nc) h(π/2) değerini hesaplayınız.',
    answer: 'a) −1 ≤ sin t ≤ 1 ⇒ en küçük 20 − 15 = 5 m, en büyük 20 + 15 = 35 m.\nb) Periyot 2π’dir: dolap bir tam tur attığında kabin aynı yüksekliğe geri döner.\nc) sin(π/2) = 1 ⇒ h = 35 m.',
    rubric: [
      ['a) En büyük ve en küçük değeri buldum.', 6],
      ['b) Periyodu ve anlamını yazdım.', 5],
      ['c) 35 m buldum.', 4],
    ],
  },
  {
    outcome: 'MAT.11.3.2',
    context: 'Bir sarkacın denge konumundan uzaklığı x(t) = 10 cos(t) cm ile modelleniyor (0 ≤ t ≤ 2π).',
    prompt: 'a) Sarkacın denge konumunda olduğu (x = 0) t değerlerini bulunuz.\nb) Sarkacın 5 cm uzaklıkta olduğu t değerlerini bulunuz.',
    answer: 'a) cos t = 0 ⇒ t = π/2 ve t = 3π/2.\nb) cos t = 1/2 ⇒ t = π/3 ve t = 5π/3.',
    rubric: [
      ['a) İki değeri buldum.', 5],
      ['b) Denklemi cos t = 1/2 olarak kurdum.', 4],
      ['b) π/3 ve 5π/3 değerlerini buldum.', 6],
    ],
  },
  {
    outcome: 'MAT.11.3.3',
    context: 'f(x) = 2ˣ ve g(x) = (1/2)ˣ fonksiyonları veriliyor.',
    prompt: 'a) Her iki fonksiyonun artan mı azalan mı olduğunu yazınız.\nb) Grafiklerin y eksenini kestiği noktayı ve yatay asimptotunu yazınız.\nc) h(x) = 2ˣ⁻¹ + 3 fonksiyonunun grafiğinin f’den nasıl elde edildiğini açıklayınız.',
    answer: 'a) f artandır (taban 2 > 1), g azalandır (0 < 1/2 < 1).\nb) İkisi de (0, 1) noktasından geçer; yatay asimptot y = 0 (x ekseni).\nc) 1 birim sağa ve 3 birim yukarı ötelenir; asimptotu y = 3 olur.',
    rubric: [
      ['a) Artan ve azalanı doğru yazdım.', 4],
      ['b) Kesim noktası ve asimptotu yazdım.', 5],
      ['c) Ötelemeleri doğru açıkladım.', 6],
    ],
  },
  {
    outcome: 'MAT.11.3.4',
    context: 'f(x) = 3ˣ fonksiyonu veriliyor.',
    prompt: 'a) f’nin tersini bulunuz.\nb) f ve f⁻¹ grafiklerinin hangi doğruya göre simetrik olduğunu yazınız.\nc) f(2) = 9 bilgisini kullanarak f⁻¹(9) değerini bulunuz.',
    answer: 'a) y = 3ˣ ⇒ x = log₃ y ⇒ f⁻¹(x) = log₃ x.\nb) y = x doğrusuna göre simetriktir.\nc) f(2) = 9 ⇒ f⁻¹(9) = 2 (log₃ 9 = 2).',
    rubric: [
      ['a) Ters fonksiyonu log₃ x olarak yazdım.', 4],
      ['b) y = x doğrusunu yazdım.', 3],
      ['c) f⁻¹(9) = 2 buldum.', 3],
    ],
  },
  {
    outcome: 'MAT.11.3.5',
    context: 'f(x) = log₂ x ve g(x) = log₂(x − 3) + 1 fonksiyonları veriliyor.',
    prompt: 'a) g’nin tanım kümesini bulunuz.\nb) g’nin düşey asimptotunu ve x eksenini kestiği noktayı bulunuz.\nc) f’nin artan mı azalan mı olduğunu gerekçesiyle yazınız.',
    answer: 'a) x − 3 > 0 ⇒ (3, ∞).\nb) Düşey asimptot x = 3. log₂(x − 3) = −1 ⇒ x − 3 = 1/2 ⇒ x = 3,5 ⇒ (3,5; 0).\nc) Taban 2 > 1 olduğundan artandır.',
    rubric: [
      ['a) Tanım kümesini buldum.', 4],
      ['b) Asimptotu ve kesim noktasını buldum.', 7],
      ['c) Artan olduğunu gerekçesiyle yazdım.', 4],
    ],
  },
  {
    outcome: 'MAT.11.3.6',
    context: 'Bir bakteri kültüründe bakteri sayısı her saat 2 katına çıkıyor. Başlangıçta 500 bakteri var (log 2 ≈ 0,30).',
    prompt: 'a) t saat sonraki bakteri sayısını veren fonksiyonu yazınız.\nb) Kaç saat sonra bakteri sayısı 32 000 olur?\nc) Bakteri sayısının 10 000’i ilk kez geçtiği saati logaritma kullanarak bulunuz.',
    answer: 'a) N(t) = 500 · 2ᵗ.\nb) 500 · 2ᵗ = 32 000 ⇒ 2ᵗ = 64 ⇒ t = 6 saat.\nc) 500 · 2ᵗ > 10 000 ⇒ 2ᵗ > 20 ⇒ t > log 20 / log 2 ≈ 1,30 / 0,30 ≈ 4,3 ⇒ 5. saatte (tam saat olarak) 10 000’i geçer.',
    rubric: [
      ['a) N(t) = 500 · 2ᵗ yazdım.', 4],
      ['b) 6 saat buldum.', 5],
      ['c) Logaritmayla 5. saati buldum.', 6],
    ],
  },
  {
    outcome: 'MAT.11.3.7',
    context: 'Bir mağazada bir ürüne önce %20 indirim yapılıyor: f(x) = 0,8x. Ardından 50 TL’lik kupon uygulanıyor: g(x) = x − 50.',
    prompt: 'a) (g ∘ f)(x) ve (f ∘ g)(x) fonksiyonlarını yazınız.\nb) 500 TL’lik ürün için iki sıralamada ödenecek tutarı bulunuz.\nc) Müşteri için hangi sıralama daha avantajlıdır? Bileşke işleminin değişme özelliği hakkında ne söylenebilir?',
    answer: 'a) (g ∘ f)(x) = 0,8x − 50; (f ∘ g)(x) = 0,8(x − 50) = 0,8x − 40.\nb) g ∘ f: 400 − 50 = 350 TL; f ∘ g: 0,8 · 450 = 360 TL.\nc) Önce indirim sonra kupon (g ∘ f) daha avantajlıdır. Bileşke işleminin genel olarak değişme özelliği yoktur: g ∘ f ≠ f ∘ g.',
    rubric: [
      ['a) İki bileşkeyi doğru yazdım.', 5],
      ['b) 350 ve 360 TL buldum.', 5],
      ['c) Avantajlı sıralamayı ve değişme özelliğini açıkladım.', 5],
    ],
  },
  {
    outcome: 'MAT.11.3.8',
    context: 'Bir firmanın x ürün için geliri G(x) = 40x TL, maliyeti M(x) = 15x + 2000 TL’dir.',
    prompt: 'a) Kâr fonksiyonunu K = G − M olarak yazınız.\nb) Firmanın zarar etmemesi için en az kaç ürün satması gerektiğini bulunuz.\nc) Birim başına maliyet fonksiyonunu (M/x) yazıp x = 100 için yorumlayınız.',
    answer: 'a) K(x) = 40x − (15x + 2000) = 25x − 2000.\nb) K(x) ≥ 0 ⇒ 25x ≥ 2000 ⇒ x ≥ 80 ürün.\nc) (M/x)(x) = 15 + 2000/x, x ≠ 0. x = 100 için 15 + 20 = 35 TL: 100 ürün üretildiğinde bir ürünün maliyeti 35 TL’dir.',
    rubric: [
      ['a) Kâr fonksiyonunu yazdım.', 4],
      ['b) 80 ürün buldum.', 5],
      ['c) Bölüm fonksiyonunu yazıp yorumladım.', 6],
    ],
  },
];
