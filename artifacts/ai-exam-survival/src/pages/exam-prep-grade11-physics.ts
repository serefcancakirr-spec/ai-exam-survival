// Stage 33B-3: grade 11 Fizik open-ended "yazılı" questions, one per learning outcome (FİZ.11.x.y). Written for the app.
// Teacher chose 1A: every one of the 33 outcomes gets a question.
import type { MaarifSeed } from './exam-prep-maarif';

export const PHYSICS11_OPEN: MaarifSeed[] = [
  // Kuvvet ve Hareket
  {
    outcome: 'FİZ.11.1.1',
    context: 'Hava direncinin önemsiz olduğu bir ortamda serbest bırakılan bir taşın hızı her saniye ölçülüyor:\nt (s):   0   1   2   3\nv (m/s): 0   10  20  30',
    prompt: 'a) Tablodan taşın ivmesini bulunuz.\nb) Kütlesi iki katı olan bir taş aynı yerden bırakılsaydı ivmesi nasıl olurdu? Açıklayınız.',
    answer: 'a) Hız her saniye 10 m/s artıyor ⇒ a = 10 m/s² (yer çekimi ivmesi g).\nb) Değişmezdi. Hava direnci yokken bütün cisimler kütlesinden bağımsız olarak aynı ivmeyle (g) düşer.',
    rubric: [
      ['a) İvmeyi 10 m/s² buldum.', 5],
      ['b) Kütleden bağımsız olduğunu açıkladım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.2',
    context: 'Bir köprüden suya serbest bırakılan bir taş 3 saniyede suya ulaşıyor (g = 10 m/s², hava direnci önemsiz).',
    prompt: 'a) Köprünün su yüzeyinden yüksekliğini bulunuz.\nb) Taşın suya çarpma hızını bulunuz.\nc) Galileo’nun “ağır cisimler daha hızlı düşer” görüşünü çürütmek için kullanılabilecek bir kanıtı yazınız.',
    answer: 'a) h = ½ g t² = ½ · 10 · 9 = 45 m.\nb) v = g t = 30 m/s.\nc) Havası boşaltılmış bir tüpte tüy ile bozuk paranın aynı anda yere düşmesi (ya da Ay’da çekiç ile tüyün aynı anda düşmesi).',
    rubric: [
      ['a) 45 m buldum.', 5],
      ['b) 30 m/s buldum.', 5],
      ['c) Uygun bir kanıt yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.3',
    context: 'Yerden 20 m yükseklikteki bir binanın tepesinden bir top 15 m/s hızla yatay olarak atılıyor (g = 10 m/s², hava direnci önemsiz).',
    prompt: 'a) Topun yere düşme süresini bulunuz.\nb) Topun binadan ne kadar uzağa düştüğünü bulunuz.\nc) Yatay ve düşey hareketin türlerini yazınız.',
    answer: 'a) Düşeyde serbest düşme: 20 = ½ · 10 · t² ⇒ t = 2 s.\nb) Yatayda sabit hız: x = 15 · 2 = 30 m.\nc) Yatayda sabit hızlı hareket, düşeyde sabit ivmeli (serbest düşme) hareket.',
    rubric: [
      ['a) 2 s buldum.', 5],
      ['b) 30 m buldum.', 5],
      ['c) İki hareket türünü yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.4',
    context: 'Kütlesi 1000 kg olan bir otomobil, yatay yolda 3000 N’luk net kuvvetle hızlanıyor. Otomobil hızlanırken içindeki yolcular koltuğa doğru itildiklerini hissediyor.',
    prompt: 'a) Otomobilin ivmesini bulunuz.\nb) Yolcuların koltuğa itilmesini Newton’ın hangi yasasıyla açıklarsınız?\nc) Lastiklerin yolu geriye itmesi ile otomobilin ileri gitmesini hangi yasa açıklar?',
    answer: 'a) F = m · a ⇒ a = 3000/1000 = 3 m/s² (II. yasa).\nb) Eylemsizlik (I. yasa): Yolcular hareket durumlarını korumaya çalışır.\nc) Etki-tepki (III. yasa): Lastik yolu geriye iter, yol da lastiği ileri iter.',
    rubric: [
      ['a) 3 m/s² buldum.', 5],
      ['b) Eylemsizlik yasasını yazdım.', 5],
      ['c) Etki-tepki yasasını yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.5',
    context: 'Kütlesi 4 kg olan bir kutu yatay, sürtünmesiz bir masada 20 N’luk yatay bir kuvvetle çekiliyor (g = 10 m/s²).',
    prompt: 'a) Kutuya etki eden kuvvetleri serbest cisim diyagramında gösterecek şekilde adlarıyla ve büyüklükleriyle yazınız.\nb) Kutunun ivmesini bulunuz.',
    answer: 'a) Ağırlık G = mg = 40 N (aşağı), yüzeyin tepki kuvveti N = 40 N (yukarı), çekme kuvveti F = 20 N (yatay).\nb) Düşeyde kuvvetler dengede; net kuvvet 20 N ⇒ a = 20/4 = 5 m/s².',
    rubric: [
      ['a) Üç kuvveti yön ve büyüklükleriyle yazdım.', 6],
      ['b) 5 m/s² buldum.', 4],
    ],
  },
  {
    outcome: 'FİZ.11.1.6',
    context: 'Ağır bir dolabı itmeye çalışan bir öğrenci önce dolabı yerinden oynatamıyor; kuvvetini artırınca dolap aniden kayıyor ve hareket ettikten sonra dolabı itmek daha kolay geliyor.',
    prompt: 'Statik ve kinetik sürtünme kuvvetlerini bu gözleme dayanarak karşılaştırınız.',
    answer: 'Statik sürtünme, cisim durgunken etki eder ve uygulanan kuvvete eşit büyüklükte artar; en büyük değerine ulaşınca dolap hareket eder. Kinetik sürtünme, cisim hareket ederken etki eder ve genellikle en büyük statik sürtünmeden küçüktür. Bu yüzden hareket başladıktan sonra itmek daha kolaydır.',
    rubric: [
      ['Statik sürtünmeyi açıkladım.', 4],
      ['Kinetik sürtünmeyi açıkladım.', 3],
      ['Kinetiğin daha küçük olduğunu gözlemle ilişkilendirdim.', 3],
    ],
  },
  {
    outcome: 'FİZ.11.1.7',
    context: 'Bir öğrenci tahta bloğun üzerine farklı kütleler koyup bloğu sabit hızla çekmek için gereken kuvveti ölçüyor:\nNormal kuvvet (N):  10   20   30\nÇekme kuvveti (N):   3    6    9',
    prompt: 'a) Sürtünme kuvveti ile normal kuvvet arasındaki ilişkiyi yazınız.\nb) Kinetik sürtünme katsayısını bulunuz.\nc) Normal kuvvet 50 N olursa sürtünme kuvveti ne olur?',
    answer: 'a) Sabit hızda çekme kuvveti sürtünmeye eşittir. Sürtünme kuvveti normal kuvvetle doğru orantılıdır: f = k · N.\nb) k = 3/10 = 0,3.\nc) f = 0,3 · 50 = 15 N.',
    rubric: [
      ['a) Doğru orantıyı ve f = kN modelini yazdım.', 5],
      ['b) k = 0,3 buldum.', 5],
      ['c) 15 N buldum.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.8',
    context: 'Paraşütle atlayan bir kişinin hızı önce artıyor, bir süre sonra sabitleniyor. Paraşüt açılınca hız azalıp daha küçük bir değerde yeniden sabit kalıyor.',
    prompt: 'a) Limit hızı tanımlayınız ve neden oluştuğunu kuvvetlerle açıklayınız.\nb) Limit hızı etkileyen iki değişkeni yazınız.',
    answer: 'a) Hava direnci hızla artar; direnç kuvveti ağırlığa eşit olunca net kuvvet sıfır olur ve cisim sabit hızla düşer. Bu sabit hıza limit hız denir.\nb) Cismin kütlesi (ağırlığı), harekete dik kesit alanı (paraşüt açılınca artar), cismin biçimi ve havanın yoğunluğu.',
    rubric: [
      ['a) Limit hızı kuvvet dengesiyle açıkladım.', 5],
      ['b) İki değişken yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.9',
    context: 'Bir çocuk ipin ucuna bağladığı topu yatay düzlemde sabit süratle döndürüyor. Bir anda ip kopuyor.',
    prompt: 'a) Düzgün çembersel harekette hızın büyüklüğü ve yönü için ne söylenebilir?\nb) İp koptuğu anda top hangi yönde hareket eder? Gerekçesiyle yazınız.',
    answer: 'a) Hızın büyüklüğü (sürat) sabittir ama yönü sürekli değişir; hız vektörü her an çembere teğettir.\nb) Top, ipin koptuğu noktada çembere teğet doğrultuda gider; çünkü merkeze yönelik kuvvet ortadan kalkar ve top o anki hızıyla eylemsizlikle hareketini sürdürür.',
    rubric: [
      ['a) Süratin sabit, yönün değiştiğini yazdım.', 5],
      ['b) Teğet doğrultuyu gerekçesiyle yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.1.10',
    context: 'Kütlesi 0,5 kg olan bir cisim, 2 m yarıçaplı yatay bir çembersel yörüngede 4 s’de bir tur atıyor (π ≈ 3).',
    prompt: 'a) Cismin periyodunu, frekansını ve çizgisel süratini bulunuz.\nb) Merkezcil ivmesini ve merkezcil kuvveti bulunuz.',
    answer: 'a) T = 4 s, f = 1/4 Hz, v = 2πr/T = 2 · 3 · 2/4 = 3 m/s.\nb) a = v²/r = 9/2 = 4,5 m/s²; F = m · a = 0,5 · 4,5 = 2,25 N.',
    rubric: [
      ['a) Periyot ve frekans doğru.', 4],
      ['a) Çizgisel sürat 3 m/s.', 4],
      ['b) Merkezcil ivme ve kuvvet doğru.', 7],
    ],
  },
  // Elektrik ve Manyetizma
  {
    outcome: 'FİZ.11.2.1',
    context: 'Aralarında d uzaklığı bulunan iki noktasal yük birbirine F büyüklüğünde elektriksel kuvvet uyguluyor.',
    prompt: 'a) Coulomb Yasası’nı yazınız.\nb) Yüklerden biri 2 katına çıkarılır ve uzaklık 2 katına çıkarılırsa kuvvet ne olur?\nc) Yükler zıt işaretliyse kuvvetin türünü yazınız.',
    answer: 'a) F = k · q₁ · q₂ / d².\nb) F′ = k · 2q₁ · q₂ / (2d)² = (2/4) F = F/2.\nc) Çekme kuvveti.',
    rubric: [
      ['a) Coulomb Yasası’nı yazdım.', 3],
      ['b) F/2 buldum.', 5],
      ['c) Çekme kuvveti yazdım.', 2],
    ],
  },
  {
    outcome: 'FİZ.11.2.2',
    context: '+q yüklü noktasal bir cismin r uzaklığında oluşturduğu elektrik alanın büyüklüğü E’dir.',
    prompt: 'a) Elektrik alanı tanımlayınız ve büyüklüğünün formülünü yazınız.\nb) Uzaklık 3 katına çıkarsa alan ne olur?\nc) Pozitif bir yükün elektrik alan çizgilerinin yönünü yazınız.',
    answer: 'a) Bir yükün çevresinde, başka bir yüke kuvvet uyguladığı bölgedir; birim pozitif yüke etki eden kuvvettir. E = k · q / r².\nb) E′ = E/9.\nc) Yükten dışarı doğru (pozitif yükten uzaklaşır).',
    rubric: [
      ['a) Tanım ve formül doğru.', 5],
      ['b) E/9 buldum.', 5],
      ['c) Alan çizgilerinin yönünü yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.2.3',
    context: 'Yıldırım düşen bir otomobilin içindeki yolcular zarar görmüyor. Mikrodalga fırının kapağında metal bir ızgara bulunuyor.',
    prompt: 'Faraday kafesini tanımlayınız ve verilen iki örneği Faraday kafesiyle açıklayınız. Başka bir kullanım alanı yazınız.',
    answer: 'Faraday kafesi, iletken bir kabuk ya da ağdır; dış yükler iletkenin yüzeyinde dağılır ve iç bölgede elektrik alan sıfır olur.\nOtomobil: Metal gövde yükü dış yüzeyden toprağa iletir, içerisi korunur. Mikrodalga fırın: Metal ızgara mikrodalgaların dışarı çıkmasını engeller.\nBaşka örnek: Elektronik cihazları koruyan metal kılıflar, MR odaları, yüksek gerilim işçilerinin giysileri.',
    rubric: [
      ['Faraday kafesini tanımladım.', 4],
      ['İki örneği açıkladım.', 4],
      ['Başka bir kullanım alanı yazdım.', 2],
    ],
  },
  {
    outcome: 'FİZ.11.2.4',
    context: 'Bir öğrenci iki çubuk mıknatısı farklı biçimlerde birbirine yaklaştırıyor ve bir mıknatısı ikiye kırıyor.',
    prompt: 'a) Mıknatısların aynı ve zıt kutupları yaklaştırıldığında ne gözlenir?\nb) Mıknatıs ikiye kırılınca her parçada ne oluşur?\nc) Pusula iğnesinin kuzeyi göstermesini açıklayınız.',
    answer: 'a) Aynı kutuplar birbirini iter, zıt kutuplar birbirini çeker.\nb) Her parçada yeniden N ve S kutbu oluşur; tek kutuplu mıknatıs elde edilemez.\nc) Dünya büyük bir mıknatıs gibi davranır; pusulanın N kutbu, Dünya’nın coğrafi kuzeyine yakın olan manyetik güney kutbu tarafından çekilir.',
    rubric: [
      ['a) İtme ve çekmeyi yazdım.', 3],
      ['b) Her parçada iki kutup oluştuğunu yazdım.', 3],
      ['c) Pusulayı Dünya’nın manyetik alanıyla açıkladım.', 4],
    ],
  },
  {
    outcome: 'FİZ.11.2.5',
    context: 'Düz bir iletken telden akım geçerken telin çevresine konan pusula iğneleri sapıyor. Akım artırılınca sapma artıyor, telden uzaklaştıkça azalıyor.',
    prompt: 'a) Bu gözlemlerden manyetik alanın akım ve uzaklıkla ilişkisini yazınız.\nb) Manyetik alan çizgilerinin biçimini ve yönünün nasıl bulunacağını açıklayınız.',
    answer: 'a) Manyetik alan akımla doğru, telden uzaklıkla ters orantılıdır (B = 2k · I / d).\nb) Alan çizgileri teli çevreleyen eş merkezli çemberlerdir. Sağ el kuralı: Başparmak akım yönünü gösterirken diğer parmakların kıvrılma yönü manyetik alanın yönünü verir.',
    rubric: [
      ['a) Akım ve uzaklık ilişkisini yazdım.', 5],
      ['b) Çember biçimini yazdım.', 4],
      ['b) Sağ el kuralını açıkladım.', 6],
    ],
  },
  {
    outcome: 'FİZ.11.2.6',
    context: 'Bir akım makarasının (bobin) merkez ekseninde oluşan manyetik alanı artırmak isteyen bir öğrenci üç değişiklik deniyor: sarım sayısını artırmak, akımı artırmak, makaranın boyunu uzatmak (sarım sayısı aynı kalarak).',
    prompt: 'Makaradaki manyetik alanın matematiksel modelini yazınız ve üç değişikliğin alanı nasıl etkilediğini açıklayınız.',
    answer: 'Model: B = 4πk · N · I / ℓ (N: sarım sayısı, I: akım, ℓ: makara boyu).\nSarım sayısını artırmak alanı artırır; akımı artırmak alanı artırır; sarım sayısı aynıyken boyu uzatmak alanı azaltır.',
    rubric: [
      ['Modeli doğru yazdım.', 6],
      ['Üç değişikliğin etkisini doğru açıkladım.', 9],
    ],
  },
  {
    outcome: 'FİZ.11.2.7',
    context: 'Hurdalıklarda demir parçalarını kaldıran vinçler, kapı zilleri, MR cihazları ve manyetik trenler elektromıknatıs kullanır.',
    prompt: 'Elektromıknatısın yapısını açıklayınız. Elektromıknatısın kalıcı mıknatısa göre iki üstünlüğünü bu örneklerle ilişkilendirerek yazınız.',
    answer: 'Yapı: Demir bir çekirdeğin çevresine sarılmış, içinden akım geçen bir bobindir.\nÜstünlükler: Akım kesilince mıknatıslık biter; böylece vinç demiri istenen yere bırakabilir. Akım artırılarak manyetik alan güçlendirilebilir; MR ve manyetik trenlerde çok güçlü alan elde edilir. Akımın yönü değiştirilerek kutuplar değiştirilebilir.',
    rubric: [
      ['Yapısını açıkladım.', 4],
      ['Birinci üstünlüğü örnekle yazdım.', 3],
      ['İkinci üstünlüğü örnekle yazdım.', 3],
    ],
  },
  {
    outcome: 'FİZ.11.2.8',
    context: '0,5 m uzunluğundaki bir telden 4 A akım geçiyor. Tel, büyüklüğü 0,2 T olan düzgün bir manyetik alana dik olarak yerleştiriliyor.',
    prompt: 'a) Tele etki eden manyetik kuvvetin büyüklüğünü bulunuz.\nb) Tel manyetik alana paralel konulsaydı kuvvet ne olurdu?\nc) Kuvvetin yönünü bulmak için kullanılan kuralı yazınız.',
    answer: 'a) F = B · I · ℓ = 0,2 · 4 · 0,5 = 0,4 N.\nb) Sıfır olurdu (akım alana paralelken kuvvet oluşmaz).\nc) Sağ el kuralı: Parmaklar alan yönünü, başparmak akım yönünü gösterirken avuç içinin baktığı yön kuvvetin yönüdür.',
    rubric: [
      ['a) 0,4 N buldum.', 6],
      ['b) Sıfır olduğunu yazdım.', 4],
      ['c) Yön kuralını yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.2.9',
    context: 'Bir oyuncak arabadaki küçük elektrik motorunda mıknatısların arasında, içinden akım geçen bir bobin bulunur.',
    prompt: 'Elektrik motorunun çalışma prensibini, manyetik alanda akım geçen tele etki eden kuvvetle açıklayınız. Motorun dönme hızını artırmak için iki yol yazınız.',
    answer: 'Mıknatısların alanındaki bobinin karşılıklı kenarlarından zıt yönlerde akım geçer; bu kenarlara zıt yönlü manyetik kuvvetler etki eder ve bobin döner. Komütatör (fırçalar) akımın yönünü yarım turda bir değiştirerek dönmenin sürmesini sağlar. Elektrik enerjisi hareket enerjisine dönüşür.\nHızı artırmak için: akımı (pil gerilimini) artırmak, daha güçlü mıknatıs kullanmak, sarım sayısını artırmak.',
    rubric: [
      ['Kuvvetlerin bobini döndürdüğünü açıkladım.', 6],
      ['Akım yönünün değiştirilmesini / enerji dönüşümünü yazdım.', 4],
      ['İki yol yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.2.10',
    context: 'Bir tel çerçeve düzgün bir manyetik alanın içinde bulunuyor. Öğrenci çerçevenin alanını, manyetik alanın büyüklüğünü ve çerçevenin alan çizgileriyle yaptığı açıyı değiştiriyor.',
    prompt: 'Manyetik akıyı tanımlayınız ve akıyı etkileyen üç etmeni açıklayınız. Akının en büyük ve sıfır olduğu durumları yazınız.',
    answer: 'Manyetik akı, bir yüzeyden geçen manyetik alan çizgilerinin miktarıdır: Φ = B · A · cos θ.\nEtmenler: manyetik alanın büyüklüğü (B), yüzeyin alanı (A), alan çizgileri ile yüzeyin normali arasındaki açı (θ).\nEn büyük: Yüzey alan çizgilerine dik (θ = 0). Sıfır: Yüzey alan çizgilerine paralel (θ = 90°).',
    rubric: [
      ['Manyetik akıyı tanımladım.', 4],
      ['Üç etmeni yazdım.', 6],
      ['En büyük ve sıfır durumlarını yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.2.11',
    context: '200 sarımlı bir bobinden geçen manyetik akı 0,1 saniyede 0,02 Wb’den 0,08 Wb’ye çıkıyor.',
    prompt: 'a) Bobinde oluşan indüksiyon geriliminin büyüklüğünü bulunuz.\nb) Mıknatıs bobin içinde hareketsiz dursaydı ne gözlenirdi? Açıklayınız.',
    answer: 'a) ε = N · ΔΦ/Δt = 200 · 0,06/0,1 = 120 V.\nb) Akı değişmeyeceği için indüksiyon gerilimi ve akımı oluşmazdı; indüksiyon için akının değişmesi gerekir.',
    rubric: [
      ['a) Formülü doğru kurdum.', 4],
      ['a) 120 V buldum.', 4],
      ['b) Akı değişmezse gerilim oluşmayacağını açıkladım.', 7],
    ],
  },
  {
    outcome: 'FİZ.11.2.12',
    context: 'Hidroelektrik santralde türbinler, bir manyetik alan içinde bobinleri döndürür. Evlerimize gelen elektrik alternatif akımdır.',
    prompt: 'Dönen bobinde alternatif akımın nasıl oluştuğunu açıklayınız. Alternatif akımı doğru akımdan ayıran bir özelliği yazınız.',
    answer: 'Bobin dönerken içinden geçen manyetik akı sürekli değişir; bu değişim indüksiyon gerilimi oluşturur. Bobinin yönü her yarım turda alana göre ters döndüğü için akımın yönü de periyodik olarak değişir: alternatif akım oluşur.\nFark: Alternatif akımın yönü ve büyüklüğü periyodik olarak değişir (Türkiye’de 50 Hz); doğru akımın yönü sabittir.',
    rubric: [
      ['Akı değişimiyle gerilim oluştuğunu açıkladım.', 5],
      ['Yönün periyodik değiştiğini açıkladım.', 3],
      ['Doğru akımdan farkını yazdım.', 2],
    ],
  },
  {
    outcome: 'FİZ.11.2.13',
    context: 'Bir telefon şarj aletindeki transformatörün birincil bobininde 400 sarım, ikincil bobininde 10 sarım vardır. Şebeke gerilimi 220 V’tur.',
    prompt: 'a) İkincil bobindeki gerilimi bulunuz.\nb) Bu transformatör yükseltici mi alçaltıcı mı? Neden?\nc) Elektriğin santrallerden uzak şehirlere yüksek gerilimle taşınmasının nedenini açıklayınız.',
    answer: 'a) V₂/V₁ = N₂/N₁ ⇒ V₂ = 220 · 10/400 = 5,5 V.\nb) Alçaltıcı; ikincil sarım sayısı birincilden az.\nc) Aynı güç yüksek gerilimde daha küçük akımla taşınır; tellerde ısıya dönüşen enerji kaybı (I²R) azalır.',
    rubric: [
      ['a) 5,5 V buldum.', 5],
      ['b) Alçaltıcı olduğunu gerekçesiyle yazdım.', 4],
      ['c) Yüksek gerilimin enerji kaybını azalttığını açıkladım.', 6],
    ],
  },
  // Optik
  {
    outcome: 'FİZ.11.3.1',
    context: 'Işık şiddeti 400 cd olan bir lamba, bir masanın tam üstünde 2 m yüksekliğe asılmıştır.',
    prompt: 'a) Işık şiddeti, ışık akısı ve aydınlanma kavramlarını birimleriyle tanımlayınız.\nb) Masa yüzeyinin aydınlanmasını bulunuz.\nc) Lamba 4 m yüksekliğe çıkarılırsa aydınlanma ne olur?',
    answer: 'a) Işık şiddeti (I, candela): kaynağın birim zamanda belirli bir yönde yaydığı ışık miktarı. Işık akısı (Φ, lümen): yüzeyden geçen ışık enerjisi miktarı. Aydınlanma (E, lüks): birim yüzeye düşen ışık akısı.\nb) E = I/d² = 400/4 = 100 lüks.\nc) E = 400/16 = 25 lüks (uzaklık 2 katına çıkınca 4’te birine düşer).',
    rubric: [
      ['a) Üç kavramı birimleriyle tanımladım.', 6],
      ['b) 100 lüks buldum.', 5],
      ['c) 25 lüks buldum.', 4],
    ],
  },
  {
    outcome: 'FİZ.11.3.2',
    context: 'Boyu 1,60 m olan bir öğrenci, düşey bir düzlem aynanın 2 m önünde duruyor.',
    prompt: 'a) Öğrencinin görüntüsünün aynaya uzaklığını ve boyunu yazınız.\nb) Görüntünün özelliklerini (gerçek/sanal, düz/ters) yazınız.\nc) Öğrenci aynaya 0,5 m yaklaşırsa kendisi ile görüntüsü arasındaki uzaklık ne olur?',
    answer: 'a) Görüntü aynanın 2 m arkasında; boyu 1,60 m.\nb) Sanal, düz, aynı büyüklükte ve sağ-sol yer değiştirmiş.\nc) Aynaya uzaklığı 1,5 m olur; görüntü de 1,5 m arkada olduğundan aralarındaki uzaklık 3 m.',
    rubric: [
      ['a) Uzaklık ve boy doğru.', 3],
      ['b) Görüntünün özellikleri doğru.', 4],
      ['c) 3 m buldum.', 3],
    ],
  },
  {
    outcome: 'FİZ.11.3.3',
    context: 'Otomobillerin dikiz aynaları tümsek, diş hekimlerinin aynaları ve el fenerlerinin yansıtıcıları çukur aynadır.',
    prompt: 'Çukur ve tümsek aynaları görüntü özellikleri ve görüş alanı yönünden karşılaştırınız. Her ayna türünün bu kullanım alanlarında neden seçildiğini açıklayınız.',
    answer: 'Tümsek ayna her zaman sanal, düz ve küçük görüntü verir; görüş alanı geniştir. Bu yüzden dikiz aynası ve kavşak aynası olarak geniş alanı görmek için kullanılır.\nÇukur ayna, cisim odak ile ayna arasındayken düz ve büyük sanal görüntü verir (diş hekimi aynası). Odağa konan ışık kaynağının ışınlarını paralel yansıtır (el feneri, far).',
    rubric: [
      ['Tümsek aynanın özelliklerini ve kullanımını açıkladım.', 7],
      ['Çukur aynanın özelliklerini ve kullanımını açıkladım.', 8],
    ],
  },
  {
    outcome: 'FİZ.11.3.4',
    context: 'Odak uzaklığı 10 cm olan çukur bir ayna ile deney yapılıyor. Bir mum önce aynadan 30 cm, sonra 5 cm uzağa konuyor.',
    prompt: 'a) Her iki durumda oluşan görüntünün yerini, büyüklüğünü ve türünü bulunuz (1/f = 1/d₀ + 1/dᵢ).\nb) Hangi durumda görüntünün bir perde üzerinde elde edilebileceğini gerekçesiyle yazınız.',
    answer: 'a) d₀ = 30 cm: 1/dᵢ = 1/10 − 1/30 = 2/30 ⇒ dᵢ = 15 cm; gerçek, ters, küçük (büyütme 15/30 = 1/2).\nd₀ = 5 cm: 1/dᵢ = 1/10 − 1/5 = −1/10 ⇒ dᵢ = −10 cm; sanal (aynanın arkasında), düz, büyük (büyütme 2).\nb) İlk durumda; gerçek görüntüler ışınların kesişmesiyle oluştuğu için perdede elde edilir, sanal görüntü elde edilemez.',
    rubric: [
      ['a) Birinci durumu doğru buldum.', 5],
      ['a) İkinci durumu doğru buldum.', 5],
      ['b) Perdede elde edilecek görüntüyü gerekçesiyle seçtim.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.3.5',
    context: 'Bir öğrenci ışık demetini havadan cama doğru farklı açılarla gönderiyor. Işık camdan havaya geçerken belirli bir açıdan sonra hiç havaya çıkmayıp tamamen yansıyor.',
    prompt: 'a) Işık havadan cama geçerken normale göre nasıl kırılır?\nb) Gözlenen tam yansımanın gerçekleşme koşullarını yazınız.',
    answer: 'a) Cam havadan daha yoğun (kırıcılık indisi büyük) olduğundan ışık normale yaklaşarak kırılır.\nb) Işık çok yoğun ortamdan az yoğun ortama geçmeli ve gelme açısı sınır (kritik) açıdan büyük olmalıdır.',
    rubric: [
      ['a) Normale yaklaştığını yazdım.', 4],
      ['b) Ortam koşulunu yazdım.', 3],
      ['b) Sınır açısı koşulunu yazdım.', 3],
    ],
  },
  {
    outcome: 'FİZ.11.3.6',
    context: 'Berrak bir havuzun dibindeki bir para, kenardan bakıldığında olduğundan daha yakında görünüyor. Havuzun gerçek derinliği 2 m, suyun kırıcılık indisi 4/3’tür.',
    prompt: 'a) Paranın neden daha yakında göründüğünü açıklayınız.\nb) Tam yukarıdan bakan biri için görünür derinliği bulunuz.',
    answer: 'a) Paradan gelen ışık sudan havaya geçerken normalden uzaklaşarak kırılır; göz ışığı geldiği doğrultuda geriye uzatır ve parayı daha yukarıda görür.\nb) Görünür derinlik = gerçek derinlik · (n_göz / n_cisim) = 2 · (1/(4/3)) = 1,5 m.',
    rubric: [
      ['a) Kırılmayla açıkladım.', 5],
      ['b) 1,5 m buldum.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.3.7',
    context: 'İnternet altyapısında ve tıpta endoskopi cihazlarında fiber optik kablolar kullanılır.',
    prompt: 'Fiber optik kablonun yapısını ve çalışma prensibini açıklayınız. Bakır kabloya göre iki üstünlüğünü yazınız.',
    answer: 'Yapı: Kırıcılık indisi büyük bir cam/plastik çekirdek ve onu saran, indisi daha küçük bir kaplama. Prensip: Işık, çekirdek-kaplama sınırına sınır açısından büyük açıyla geldiği için tam yansımalarla kablo boyunca ilerler.\nÜstünlükler: Çok daha hızlı ve yüksek kapasiteli veri iletimi, uzun mesafede az kayıp, elektromanyetik parazitten etkilenmeme, hafiflik.',
    rubric: [
      ['Yapısını açıkladım.', 4],
      ['Tam yansımayla çalışma prensibini açıkladım.', 6],
      ['İki üstünlük yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.3.8',
    context: 'Beyaz ışık bir cam prizmadan geçirildiğinde renklerine ayrılıyor; kırmızı en az, mor en çok sapıyor.',
    prompt: 'a) Bu olayın adını yazınız ve renklerin farklı sapmasının nedenini açıklayınız.\nb) Renklerine ayrılan ışığı yeniden beyaz ışık hâline getirmek için ikinci prizmanın nasıl yerleştirilmesi gerektiğini yazınız.',
    answer: 'a) Işığın renklerine ayrılması (dispersiyon/renk ayrımı). Camın kırıcılık indisi her renk için farklıdır; mor ışık için indis en büyük olduğundan en çok, kırmızı için en küçük olduğundan en az kırılır.\nb) Özdeş ikinci bir prizma ters çevrilerek (tepesi aşağıda) birincinin arkasına yerleştirilirse renkler yeniden birleşir.',
    rubric: [
      ['a) Olayın adını yazdım.', 3],
      ['a) Kırıcılık indisinin renge göre değiştiğini açıkladım.', 6],
      ['b) Ters prizma düzeneğini yazdım.', 6],
    ],
  },
  {
    outcome: 'FİZ.11.3.9',
    context: 'Büyüteç, fotoğraf makinesi objektifi ve miyop gözlüğü mercek kullanır.',
    prompt: 'İnce kenarlı ve kalın kenarlı mercekleri ışınları toplama/dağıtma ve görüntü özellikleri yönünden karşılaştırınız. Verilen araçlarda hangi merceğin kullanıldığını yazınız.',
    answer: 'İnce kenarlı (yakınsak) mercek paralel ışınları odakta toplar; cismin yerine göre gerçek-ters ya da sanal-düz-büyük görüntü verir. Kalın kenarlı (ıraksak) mercek ışınları dağıtır; her zaman sanal, düz, küçük görüntü verir.\nBüyüteç ve fotoğraf makinesi: ince kenarlı. Miyop gözlüğü: kalın kenarlı.',
    rubric: [
      ['İnce kenarlı merceği açıkladım.', 5],
      ['Kalın kenarlı merceği açıkladım.', 5],
      ['Araçlardaki mercekleri doğru yazdım.', 5],
    ],
  },
  {
    outcome: 'FİZ.11.3.10',
    context: 'Odak uzaklığı 20 cm olan ince kenarlı bir mercekle deney yapılıyor. Bir cisim merceğin 60 cm önüne konuyor (1/f = 1/d₀ + 1/dᵢ).',
    prompt: 'a) Görüntünün mercekten uzaklığını bulunuz.\nb) Görüntünün türünü ve büyütmesini yazınız.\nc) Cisim 10 cm uzağa getirilirse görüntünün türü nasıl değişir?',
    answer: 'a) 1/dᵢ = 1/20 − 1/60 = 2/60 ⇒ dᵢ = 30 cm (merceğin arkasında).\nb) Gerçek, ters, küçük; büyütme 30/60 = 1/2.\nc) Cisim odak ile mercek arasında kalır: sanal, düz, büyük görüntü oluşur (büyüteç durumu).',
    rubric: [
      ['a) 30 cm buldum.', 6],
      ['b) Türü ve büyütmeyi yazdım.', 5],
      ['c) Sanal, düz, büyük görüntüyü yazdım.', 4],
    ],
  },
];
