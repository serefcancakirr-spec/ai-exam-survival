// Stage 33B-3: grade 11 Din Kültürü ve Ahlak Bilgisi open-ended "yazılı" questions, one per learning outcome (DKAB.11.x.y).
// Written for the app. Verses are given in short meal wording; the Din Kültürü teacher's check is welcome.
import type { MaarifSeed } from './exam-prep-maarif';

export const RELIGION11_OPEN: MaarifSeed[] = [
  {
    outcome: 'DKAB.11.1.1',
    context: 'Bir öğrenci kader, kaza, ecel ve rızık kavramlarını kavram haritasında göstermek istiyor.',
    prompt: 'Kader ve kaza kavramlarını tanımlayınız. Ecel ve rızık kavramlarının kader inancıyla ilişkisini açıklayınız.',
    answer: 'Kader: Allah’ın olacak her şeyi zamanını, yerini ve niteliğini önceden bilmesi ve belirlemesidir. Kaza: Kaderde belirlenenlerin zamanı gelince gerçekleşmesidir.\nEcel: Her canlının ömrünün sona ereceği vakittir; Allah’ın bilgisi dâhilindedir. Rızık: Allah’ın canlılara verdiği her türlü nimettir; insan rızkını çalışarak kazanmakla sorumludur. Her ikisi de kader inancının kapsamındadır ama insanın sorumluluğunu ortadan kaldırmaz.',
    rubric: [
      ['Kader ve kazayı tanımladım.', 6],
      ['Ecel ve rızkın kaderle ilişkisini açıkladım.', 6],
      ['İnsanın sorumluluğunu belirttim.', 3],
    ],
  },
  {
    outcome: 'DKAB.11.1.2',
    context: 'Bir öğrenci sınava çalışmadığı hâlde düşük not alınca “Kaderimde varmış.” diyor.',
    prompt: 'İnsanın akıl, irade ve sorumluluğu arasındaki ilişkiyi açıklayarak öğrencinin bu yorumunu eleştiriniz.',
    answer: 'İnsana akıl verilmiştir; akıl doğruyu yanlıştan ayırmasını sağlar. İnsanın iradesi vardır; seçimlerini özgürce yapar. Akıl ve irade sahibi olduğu için yaptıklarından sorumludur.\nÖğrencinin yorumu yanlıştır: Kader insanı zorlamaz; çalışıp çalışmamak öğrencinin kendi iradesiyle yaptığı bir seçimdir. Kötü sonucu kadere yüklemek sorumluluktan kaçmaktır.',
    rubric: [
      ['Akıl, irade ve sorumluluk ilişkisini açıkladım.', 6],
      ['Öğrencinin yorumunu gerekçeyle eleştirdim.', 4],
    ],
  },
  {
    outcome: 'DKAB.11.1.3',
    context: '“Allah hiç kimseye gücünün yetmeyeceği bir yük yüklemez. Herkesin kazandığı iyilik kendi yararına, yaptığı kötülük de kendi zararınadır...” (Bakara suresi, 286. ayet, kısa meal)',
    prompt: 'Ayetten insanın sorumluluğuyla ilgili iki mesaj çıkarınız. Bu mesajları günlük hayattan bir örnekle ilişkilendiriniz.',
    answer: 'Mesajlar: Allah insana gücünü aşan bir sorumluluk vermez; dinî sorumluluklar insanın gücüne göredir. Her insan yaptığı iyilik ve kötülüklerden kendisi sorumludur; kimse başkasının yükünü taşımaz.\nÖrnek: Hasta olan kişinin orucu erteleyebilmesi, ayakta namaz kılamayanın oturarak kılabilmesi gücün dikkate alındığını gösterir. Bir öğrencinin kopya çekmesinin sorumluluğu başkasına değil kendisine aittir.',
    rubric: [
      ['Birinci mesajı çıkardım.', 4],
      ['İkinci mesajı çıkardım.', 4],
      ['Günlük hayattan örnekle ilişkilendirdim.', 7],
    ],
  },
  {
    outcome: 'DKAB.11.2.1',
    context: 'Bir sosyolog dini toplumu bir arada tutan bir kurum olarak, bir psikolog insanın güven ihtiyacına cevap veren bir duygu olarak, bir İslam âlimi ise “akıl sahiplerini kendi iradeleriyle iyiye yönelten ilahî bir yol” olarak tanımlıyor.',
    prompt: 'Bu tanımları karşılaştırınız. Farklı disiplinlerin dine neden farklı yönlerden yaklaştığını açıklayınız.',
    answer: 'Sosyolog dinin toplumsal işlevine, psikolog bireyin iç dünyasındaki yerine odaklanır. İslam âliminin tanımı ise dinin kaynağını (ilahî) ve amacını (iyiye yöneltme) öne çıkarır; aklı ve özgür iradeyi şart koşar.\nHer disiplin dini kendi inceleme alanı ve yöntemiyle ele aldığı için farklı yönlerini görür. Bu tanımlar birbirini dışlamaz; dinin çok yönlü bir olgu olduğunu gösterir.',
    rubric: [
      ['Üç tanımı karşılaştırdım.', 6],
      ['Farklı yaklaşımların nedenini açıkladım.', 4],
    ],
  },
  {
    outcome: 'DKAB.11.2.2',
    context: 'Bir arkadaşınız “Bilim geliştikçe dine ihtiyaç kalmayacak.” diyor. Başka bir arkadaşınız ise “Din, bilim ve felsefe insanın farklı sorularına cevap arar.” görüşünde.',
    prompt: 'Dinin felsefe ve bilimle ilişkisini bu iki görüş üzerinden sorgulayınız. Kendi görüşünüzü gerekçesiyle yazınız.',
    answer: 'Bilim gözlem ve deneyle evrenin “nasıl” işlediğini araştırır. Felsefe akıl yoluyla varlık, bilgi ve değer sorularını sorgular. Din ise insana hayatın anlamı, ahlak ve “niçin” sorularına cevap sunar.\nBirinci görüş bu alanların farklı sorulara yöneldiğini gözden kaçırır. İslam düşüncesinde akıl ve bilim teşvik edilmiş; birçok Müslüman bilgin hem din hem bilimle uğraşmıştır.\nÖrnek görüş: “Bu üç alan birbirinin yerine geçmez, birbirini tamamlar.”',
    rubric: [
      ['Bilim, felsefe ve dinin alanlarını açıkladım.', 6],
      ['Birinci görüşü sorguladım.', 4],
      ['Gerekçeli kendi görüşümü yazdım.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.2.3',
    context: 'İslam medeniyetinde hat sanatı, tezhip, ebru, cami mimarisi ve tasavvuf musikisi gelişmiştir. Selimiye Camii, Mimar Sinan’ın ustalık eseri sayılır.',
    prompt: 'Din ve sanat arasındaki ilişkiyi iki örnekle çözümleyiniz.',
    answer: 'Din sanata konu, ilham ve amaç kazandırmıştır; sanat da dinî duyguları ve değerleri estetik biçimde ifade etmiştir.\nÖrnekler: Hat sanatı, Kur’an’ın yazımına duyulan saygıdan doğmuş, yazıyı bir sanata dönüştürmüştür. Cami mimarisi, toplu ibadet ihtiyacından doğmuş; Selimiye Camii’ndeki büyük kubbe, sonsuzluğu ve birliği hissettirmeyi amaçlar. Tasavvuf musikisi (ilahiler) dinî duyguların sesle ifadesidir.',
    rubric: [
      ['Din ile sanat ilişkisini açıkladım.', 5],
      ['Birinci örneği çözümledim.', 5],
      ['İkinci örneği çözümledim.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.2.4',
    context: '“Göklerin ve yerin yaratılışında, gece ile gündüzün birbiri ardınca gelişinde akıl sahipleri için deliller vardır. Onlar ayakta, otururken ve yanları üzerine yatarken Allah’ı anar ve göklerin ve yerin yaratılışı hakkında düşünürler...” (Âl-i İmrân suresi, 190-191. ayetler, kısa meal)',
    prompt: 'Ayetlerden iki mesaj çıkarınız. Bu mesajların bilim ve düşünme ile ilişkisini açıklayınız.',
    answer: 'Mesajlar: Evrendeki düzen, akıl sahipleri için Allah’ın varlığına işaret eden delillerle doludur. Mümin her durumda Allah’ı anar ve evrenin yaratılışı üzerine düşünür (tefekkür).\nİlişki: Ayetler insanı evreni gözlemlemeye ve üzerinde düşünmeye çağırır; bu, bilimsel araştırmayı ve aklı kullanmayı teşvik eder. Gök ve yer üzerine düşünmek hem bilgiye hem de imanın güçlenmesine katkı sağlar.',
    rubric: [
      ['Birinci mesajı yazdım.', 4],
      ['İkinci mesajı yazdım.', 4],
      ['Bilim ve düşünme ile ilişkisini açıkladım.', 7],
    ],
  },
  {
    outcome: 'DKAB.11.3.1',
    context: 'Bir medeniyetin oluşmasında din, dil, coğrafya, ekonomi, bilim ve sanat gibi unsurlar rol oynar.',
    prompt: 'Medeniyeti tanımlayınız. Medeniyetin oluşumuna etki eden unsurlardan üçünü seçerek İslam medeniyeti örneği üzerinden çözümleyiniz.',
    answer: 'Medeniyet: Bir toplumun maddi ve manevi alanlarda ortaya koyduğu birikimin, yaşam tarzının ve kurumlarının bütünüdür.\nÖrnek: Din – İslam inancı, değerleri ve ahlakı medeniyetin temelini oluşturdu. Dil – Arapça bilim dili oldu, çeviri faaliyetleriyle farklı kültürlerin bilgisi aktarıldı. Coğrafya ve ekonomi – İpek Yolu gibi ticaret yolları üzerindeki şehirler zenginleşti, kültürler etkileşti. Bilim – Beytü’l-Hikme gibi kurumlarda tıp, astronomi ve matematik gelişti.',
    rubric: [
      ['Medeniyeti tanımladım.', 3],
      ['Üç unsuru örnekle çözümledim.', 12],
    ],
  },
  {
    outcome: 'DKAB.11.3.2',
    context: 'İbn Sina’nın tıp kitabı yüzyıllarca Avrupa’da okutuldu; Harezmî cebirin temellerini attı; Endülüs’te Kurtuba kütüphaneleri ünlüydü. Osmanlı’da vakıflar ve külliyeler kuruldu.',
    prompt: 'İslam medeniyetinin bilim, sanat ve sosyal hayattaki izlerinden birer örnek vererek özetleyiniz.',
    answer: 'Bilim: İbn Sina’nın tıbbı, Harezmî’nin cebiri ve sayıları, Bîrûnî’nin astronomi çalışmaları; bu bilgiler Avrupa’ya aktarılarak bilimin gelişmesine katkı sağladı.\nSanat: Cami ve külliye mimarisi (Selimiye, Elhamra), hat, tezhip ve çini sanatları.\nSosyal hayat: Vakıflar aracılığıyla kurulan aşevleri, hastaneler (darüşşifalar), kervansaraylar ve medreseler toplumda dayanışmayı sağladı.',
    rubric: [
      ['Bilimden örnek verdim.', 3],
      ['Sanattan örnek verdim.', 3],
      ['Sosyal hayattan örnek verdim.', 4],
    ],
  },
  {
    outcome: 'DKAB.11.3.3',
    context: 'Günümüzde İslam ülkelerinde eğitim, bilim ve teknolojide gelişme ihtiyacı ile birlikte ahlaki değerlerin korunması tartışılıyor.',
    prompt: 'İslam medeniyetinin bugününe yönelik bir sorun ve bir güçlü yanı belirtiniz. Geleceği için iki öneri geliştiriniz.',
    answer: 'Sorun: Bilim ve teknolojide geride kalma, eğitim eksikliği, çatışmalar ve yoksulluk.\nGüçlü yan: Köklü bir bilim, sanat ve ahlak mirası; genç nüfus; dayanışma (vakıf, yardımlaşma) geleneği.\nÖneriler: Eğitime ve bilimsel araştırmaya yatırım yapmak; geçmişin bilim mirasını tanıyıp yeni bilgiler üretmek; farklı kültürlerle diyalog kurmak; adalet ve ahlak değerlerini toplumsal hayatta yaşatmak.',
    rubric: [
      ['Bir sorun ve bir güçlü yan belirttim.', 6],
      ['İki öneri geliştirdim.', 9],
    ],
  },
  {
    outcome: 'DKAB.11.3.4',
    context: '“Onlar yeryüzünde gezip kendilerinden öncekilerin sonunun nasıl olduğuna bakmadılar mı? Onlar kendilerinden daha güçlüydüler, toprağı işlemiş ve onu bunlardan daha çok imar etmişlerdi...” (Rum suresi, 9. ayet, kısa meal)',
    prompt: 'Ayetin mesajını yorumlayınız. Bu mesajın medeniyetler tarihine bakışımız için ne anlama geldiğini açıklayınız.',
    answer: 'Mesaj: İnsanlar, geçmişte yaşamış güçlü toplumların izlerini gezip incelemeli ve onların sonlarından ders çıkarmalıdır. Güç ve zenginlik kalıcı değildir; değerlerini kaybeden ve haksızlık yapan toplumlar yıkılabilir.\nAnlam: Tarih ve arkeoloji gibi alanlarla geçmiş medeniyetleri incelemek hem bilgi hem ibret kaynağıdır; bir medeniyetin ayakta kalması yalnızca maddi güce değil, adalet ve ahlaka da bağlıdır.',
    rubric: [
      ['Ayetin mesajını yorumladım.', 5],
      ['Medeniyetler tarihine bakışla ilişkilendirdim.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.4.1',
    context: 'Bazı filozoflar Allah’ın varlığını evrendeki düzenden (nizam delili), bazıları ise her şeyin bir ilk sebebi olması gerektiğinden (illiyet delili) hareketle açıklamıştır. Bazıları ise inancın akılla kanıtlanamayacağını savunmuştur.',
    prompt: 'İnançla ilgili iki felsefi yaklaşımı açıklayınız. Bu yaklaşımları sorgulayarak kendi değerlendirmenizi yazınız.',
    answer: 'Nizam (düzen) delili: Evrendeki uyum ve düzen, bilinçli bir düzenleyicinin varlığını gösterir. İlliyet (sebeplilik) delili: Her şeyin bir sebebi vardır; sebepler sonsuza kadar gidemez, bir ilk sebep (Allah) olmalıdır. Diğer görüş: Bazı düşünürler (ör. agnostikler) Allah’ın varlığının akılla ne kanıtlanabileceğini ne de reddedilebileceğini savunur.\nDeğerlendirme: Öğrenci gerekçeli bir görüş yazar; örneğin akılla yapılan delillerin inancı desteklediğini ama inancın yalnızca akıl yürütmeye dayanmadığını belirtebilir.',
    rubric: [
      ['Birinci yaklaşımı açıkladım.', 5],
      ['İkinci yaklaşımı açıkladım.', 5],
      ['Gerekçeli değerlendirme yaptım.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.4.2',
    context: 'Bir depremde pek çok insan hayatını kaybettikten sonra bir öğrenci “Allah iyiyse dünyada neden kötülük var?” diye soruyor.',
    prompt: 'Kötülük problemini tanımlayınız. İnsanın özgür iradesi ve imtihan kavramları açısından bu soruya verilen cevapları eleştirel biçimde değerlendiriniz.',
    answer: 'Kötülük problemi: Her şeye gücü yeten ve mutlak iyi olan bir Tanrı’nın varlığı ile dünyadaki kötülüklerin nasıl bağdaştırılacağı sorusudur.\nCevaplar: Ahlaki kötülüklerin (savaş, haksızlık) çoğu insanın özgür iradesini kötü kullanmasından kaynaklanır; özgürlük olmasaydı iyilik de anlamını yitirirdi. İslam’a göre dünya bir imtihan yeridir; zorluklar sabır, dayanışma ve olgunlaşma fırsatıdır. Doğal afetlerde insanın sorumluluğu da vardır (dayanıksız binalar, önlem alınmaması).\nEleştirel değerlendirme: Bu cevaplar her acıyı tam olarak açıklamayabilir; ancak insanı sorumluluk almaya ve acı çekenlere yardım etmeye yöneltir.',
    rubric: [
      ['Kötülük problemini tanımladım.', 4],
      ['Özgür irade ve imtihan açısından cevapları açıkladım.', 6],
      ['Eleştirel bir değerlendirme yaptım.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.4.3',
    context: 'Bir sosyal medya hesabı, “özel dualarla bütün hastalıkları iyileştirdiğini” söyleyerek insanlardan para topluyor.',
    prompt: 'Din istismarını tanımlayınız. İnsanların bu tür kişi ve hareketlere yönelmesinin iki nedenini sorgulayınız ve korunma yollarını yazınız.',
    answer: 'Din istismarı: Dinî duyguların ve inançların kişisel çıkar, para ya da güç elde etmek için kötüye kullanılmasıdır.\nNedenler: Dinî bilginin doğru kaynaklardan öğrenilmemesi; çaresizlik, hastalık ve yalnızlık gibi zor durumlar; kolay ve mucizevi çözümlere inanma isteği.\nKorunma: Dini güvenilir kaynaklardan (Kur’an, sahih bilgi, uzman din görevlileri) öğrenmek; akıl ve eleştirel düşünceyi kullanmak; para isteyen “mucize” vaatlerine şüpheyle yaklaşmak; hastalıkta doktora başvurmak.',
    rubric: [
      ['Din istismarını tanımladım.', 4],
      ['İki nedeni sorguladım.', 6],
      ['Korunma yollarını yazdım.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.4.4',
    context: '“Göklerde ve yerde olanların hepsi Allah’ı tesbih eder... Göklerin ve yerin mülkü O’nundur; diriltir ve öldürür... O, ilk ve sondur; zahir ve batındır; O her şeyi bilendir... Nerede olursanız O sizinle beraberdir...” (Hadîd suresi, 1-5. ayetler, kısa meal)',
    prompt: 'Ayetlerde Allah’ın hangi sıfatlarına değinildiğini yazınız. “Nerede olursanız O sizinle beraberdir” ifadesinin insanın davranışlarına etkisini tahlil ediniz.',
    answer: 'Sıfatlar: Her şeyin sahibi olması (mülk), diriltip öldürmesi (hayat ve kudret), ilk ve son olması (ezelî ve ebedî), her şeyi bilmesi (ilim), her an insanla beraber olması.\nEtki: Allah’ın her an kendisiyle beraber olduğunu bilen insan, kimse görmese bile doğru davranmaya çalışır (iç denetim). Yalnız ve çaresiz hissetmez, güven duyar. Sorumluluk bilinci gelişir.',
    rubric: [
      ['Sıfatları yazdım.', 5],
      ['İfadenin davranışa etkisini tahlil ettim.', 5],
    ],
  },
  {
    outcome: 'DKAB.11.5.1',
    context: 'Yahudilik ve Hristiyanlık, İslam ile birlikte “İbrahimî dinler” olarak anılır. Yahudilik Hz. Musa’ya, Hristiyanlık Hz. İsa’ya dayanır.',
    prompt: 'Yahudilik ve Hristiyanlığın tarihini ve temel özelliklerini kutsal kitap, inanç ve ibadet yönlerinden özetleyiniz.',
    answer: 'Yahudilik: Hz. Musa’ya indirilen Tevrat’a dayanır; kutsal kitapları Tanah’tır (Tevrat, Neviim, Ketuvim), Talmud da önemli bir kaynaktır. Tek Tanrı (Yahve) inancı ve seçilmiş millet anlayışı vardır. İbadet yeri sinagogdur; Şabat (cumartesi) kutsal gündür.\nHristiyanlık: Hz. İsa’nın mesajına dayanır; kutsal kitabı Kitab-ı Mukaddes’tir (Eski ve Yeni Ahit; İnciller Yeni Ahit’tedir). Teslis (baba, oğul, kutsal ruh) inancı yaygındır. İbadet yeri kilisedir; pazar günü ayin yapılır. Katolik, Ortodoks ve Protestan mezhepleri vardır.',
    rubric: [
      ['Yahudiliği tarihi ve kutsal kitabıyla özetledim.', 4],
      ['Yahudiliğin inanç ve ibadetini yazdım.', 3],
      ['Hristiyanlığı tarihi ve kutsal kitabıyla özetledim.', 4],
      ['Hristiyanlığın inanç ve ibadetini yazdım.', 4],
    ],
  },
];
