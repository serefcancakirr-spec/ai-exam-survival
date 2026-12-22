// Stage 33A: grade 8 Din Kültürü ve Ahlak Bilgisi open-ended "yazılı" questions, 3 per unit (2018 program, 8.x outcomes).
// Written for the app; verse meanings in short wording (the subject teacher's check is welcome).
import type { OpenSeed } from './exam-prep-grade8';

export const RELIGION_OPEN: OpenSeed[] = [
  // Kader İnancı (8.1)
  {
    topic: 'Kader İnancı',
    context: 'I. Suyun deniz seviyesinde 100 °C’de kaynaması\nII. Bitkilerin güneş ışığını kullanarak kendi besinini üretmesi\nIII. Birlik ve dayanışma içinde yaşayan toplumların güçlenmesi',
    prompt: 'Yukarıdaki durumların her birinin evrendeki yasalardan hangisine (fiziksel, biyolojik, toplumsal) örnek olduğunu yazınız. Bu yasaların varlığının kader inancıyla ilişkisini bir cümleyle açıklayınız.',
    answer: 'I. fiziksel yasa, II. biyolojik yasa, III. toplumsal yasa.\nAllah her şeyi bir ölçüye ve düzene göre yaratmıştır; evrendeki bu değişmeyen yasalar (sünnetullah) da bu ölçü ve düzenin, yani kaderin bir parçasıdır.',
    rubric: [
      ['I. durumun fiziksel yasa olduğunu yazdım.', 3],
      ['II. durumun biyolojik yasa olduğunu yazdım.', 3],
      ['III. durumun toplumsal yasa olduğunu yazdım.', 3],
      ['Yasaların Allah’ın her şeyi bir ölçü ve düzenle yaratmasıyla (kaderle) ilişkisini açıkladım.', 6],
    ],
  },
  {
    topic: 'Kader İnancı',
    context: 'Sınava hiç çalışmayan Emre, düşük not alınca “Ne yapayım, kaderimde düşük not almak varmış.” diyor.',
    prompt: 'Emre’nin bu düşüncesini insanın iradesi ve sorumluluğu açısından değerlendiriniz.',
    answer: 'Emre’nin düşüncesi doğru değildir. Allah insana akıl ve irade vermiştir; insan kendi seçimlerini özgürce yapar ve seçimlerinden sorumludur.\nEmre çalışmamayı kendisi seçmiştir; sonucun sorumluluğunu kadere yüklemek yanlıştır. Doğru olan, üzerine düşeni yapıp sonra Allah’a güvenmektir.',
    rubric: [
      ['Emre’nin düşüncesinin yanlış olduğunu belirttim.', 3],
      ['İnsanın irade sahibi olduğunu ve seçimlerinden sorumlu olduğunu açıkladım.', 7],
    ],
  },
  {
    topic: 'Kader İnancı',
    context: '',
    prompt: 'Tevekkül kavramını açıklayınız ve doğru anlaşılmış bir tevekküle günlük hayattan bir örnek veriniz.',
    answer: 'Tevekkül, insanın bir iş için üzerine düşen bütün çabayı gösterdikten sonra sonucu Allah’a bırakması ve O’na güvenmesidir.\nÖrnek: Bir çiftçinin tarlasını sürüp tohumunu ekmesi, sulaması ve bakımını yaptıktan sonra bereketli bir hasat için Allah’a dua etmesi.',
    rubric: [
      ['Tevekkülü “çalıştıktan sonra sonucu Allah’a bırakmak” olarak açıkladım.', 5],
      ['Önce çabanın sonra güvenin olduğu uygun bir örnek verdim.', 5],
    ],
  },

  // Zekât ve Sadaka (8.2)
  {
    topic: 'Zekât ve Sadaka',
    context: '',
    prompt: 'Zekât ile sadaka arasındaki iki farkı yazınız.',
    answer: 'Zekât farz bir ibadettir; zengin sayılan (nisap miktarı mala sahip) Müslümanların yılda bir kez, belirli oranda ve belirli kişilere vermesi gerekir.\nSadaka ise gönüllü yapılan bir iyiliktir; miktarı ve zamanı belirli değildir, herkes verebilir. Sadaka maddi olabileceği gibi güler yüz, tatlı söz gibi manevi de olabilir.',
    rubric: [
      ['Zekâtın farz ve belirli koşullara bağlı olduğunu yazdım.', 5],
      ['Sadakanın gönüllü olduğunu, miktarı ve zamanının belirli olmadığını yazdım.', 5],
    ],
  },
  {
    topic: 'Zekât ve Sadaka',
    context: '',
    prompt: 'Zekât ve sadakanın toplum hayatına iki faydasını yazınız.',
    answer: 'Örnek cevaplar (iki tanesi yeterlidir): Yoksulluğun azalmasına katkı sağlar; zengin ile yoksul arasındaki sevgi ve kardeşlik bağlarını güçlendirir; kıskançlık ve kin gibi duyguların azalmasına yardımcı olur; toplumda yardımlaşma ve dayanışmayı artırır.',
    rubric: [
      ['Birinci toplumsal faydayı yazdım.', 5],
      ['İkinci (farklı) toplumsal faydayı yazdım.', 5],
    ],
  },
  {
    topic: 'Zekât ve Sadaka',
    context: 'Maûn Suresi’nde dini yalanlayan kişinin bazı davranışları anlatılır: yetimi itip kakması, yoksulu doyurmaya teşvik etmemesi, namazını önemsememesi, gösteriş yapması ve en küçük yardımı bile esirgemesi.',
    prompt: 'Maûn Suresi’nde kınanan davranışlardan ikisini yazınız. Bu surenin paylaşma ve yardımlaşma ile ilgili mesajını açıklayınız.',
    answer: 'Kınanan davranışlar (iki tanesi yeterlidir): yetimi itip kakmak, yoksulu doyurmaya teşvik etmemek, gösteriş yapmak, en küçük yardımı esirgemek.\nMesaj: İnanç, yardımlaşma ve paylaşma ile birlikte olmalıdır; Müslüman muhtaç olanlara karşı duyarlı davranmalıdır.',
    rubric: [
      ['Kınanan iki davranışı yazdım.', 5],
      ['Surenin yardımlaşma ve paylaşma mesajını açıkladım.', 5],
    ],
  },

  // Din ve Hayat (8.3)
  {
    topic: 'Din ve Hayat',
    context: '',
    prompt: 'İslam dininin korumayı amaçladığı beş temel değerden üçünü yazınız. Bunlardan birinin korunmasıyla ilgili bir örnek davranış veriniz.',
    answer: 'Beş temel değer: can, akıl, nesil, mal ve din.\nÖrnek: Aklın korunması için sigara, alkol ve uyuşturucu gibi zararlı alışkanlıklardan uzak durmak; canın korunması için trafik kurallarına uymak.',
    rubric: [
      ['Üç temel değeri doğru yazdım.', 6],
      ['Bir değerin korunmasına uygun örnek davranış verdim.', 4],
    ],
  },
  {
    topic: 'Din ve Hayat',
    context: 'Asr Suresi’nin anlamı: “Asra (zamana) yemin olsun ki insan gerçekten ziyandadır. Ancak iman edip salih ameller işleyenler, birbirlerine hakkı tavsiye edenler ve birbirlerine sabrı tavsiye edenler bunun dışındadır.”',
    prompt: 'Asr Suresi’ne göre insanı ziyandan (kayıptan) kurtaran özelliklerden üçünü yazınız. Surenin zamanın değeriyle ilgili mesajını açıklayınız.',
    answer: 'İnsanı ziyandan kurtaran özellikler: iman etmek, salih amel (iyi işler) yapmak, hakkı tavsiye etmek, sabrı tavsiye etmek.\nMesaj: Zaman çok değerlidir; insan ömrünü iman ve iyi işlerle değerlendirmelidir.',
    rubric: [
      ['Ziyandan kurtaran üç özelliği yazdım.', 6],
      ['Zamanın değerli olduğu mesajını açıkladım.', 4],
    ],
  },
  {
    topic: 'Din ve Hayat',
    context: 'Hz. Yusuf (a.s.), kardeşleri tarafından kuyuya atılmış, haksız yere hapse girmiş, sonunda Mısır’da yönetici olmuştur. Kıtlık yıllarında kardeşleri yardım istemeye geldiğinde onları affetmiştir.',
    prompt: 'Hz. Yusuf’un (a.s.) hayatından örnek alınabilecek iki özelliği metinden kanıtlarıyla yazınız.',
    answer: 'Örnek cevaplar:\n• Sabır: Kuyuya atılmasına ve haksız yere hapse girmesine rağmen sabretmiştir.\n• Affedicilik: Kendisine kötülük yapan kardeşlerini affetmiştir.\n• Güvenilirlik ve adalet: Mısır’da yönetici olarak kıtlık yıllarını adaletle yönetmiştir.',
    rubric: [
      ['Birinci özelliği metinden kanıtıyla yazdım.', 5],
      ['İkinci (farklı) özelliği metinden kanıtıyla yazdım.', 5],
    ],
  },

  // Hz. Muhammed’in Örnekliği (8.4)
  {
    topic: 'Hz. Muhammed’in Örnekliği',
    context: 'Hz. Muhammed (s.a.v.), peygamberlikten önce de Mekke halkı tarafından “el-Emin” (güvenilir kişi) olarak anılırdı.',
    prompt: 'Hz. Muhammed’e (s.a.v.) neden “el-Emin” denildiğini açıklayınız ve güvenilirliğini gösteren bir olay yazınız.',
    answer: 'Doğru sözlü olduğu, emanete hiç hıyanet etmediği ve verdiği sözü tuttuğu için “el-Emin” denilmiştir.\nÖrnek: Kâbe onarılırken Hacerülesved’i yerine koyma konusunda anlaşmazlığa düşen kabileler onun hakemliğini kabul etmiştir. Ayrıca Mekkeliler, ona düşman olduklarında bile emanetlerini ona bırakmıştır.',
    rubric: [
      ['“el-Emin” denilmesinin nedenini açıkladım.', 5],
      ['Güvenilirliğini gösteren bir olay yazdım.', 5],
    ],
  },
  {
    topic: 'Hz. Muhammed’in Örnekliği',
    context: 'Mekke’nin fethinde Hz. Muhammed (s.a.v.), yıllarca kendisine ve Müslümanlara eziyet eden Mekkelileri affetmiştir.',
    prompt: 'Bu olay Hz. Muhammed’in (s.a.v.) hangi özelliğini gösterir? Bu özelliği günlük hayatımızda nasıl uygulayabileceğimize bir örnek veriniz.',
    answer: 'Merhametli ve affedici oluşunu gösterir.\nÖrnek: Bize haksızlık eden bir arkadaşımız özür dilediğinde onu affetmek, kin tutmamak.',
    rubric: [
      ['Merhametli ve affedici olduğunu yazdım.', 5],
      ['Günlük hayattan uygun bir örnek verdim.', 5],
    ],
  },
  {
    topic: 'Hz. Muhammed’in Örnekliği',
    context: 'Hendek Savaşı öncesinde Hz. Muhammed (s.a.v.), Medine’nin nasıl savunulacağını ashabıyla konuştu. Selman-ı Farisi’nin şehrin çevresine hendek kazılması önerisini kabul etti.',
    prompt: 'Bu olay hangi kavramı örneklendirir? Kavramı açıklayınız ve okul ya da aile hayatından bir örnek veriniz.',
    answer: 'İstişare (danışma) kavramını örneklendirir.\nİstişare, bir konuda karar vermeden önce başkalarının görüşünü almak ve birlikte en doğru kararı aramaktır.\nÖrnek: Sınıf gezisinin yerine karar verirken öğretmenin öğrencilerin görüşlerini alması.',
    rubric: [
      ['Kavramın istişare olduğunu yazdım.', 4],
      ['İstişareyi doğru açıkladım.', 3],
      ['Uygun bir örnek verdim.', 3],
    ],
  },

  // Kur’an-ı Kerim ve Özellikleri (8.5)
  {
    topic: 'Kur’an-ı Kerim ve Özellikleri',
    context: '',
    prompt: 'İslam dininin iki temel kaynağını yazınız. Sünnetin Kur’an’ı açıklama görevine bir örnek veriniz.',
    answer: 'İki temel kaynak: Kur’an-ı Kerim ve sünnet.\nÖrnek: Kur’an namaz kılmayı emreder; namazın nasıl kılınacağını, rekât sayılarını Hz. Peygamber (s.a.v.) uygulamasıyla (sünnetle) göstermiştir.',
    rubric: [
      ['Kur’an ve sünneti temel kaynak olarak yazdım.', 5],
      ['Sünnetin Kur’an’ı açıkladığına uygun bir örnek verdim.', 5],
    ],
  },
  {
    topic: 'Kur’an-ı Kerim ve Özellikleri',
    context: '',
    prompt: 'Kur’an-ı Kerim’in ana konularından üçünü yazınız ve bunlardan birine örnek veriniz.',
    answer: 'Ana konular: inanç, ibadet, ahlak, sosyal hayat (insan ilişkileri) ve kıssalar (geçmiş peygamberlerin ve toplumların hayatı).\nÖrnek: Kıssalar konusu için Hz. Nuh’un (a.s.) ya da Hz. Yusuf’un (a.s.) hayatının anlatılması; ahlak konusu için doğruluğun ve dürüstlüğün övülmesi.',
    rubric: [
      ['Üç ana konuyu doğru yazdım.', 6],
      ['Bir konuya uygun örnek verdim.', 4],
    ],
  },
  {
    topic: 'Kur’an-ı Kerim ve Özellikleri',
    context: 'Hz. Nuh (a.s.) halkını uzun yıllar boyunca Allah’a inanmaya ve kötülüklerden uzak durmaya çağırdı. Halkının çoğu onu dinlemedi ve alay etti; o ise bıkmadan tebliğe devam etti. Allah’ın emriyle bir gemi yaptı ve kendisine inananlarla birlikte tufandan kurtuldu.',
    prompt: 'Hz. Nuh’un (a.s.) bu davranışlarından çıkarılabilecek iki dersi yazınız.',
    answer: 'Örnek cevaplar:\n• Sabır ve kararlılık: Alay edilmesine rağmen yıllarca tebliğe devam etmiştir.\n• Allah’a güven ve teslimiyet: Allah’ın emrine uyarak gemiyi yapmıştır.\n• Doğru bildiğini anlatmaktan vazgeçmemek gerekir.',
    rubric: [
      ['Birinci dersi metinden kanıtıyla yazdım.', 5],
      ['İkinci (farklı) dersi metinden kanıtıyla yazdım.', 5],
    ],
  },
];
