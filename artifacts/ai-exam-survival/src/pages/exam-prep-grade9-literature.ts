// Stage 33B-1: grade 9 Türk Dili ve Edebiyatı open-ended "yazılı" questions, 5 per theme (the program repeats the same skill codes
// TDE2.x reading / TDE4.x writing in every theme). Poems and texts are original, written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

const POEM_RIVER = 'Dağların koynunda uyur ırmaklar,\nSabahı bekler gibi sessiz, derin;\nRüzgâr bir masal fısıldar kulağa,\nKoşar umut gibi peşinden serin.';
const STORY_BAKER =
  'Kasabanın tek fırınının önü her sabah kalabalık olurdu. Fırıncı Hasan Usta, parası yetmeyen yaşlılara ekmeği “Yarın getirirsin.” diyerek verirdi. Bir sabah dükkânın camına “Bugün kapalıyız.” yazılı bir kâğıt asıldı. Ertesi gün fırın yine açıldığında, camda yeni bir kâğıt vardı: “Dün yolu kapanan köye ekmek götürdük. Borcu olanlar, bugünkü ekmeği o köyün çocuklarına ısmarlamış sayılır.”';
const POEM_LAMP = 'Gece bir yorgun yolcu, kapımda durur,\nLamba ışığı ince bir dal gibi;\nPencerem bir göz, yolları sorar,\nYüreğim sabaha açılan bir kapı.';

export const LITERATURE9_OPEN: MaarifSeed[] = [
  // Sözün İnceliği
  {
    topic: 'Sözün İnceliği',
    outcome: 'TDE2.2',
    context: POEM_RIVER,
    prompt: 'Bu dörtlükte kişileştirme ve benzetme sanatlarına birer örnek gösteriniz. Şairin bu sanatlarla anlatımına kattığı anlamı açıklayınız.',
    answer: 'Kişileştirme: “Dağların koynunda uyur ırmaklar” (ırmaklara uyuma, dağlara koyun verilmiş) ya da “Rüzgâr bir masal fısıldar”.\nBenzetme: “Koşar umut gibi” (rüzgârın koşması umuda benzetilmiş) ya da “Sabahı bekler gibi”.\nKatkı: Doğa canlı ve insana yakın gösterilir; dörtlük sakinlik ve umut duygusunu daha etkili yansıtır.',
    rubric: [
      ['Kişileştirmeye doğru örnek gösterdim.', 4],
      ['Benzetmeye doğru örnek gösterdim.', 4],
      ['Sanatların anlatıma katkısını açıkladım.', 7],
    ],
  },
  {
    topic: 'Sözün İnceliği',
    outcome: 'TDE2.2',
    context: POEM_LAMP,
    prompt: 'Bu dörtlükte şairin hissettiği duyguyu belirleyiniz ve bu duyguyu yansıtan iki sözü metinden kanıt olarak yazınız.',
    answer: 'Duygu: Bekleyiş, özlem ve sonunda umut (yalnızlık içinde sabaha, yarına duyulan umut).\nKanıtlar: “Pencerem bir göz, yolları sorar” (birini/bir şeyi bekleme, özlem); “Yüreğim sabaha açılan bir kapı” (umut); “Gece bir yorgun yolcu” (yorgunluk, yalnızlık).',
    rubric: [
      ['Duyguyu belirledim.', 5],
      ['Birinci kanıtı yazdım.', 5],
      ['İkinci kanıtı yazdım.', 5],
    ],
  },
  {
    topic: 'Sözün İnceliği',
    outcome: 'TDE2.1',
    context: 'Bir öğrenci, sınıfta okunacak bir şiirin önce başlığına bakıyor, sonra şiiri sesli ve yavaş okuyor, anlamını bilmediği sözcüklerin altını çiziyor, en sonunda da şiirin kendisine ne düşündürdüğünü bir cümleyle not ediyor.',
    prompt: 'Öğrencinin okuma öncesi, okuma sırası ve okuma sonrasında kullandığı stratejileri yazınız. Şiir okurken bu stratejilerin neden yararlı olduğunu açıklayınız.',
    answer: 'Okuma öncesi: başlıktan tahmin yürütme. Okuma sırası: sesli ve yavaş okuma, bilinmeyen sözcükleri işaretleme. Okuma sonrası: metnin uyandırdığı düşünceyi not etme (değerlendirme).\nŞiirde ses, ritim ve imgeler önemlidir; yavaş ve sesli okuma ahengi fark ettirir; sözcükleri işaretlemek anlamı kavramayı, sonradan not almak metni yorumlamayı kolaylaştırır.',
    rubric: [
      ['Okuma öncesi stratejiyi yazdım.', 3],
      ['Okuma sırası stratejilerini yazdım.', 3],
      ['Okuma sonrası stratejiyi yazdım.', 3],
      ['Stratejilerin yararını açıkladım.', 6],
    ],
  },
  {
    topic: 'Sözün İnceliği',
    outcome: 'TDE4.2',
    context: '“Sabah, şehrin üzerine ince bir tül gibi indi.”',
    prompt: 'Bu cümledeki benzetmeyi açıklayınız. Siz de “akşam” ya da “yağmur” konusunda en az bir söz sanatı içeren, iki cümlelik edebî bir anlatım yazınız ve kullandığınız sanatın adını belirtiniz.',
    answer: 'Sabahın aydınlığı şehrin üzerine yavaşça yayılan ince, yarı saydam bir tüle benzetilmiştir (benzeyen: sabah, benzetilen: tül, benzetme edatı: gibi).\nÖrnek yazı: “Yağmur, pencereye eski bir şarkıyı fısıldıyordu. Sokaklar, yıkanmış bir çocuk yüzü gibi parlıyordu.” (kişileştirme ve benzetme).',
    rubric: [
      ['Verilen benzetmeyi açıkladım.', 4],
      ['Konuya uygun iki cümle yazdım.', 4],
      ['Cümlelerimde bir söz sanatı kullandım.', 4],
      ['Kullandığım sanatın adını doğru yazdım.', 3],
    ],
  },
  {
    topic: 'Sözün İnceliği',
    outcome: 'TDE4.3',
    context: 'Bir öğrencinin yazısından:\n“Şiiri okuyunca bende çok etkilendim. Şairin dili sade ama bir o kadarda etkileyiciydi. Acaba şair bu şiiri hangi yıl yazdı.”',
    prompt: 'Metindeki üç yazım ve noktalama yanlışını bulup doğrusunu yazınız ve ilgili kuralı açıklayınız.',
    answer: '“bende” → “ben de”: bağlaç olan “de” ayrı yazılır.\n“o kadarda” → “o kadar da”: bağlaç olan “da” ayrı yazılır.\n“yazdı.” → “yazdı?”: soru bildiren cümlenin sonuna soru işareti konur.',
    rubric: [
      ['“ben de” düzeltmesini kuralıyla yazdım.', 5],
      ['“o kadar da” düzeltmesini kuralıyla yazdım.', 5],
      ['Soru işareti düzeltmesini kuralıyla yazdım.', 5],
    ],
  },

  // Anlam Arayışı
  {
    topic: 'Anlam Arayışı',
    outcome: 'TDE2.2',
    context: STORY_BAKER,
    prompt: 'Bu hikâyenin konusunu ve ana düşüncesini yazınız. Hasan Usta’nın kişilik özelliklerinden ikisini metinden kanıtlarla açıklayınız.',
    answer: 'Konu: Bir fırıncının kasaba halkına ve zor durumdaki köye yardım etmesi.\nAna düşünce: İyilik ve paylaşma, karşılık beklenmeden yapıldığında toplumu birbirine bağlar.\nÖzellikler: Yardımsever/merhametli — parası yetmeyenlere ekmek verir; anlayışlı/cömert — borçları köy çocuklarına ısmarlanmış sayar; sorumluluk sahibi — yolu kapanan köye ekmek götürür.',
    rubric: [
      ['Konuyu yazdım.', 3],
      ['Ana düşünceyi yazdım.', 4],
      ['İki kişilik özelliğini metinden kanıtla açıkladım.', 8],
    ],
  },
  {
    topic: 'Anlam Arayışı',
    outcome: 'TDE2.1',
    context: STORY_BAKER,
    prompt: 'Hikâyenin olay örgüsünü serim, düğüm ve çözüm bölümlerine ayırınız. Hikâyenin zaman ve mekân unsurlarını yazınız.',
    answer: 'Serim: Fırının önünün kalabalık olması ve Hasan Usta’nın parası yetmeyenlere ekmek vermesi.\nDüğüm: Camda “Bugün kapalıyız.” kâğıdının asılması (merak).\nÇözüm: Ertesi gün fırının açılması ve kâğıtta köye ekmek götürüldüğünün öğrenilmesi.\nMekân: Kasaba, fırının önü. Zaman: Sabahlar; birbirini izleyen iki gün.',
    rubric: [
      ['Serim bölümünü doğru belirledim.', 3],
      ['Düğüm bölümünü doğru belirledim.', 3],
      ['Çözüm bölümünü doğru belirledim.', 3],
      ['Zaman ve mekânı yazdım.', 6],
    ],
  },
  {
    topic: 'Anlam Arayışı',
    outcome: 'TDE2.2',
    context: '“Okumak, insanın kendi penceresinden başka pencerelere bakmasıdır. Her kitap, hiç gitmediğimiz bir şehre, hiç tanımadığımız bir insanın kalbine açılan bir kapıdır. Bu yüzden çok okuyan kişi, tek bir hayata sığmaz.”',
    prompt: 'Bu paragrafın ana düşüncesini yazınız. Ana düşünceyi destekleyen iki yardımcı düşünceyi belirleyiniz.',
    answer: 'Ana düşünce: Okumak, insanın farklı hayatları ve bakış açılarını tanıyarak dünyasını genişletmesini sağlar.\nYardımcı düşünceler: Her kitap gitmediğimiz yerlere bir kapı açar; kitaplar tanımadığımız insanların duygularını anlamamızı sağlar; çok okuyan kişi “tek bir hayata sığmaz”.',
    rubric: [
      ['Ana düşünceyi doğru yazdım.', 7],
      ['İki yardımcı düşünceyi belirledim.', 8],
    ],
  },
  {
    topic: 'Anlam Arayışı',
    outcome: 'TDE4.1',
    context: 'Sizden “Hayatımı değiştiren küçük bir an” başlıklı bir paragraf yazmanız isteniyor.',
    prompt: 'Bu paragrafı yazmadan önce yapacağınız üç hazırlık adımını yazınız. Ardından konuya uygun, giriş-gelişme-sonuç bölümleri olan 5–6 cümlelik bir paragraf yazınız.',
    answer: 'Hazırlık adımları: Konuyu ve ana düşünceyi belirlemek, yaşanmış bir anı seçip ayrıntılarını not almak (beyin fırtınası), giriş-gelişme-sonuç planı yapmak, uygun bir başlık ve hedef okur belirlemek.\nParagraf: Giriş cümlesinde anı tanıtılır; gelişmede olay ve duygular anlatılır; sonuçta bu anın öğrencide bıraktığı iz veya ondan çıkarılan ders yazılır.',
    rubric: [
      ['Üç hazırlık adımı yazdım.', 6],
      ['Paragrafım konuya uygun.', 3],
      ['Giriş, gelişme ve sonuç bölümleri belli.', 4],
      ['Yazım ve noktalama kurallarına uydum.', 2],
    ],
  },
  {
    topic: 'Anlam Arayışı',
    outcome: 'TDE4.3',
    context: 'Bir öğrencinin aktarmalı cümlesi:\nDedem bana Hayat sabır ister evlat dedi.',
    prompt: 'Bu cümleyi doğrudan aktarma kurallarına göre noktalama işaretleriyle yeniden yazınız. Aynı sözü dolaylı aktarmayla da yazınız.',
    answer: 'Doğrudan aktarma: Dedem bana: “Hayat sabır ister, evlat.” dedi.\n(İki nokta isteğe bağlıdır; aktarılan söz tırnak içine alınır, büyük harfle başlar; hitaptan önce virgül konur; nokta tırnağın içindedir.)\nDolaylı aktarma: Dedem bana hayatın sabır istediğini söyledi.',
    rubric: [
      ['Aktarılan sözü tırnak içine aldım ve büyük harfle başlattım.', 5],
      ['Hitaptan önce virgül ve tırnak içinde nokta kullandım.', 4],
      ['Dolaylı aktarmayı doğru yazdım.', 6],
    ],
  },

  // Anlamın Yapı Taşları
  {
    topic: 'Anlamın Yapı Taşları',
    outcome: 'TDE2.3',
    context: '“Eski konağın bahçesinde kocaman bir dut ağacı vardı. Dalları, yorgun bir ihtiyarın kolları gibi yere doğru eğilmişti. Akşamüstleri ağacın gölgesinde serinlik, toprağın nemli kokusu ve uzaktan gelen ezan sesi birbirine karışırdı.”',
    prompt: 'Bu paragrafta kullanılan anlatım biçimini belirleyiniz. Paragraftan farklı duyulara (görme, koklama, işitme, dokunma) seslenen üç ayrıntıyı yazınız.',
    answer: 'Anlatım biçimi: Betimleme (bir yer ve varlık okurun gözünde canlandırılıyor).\nDuyular: Görme — kocaman dut ağacı, yere eğilmiş dallar; koklama — toprağın nemli kokusu; işitme — uzaktan gelen ezan sesi; dokunma — gölgenin serinliği.',
    rubric: [
      ['Anlatım biçimini betimleme olarak belirledim.', 6],
      ['Farklı duyulara seslenen üç ayrıntı yazdım.', 9],
    ],
  },
  {
    topic: 'Anlamın Yapı Taşları',
    outcome: 'TDE2.3',
    context: 'Metin 1: “Kar, gece boyunca yağdı. Sabah kasaba, beyaz bir yorganın altında sessizce uyuyordu.”\nMetin 2: “Kar, atmosferdeki su buharının 0 °C’nin altında donarak buz kristallerine dönüşmesiyle oluşur.”',
    prompt: 'İki metni amaç, dil ve anlatım açısından karşılaştırınız. Her metnin edebî mi öğretici mi olduğunu gerekçesiyle yazınız.',
    answer: 'Metin 1 edebî (sanatsal) metindir: Amacı duygu ve estetik zevk uyandırmaktır; dil mecazlı, imgeli ve kişiseldir (“beyaz yorgan”, kasabanın “uyuması”).\nMetin 2 öğretici (bilgilendirici) metindir: Amacı bilgi vermektir; dil açık, nesnel ve terim içerir, sözcükler gerçek anlamıyla kullanılır.',
    rubric: [
      ['Metin 1’i gerekçesiyle edebî metin olarak belirledim.', 5],
      ['Metin 2’yi gerekçesiyle öğretici metin olarak belirledim.', 5],
      ['Amaç ve dil farkını açıkladım.', 5],
    ],
  },
  {
    topic: 'Anlamın Yapı Taşları',
    outcome: 'TDE2.2',
    context: '“Kentlerde yeşil alanlar azaldıkça yaz aylarında sıcaklık artmaktadır. Çünkü beton ve asfalt, Güneş’ten gelen ısıyı gündüz depolayıp gece yeniden yayar. Bu nedenle şehir merkezleri, çevresindeki kırsal alanlardan birkaç derece daha sıcak olur.”',
    prompt: 'Bu metindeki neden-sonuç ilişkilerini belirleyiniz. Metnin yapısını oluşturan cümleleri (ana düşünce, açıklama, sonuç) ayırarak yazınız.',
    answer: 'Neden: Yeşil alanların azalması, beton ve asfaltın ısıyı depolayıp yayması. Sonuç: Kentlerde yaz sıcaklığının artması, şehir merkezlerinin kırsaldan daha sıcak olması.\nYapı: 1. cümle ana düşünce (yeşil alan azaldıkça sıcaklık artar); 2. cümle açıklama/gerekçe (“Çünkü…”); 3. cümle sonuç (“Bu nedenle…”).',
    rubric: [
      ['Nedenleri belirledim.', 4],
      ['Sonuçları belirledim.', 4],
      ['Metnin yapısını doğru ayırdım.', 7],
    ],
  },
  {
    topic: 'Anlamın Yapı Taşları',
    outcome: 'TDE4.2',
    context: 'Sizden okulunuzdaki kütüphaneyi tanıtan kısa bir bilgilendirici yazı hazırlamanız isteniyor.',
    prompt: 'Yazınızda kullanacağınız üç bilgi türünü (ör. açılış saatleri) belirleyiniz. Kütüphaneyi tanıtan, en az bir örnekleme ya da tanımlama içeren 4–5 cümlelik bir paragraf yazınız.',
    answer: 'Bilgi türleri: Yeri ve açılış saatleri, kitap sayısı ve türleri, ödünç alma kuralları, çalışma alanları, etkinlikler.\nParagraf: Nesnel, açık bir dille yazılmalı; “Örneğin her ay bir yazar söyleşisi düzenlenir.” gibi bir örnekleme ya da “Kütüphane, kitapların okunmak ve ödünç alınmak üzere düzenli biçimde saklandığı yerdir.” gibi bir tanımlama içermelidir.',
    rubric: [
      ['Üç uygun bilgi türü belirledim.', 5],
      ['Paragrafım bilgilendirici ve nesnel.', 4],
      ['Örnekleme ya da tanımlama kullandım.', 4],
      ['Yazım ve noktalama kurallarına uydum.', 2],
    ],
  },
  {
    topic: 'Anlamın Yapı Taşları',
    outcome: 'TDE4.3',
    context: 'Bir öğrencinin notu:\n“Geçen yaz ailemle birlikte kapadokya’ya gittik. Orada balon turuna katıldık, peri bacalarını, yer altı şehirlerini gördük. kapadokya çok güzeldi.”',
    prompt: 'Metindeki büyük harf yanlışlarını bulup doğrusunu yazınız ve kuralı açıklayınız. Metindeki virgülün hangi görevde kullanıldığını yazınız.',
    answer: '“kapadokya’ya” → “Kapadokya’ya”: Yer adları büyük harfle başlar; özel ada gelen ek kesme işaretiyle ayrılır.\n“kapadokya çok güzeldi.” → “Kapadokya çok güzeldi.”: Cümle büyük harfle başlar ve özel ad büyük harfle yazılır.\nVirgül: Eş görevli sözcükleri (peri bacalarını, yer altı şehirlerini) ayırmak ve sıralı cümleleri ayırmak için kullanılmıştır.',
    rubric: [
      ['Birinci büyük harf yanlışını kuralıyla düzelttim.', 5],
      ['İkinci büyük harf yanlışını kuralıyla düzelttim.', 5],
      ['Virgülün görevini yazdım.', 5],
    ],
  },

  // Dilin Zenginliği
  {
    topic: 'Dilin Zenginliği',
    outcome: 'TDE2.2',
    context: '• Toplantıda kimse onun fikirlerine kulak asmadı.\n• Kardeşi sınavı kazanınca annesinin gözleri doldu.',
    prompt: 'Cümlelerdeki deyimlerin anlamını yazınız. Bu deyimleri anlamına uygun olarak birer cümlede kullanınız.',
    answer: '“Kulak asmamak”: önem vermemek, dikkate almamak.\n“Gözleri dolmak”: duygulanıp ağlayacak duruma gelmek.\nÖrnek cümleler: “Uyarılarıma kulak asmadığı için yağmurda ıslandı.” “Eski fotoğrafları görünce dedemin gözleri doldu.”',
    rubric: [
      ['“Kulak asmamak” deyiminin anlamını yazdım.', 3],
      ['“Gözleri dolmak” deyiminin anlamını yazdım.', 3],
      ['İki deyimi anlamına uygun cümlede kullandım.', 4],
    ],
  },
  {
    topic: 'Dilin Zenginliği',
    outcome: 'TDE2.3',
    context: '• Kapının kolu kırılmış.\n• Kolunu masaya dayayıp düşündü.\n• Arama kurtarma ekipleri iki kola ayrıldı.',
    prompt: '“Kol” sözcüğünün her cümledeki anlamını belirleyiniz ve gerçek, mecaz ya da terim anlamlarından hangisiyle kullanıldığını yazınız. Çok anlamlılığın dile katkısını açıklayınız.',
    answer: '1. cümle: kapının tutulan kısmı — yan (benzetmeye dayalı) anlam.\n2. cümle: insan vücudunda omuzdan ele kadar olan organ — gerçek anlam.\n3. cümle: bir topluluğun ayrıldığı bölüm, grup — yan/mecaz anlam.\nÇok anlamlılık, az sözcükle çok kavram anlatmayı sağlar; dilin anlatım gücünü ve zenginliğini artırır.',
    rubric: [
      ['Üç cümledeki anlamları doğru belirledim.', 9],
      ['Çok anlamlılığın katkısını açıkladım.', 6],
    ],
  },
  {
    topic: 'Dilin Zenginliği',
    outcome: 'TDE2.3',
    context: 'Metin A: “1950 yılında Rize’de doğdum. İlkokulu köyümüzün tek odalı okulunda okudum…”\nMetin B: “Yazar 1950’de Rize’de doğdu. İlkokulu köyündeki tek odalı okulda okudu…”',
    prompt: 'Hangi metnin otobiyografi, hangisinin biyografi olduğunu gerekçesiyle yazınız. Bu türlerin iki ortak özelliğini belirtiniz.',
    answer: 'Metin A otobiyografidir: Kişi kendi hayatını birinci tekil kişi ağzından (“doğdum”, “okudum”) anlatır.\nMetin B biyografidir: Bir kişinin hayatı başka biri tarafından üçüncü tekil kişi ağzından (“doğdu”, “okudu”) anlatılır.\nOrtak özellikler: Gerçek kişilerin hayatını anlatırlar; olaylar genellikle zaman sırasına göre verilir; belgelere ve gerçek olaylara dayanırlar.',
    rubric: [
      ['Otobiyografiyi gerekçesiyle belirledim.', 5],
      ['Biyografiyi gerekçesiyle belirledim.', 5],
      ['İki ortak özellik yazdım.', 5],
    ],
  },
  {
    topic: 'Dilin Zenginliği',
    outcome: 'TDE4.2',
    context: 'Öz yaşam öykünüzün bir bölümünü yazacaksınız.',
    prompt: 'Hayatınızda önemli bir yeri olan bir olayı anlatan, en az bir deyim ve bir atasözü kullandığınız 5–6 cümlelik bir paragraf yazınız. Kullandığınız deyimin ve atasözünün altını çiziniz.',
    answer: 'Paragraf birinci tekil kişi ağzından, yaşanmış bir olayı zaman sırasıyla anlatmalıdır. Örnek: “Bisiklet sürmeyi öğrendiğim gün dizlerim yara bere içinde kalmıştı. Babam ‘Damlaya damlaya göl olur.’ derdi; her gün biraz daha denedim. Sonunda dengeyi bulduğumda ağzım kulaklarıma vardı…”',
    rubric: [
      ['Birinci kişi ağzından, yaşanmış bir olayı anlattım.', 4],
      ['Bir deyimi anlamına uygun kullandım.', 4],
      ['Bir atasözünü anlamına uygun kullandım.', 4],
      ['Yazım ve noktalama kurallarına uydum.', 3],
    ],
  },
  {
    topic: 'Dilin Zenginliği',
    outcome: 'TDE4.3',
    context: 'Bir öğrencinin öz yaşam öyküsünden:\n“Annem öyle güzel anlatırdıki saatlerce dinlerdim. Okuldaki ilk günümü hiç unutmadım. Masa’daki kitapları ilk o gün karıştırdım.”',
    prompt: 'Metindeki iki yazım yanlışını bulup doğrusunu yazınız ve ilgili kuralları açıklayınız.',
    answer: '“anlatırdıki” → “anlatırdı ki”: Bağlaç olan “ki” ayrı yazılır.\n“Masa’daki” → “Masadaki”: Cins isimlere gelen ekler kesme işaretiyle ayrılmaz (kesme işareti yalnızca özel adlarda kullanılır); “-ki” eki bitişik yazılır.',
    rubric: [
      ['“ki” bağlacının yazımını kuralıyla düzelttim.', 5],
      ['“Masadaki” yazımını kuralıyla düzelttim.', 5],
    ],
  },
];
