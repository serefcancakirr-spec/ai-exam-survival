// Stage 33B-1: grade 9 Kimya open-ended "yazılı" questions, one per learning outcome (KİM.9.x.y). Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const CHEMISTRY9_OPEN: MaarifSeed[] = [
  {
    outcome: 'KİM.9.1.1',
    context: 'Sabah diş macunuyla dişlerini fırçalayan Elif, kahvaltıda ambalajlı peynir yiyor, ilacını içiyor ve okula plastik şişesindeki suyuyla gidiyor.',
    prompt: 'Metinde kimya biliminin günlük hayata katkı sağladığı üç ürünü belirleyiniz ve her birinde kimyanın nasıl bir katkısı olduğunu açıklayınız.',
    answer: 'Diş macunu: Florür bileşikleri dişleri çürümeye karşı korur (temizlik ve sağlık kimyası).\nAmbalaj/plastik şişe: Polimer kimyası sayesinde hafif, dayanıklı ve hijyenik malzemeler üretilir.\nİlaç: Etken maddeler kimyasal sentezle üretilir, hastalıkları tedavi eder.\nPeynirin korunması: Koruyucu maddeler ve mayalanma (fermantasyon) kimyasal süreçlerdir.',
    rubric: [
      ['Birinci ürünü ve katkısını açıkladım.', 5],
      ['İkinci ürünü ve katkısını açıkladım.', 5],
      ['Üçüncü ürünü ve katkısını açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.1.2',
    context: 'Bir öğrenci banyoyu temizlerken çamaşır suyu ile tuz ruhunu aynı kovada karıştırmayı düşünüyor. Etikette “Diğer temizlik ürünleriyle karıştırmayınız.” uyarısı ve aşındırıcı maddeyi gösteren bir simge vardır.',
    prompt: 'Bu karışımın oluşturacağı tehlikeyi açıklayınız. Temizlik ürünlerini güvenli kullanmak için üç kural yazınız.',
    answer: 'Çamaşır suyu (sodyum hipoklorit) ile tuz ruhu (hidroklorik asit) karışınca zehirli klor gazı açığa çıkar; solunum yollarına ciddi zarar verir.\nKurallar: Ürünleri birbirine karıştırmamak; ortamı havalandırmak; eldiven kullanmak; etiketteki uyarı ve simgeleri okumak; ürünleri çocukların ulaşamayacağı yerde, orijinal kabında saklamak.',
    rubric: [
      ['Zehirli (klor) gaz oluştuğunu yazdım.', 6],
      ['Üç güvenlik kuralı yazdım.', 9],
    ],
  },
  {
    outcome: 'KİM.9.1.3',
    context: 'Dalton atomu içi dolu küre olarak düşünmüştür. Thomson elektronları keşfetmiş, Rutherford ise altın levha deneyinde alfa taneciklerinin çoğunun levhadan geçtiğini, çok azının geri saptığını gözlemlemiştir.',
    prompt: 'Rutherford’un deney sonuçlarından atom hakkında hangi iki sonuca ulaştığını yazınız. Atom modellerinin zamanla değişmesi bilimsel bilginin hangi özelliğini gösterir?',
    answer: 'Taneciklerin çoğu geçtiğinden atomun büyük bölümü boşluktur; çok azı geri saptığından pozitif yükün ve kütlenin çok küçük bir çekirdekte toplandığı sonucuna varmıştır.\nBilimsel bilgi yeni kanıtlarla değişebilir, gelişebilir; kesin ve değişmez değildir.',
    rubric: [
      ['Atomun büyük kısmının boşluk olduğunu yazdım.', 5],
      ['Pozitif yükün küçük bir çekirdekte toplandığını yazdım.', 5],
      ['Bilimsel bilginin değişebilir olduğunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.1.4',
    context: '1s, 2s, 2p, 3s, 3p, 4s ve 3d orbitalleri veriliyor.',
    prompt: 'Bu orbitalleri bağıl enerjilerine göre küçükten büyüğe sıralayınız. 4s orbitalinin 3d orbitalinden önce dolmasının nedenini (n + ℓ kuralı) açıklayınız.',
    answer: '1s < 2s < 2p < 3s < 3p < 4s < 3d.\nn + ℓ değeri küçük olan orbitalin enerjisi daha düşüktür: 4s için 4 + 0 = 4, 3d için 3 + 2 = 5. Bu yüzden 4s önce dolar.',
    rubric: [
      ['Sıralamayı doğru yazdım.', 8],
      ['4s ve 3d için n + ℓ değerlerini karşılaştırdım.', 7],
    ],
  },
  {
    outcome: 'KİM.9.1.5',
    context: '₈O, ₁₁Na ve ₁₇Cl atomları veriliyor.',
    prompt: 'Atomların elektron dizilimlerini yazınız ve her birinin değerlik elektron sayısını belirtiniz.',
    answer: '₈O: 1s² 2s² 2p⁴, değerlik elektronu 6.\n₁₁Na: 1s² 2s² 2p⁶ 3s¹, değerlik elektronu 1.\n₁₇Cl: 1s² 2s² 2p⁶ 3s² 3p⁵, değerlik elektronu 7.',
    rubric: [
      ['O’nun dizilimi ve değerlik elektronu doğru.', 5],
      ['Na’nın dizilimi ve değerlik elektronu doğru.', 5],
      ['Cl’nin dizilimi ve değerlik elektronu doğru.', 5],
    ],
  },
  {
    outcome: 'KİM.9.1.6',
    context: 'X atomunun elektron dizilimi 1s² 2s² 2p⁶ 3s² 3p³, Y atomununki 1s² 2s² 2p⁶ 3s² şeklindedir.',
    prompt: 'X ve Y’nin periyodik tablodaki periyot ve grup numaralarını bulunuz. Hangisinin metal, hangisinin ametal olduğunu gerekçesiyle yazınız.',
    answer: 'X: en yüksek enerji düzeyi 3 → 3. periyot; değerlik elektronu 5 (3s² 3p³) → 5A (15. grup); ametaldir (fosfor).\nY: 3. periyot; değerlik elektronu 2 (3s²) → 2A (2. grup); metaldir (magnezyum), elektron vermeye yatkındır.',
    rubric: [
      ['X’in periyot ve grubunu doğru buldum.', 5],
      ['Y’nin periyot ve grubunu doğru buldum.', 5],
      ['Metal/ametal ayrımını gerekçesiyle yaptım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.1.7',
    context: '₁₂Mg ve ₉F atomları iyon oluşturmaktadır.',
    prompt: 'Her atomun oluşturacağı iyonun yükünü ve elektron dizilimini yazınız. Bu iyonların hangi soy gazın elektron dizilimine benzediğini belirtiniz.',
    answer: 'Mg 2 elektron verir: Mg²⁺, 1s² 2s² 2p⁶.\nF 1 elektron alır: F⁻, 1s² 2s² 2p⁶.\nİkisi de neon (₁₀Ne) soy gazının dizilimine ulaşır (oktet kuralı).',
    rubric: [
      ['Mg²⁺ iyonunu ve dizilimini yazdım.', 5],
      ['F⁻ iyonunu ve dizilimini yazdım.', 5],
      ['Neon dizilimine benzediğini belirttim.', 5],
    ],
  },
  {
    outcome: 'KİM.9.1.8',
    context: 'Aynı periyotta soldan sağa ve aynı grupta yukarıdan aşağıya gidildikçe elementlerin bazı özellikleri düzenli olarak değişir.',
    prompt: 'Atom yarıçapı ve iyonlaşma enerjisinin periyotta ve grupta nasıl değiştiğini nedeniyle açıklayınız. ₃Li ve ₁₉K atomlarından hangisinin elektron vermesinin daha kolay olduğunu yazınız.',
    answer: 'Periyotta soldan sağa: çekirdek yükü artar, elektronlar daha çok çekilir; atom yarıçapı azalır, iyonlaşma enerjisi genel olarak artar.\nGrupta yukarıdan aşağıya: katman sayısı artar; yarıçap artar, iyonlaşma enerjisi azalır.\nK, Li’den daha aşağıda olduğu için değerlik elektronu çekirdekten uzaktır; K daha kolay elektron verir.',
    rubric: [
      ['Periyottaki değişimi nedeniyle açıkladım.', 5],
      ['Gruptaki değişimi nedeniyle açıkladım.', 5],
      ['K’nın daha kolay elektron verdiğini gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.2.1',
    context: 'Bakır teller elektrik kablolarında, alüminyum folyo mutfakta kullanılır. Metaller tel ve levha hâline getirilebilir, elektriği iletir.',
    prompt: 'Metalik bağın nasıl oluştuğunu “elektron denizi” modeliyle açıklayınız. Bu modelin metallerin elektrik iletkenliğini ve işlenebilirliğini nasıl açıkladığını yazınız.',
    answer: 'Metal atomları değerlik elektronlarını ortaya bırakır; pozitif metal iyonları serbestçe hareket eden elektron denizi içinde düzenli dizilir. İyonlarla elektronlar arasındaki çekim metalik bağdır.\nSerbest elektronlar hareket edebildiği için metaller elektriği iletir. Katmanlar kaydırıldığında elektron denizi bağı korur; metal kırılmadan tel ve levha olur.',
    rubric: [
      ['Elektron denizi modelini açıkladım.', 5],
      ['İletkenliği serbest elektronlarla açıkladım.', 5],
      ['İşlenebilirliği katmanların kayması ile açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.2.2',
    context: 'Sodyum metali ile klor gazı tepkimeye girerek sofra tuzunu (NaCl) oluşturur. Tuz kristali sert ve kırılgandır, katı hâlde elektriği iletmez ama suda çözünür ve çözeltisi elektriği iletir.',
    prompt: 'NaCl’deki bağın oluşumunu elektron alışverişiyle açıklayınız. Tuzun katı hâlde elektriği iletmeyip çözeltide iletmesinin nedenini yazınız.',
    answer: 'Na bir elektron vererek Na⁺, Cl bu elektronu alarak Cl⁻ olur; zıt yüklü iyonlar arasındaki elektrostatik çekim iyonik bağdır.\nKatıda iyonlar kristal örgüde sabittir, hareket edemez; suda çözününce iyonlar serbest kalır ve yük taşıyarak elektriği iletir.',
    rubric: [
      ['Elektron alışverişini ve iyon oluşumunu yazdım.', 5],
      ['İyonik bağı zıt yük çekimi olarak tanımladım.', 4],
      ['İletkenlik farkını iyonların hareketiyle açıkladım.', 6],
    ],
  },
  {
    outcome: 'KİM.9.2.3',
    context: 'H₂ molekülünde iki hidrojen atomu, Cl₂ molekülünde iki klor atomu, HCl molekülünde ise bir hidrojen ve bir klor atomu bağlanmıştır.',
    prompt: 'Kovalent bağın nasıl oluştuğunu açıklayınız. H₂ ile HCl’deki bağları apolar ve polar kovalent bağ olarak sınıflandırıp gerekçesini yazınız.',
    answer: 'Kovalent bağ, ametal atomlarının elektronlarını ortaklaşa kullanmasıyla oluşur.\nH₂ ve Cl₂: aynı atomlar elektronları eşit çeker → apolar kovalent bağ.\nHCl: Cl’nin elektronegatifliği daha büyük olduğundan ortak elektronlar Cl’ye daha yakındır → polar kovalent bağ.',
    rubric: [
      ['Kovalent bağın ortak elektronla oluştuğunu yazdım.', 5],
      ['H₂’yi apolar olarak gerekçesiyle sınıflandırdım.', 5],
      ['HCl’yi polar olarak gerekçesiyle sınıflandırdım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.2.4',
    context: '₁H, ₇N ve ₈O atomları veriliyor.',
    prompt: 'H₂O ve NH₃ moleküllerinin Lewis nokta yapılarını çiziniz. Her molekülde merkez atomun kaç ortaklanmamış elektron çifti olduğunu yazınız.',
    answer: 'H₂O: O merkezde, iki H ile birer tekli bağ; O üzerinde 2 ortaklanmamış elektron çifti.\nNH₃: N merkezde, üç H ile birer tekli bağ; N üzerinde 1 ortaklanmamış elektron çifti.',
    rubric: [
      ['H₂O’nun Lewis yapısını doğru çizdim.', 5],
      ['NH₃’ün Lewis yapısını doğru çizdim.', 5],
      ['Ortaklanmamış elektron çifti sayılarını (2 ve 1) yazdım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.2.5',
    context: 'CO₂ ve H₂O moleküllerinin ikisinde de polar bağlar vardır. CO₂ doğrusal, H₂O kırık (açısal) yapıdadır.',
    prompt: 'Bu moleküllerden hangisinin polar, hangisinin apolar olduğunu molekül geometrisine dayanarak açıklayınız.',
    answer: 'CO₂ doğrusaldır; iki C=O bağının kutuplanması zıt yönlü ve eşit olduğundan birbirini yok eder → apolar molekül.\nH₂O kırık yapıdadır; bağ kutupları birbirini yok etmez, molekülde kısmi + ve − uçlar oluşur → polar molekül.',
    rubric: [
      ['CO₂’nin apolar olduğunu geometrisiyle açıkladım.', 7],
      ['H₂O’nun polar olduğunu geometrisiyle açıkladım.', 8],
    ],
  },
  {
    outcome: 'KİM.9.2.6',
    context: 'NaCl, CaO, CO₂, N₂O₅, FeCl₃, CuO',
    prompt: 'Bu bileşikleri adlandırınız. İyonik bileşiklerle kovalent (moleküler) bileşiklerin adlandırma kuralları arasındaki farkı yazınız.',
    answer: 'NaCl: sodyum klorür. CaO: kalsiyum oksit. CO₂: karbon dioksit. N₂O₅: diazot pentaoksit. FeCl₃: demir(III) klorür. CuO: bakır(II) oksit.\nİyonik bileşiklerde önce katyon, sonra anyon adı söylenir; birden çok yük alabilen metallerde yük Roma rakamıyla belirtilir. Moleküler bileşiklerde atom sayıları mono-, di-, tri-, penta- gibi ön eklerle belirtilir.',
    rubric: [
      ['Altı bileşiği doğru adlandırdım.', 9],
      ['İki adlandırma kuralı arasındaki farkı yazdım.', 6],
    ],
  },
  {
    outcome: 'KİM.9.2.7',
    context: 'a) Su molekülleri arasında\nb) Metan (CH₄) molekülleri arasında\nc) HCl molekülleri arasında\nç) Sodyum iyonu ile su molekülleri arasında',
    prompt: 'Her durumda etkin olan molekül(tanecik)ler arası etkileşimi yazınız.',
    answer: 'a) Hidrojen bağı (ve dipol-dipol, London)\nb) London (dağılma) kuvvetleri\nc) Dipol-dipol etkileşimi (ve London)\nç) İyon-dipol etkileşimi',
    rubric: [
      ['a) Hidrojen bağı', 3],
      ['b) London kuvvetleri', 3],
      ['c) Dipol-dipol', 2],
      ['ç) İyon-dipol', 2],
    ],
  },
  {
    outcome: 'KİM.9.2.8',
    context: 'Elmas çok serttir ve çok yüksek sıcaklıkta erir. Buz ise 0 °C’de erir. Sofra tuzu 801 °C’de erir.',
    prompt: 'Bu üç katıyı tanecikleri arasındaki etkileşimlere göre sınıflandırınız (kovalent ağ, iyonik, moleküler). Erime noktalarındaki farkı etkileşimlerin gücüyle açıklayınız.',
    answer: 'Elmas: kovalent ağ örgülü katı; bütün atomlar güçlü kovalent bağlarla bağlıdır → çok sert, erime noktası çok yüksek.\nTuz: iyonik katı; güçlü iyonik bağlar → yüksek erime noktası.\nBuz: moleküler katı; moleküller hidrojen bağıyla bir arada, bu etkileşim kimyasal bağlardan zayıftır → düşük erime noktası.',
    rubric: [
      ['Üç katıyı doğru sınıflandırdım.', 6],
      ['Erime noktası farkını etkileşim gücüyle açıkladım.', 9],
    ],
  },
  {
    outcome: 'KİM.9.2.9',
    context: 'Bir öğrenci, aynı sıcaklıkta kolonya kokusunun su kokusundan çok daha hızlı yayıldığını ve sıcak havada ıslak çamaşırın daha çabuk kuruduğunu gözlemliyor.',
    prompt: 'Sıvıların buhar basıncını etkileyen iki faktör hakkında hipotez yazınız. Hipotezlerinizden birini sınamak için kısa bir deney tasarlayınız.',
    answer: 'Hipotez 1: Sıcaklık arttıkça sıvının buhar basıncı artar.\nHipotez 2: Molekülleri arası etkileşimi zayıf olan sıvıların (etanol) buhar basıncı, etkileşimi güçlü olanlardan (su) yüksektir.\nDeney: Aynı miktarda su ve etanol eşit genişlikte iki kaba konur, aynı sıcaklıkta bırakılır; belli bir sürede buharlaşan miktarlar karşılaştırılır (sabit: miktar, sıcaklık, yüzey alanı).',
    rubric: [
      ['Sıcaklıkla ilgili hipotez yazdım.', 4],
      ['Sıvı türü (etkileşim) ile ilgili hipotez yazdım.', 4],
      ['Değişkenleri doğru belirlenmiş bir deney tasarladım.', 7],
    ],
  },
  {
    outcome: 'KİM.9.2.10',
    context: 'Deniz seviyesinde su 100 °C’de, Erciyes Dağı’nın yüksek kesimlerinde yaklaşık 90 °C’de kaynar. Düdüklü tencerede ise su 100 °C’nin üzerinde kaynar.',
    prompt: 'Bu kanıtlardan kaynama sıcaklığını etkileyen faktörü belirleyiniz ve kaynamanın tanımını kullanarak açıklayınız. Kaynama sıcaklığını etkileyen başka bir faktör yazınız.',
    answer: 'Kaynama, sıvının buhar basıncının dış basınca eşit olduğu anda gerçekleşir. Dağda dış basınç düşük olduğu için su daha düşük sıcaklıkta; düdüklü tencerede basınç yüksek olduğu için daha yüksek sıcaklıkta kaynar.\nDiğer faktörler: sıvının türü (molekülleri arası etkileşimler), içinde çözünmüş madde bulunması (tuzlu su daha yüksek sıcaklıkta kaynar).',
    rubric: [
      ['Dış basıncın etkili olduğunu belirttim.', 4],
      ['Buhar basıncı = dış basınç tanımıyla açıkladım.', 6],
      ['Başka bir faktör yazdım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.2.11',
    context: 'Soğuk bal kaşıktan çok yavaş akar; ısıtılınca daha hızlı akar. Aynı sıcaklıkta zeytinyağı sudan daha yavaş akar.',
    prompt: 'Viskozitenin ne olduğunu yazınız. Bu gözlemlerden viskoziteyi etkileyen iki faktörü belirleyip açıklayınız.',
    answer: 'Viskozite, sıvının akmaya karşı gösterdiği dirençtir.\nSıcaklık: Sıcaklık artınca moleküllerin kinetik enerjisi artar, aralarındaki etkileşimler kolay aşılır; viskozite azalır (ısıtılan bal hızlı akar).\nSıvının türü (etkileşimlerin gücü, molekül büyüklüğü): Etkileşimi güçlü veya molekülleri büyük sıvıların viskozitesi yüksektir (zeytinyağı > su).',
    rubric: [
      ['Viskoziteyi tanımladım.', 3],
      ['Sıcaklığın etkisini açıkladım.', 6],
      ['Sıvı türünün etkisini açıkladım.', 6],
    ],
  },
  {
    outcome: 'KİM.9.2.12',
    context: 'Cam bir tüpteki su kenarlarda yukarı doğru kıvrılır (iç bükey yüzey). Aynı tüpteki cıvanın yüzeyi ise dış bükeydir. İnce cam borularda su yükselir, cıva alçalır.',
    prompt: 'Adezyon ve kohezyon kavramlarını tanımlayınız. Su ve cıvadaki farklı davranışı bu iki kuvvetin karşılaştırmasıyla açıklayınız.',
    answer: 'Kohezyon: aynı tür tanecikler arasındaki çekim. Adezyon: farklı tür tanecikler (sıvı–kap) arasındaki çekim.\nSu: adezyon (su–cam) > kohezyon; su camı ıslatır, kenarlarda yükselir, yüzey iç bükeydir, kılcal borularda yükselir.\nCıva: kohezyon > adezyon; cıva camı ıslatmaz, yüzeyi dış bükeydir, kılcal borularda alçalır.',
    rubric: [
      ['Adezyon ve kohezyonu tanımladım.', 5],
      ['Suyun davranışını açıkladım.', 5],
      ['Cıvanın davranışını açıkladım.', 5],
    ],
  },
  {
    outcome: 'KİM.9.2.13',
    context: 'Su örümceği su yüzeyinde batmadan yürüyebilir. Suya deterjan damlatıldığında ise batar. Ilık su, soğuk suya göre çamaşırları daha iyi ıslatır.',
    prompt: 'Yüzey gerilimini tanımlayınız. Bu gözlemlerden yüzey gerilimini etkileyen iki faktörü belirleyip açıklayınız. Bunu sınamak için bir araştırma sorusu yazınız.',
    answer: 'Yüzey gerilimi, sıvı yüzeyindeki moleküllerin içe doğru çekilmesiyle yüzeyin gerilmiş bir zar gibi davranmasıdır.\nYabancı madde (deterjan) yüzey gerilimini azaltır; sıcaklık arttıkça yüzey gerilimi azalır.\nAraştırma sorusu: “Suyun sıcaklığı arttıkça bir ataşın su yüzeyinde kalabilmesi nasıl değişir?” gibi.',
    rubric: [
      ['Yüzey gerilimini tanımladım.', 4],
      ['Deterjanın etkisini açıkladım.', 4],
      ['Sıcaklığın etkisini açıkladım.', 4],
      ['Uygun bir araştırma sorusu yazdım.', 3],
    ],
  },
  {
    outcome: 'KİM.9.3.1',
    context: 'Bir sınıf, kullanılmış alüminyum kutulardan ve bitki özütlerinden (yeşil çay) gümüş nanoparçacık elde etmeyi amaçlayan bir deney planlıyor. Laboratuvar öğretmeni “Deneyde güvenlik ve atıkların yönetimi önemlidir.” diyor.',
    prompt: 'Nanoparçacığın ne olduğunu yazınız. Bu tür bir deneyin sürdürülebilirliğe nasıl katkı sağlayacağını ve deneyde alınması gereken iki güvenlik önlemini açıklayınız.',
    answer: 'Nanoparçacık, boyutu yaklaşık 1–100 nanometre arasında olan çok küçük taneciktir; bu boyutta madde farklı özellikler gösterebilir.\nSürdürülebilirlik: Evsel atıkların değerlendirilmesi (geri dönüşüm), bitki özütü gibi daha az zararlı maddelerin kullanılması (yeşil kimya), kaynakların korunması.\nGüvenlik: Koruyucu gözlük, eldiven ve önlük kullanmak; kimyasal atıkları lavaboya dökmeyip ayrı kapta toplamak; havalandırılan ortamda çalışmak.',
    rubric: [
      ['Nanoparçacığı tanımladım.', 4],
      ['Sürdürülebilirliğe katkısını açıkladım.', 5],
      ['İki güvenlik önlemi yazdım.', 6],
    ],
  },
  {
    outcome: 'KİM.9.3.2',
    context: 'Bazı güneş kremleri ve antibakteriyel kumaşlarda metal nanoparçacıklar kullanılır. Bu ürünler yıkandığında nanoparçacıkların bir kısmı atık suyla nehirlere ulaşabilir.',
    prompt: 'Metal nanoparçacıkların ekosisteme olası iki zararını yazınız. Bu soruna yönelik birey ve üretici açısından birer çözüm önerisi geliştiriniz.',
    answer: 'Zararlar: Sudaki mikroorganizmalar ve faydalı bakteriler zarar görebilir; balık ve diğer canlıların dokularında birikip besin zinciri yoluyla yayılabilir; toprağın verimini etkileyebilir.\nBirey: Ürünleri gereğinden fazla kullanmamak, etiketleri okuyup bilinçli tercih yapmak.\nÜretici: Atık su arıtma sistemleri kurmak, ürünün yaşam döngüsünü ve çevresel etkisini test etmek, daha güvenli alternatifler geliştirmek.',
    rubric: [
      ['İki olası zarar yazdım.', 6],
      ['Birey açısından bir çözüm önerdim.', 4],
      ['Üretici açısından bir çözüm önerdim.', 5],
    ],
  },
];
