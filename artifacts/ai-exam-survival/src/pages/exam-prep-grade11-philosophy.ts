// Stage 33B-3: grade 11 Felsefe open-ended "yazılı" questions, one per learning outcome (FEL.11.x.y). Written for the app.
// FEL.11.6.2 is the sample the teacher approved in the Stage 33B-3 plan.
import type { MaarifSeed } from './exam-prep-maarif';

export const PHILOSOPHY11_OPEN: MaarifSeed[] = [
  {
    outcome: 'FEL.11.1.1',
    context: 'Bir köyün yanındaki ormanın kesilip yerine maden ocağı açılması planlanıyor. Köylüler “Orman bizim de, ağaçların da, hayvanların da evi.” diyor; şirket ise “Doğa insanın ihtiyaçları için vardır.” görüşünde.',
    prompt: 'Bu tartışmanın arkasındaki felsefi soruyu yazınız. İki tarafın doğaya bakışını “insan merkezli” ve “doğa merkezli” yaklaşımlarla açıklayınız.',
    answer: 'Felsefi soru: “Doğanın insan için olan faydasından bağımsız bir değeri var mıdır?” ya da “İnsanın doğaya karşı ahlaki sorumluluğu nedir?”\nŞirket insan merkezli yaklaşımı temsil eder: Doğanın değeri insana sağladığı yarardan gelir. Köylüler doğa merkezli yaklaşımı temsil eder: Ağaçların ve hayvanların kendi başına değeri vardır; insan doğanın efendisi değil, bir parçasıdır.',
    rubric: [
      ['Felsefi soruyu yazdım.', 4],
      ['İnsan merkezli yaklaşımı açıkladım.', 3],
      ['Doğa merkezli yaklaşımı açıkladım.', 3],
    ],
  },
  {
    outcome: 'FEL.11.1.2',
    context: 'Bir öğrenci şöyle diyor: “Çevre kirliliği benim sorunum değil; ben tek başıma plastik kullanmasam da dünya değişmez.”',
    prompt: 'Bu görüşe karşı, çevre sorunlarıyla ilgili kendi felsefi düşüncenizi gerekçeleriyle ortaya koyunuz.',
    answer: 'Örnek düşünce: Çevre sorunları bireylerin küçük davranışlarının toplamından doğar; herkes “ben tek başıma” derse sorun hiç çözülmez. Ahlaki sorumluluk sonucun büyüklüğüne değil, eylemin doğruluğuna bağlıdır (Kant’ın “herkes böyle yapsa ne olurdu?” sorusu). Ayrıca gelecek kuşakların da temiz bir dünyada yaşama hakkı vardır; bugünkü davranışlarımız onların hayatını belirler.',
    rubric: [
      ['Görüşün zayıf yanını gösterdim.', 5],
      ['Kendi düşüncemi ortaya koydum.', 5],
      ['Düşüncemi en az iki gerekçeyle destekledim.', 5],
    ],
  },
  {
    outcome: 'FEL.11.2.1',
    context: 'Bir yapay zekâ uygulaması öğrencinin ödevini birkaç saniyede yazıyor. Akıllı saatler kullanıcının uyku ve kalp verilerini sürekli kaydediyor.',
    prompt: 'Bu örneklerden yola çıkarak teknolojiyle ilgili iki felsefi soru yazınız. Bu soruların hangi felsefe alanıyla (bilgi, ahlak, varlık) ilgili olduğunu belirtiniz.',
    answer: 'Örnek sorular: “Yapay zekânın yazdığı bir metin öğrencinin bilgisi sayılır mı?” (bilgi felsefesi). “Kişisel sağlık verilerinin toplanması ve kullanılması ahlaken doğru mudur?” (ahlak felsefesi). “Bir makine düşünebilir mi, bilinci olabilir mi?” (varlık/zihin felsefesi).',
    rubric: [
      ['Birinci felsefi soruyu ve alanını yazdım.', 5],
      ['İkinci felsefi soruyu ve alanını yazdım.', 5],
    ],
  },
  {
    outcome: 'FEL.11.2.2',
    context: 'Bir düşünür: “Teknoloji yalnızca bir araçtır; iyi ya da kötü olan onu kullanan insandır.” Başka bir düşünür: “Teknoloji yalnızca araç değildir; düşünme ve yaşama biçimimizi de değiştirir.”',
    prompt: 'Bu iki görüşü karşılaştırınız. Teknoloji ve hayat ilişkisi hakkındaki kendi görüşünüzü bir örnekle temellendiriniz.',
    answer: 'Birinci görüş teknolojiyi tarafsız bir araç olarak görür; sorumluluğu tamamen kullanıcıya verir. İkinci görüş teknolojinin insanı ve toplumu dönüştürdüğünü, tarafsız olmadığını savunur.\nÖrnek görüş: “Teknoloji tarafsız değildir. Akıllı telefonlar yalnızca iletişim aracı değil; dikkat süremizi, uyku düzenimizi ve arkadaşlık ilişkilerimizi de değiştirdi. Bu yüzden teknolojiyi bilinçli ve sınırlı kullanmalıyız.”',
    rubric: [
      ['İki görüşü karşılaştırdım.', 6],
      ['Kendi görüşümü ortaya koydum.', 4],
      ['Görüşümü bir örnekle temellendirdim.', 5],
    ],
  },
  {
    outcome: 'FEL.11.3.1',
    context: 'Bir sohbette Ali “İnandığım şeyleri akılla kanıtlamam gerekmez.” diyor. Zeynep ise “Akla uymayan bir şeye inanmak doğru olmaz.” diye cevap veriyor.',
    prompt: 'Bu sohbetin arkasındaki akıl-inanç ilişkisiyle ilgili felsefi problemi yazınız. İki kişinin yaklaşımını açıklayınız.',
    answer: 'Problem: “Akıl ile inanç birbiriyle uyumlu mudur, çatışır mı?” ya da “İnanç akılla temellendirilebilir mi?”\nAli’nin yaklaşımı inancın akıldan bağımsız olduğunu, akıl yoluyla kanıtlanması gerekmediğini savunur. Zeynep’in yaklaşımı inancın akılla uyumlu olması ve akıl süzgecinden geçmesi gerektiğini savunur.',
    rubric: [
      ['Felsefi problemi yazdım.', 4],
      ['Ali’nin yaklaşımını açıkladım.', 3],
      ['Zeynep’in yaklaşımını açıkladım.', 3],
    ],
  },
  {
    outcome: 'FEL.11.3.2',
    context: 'Farabi ve İbn Rüşd gibi filozoflar akıl ile vahyin aynı gerçeği farklı yollarla ifade ettiğini savunmuştur. Bazı düşünürler ise aklın inanç konularında yetersiz kaldığını düşünmüştür.',
    prompt: 'Akıl ile inanç arasındaki ilişki hakkındaki kendi görüşünüzü gerekçeleriyle yazınız. Görüşünüzü desteklemek için metindeki bir düşünceden yararlanınız.',
    answer: 'Örnek: “Bence akıl ile inanç birbirini tamamlar. Akıl, inancın anlaşılmasına ve yanlış yorumlardan korunmasına yardım eder; inanç da insana aklın tek başına cevaplayamadığı anlam sorularında yol gösterir. Farabi ve İbn Rüşd’ün dediği gibi ikisi aynı gerçeğe farklı yollardan ulaşmaya çalışır; bu yüzden çatışmaları gerekmez.” (Karşıt bir görüş de gerekçeli savunulursa kabul edilir.)',
    rubric: [
      ['Kendi görüşümü açıkça yazdım.', 5],
      ['Görüşümü gerekçelendirdim.', 5],
      ['Metindeki bir düşünceden yararlandım.', 5],
    ],
  },
  {
    outcome: 'FEL.11.4.1',
    context: 'Albert Camus’nün romanlarında hayatın anlamsızlığı ve insanın bu anlamsızlık karşısındaki tutumu işlenir. Sabahattin Ali’nin bir romanında yalnızlık ve insanın iç dünyası anlatılır.',
    prompt: 'Edebiyat ile felsefe arasındaki ilişkiyle ilgili iki soru yazınız. Edebiyatın felsefi düşünceyi nasıl aktardığını bir örnekle açıklayınız.',
    answer: 'Sorular: “Bir roman felsefi bir düşünceyi aktarabilir mi?” “Edebiyat bize gerçeği felsefeden farklı bir yolla mı gösterir?” “Edebi eserin değeri, içerdiği düşünceden mi yoksa güzelliğinden mi gelir?”\nAçıklama: Felsefe düşünceyi kavramlarla ve akıl yürütmeyle aktarır; edebiyat ise karakterler ve olaylar aracılığıyla okura yaşatarak aktarır. Örneğin Camus anlamsızlık düşüncesini soyut tanımlar yerine kahramanının yaşadıklarıyla gösterir.',
    rubric: [
      ['İki soru yazdım.', 5],
      ['Edebiyatın düşünceyi aktarma yolunu örnekle açıkladım.', 5],
    ],
  },
  {
    outcome: 'FEL.11.4.2',
    context: '“Bir şiir, bir felsefe kitabından daha çok şey öğretebilir.”',
    prompt: 'Bu ifadeye katılıp katılmadığınızı edebiyat-felsefe ilişkisi açısından gerekçelendirerek tartışınız.',
    answer: 'Örnek (katılma): Şiir, imgeler ve duygular aracılığıyla insanın varoluşuna dair deneyimleri doğrudan yaşatır; ölüm, aşk, özgürlük gibi konuları kavramlardan daha etkili hissettirir. Örnek (katılmama): Felsefe kavramları açık tanımlar, akıl yürütür ve tartışılabilir argümanlar sunar; şiir ise yoruma açıktır, sistemli bilgi vermez. Dengeli görüş: İkisi farklı yollarla öğretir; birbirini tamamlar.',
    rubric: [
      ['Görüşümü açıkça belirttim.', 4],
      ['Edebiyatın gücünü/sınırını açıkladım.', 6],
      ['Felsefeyle karşılaştırarak gerekçelendirdim.', 5],
    ],
  },
  {
    outcome: 'FEL.11.5.1',
    context: 'Bir öğrenci günlüğüne şöyle yazıyor: “Her gün okul, ders, sınav... Bütün bunların sonunda ne olacak? Neden yaşıyoruz?”',
    prompt: 'Öğrencinin sorusunu felsefi bir soru olarak ele alınız. Hayatın anlamına ilişkin iki farklı felsefi yaklaşımı kısaca açıklayınız.',
    answer: 'Soru: “Hayatın bir anlamı var mıdır; varsa bu anlamı kim/ne belirler?” Bu soru deneyle cevaplanamaz, insanın varoluşuna yönelir; bu yüzden felsefidir.\nYaklaşımlar: Bazı düşünürlere göre hayatın anlamı insanın dışında, önceden belirlenmiştir (ör. Tanrı’ya ya da evrensel bir amaca bağlı). Varoluşçulara (Sartre gibi) göre hayatın hazır bir anlamı yoktur; insan seçimleri ve eylemleriyle kendi anlamını yaratır.',
    rubric: [
      ['Sorunun felsefi niteliğini açıkladım.', 4],
      ['Birinci yaklaşımı açıkladım.', 3],
      ['İkinci yaklaşımı açıkladım.', 3],
    ],
  },
  {
    outcome: 'FEL.11.5.2',
    context: 'Viktor Frankl, toplama kampında yaşadıklarından sonra insanın en zor koşullarda bile hayatına bir anlam verebileceğini yazmıştır.',
    prompt: 'Hayatın anlamı hakkındaki kendi felsefi düşüncenizi ortaya koyunuz ve günlük hayattan bir örnekle destekleyiniz.',
    answer: 'Örnek: “Bence hayatın anlamı hazır verilmez; insan sevdikleriyle kurduğu bağlarla, başkalarına yararlı olarak ve kendini geliştirerek hayatına anlam katar. Frankl’ın dediği gibi zor koşullarda bile bir amaç bulmak insanı ayakta tutar. Örneğin depremde her şeyini kaybetmesine rağmen gönüllü olarak başkalarına yardım eden insanlar hayatlarına yeni bir anlam verir.”',
    rubric: [
      ['Kendi düşüncemi açıkça ortaya koydum.', 5],
      ['Düşüncemi gerekçelendirdim.', 5],
      ['Günlük hayattan örnek verdim.', 5],
    ],
  },
  {
    outcome: 'FEL.11.6.1',
    context: 'Antigone, kralın yasakladığı hâlde ölen kardeşini gömer ve “Tanrıların yazılı olmayan yasaları kralın yasalarından üstündür.” der.',
    prompt: 'Bu öyküden çıkarılabilecek hukukun doğasıyla ilgili iki felsefi soruyu yazınız. “Doğal hukuk” ve “pozitif hukuk” kavramlarını açıklayınız.',
    answer: 'Sorular: “Adil olmayan bir yasaya uymak zorunda mıyız?” “Yasaların üstünde evrensel bir hukuk var mıdır?” “Hukukun kaynağı nedir: insan iradesi mi, doğa/akıl mı?”\nDoğal hukuk: İnsanın doğasından ve akıldan gelen, her zaman ve her yerde geçerli evrensel hukuk ilkeleri. Pozitif hukuk: Belirli bir devlette yetkili kişi ve kurumlarca yapılmış, yazılı ve yürürlükteki yasalar.',
    rubric: [
      ['İki felsefi soru yazdım.', 4],
      ['Doğal hukuku açıkladım.', 3],
      ['Pozitif hukuku açıkladım.', 3],
    ],
  },
  {
    outcome: 'FEL.11.6.2',
    context: 'Bir kasabada eski bir yasa geceleri sokakta yüksek sesle müzik çalmayı yasaklıyor. Bir grup genç, deprem sonrası kurulan çadır kentte moral vermek için gece müzik çalıyor ve ceza alıyor.',
    prompt: '“Yasal olan her zaman adil midir?” sorusunu bu olay üzerinden tartışınız. Hukuk ile adalet arasındaki ilişkiyi kendi görüşünüzle temellendiriniz.',
    answer: 'Yasal olan, yürürlükteki yasaya uygun olandır; adil olan ise herkese hakkını veren, vicdana ve akla uygun olandır. Bu ikisi her zaman örtüşmeyebilir.\nOlayda kuralın amacı insanların gece rahatını korumaktır; ancak deprem sonrası çadır kentte gençlerin amacı insanlara moral vermektir. Kural lafzen çiğnenmiştir ama somut durumda cezanın adil olup olmadığı tartışmalıdır.\nÖrnek görüş: “Hukuk adaleti sağlamak için vardır; bu yüzden yasalar uygulanırken amacı ve olayın koşulları da dikkate alınmalıdır. Yine de herkesin istediği yasayı çiğnemesi düzeni bozacağından, adil olmayan yasalar meşru yollarla değiştirilmelidir.”',
    rubric: [
      ['Yasal ile adil ayrımını açıkladım.', 5],
      ['Olaydaki çatışmayı (kuralın amacı ile somut durum) yorumladım.', 5],
      ['Gerekçeli kendi görüşümü yazdım.', 5],
    ],
  },
];
