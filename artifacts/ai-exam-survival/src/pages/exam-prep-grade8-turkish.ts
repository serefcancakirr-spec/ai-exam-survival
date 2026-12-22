// Stage 33A: grade 8 Türkçe open-ended "yazılı" questions, 3 per LGS topic (2019 program, T.8.x outcomes). Texts written for the app.
import type { OpenSeed } from './exam-prep-grade8';

export const TURKISH_OPEN: OpenSeed[] = [
  // Paragraf
  {
    topic: 'Paragraf',
    context: 'Kitap okumak yalnızca bilgi edinmenin yolu değildir. Okuduğumuz her hikâye bizi başka hayatların içine taşır; farklı insanların neler hissettiğini, neden öyle davrandığını anlamamızı sağlar. Bu yüzden düzenli okuyan kişiler, çevrelerindeki insanlara karşı daha anlayışlı olur.',
    prompt: 'Bu paragrafın konusunu ve ana düşüncesini yazınız.',
    answer: 'Konu: Kitap okumanın insana etkisi.\nAna düşünce: Kitap okumak, başkalarının duygularını ve davranışlarını anlamamızı sağlayarak bizi daha anlayışlı kılar.',
    rubric: [
      ['Konuyu “kitap okumanın insana etkisi” anlamında yazdım.', 5],
      ['Ana düşünceyi “okumak insanı daha anlayışlı yapar” anlamında yazdım.', 5],
    ],
  },
  {
    topic: 'Paragraf',
    context: 'Fotosentez, yeşil bitkilerin ışık enerjisini kullanarak kendi besinlerini üretmesidir. Örneğin evdeki bir saksı çiçeği pencere kenarına konduğunda yaprakları canlı kalır, karanlık bir köşede ise zamanla sararır. Bu süreç, yeryüzündeki canlıların soluduğu oksijenin de kaynağıdır.',
    prompt: 'Bu paragrafta hangi iki düşünceyi geliştirme yolu kullanılmıştır? Örnek cümlelerle gösteriniz. Paragrafın anlatım biçimi nedir?',
    answer: 'Tanımlama: “Fotosentez, yeşil bitkilerin ışık enerjisini kullanarak kendi besinlerini üretmesidir.”\nÖrneklendirme: “Örneğin evdeki bir saksı çiçeği…” cümlesi.\nAnlatım biçimi: açıklayıcı (bilgilendirici) anlatım.',
    rubric: [
      ['Tanımlamayı örnek cümlesiyle gösterdim.', 4],
      ['Örneklendirmeyi örnek cümlesiyle gösterdim.', 4],
      ['Anlatım biçimini açıklayıcı (bilgilendirici) olarak yazdım.', 2],
    ],
  },
  {
    topic: 'Paragraf',
    context: '',
    prompt: '“Teknolojinin günlük hayatımıza etkisi” konusunda, ana düşüncesi açıkça anlaşılan, en az üç cümlelik bir paragraf yazınız.',
    answer: 'Örnek paragraf:\n“Teknoloji, günlük hayatımızı büyük ölçüde kolaylaştırmıştır. Eskiden günler süren yazışmalar bugün birkaç saniyede yapılabilmektedir. Ancak teknolojiyi bilinçli kullanmazsak ailemize ve arkadaşlarımıza ayırdığımız zaman azalabilir. Bu yüzden teknolojiden yararlanırken ölçülü olmalıyız.”',
    rubric: [
      ['Paragrafım verilen konuyla ilgili.', 3],
      ['Paragrafımın ana düşüncesi açıkça anlaşılıyor.', 4],
      ['En az üç cümle yazdım; cümleler birbirine anlamca bağlı.', 3],
    ],
  },

  // Cümlede Anlam
  {
    topic: 'Cümlede Anlam',
    context: 'I. Yağmur yağdığı için maç ertelendi.\nII. Sınavı kazanmak için her gün düzenli çalışıyor.',
    prompt: 'Bu cümlelerden hangisi neden-sonuç, hangisi amaç-sonuç ilişkisi taşır? Farkı açıklayınız.',
    answer: 'I. neden-sonuç: Maçın ertelenmesinin nedeni yağmurun yağmasıdır; olay gerçekleşmiştir.\nII. amaç-sonuç: Düzenli çalışmanın amacı sınavı kazanmaktır; amaç henüz gerçekleşmemiştir.',
    rubric: [
      ['I. cümlenin neden-sonuç olduğunu açıkladım.', 5],
      ['II. cümlenin amaç-sonuç olduğunu açıkladım.', 5],
    ],
  },
  {
    topic: 'Cümlede Anlam',
    context: 'I. Türkiye’nin en yüksek dağı Ağrı Dağı’dır.\nII. Bu kitap, yazarın okuduğum en etkileyici eseridir.',
    prompt: 'Bu cümleleri öznel ve nesnel olarak sınıflandırınız. Gerekçesini yazınız.',
    answer: 'I. nesnel: Doğruluğu ölçülerek kanıtlanabilir, kişiden kişiye değişmez.\nII. öznel: “En etkileyici” ifadesi kişisel bir görüş bildirir; kanıtlanamaz, kişiden kişiye değişebilir.',
    rubric: [
      ['I. cümlenin nesnel olduğunu gerekçesiyle yazdım.', 5],
      ['II. cümlenin öznel olduğunu gerekçesiyle yazdım.', 5],
    ],
  },
  {
    topic: 'Cümlede Anlam',
    context: '',
    prompt: 'Koşul-sonuç ilişkisi taşıyan bir cümle ve karşılaştırma içeren bir cümle yazınız.',
    answer: 'Örnek cevaplar:\nKoşul-sonuç: “Erken yatarsan sabah dinç uyanırsın.”\nKarşılaştırma: “Bu yıl okulumuzun bahçesi geçen yıla göre daha yeşil.”',
    rubric: [
      ['Koşul-sonuç bildiren doğru bir cümle yazdım.', 5],
      ['Karşılaştırma içeren doğru bir cümle yazdım.', 5],
    ],
  },

  // Sözcükte Anlam
  {
    topic: 'Sözcükte Anlam',
    context: 'I. Kardeşim ağır bir çanta taşıyordu.\nII. Arkadaşının söyledikleri ona çok ağır geldi.\nIII. Fizikte ağırlık, bir cisme etki eden yer çekimi kuvvetidir.',
    prompt: 'Bu cümlelerde geçen “ağır / ağırlık” sözcüklerinin her birinin hangi anlamda (gerçek, mecaz, terim) kullanıldığını yazınız.',
    answer: 'I. gerçek anlam: kütlesi fazla olan.\nII. mecaz anlam: kırıcı, incitici.\nIII. terim anlam: fizik biliminde özel bir kavramı karşılar.',
    rubric: [
      ['I. cümle için gerçek anlamı yazdım.', 3],
      ['II. cümle için mecaz anlamı yazdım.', 3],
      ['III. cümle için terim anlamı yazdım.', 4],
    ],
  },
  {
    topic: 'Sözcükte Anlam',
    context: '',
    prompt: '“Etekleri zil çalmak” deyiminin anlamını yazınız ve bu deyimi kendi kuracağınız bir cümlede kullanınız.',
    answer: 'Anlamı: çok sevinmek.\nÖrnek cümle: “Yarıyıl tatilinde dedesine gideceğini öğrenince Elif’in etekleri zil çaldı.”',
    rubric: [
      ['Deyimin anlamını “çok sevinmek” olarak yazdım.', 5],
      ['Deyimi anlamına uygun bir cümlede kullandım.', 5],
    ],
  },
  {
    topic: 'Sözcükte Anlam',
    context: 'Misafirler yavaş yavaş salona geçti; çocuklar ise bahçede güle oynaya top oynuyordu.',
    prompt: 'Bu cümledeki iki ikilemeyi bulunuz ve cümleye kattıkları anlamı yazınız.',
    answer: '“yavaş yavaş”: acele etmeden, ağır ağır anlamı katar; hareketin biçimini pekiştirir.\n“güle oynaya”: neşe içinde, eğlenerek anlamı katar.',
    rubric: [
      ['“yavaş yavaş” ikilemesini bulup anlamını yazdım.', 5],
      ['“güle oynaya” ikilemesini bulup anlamını yazdım.', 5],
    ],
  },

  // Fiilimsiler
  {
    topic: 'Fiilimsiler',
    context: 'Okumayı çok seven Elif, kütüphaneye gidince saatlerce kitapların arasında kalır.',
    prompt: 'Yukarıdaki cümlede bulunan üç fiilimsiyi yazınız ve her birinin türünü (isim-fiil, sıfat-fiil, zarf-fiil) belirtiniz.',
    answer: '“okumayı”: isim-fiil (-ma eki; “okuma” bir eylemin adıdır).\n“seven”: sıfat-fiil (-en eki; “Elif” ismini niteler).\n“gidince”: zarf-fiil (-ince eki; “kalır” eyleminin zamanını bildirir).',
    rubric: [
      ['“okumayı” sözcüğünü buldum ve isim-fiil olduğunu yazdım.', 5],
      ['“seven” sözcüğünü buldum ve sıfat-fiil olduğunu yazdım.', 5],
      ['“gidince” sözcüğünü buldum ve zarf-fiil olduğunu yazdım.', 5],
    ],
  },
  {
    topic: 'Fiilimsiler',
    context: 'I. Yürümek sağlığımıza çok iyi gelir.\nII. Ali koşarak otobüse yetişti.',
    prompt: 'Bu cümlelerdeki fiilimsileri bulunuz. Türlerini ve cümleye kattıkları anlamı (görevlerini) yazınız.',
    answer: 'I. “Yürümek”: isim-fiil (-mek). Bir eylemin adıdır; cümlede “sağlığımıza iyi gelen” şeyi bildirir.\nII. “koşarak”: zarf-fiil (-arak). “yetişti” eyleminin nasıl yapıldığını (durumunu) bildirir.',
    rubric: [
      ['“Yürümek” sözcüğünü isim-fiil olarak belirleyip görevini yazdım.', 5],
      ['“koşarak” sözcüğünü zarf-fiil olarak belirleyip görevini yazdım.', 5],
    ],
  },
  {
    topic: 'Fiilimsiler',
    context: 'Kırılan vazoyu annem dikkatle yapıştırdı.',
    prompt: 'Bu cümledeki sıfat-fiili, aldığı eki ve nitelediği ismi yazınız. Sonra içinde sıfat-fiil bulunan bir cümle kurunuz.',
    answer: 'Sıfat-fiil: “kırılan”, eki: -an, nitelediği isim: “vazo”.\nÖrnek cümle: “Okunacak kitapları masaya bıraktım.” (okunacak: sıfat-fiil)',
    rubric: [
      ['Sıfat-fiili “kırılan” olarak buldum.', 3],
      ['Ekini (-an) ve nitelediği ismi (vazo) yazdım.', 3],
      ['Sıfat-fiil içeren doğru bir cümle kurdum.', 4],
    ],
  },

  // Cümlenin Ögeleri
  {
    topic: 'Cümlenin Ögeleri',
    context: 'Dün akşam babam pazardan taze meyve getirdi.',
    prompt: 'Bu cümlenin ögelerini bulunuz.',
    answer: 'getirdi: yüklem\nbabam: özne\ntaze meyve: nesne (belirtisiz nesne)\npazardan: dolaylı tümleç (yer tamlayıcısı)\nDün akşam: zarf tümleci',
    rubric: [
      ['Yüklemi ve özneyi doğru buldum.', 4],
      ['Nesneyi (taze meyve) doğru buldum.', 3],
      ['Dolaylı tümleci ve zarf tümlecini doğru buldum.', 3],
    ],
  },
  {
    topic: 'Cümlenin Ögeleri',
    context: 'I. Ali kitabı masaya bıraktı.\nII. Ali kırtasiyeden bir kitap aldı.',
    prompt: 'Bu cümlelerdeki nesneleri bulunuz. Hangisinin belirtili, hangisinin belirtisiz nesne olduğunu gerekçesiyle yazınız.',
    answer: 'I. “kitabı”: belirtili nesne; “-ı” hâl ekini almıştır, belli bir kitaptan söz edilir.\nII. “bir kitap”: belirtisiz nesne; hâl eki almamıştır, herhangi bir kitaptan söz edilir.',
    rubric: [
      ['I. cümlede belirtili nesneyi gerekçesiyle buldum.', 5],
      ['II. cümlede belirtisiz nesneyi gerekçesiyle buldum.', 5],
    ],
  },
  {
    topic: 'Cümlenin Ögeleri',
    context: 'Sabah erkenden yola çıktık.',
    prompt: 'Bu cümlenin öznesini bulunuz ve nasıl bulduğunuzu açıklayınız. Cümlenin diğer ögelerini yazınız.',
    answer: 'Özne gizlidir: “biz”. Yüklemdeki “-k” (1. çoğul kişi) eki öznenin “biz” olduğunu gösterir.\nçıktık: yüklem, yola: dolaylı tümleç, Sabah erkenden: zarf tümleci.',
    rubric: [
      ['Öznenin gizli özne “biz” olduğunu yazdım.', 5],
      ['Yüklemdeki kişi ekinden yararlandığımı açıkladım.', 2],
      ['Diğer ögeleri doğru yazdım.', 3],
    ],
  },

  // Fiilde Çatı
  {
    topic: 'Fiilde Çatı',
    context: 'I. Bahçıvan ağaçları budadı.\nII. Ağaçlar budandı.',
    prompt: 'Bu cümlelerin yüklemlerini öznesine göre (etken, edilgen) inceleyiniz. Gerekçesini yazınız.',
    answer: 'I. etken: İşi yapan (bahçıvan) bellidir; özne gerçek öznedir.\nII. edilgen: İşi yapan belli değildir; “ağaçlar” sözde öznedir. Yüklem “-n” ekiyle edilgen olmuştur.',
    rubric: [
      ['I. cümlenin etken çatılı olduğunu gerekçesiyle yazdım.', 5],
      ['II. cümlenin edilgen çatılı olduğunu gerekçesiyle yazdım.', 5],
    ],
  },
  {
    topic: 'Fiilde Çatı',
    context: 'I. Bebek mışıl mışıl uyudu.\nII. Çocuk bütün kitabı bir günde okudu.',
    prompt: 'Bu cümlelerin yüklemlerini nesnesine göre (geçişli, geçişsiz) inceleyiniz. Nasıl karar verdiğinizi yazınız.',
    answer: 'I. “uyudu”: geçişsizdir; nesne alamaz (“neyi uyudu?” sorusu sorulamaz).\nII. “okudu”: geçişlidir; nesne almıştır (“neyi okudu?” → bütün kitabı).',
    rubric: [
      ['“uyudu” fiilinin geçişsiz olduğunu gerekçesiyle yazdım.', 5],
      ['“okudu” fiilinin geçişli olduğunu gerekçesiyle yazdım.', 5],
    ],
  },
  {
    topic: 'Fiilde Çatı',
    context: 'Mektup postayla gönderildi.',
    prompt: 'Bu cümlenin neden edilgen çatılı olduğunu açıklayınız. Cümleyi anlamını koruyarak etken çatılı bir cümleye dönüştürünüz.',
    answer: 'Yüklem “gönder-il-di” edilgen ekini almıştır; işi yapan belli değildir, “mektup” sözde öznedir.\nÖrnek etken cümle: “Annem mektubu postayla gönderdi.”',
    rubric: [
      ['Edilgenliğin nedenini (işi yapanın belli olmaması, -il eki) açıkladım.', 5],
      ['Cümleyi işi yapanı belli olan etken bir cümleye dönüştürdüm.', 5],
    ],
  },

  // Cümle Türleri
  {
    topic: 'Cümle Türleri',
    context: 'I. Hava bugün çok güzel.\nII. Kuşlar ağaçlara kondu.',
    prompt: 'Bu cümleleri yüklemin türüne göre sınıflandırınız. Gerekçesini yazınız.',
    answer: 'I. isim cümlesi: Yüklem “güzel” isim soylu bir sözcüktür.\nII. fiil cümlesi: Yüklem “kondu” çekimli bir fiildir.',
    rubric: [
      ['I. cümlenin isim cümlesi olduğunu gerekçesiyle yazdım.', 5],
      ['II. cümlenin fiil cümlesi olduğunu gerekçesiyle yazdım.', 5],
    ],
  },
  {
    topic: 'Cümle Türleri',
    context: 'I. Akşam olunca sokak lambaları yandı.\nII. Ders bitti, öğrenciler bahçeye çıktı.\nIII. Kitabımı bitirdim.',
    prompt: 'Bu cümleleri yapısına göre (basit, birleşik, sıralı) sınıflandırınız.',
    answer: 'I. birleşik cümle: “Akşam olunca” fiilimsili yan cümlesi temel cümleye bağlıdır.\nII. sıralı cümle: İki bağımsız cümle virgülle sıralanmıştır.\nIII. basit cümle: Tek yargı vardır.',
    rubric: [
      ['I. cümlenin birleşik cümle olduğunu yazdım.', 4],
      ['II. cümlenin sıralı cümle olduğunu yazdım.', 3],
      ['III. cümlenin basit cümle olduğunu yazdım.', 3],
    ],
  },
  {
    topic: 'Cümle Türleri',
    context: 'I. Bu soruyu çözemeyen yoktu.\nII. Yarın sinemaya gelecek misin?',
    prompt: 'Bu cümleleri anlamına göre inceleyiniz. I. cümlenin biçim ve anlam bakımından özelliğini açıklayınız.',
    answer: 'I. biçimce olumsuz, anlamca olumlu bir cümledir: “Herkes bu soruyu çözdü.” anlamı taşır.\nII. soru cümlesidir (olumlu soru).',
    rubric: [
      ['I. cümlenin biçimce olumsuz, anlamca olumlu olduğunu açıkladım.', 6],
      ['II. cümlenin soru cümlesi olduğunu yazdım.', 4],
    ],
  },

  // Yazım Kuralları
  {
    topic: 'Yazım Kuralları',
    context: 'I. Bizde bu konuda sizin gibi düşünüyoruz.\nII. Herşey planladığımız gibi gitti.\nIII. Yaz tatilinde Ankaraya gideceğiz.',
    prompt: 'Her cümlede bir yazım yanlışı vardır. Yanlışları bulup doğrusunu yazınız ve hangi kurala uymadığını belirtiniz.',
    answer: 'I. “Bizde” → “Biz de”: “de” bağlacı ayrı yazılır.\nII. “Herşey” → “Her şey”: “her” sözcüğü ayrı yazılır.\nIII. “Ankaraya” → “Ankara’ya”: özel isimlere gelen çekim ekleri kesme işaretiyle ayrılır.',
    rubric: [
      ['“Biz de” düzeltmesini kuralıyla yazdım.', 3],
      ['“Her şey” düzeltmesini kuralıyla yazdım.', 3],
      ['“Ankara’ya” düzeltmesini kuralıyla yazdım.', 4],
    ],
  },
  {
    topic: 'Yazım Kuralları',
    context: 'I. Öyleki herkes şaşırdı.\nII. Akşam bize gelecekmisin?',
    prompt: 'Bu cümlelerdeki yazım yanlışlarını düzeltiniz. “ki” ve “mi” sözcüklerinin yazımıyla ilgili kuralı yazınız.',
    answer: 'I. “Öyle ki herkes şaşırdı.”: Bağlaç olan “ki” ayrı yazılır.\nII. “Akşam bize gelecek misin?”: Soru eki “mi” her zaman ayrı yazılır.',
    rubric: [
      ['“Öyle ki” düzeltmesini ve bağlaç “ki” kuralını yazdım.', 5],
      ['“gelecek misin” düzeltmesini ve “mi” kuralını yazdım.', 5],
    ],
  },
  {
    topic: 'Yazım Kuralları',
    context: 'a) TBMM + -e\nb) 1923 + -de\nc) TDK + -in',
    prompt: 'Verilen kısaltma ve sayılara ekleri kurallara uygun biçimde getirerek yazınız. Ekin biçimini nasıl belirlediğinizi açıklayınız.',
    answer: 'a) TBMM’ye: “te-be-me-me” diye okunur, son ses “e” olduğu için “-ye” gelir.\nb) 1923’te: “… yirmi üç” diye okunur, sert ünsüzle bittiği için “-te” gelir.\nc) TDK’nin: “te-de-ke” diye okunur, son ses “e” olduğu için “-nin” gelir.\nEkler kesme işaretiyle ayrılır ve okunuşa göre getirilir.',
    rubric: [
      ['TBMM’ye biçimini yazdım.', 3],
      ['1923’te biçimini yazdım.', 3],
      ['TDK’nin biçimini yazıp eklerin okunuşa göre getirildiğini açıkladım.', 4],
    ],
  },

  // Noktalama İşaretleri
  {
    topic: 'Noktalama İşaretleri',
    context: 'I. Pazardan elma ( ) armut ve portakal aldık ( )\nII. Öğretmenimiz sordu ( ) “Ödevini getirdin mi ( )”',
    prompt: 'Ayraç içindeki yerlere uygun noktalama işaretlerini yazınız ve birinin kullanılma nedenini açıklayınız.',
    answer: 'I. Pazardan elma, armut ve portakal aldık.\nVirgül eş görevli sözcükleri ayırır; nokta cümlenin sonuna konur.\nII. Öğretmenimiz sordu: “Ödevini getirdin mi?”\nİki nokta alıntı cümleden önce konur; soru işareti soru bildiren cümlenin sonuna konur.',
    rubric: [
      ['I. cümlede virgül ve noktayı doğru yere koydum.', 5],
      ['II. cümlede iki nokta ve soru işaretini doğru yere koydum.', 5],
    ],
  },
  {
    topic: 'Noktalama İşaretleri',
    context: 'Ankaraya, Türkçede, Türklük, İstanbullu',
    prompt: 'Bu sözcüklerden kesme işaretiyle yazılması gerekeni bulup doğru yazınız. Diğerlerinde neden kesme işareti kullanılmadığını açıklayınız.',
    answer: 'Kesme işareti gereken: “Ankara’ya” (özel isme gelen çekim eki).\n“Türklük” ve “İstanbullu”: Özel isimlere gelen yapım ekleri kesme işaretiyle ayrılmaz.\n“Türkçede”: Dil adlarına gelen ekler kesme işaretiyle ayrılmaz.',
    rubric: [
      ['“Ankara’ya” sözcüğünü kesme işaretiyle doğru yazdım.', 4],
      ['Yapım eki alan sözcüklerde kesme kullanılmadığını açıkladım.', 3],
      ['“Türkçede” sözcüğünün kesmesiz yazıldığını açıkladım.', 3],
    ],
  },
  {
    topic: 'Noktalama İşaretleri',
    context: '',
    prompt: 'Virgülün iki farklı kullanım yerini yazınız ve her birine bir örnek cümle veriniz.',
    answer: 'Örnek cevaplar:\n• Eş görevli sözcükleri ayırmak için: “Çantama defter, kalem ve silgi koydum.”\n• Hitap sözcüklerinden sonra: “Sevgili arkadaşım, mektubunu aldım.”\n• Sıralı cümleleri ayırmak için: “Kapıyı açtı, içeri girdi.”',
    rubric: [
      ['Virgülün birinci kullanım yerini örneğiyle yazdım.', 5],
      ['Virgülün farklı ikinci kullanım yerini örneğiyle yazdım.', 5],
    ],
  },

  // Söz Sanatları
  {
    topic: 'Söz Sanatları',
    context: 'Rüzgâr pencereye vurup içeri girmek için yalvarıyordu.',
    prompt: 'Bu cümlede hangi söz sanatı vardır? Gerekçesini yazınız.',
    answer: 'Kişileştirme (teşhis) vardır: İnsana ait bir özellik olan “yalvarmak” rüzgâra verilmiştir.',
    rubric: [
      ['Söz sanatının kişileştirme olduğunu yazdım.', 5],
      ['İnsana ait “yalvarmak” özelliğinin rüzgâra verildiğini açıkladım.', 5],
    ],
  },
  {
    topic: 'Söz Sanatları',
    context: 'Kar, beyaz bir yorgan gibi kasabanın üstünü örttü.',
    prompt: 'Bu cümledeki benzetmenin ögelerini (benzeyen, kendisine benzetilen, benzetme yönü, benzetme edatı) yazınız.',
    answer: 'Benzeyen: kar\nKendisine benzetilen: yorgan\nBenzetme yönü: beyazlık ve her yeri örtmesi\nBenzetme edatı: gibi',
    rubric: [
      ['Benzeyeni (kar) yazdım.', 3],
      ['Kendisine benzetileni (yorgan) yazdım.', 3],
      ['Benzetme yönünü yazdım.', 2],
      ['Benzetme edatını (gibi) yazdım.', 2],
    ],
  },
  {
    topic: 'Söz Sanatları',
    context: 'Maçı kazandığımızı duyunca sevincimizden gözyaşlarımız sel oldu.',
    prompt: 'Bu cümlede hangi söz sanatı vardır? Gerekçesini yazınız. Konuşturma (intak) sanatına örnek bir cümle yazınız.',
    answer: 'Abartma (mübalağa) vardır: Gözyaşlarının sel olması, durumun olduğundan çok büyük gösterilmesidir.\nKonuşturma örneği: “Ağaç, dallarını sallayarak ‘Beni kesmeyin!’ dedi.”',
    rubric: [
      ['Söz sanatının abartma olduğunu gerekçesiyle yazdım.', 5],
      ['İnsan dışı bir varlığı konuşturan doğru bir cümle yazdım.', 5],
    ],
  },

  // Sözel Mantık
  {
    topic: 'Sözel Mantık',
    context: 'Duru, Ece, Ali ve Can bir koşu yarışına katılmıştır.\n• Duru birinci olmuştur.\n• Ece, Can’dan önce bitiş çizgisine ulaşmıştır.\n• Ali, Ece’den hemen sonra gelmiştir.\n• Can, Ali’den sonra gelmiştir.',
    prompt: 'Yarışın birincisinden sonuncusuna kadar sıralamasını yazınız. Nasıl bulduğunuzu açıklayınız.',
    answer: 'Duru 1. olduğuna göre diğerleri 2–4. sıralardadır. Ali, Ece’den hemen sonra; Can da hem Ece’den hem Ali’den sonradır. Bu durumda Ece 2., Ali 3., Can 4. olur.\nSıralama: Duru, Ece, Ali, Can.',
    rubric: [
      ['Sıralamayı Duru, Ece, Ali, Can olarak buldum.', 6],
      ['İpuçlarını kullanarak nasıl bulduğumu açıkladım.', 4],
    ],
  },
  {
    topic: 'Sözel Mantık',
    context: 'Arda, Bora ve Cem’in her biri farklı bir etkinliğe katılıyor: satranç, resim ve yüzme.\n• Arda yüzmeye katılmıyor.\n• Resim etkinliğine katılan Bora değildir.\n• Cem satranç oynuyor.',
    prompt: 'Her öğrencinin hangi etkinliğe katıldığını bulunuz. Çözüm yolunuzu yazınız.',
    answer: 'Cem satranç oynuyor. Geriye resim ve yüzme kalır. Arda yüzmeye katılmadığına göre resme katılır. Bora da yüzmeye katılır (resme katılmadığı bilgisi de bunu doğrular).\nCem: satranç, Arda: resim, Bora: yüzme.',
    rubric: [
      ['Cem’in satranç oynadığını yazdım.', 3],
      ['Arda’nın resme katıldığını buldum.', 4],
      ['Bora’nın yüzmeye katıldığını buldum.', 3],
    ],
  },
  {
    topic: 'Sözel Mantık',
    context: 'Dört katlı bir apartmanın her katında bir kişi oturuyor: Ayla, Berk, Cansu ve Doruk.\n• Berk en üst katta (4. kat) oturuyor.\n• Ayla, Cansu’nun hemen bir alt katında oturuyor.\n• Doruk 1. katta oturmuyor.',
    prompt: 'Kimin hangi katta oturduğunu bulunuz. Çözüm yolunuzu yazınız.',
    answer: 'Berk 4. kattadır; 1, 2 ve 3. katlar kalır. Ayla ile Cansu art arda iki katta oturur. Doruk 2. katta olsaydı Ayla ile Cansu 1 ve 3. katlarda olurdu; bunlar art arda değildir. Bu yüzden Doruk 3. kattadır, Ayla 1. katta, Cansu 2. kattadır.',
    rubric: [
      ['Doruk’un 3. katta oturduğunu buldum.', 4],
      ['Ayla’nın 1., Cansu’nun 2. katta oturduğunu buldum.', 4],
      ['Çözüm yolumu açıkladım.', 2],
    ],
  },
];
