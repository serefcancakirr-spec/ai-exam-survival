// Stage 33B-2: grade 10 Matematik open-ended "yazılı" questions, one per learning outcome (MAT.10.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const MATH10_OPEN: MaarifSeed[] = [
  {
    outcome: 'MAT.10.1.1',
    context: 'Bir merdiven duvara yaslanmıştır. Merdivenin boyu 5 m, merdivenin alt ucunun duvara uzaklığı 3 m’dir. Merdivenin yerle yaptığı açı α’dır.',
    prompt: 'a) Merdivenin duvara değdiği noktanın yerden yüksekliğini bulunuz.\nb) sin α, cos α ve tan α değerlerini yazınız.\nc) sin²α + cos²α değerini hesaplayarak bu özdeşliğin sağlandığını gösteriniz.',
    answer: 'a) Pisagor: 5² = 3² + h² ⇒ h = 4 m.\nb) sin α = 4/5, cos α = 3/5, tan α = 4/3.\nc) (4/5)² + (3/5)² = 16/25 + 9/25 = 25/25 = 1.',
    rubric: [
      ['a) Yüksekliği 4 m buldum.', 4],
      ['b) Üç oranı doğru yazdım.', 6],
      ['c) Özdeşliğin 1’e eşit olduğunu gösterdim.', 5],
    ],
  },
  {
    outcome: 'MAT.10.1.2',
    context: 'ABC üçgeninde [AD], A açısının açıortayıdır ve D noktası [BC] üzerindedir. |AB| = 6 cm, |AC| = 9 cm, |BC| = 10 cm’dir.',
    prompt: 'a) |BD| ve |DC| uzunluklarını bulunuz.\nb) Kullandığınız özelliği bir cümleyle açıklayınız.',
    answer: 'a) İç açıortay teoremi: |BD| / |DC| = |AB| / |AC| = 6/9 = 2/3. |BD| + |DC| = 10 ⇒ |BD| = 4 cm, |DC| = 6 cm.\nb) İç açıortay, karşı kenarı açıyı oluşturan kenarların uzunlukları oranında böler.',
    rubric: [
      ['Oranı 2/3 olarak kurdum.', 4],
      ['|BD| = 4 ve |DC| = 6 buldum.', 4],
      ['Açıortay özelliğini açıkladım.', 2],
    ],
  },
  {
    outcome: 'MAT.10.1.3',
    context: 'Bir mimar, tabanı 8 m ve bu tabana ait yüksekliği 5 m olan üçgen biçiminde bir cam cephe tasarlıyor. Daha sonra tabanı aynı bırakıp yüksekliği 2 katına çıkarmayı, başka bir tasarımda ise tabanı yarıya indirip yüksekliği 3 katına çıkarmayı düşünüyor.',
    prompt: 'a) İlk cephenin alanını bulunuz.\nb) İki yeni tasarımda alanın ilk alana göre kaç katına çıktığını bulunuz.\nc) Taban ve yükseklik değişimi ile alan değişimi arasındaki ilişkiyi genel bir kural olarak yazınız.',
    answer: 'a) A = (8 · 5) / 2 = 20 m².\nb) Yükseklik 2 katı: (8 · 10)/2 = 40 m² ⇒ 2 katı. Taban yarısı, yükseklik 3 katı: (4 · 15)/2 = 30 m² ⇒ 3/2 = 1,5 katı.\nc) Alan, taban ile yüksekliğin çarpımıyla doğru orantılıdır: taban a katına, yükseklik b katına çıkarsa alan a · b katına çıkar.',
    rubric: [
      ['a) 20 m² buldum.', 3],
      ['b) 2 katı ve 1,5 katı buldum.', 6],
      ['c) a · b kuralını yazdım.', 6],
    ],
  },
  {
    outcome: 'MAT.10.1.4',
    context: 'Bir arazinin iki kenarı 6 m ve 10 m’dir; bu kenarlar arasındaki açı 120°’dir (cos 120° = −1/2).',
    prompt: 'a) Arazinin üçüncü kenarının uzunluğunu kosinüs teoremiyle bulunuz.\nb) Açı 90° olsaydı kosinüs teoreminin hangi teoreme dönüştüğünü gösteriniz.',
    answer: 'a) a² = 6² + 10² − 2 · 6 · 10 · cos 120° = 36 + 100 + 60 = 196 ⇒ a = 14 m.\nb) cos 90° = 0 olduğundan a² = b² + c² olur; bu Pisagor teoremidir.',
    rubric: [
      ['Kosinüs teoremini doğru kurdum.', 4],
      ['a = 14 m buldum.', 4],
      ['b) Pisagor teoremine dönüştüğünü gösterdim.', 7],
    ],
  },
  {
    outcome: 'MAT.10.2.1',
    context: 'Bir okulda 200 öğrenciye “Kahvaltı yapıyor musunuz?” ve “İlk derste dikkatinizi toplayabiliyor musunuz?” soruları soruluyor.\n\n                 Dikkat var   Dikkat yok   Toplam\nKahvaltı evet        90           30         120\nKahvaltı hayır       30           50          80\nToplam              120           80         200',
    prompt: 'a) Kahvaltı yapanların ve yapmayanların yüzde kaçının dikkatini toplayabildiğini bulunuz.\nb) Bu iki değişken arasında bir ilişki olup olmadığına karar veriniz ve gerekçenizi yazınız.',
    answer: 'a) Kahvaltı yapanlar: 90/120 = %75. Yapmayanlar: 30/80 = %37,5.\nb) Oranlar belirgin biçimde farklı olduğu için kahvaltı yapma ile ilk derste dikkat arasında ilişki vardır (kahvaltı yapanlarda dikkat oranı daha yüksektir). Bu bir ilişkidir, tek başına neden-sonuç kanıtı değildir.',
    rubric: [
      ['İki yüzdeyi doğru hesapladım.', 6],
      ['İlişki olduğuna oranlarla karar verdim.', 6],
      ['İlişkinin neden-sonuç anlamına gelmediğini belirttim.', 3],
    ],
  },
  {
    outcome: 'MAT.10.2.2',
    context: 'Bir haber sitesi şu başlığı atıyor: “Araştırma kanıtladı: Akıllı saat takanlar daha sağlıklı!” Haberde 50 kişiye anket yapıldığı, akıllı saat takanların %70’inin, takmayanların %50’sinin düzenli spor yaptığı yazıyor.',
    prompt: 'Bu haberdeki yorumu iki yönden eleştiriniz. Daha güvenilir bir sonuç için araştırmada neyin değiştirilmesi gerektiğini yazınız.',
    answer: 'Eleştiriler: Örneklem küçüktür (50 kişi). İlişki neden-sonuç olarak sunulmuştur; zaten spor yapanlar akıllı saat almayı daha çok tercih ediyor olabilir. “Sağlıklı” ölçülmemiş, yalnızca spor yapma sorulmuştur.\nÖneri: Daha büyük ve rastgele seçilmiş bir örneklem, sağlığın ölçülebilir göstergeleri ve başka etkenlerin de dikkate alınması.',
    rubric: [
      ['Birinci eleştiriyi yazdım.', 3],
      ['İkinci eleştiriyi yazdım.', 3],
      ['Uygun bir iyileştirme önerdim.', 4],
    ],
  },
  {
    outcome: 'MAT.10.3.1',
    context: 'Bir bahçıvan 360 fideyi eşit sayıda sıralara dikmek istiyor.',
    prompt: 'a) 360 sayısını asal çarpanlarına ayırınız.\nb) 360’ın kaç tane pozitif böleni olduğunu bulunuz.\nc) Her sırada en az 10, en fazla 30 fide olacaksa bahçıvanın kaç farklı dikim seçeneği vardır? Seçenekleri yazınız.',
    answer: 'a) 360 = 2³ · 3² · 5.\nb) (3 + 1)(2 + 1)(1 + 1) = 24 pozitif bölen.\nc) 10 ile 30 arasındaki bölenler: 10, 12, 15, 18, 20, 24, 30 ⇒ 7 seçenek.',
    rubric: [
      ['a) Asal çarpanlara doğru ayırdım.', 4],
      ['b) 24 böleni buldum.', 5],
      ['c) 7 seçeneği yazdım.', 6],
    ],
  },
  {
    outcome: 'MAT.10.3.2',
    context: 'Bir otobüs durağından A hattı 12 dakikada bir, B hattı 18 dakikada bir kalkıyor. İki otobüs saat 08.00’de birlikte kalkmıştır. Ayrıca 48 kalem ve 72 silgi, hiç artmayacak biçimde en çok sayıda öğrenciye eşit olarak dağıtılacaktır.',
    prompt: 'a) İki otobüs ilk kez saat kaçta yeniden birlikte kalkar?\nb) Kalem ve silgiler en çok kaç öğrenciye dağıtılabilir? Her öğrenci kaçar kalem ve silgi alır?\nc) Hangi soruda EBOB, hangisinde EKOK kullandığınızı ve nedenini açıklayınız.',
    answer: 'a) EKOK(12, 18) = 36 ⇒ 08.36.\nb) EBOB(48, 72) = 24 öğrenci; her biri 2 kalem, 3 silgi alır.\nc) Birlikte tekrar olma (ortak kat) için EKOK; eşit ve artansız en büyük paylaştırma (ortak bölen) için EBOB kullanılır.',
    rubric: [
      ['a) 08.36 buldum.', 5],
      ['b) 24 öğrenci, 2 kalem ve 3 silgi buldum.', 5],
      ['c) EBOB/EKOK seçimini açıkladım.', 5],
    ],
  },
  {
    outcome: 'MAT.10.3.3',
    context: 'Bir saat bugün 14.00’ü gösteriyor. Bir sayı 7’ye bölündüğünde 3 kalanını, 5’e bölündüğünde 2 kalanını veriyor.',
    prompt: 'a) 100 saat sonra saat kaçı gösterir? Kalan kullanarak açıklayınız.\nb) Bu koşulları sağlayan en küçük pozitif sayıyı bulunuz.',
    answer: 'a) 100 = 24 · 4 + 4 ⇒ 4 saat ileri ⇒ 18.00.\nb) 7’ye bölümünden kalanı 3 olanlar: 3, 10, 17, 24 … Bunlardan 5’e bölümünden kalanı 2 olan en küçük sayı 17’dir.',
    rubric: [
      ['a) 100’ün 24’e bölümünden kalanı 4 buldum.', 3],
      ['a) Saati 18.00 buldum.', 2],
      ['b) 17 sayısını gerekçesiyle buldum.', 5],
    ],
  },
  {
    outcome: 'MAT.10.4.1',
    context: 'Aşağıdaki ilişkiler veriliyor:\nI. Her öğrenciyi okul numarasına eşleyen ilişki\nII. Her gerçek sayıyı karesine eşleyen ilişki\nIII. Her pozitif sayıyı karekökü ±√x olan iki sayıya eşleyen ilişki\nAyrıca f(x) = 2x − 4 fonksiyonu veriliyor.',
    prompt: 'a) I, II ve III’ün fonksiyon olup olmadığını gerekçesiyle yazınız.\nb) f fonksiyonunun artan mı azalan mı olduğunu, x eksenini kestiği noktayı ve f(x) > 0 olduğu aralığı yazınız.',
    answer: 'a) I fonksiyondur (her öğrencinin tek numarası var). II fonksiyondur (her sayının tek karesi var). III fonksiyon değildir (bir elemana iki değer eşleniyor).\nb) Eğim 2 > 0 olduğundan artandır; 2x − 4 = 0 ⇒ x = 2, kesim noktası (2, 0); f(x) > 0 ⇔ x > 2.',
    rubric: [
      ['a) Üç ilişkiyi gerekçesiyle doğru sınıflandırdım.', 6],
      ['b) Artan olduğunu yazdım.', 3],
      ['b) (2, 0) noktasını ve x > 2 aralığını buldum.', 6],
    ],
  },
  {
    outcome: 'MAT.10.4.2',
    context: 'f(x) = x² referans fonksiyonu veriliyor. g(x) = −2(x − 3)² + 8 fonksiyonu f’den türetilmiştir.',
    prompt: 'a) g’nin grafiğinin f’nin grafiğinden hangi dönüşümlerle elde edildiğini yazınız.\nb) g’nin tepe noktasını, kolların yönünü ve en büyük değerini yazınız.',
    answer: 'a) 3 birim sağa öteleme, dikey olarak 2 kat uzama ve x eksenine göre yansıma (−2), 8 birim yukarı öteleme.\nb) Tepe noktası (3, 8); a = −2 < 0 olduğundan kollar aşağı; en büyük değer 8 (x = 3’te).',
    rubric: [
      ['a) Ötelemeleri doğru yazdım.', 4],
      ['a) Yansıma ve uzamayı yazdım.', 3],
      ['b) Tepe noktası ve kolların yönü doğru.', 5],
      ['b) En büyük değer 8.', 3],
    ],
  },
  {
    outcome: 'MAT.10.4.3',
    context: 'f(x) = √x referans fonksiyonu ve g(x) = √(x + 4) − 1 fonksiyonu veriliyor.',
    prompt: 'a) g’nin tanım kümesini ve görüntü kümesini bulunuz.\nb) g’nin grafiğinin başlangıç noktasını ve x eksenini kestiği noktayı bulunuz.',
    answer: 'a) x + 4 ≥ 0 ⇒ tanım kümesi [−4, ∞). √ ≥ 0 olduğundan görüntü kümesi [−1, ∞).\nb) Başlangıç noktası (−4, −1). √(x + 4) = 1 ⇒ x = −3 ⇒ (−3, 0).',
    rubric: [
      ['a) Tanım kümesini buldum.', 3],
      ['a) Görüntü kümesini buldum.', 3],
      ['b) Başlangıç noktasını ve (−3, 0) noktasını buldum.', 4],
    ],
  },
  {
    outcome: 'MAT.10.4.4',
    context: 'f(x) = 1/x referans fonksiyonu ve g(x) = 2/(x − 1) + 3 fonksiyonu veriliyor.',
    prompt: 'a) g’nin düşey ve yatay asimptotlarını yazınız.\nb) g’nin tanım ve görüntü kümelerini yazınız.\nc) g(3) değerini bulunuz.',
    answer: 'a) Düşey asimptot x = 1, yatay asimptot y = 3.\nb) Tanım kümesi ℝ − {1}, görüntü kümesi ℝ − {3}.\nc) g(3) = 2/2 + 3 = 4.',
    rubric: [
      ['a) İki asimptotu doğru yazdım.', 6],
      ['b) Tanım ve görüntü kümelerini yazdım.', 6],
      ['c) g(3) = 4 buldum.', 3],
    ],
  },
  {
    outcome: 'MAT.10.4.5',
    context: 'Bir taksi ücreti f(x) = 15x + 40 TL ile hesaplanıyor (x: gidilen kilometre).',
    prompt: 'a) f’nin ters fonksiyonunu bulunuz ve ne anlama geldiğini yazınız.\nb) 160 TL ödeyen bir yolcunun kaç km yol gittiğini ters fonksiyonla bulunuz.\nc) h(x) = x² fonksiyonunun ters fonksiyonunun olabilmesi için tanım kümesinin nasıl sınırlanması gerektiğini açıklayınız.',
    answer: 'a) y = 15x + 40 ⇒ x = (y − 40)/15 ⇒ f⁻¹(x) = (x − 40)/15. Ödenen ücretten gidilen yolu verir.\nb) f⁻¹(160) = 120/15 = 8 km.\nc) x² bire bir değildir (2 ve −2 aynı değeri verir); tanım kümesi [0, ∞) alınırsa bire bir ve örten olur, tersi √x olur.',
    rubric: [
      ['a) Ters fonksiyonu ve anlamını yazdım.', 5],
      ['b) 8 km buldum.', 4],
      ['c) Tanım kümesini [0, ∞) olarak sınırladım ve nedenini yazdım.', 6],
    ],
  },
  {
    outcome: 'MAT.10.4.6',
    context: 'Bir topun yerden yüksekliği h(t) = −5t² + 20t metredir (t: saniye).',
    prompt: 'a) Topun kaçıncı saniyede yere düştüğünü bulunuz.\nb) Topun yüksekliğinin 15 m’den fazla olduğu zaman aralığını bulunuz.',
    answer: 'a) −5t² + 20t = 0 ⇒ −5t(t − 4) = 0 ⇒ t = 4 s.\nb) −5t² + 20t > 15 ⇒ t² − 4t + 3 < 0 ⇒ (t − 1)(t − 3) < 0 ⇒ 1 < t < 3.',
    rubric: [
      ['a) Denklemi kurup t = 4 buldum.', 5],
      ['b) Eşitsizliği doğru kurdum.', 4],
      ['b) 1 < t < 3 aralığını buldum.', 6],
    ],
  },
  {
    outcome: 'MAT.10.5.1',
    context: 'Bir okul kulübünde 6 kız ve 4 erkek öğrenci vardır. Kulüp, bir yarışma için 3 kişilik ekip oluşturacak; ayrıca bir başkan ve bir yardımcı seçilecektir.',
    prompt: 'a) Başkan ve yardımcı kaç farklı şekilde seçilebilir?\nb) Ekipte en az 1 erkek olacak şekilde kaç farklı 3 kişilik ekip kurulabilir?\nc) a ve b’de sıranın önemli olup olmadığını açıklayınız.',
    answer: 'a) 10 · 9 = 90.\nb) Tümü: C(10, 3) = 120; hiç erkek yok: C(6, 3) = 20 ⇒ 120 − 20 = 100.\nc) a’da görevler farklı olduğu için sıra önemlidir (permütasyon); b’de ekip üyeleri eşit olduğundan sıra önemsizdir (kombinasyon).',
    rubric: [
      ['a) 90 buldum.', 4],
      ['b) 100 buldum.', 6],
      ['c) Sıranın önemini açıkladım.', 5],
    ],
  },
  {
    outcome: 'MAT.10.5.2',
    context: 'Bir öğrenci, girilen bir x sayısı için f(x) = 3x² − 2 değerini hesaplayan bir algoritma yazmak istiyor.',
    prompt: 'a) Bu algoritmanın adımlarını sırayla yazınız.\nb) x = −2 için algoritmanın her adımda ürettiği değeri yazınız.',
    answer: 'a) 1. Başla. 2. x’i al. 3. k ← x · x. 4. y ← 3 · k. 5. y ← y − 2. 6. y’yi yazdır. 7. Bitir.\nb) x = −2 ⇒ k = 4 ⇒ y = 12 ⇒ y = 10 ⇒ çıktı 10.',
    rubric: [
      ['a) Giriş ve çıkış adımlarını yazdım.', 3],
      ['a) İşlem adımlarını doğru sırayla yazdım.', 4],
      ['b) Ara değerleri ve sonucu (10) buldum.', 3],
    ],
  },
  {
    outcome: 'MAT.10.6.1',
    context: 'Bir haritada okul A(1, 2) noktasında, kütüphane B(7, 10) noktasındadır (birimler kilometredir).',
    prompt: 'a) Okul ile kütüphane arasındaki kuş uçuşu uzaklığı bulunuz.\nb) [AB] doğru parçasını A’dan başlayarak 1 : 3 oranında bölen noktanın koordinatlarını bulunuz.',
    answer: 'a) |AB| = √((7 − 1)² + (10 − 2)²) = √(36 + 64) = 10 km.\nb) |AP| : |PB| = 1 : 3 ⇒ P = A + (1/4)(B − A) = (1 + 6/4, 2 + 8/4) = (2,5; 4).',
    rubric: [
      ['a) Uzaklık formülünü kurdum.', 3],
      ['a) 10 km buldum.', 3],
      ['b) Bölen noktayı (2,5; 4) buldum.', 9],
    ],
  },
  {
    outcome: 'MAT.10.6.2',
    context: 'A(0, 3) ve B(4, 11) noktalarından geçen d doğrusu veriliyor.',
    prompt: 'a) d doğrusunun eğimini ve denklemini bulunuz.\nb) (2, 1) noktasından geçen ve d’ye paralel olan doğrunun denklemini yazınız.\nc) d’ye dik olan bir doğrunun eğimini yazınız.',
    answer: 'a) m = (11 − 3)/(4 − 0) = 2; y = 2x + 3.\nb) Paralel ⇒ m = 2: y − 1 = 2(x − 2) ⇒ y = 2x − 3.\nc) m₁ · m₂ = −1 ⇒ m₂ = −1/2.',
    rubric: [
      ['a) Eğim ve denklem doğru.', 6],
      ['b) Paralel doğrunun denklemi doğru.', 5],
      ['c) Dik doğrunun eğimi −1/2.', 4],
    ],
  },
  {
    outcome: 'MAT.10.7.1',
    context: 'Bir sınıfta 30 öğrenci vardır. 18 öğrenci futbol, 12 öğrenci basketbol oynuyor; 6 öğrenci ikisini de oynuyor.',
    prompt: 'a) Rastgele seçilen bir öğrencinin basketbol oynadığı biliniyorsa futbol da oynama olasılığını bulunuz.\nb) Futbol oynadığı biliniyorsa basketbol da oynama olasılığını bulunuz.\nc) İki sonucun neden farklı olduğunu açıklayınız.',
    answer: 'a) P(F | B) = 6/12 = 1/2.\nb) P(B | F) = 6/18 = 1/3.\nc) Koşullu olasılıkta örnek uzay, bilinen olayın elemanlarına daralır; a’da 12, b’de 18 öğrenci arasından seçim yapılır.',
    rubric: [
      ['a) 1/2 buldum.', 5],
      ['b) 1/3 buldum.', 5],
      ['c) Örnek uzayın daraldığını açıkladım.', 5],
    ],
  },
  {
    outcome: 'MAT.10.7.2',
    context: 'Bir hava durumu kaydına göre son 100 günün 40’ında yağmur yağmıştır. Yağmurlu günlerin 30’unda, yağmursuz günlerin 12’sinde sabah sis vardır.',
    prompt: 'a) Bir sabah sis olduğu biliniyorsa o gün yağmur yağma olasılığını tahmin ediniz.\nb) Sis olmayan bir sabah yağmur olasılığını tahmin ediniz.\nc) Sisin yağmur tahminini nasıl etkilediğini yorumlayınız.',
    answer: 'a) Sisli gün: 30 + 12 = 42 ⇒ P(Y | S) = 30/42 = 5/7 ≈ 0,71.\nb) Sissiz gün: 100 − 42 = 58; sissiz yağmurlu gün 10 ⇒ 10/58 = 5/29 ≈ 0,17.\nc) Genel yağmur olasılığı 0,40’tır; sis varsa tahmin yükselir, yoksa düşer. Sis, yağmurla ilişkili bir bilgi sağlar.',
    rubric: [
      ['a) 5/7 buldum.', 5],
      ['b) 5/29 buldum.', 5],
      ['c) Bilginin tahmini değiştirdiğini yorumladım.', 5],
    ],
  },
];
