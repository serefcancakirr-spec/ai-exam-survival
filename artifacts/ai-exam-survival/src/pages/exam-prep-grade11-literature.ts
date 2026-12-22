// Stage 33B-3: grade 11 Türk Dili ve Edebiyatı open-ended "yazılı" questions, 5 per theme (skill codes TDE1.x–TDE4.x listed
// for the theme in the program). Texts are original, written for the app.
// The first "Bir Diyeceğim Var!" question is the sample the teacher approved in the Stage 33B-3 plan.
import type { MaarifSeed } from './exam-prep-maarif';

const KOSE_YAZISI =
  'Şehrimizin parklarında her geçen gün bir ağaç daha kesiliyor. Belediye “yeni oturma alanı” diyor; ben ise gölgesinde ders çalıştığım çınarın yerinde beton bir zemin görüyorum. Bence bir şehrin zenginliği, kaç alışveriş merkezi olduğuyla değil, çocuklarının kaç ağacın altında oynayabildiğiyle ölçülür. Sevgili okurlar, bu hafta mahallenizdeki parka bir de bu gözle bakın.';
const MAKALE =
  'Araştırmalar, düzenli kitap okuyan gençlerin kelime hazinesinin okumayanlara göre belirgin biçimde geniş olduğunu gösteriyor. Okuma, yalnızca kelime öğretmez; okurun başkalarının duygularını anlamasına, yani empati kurmasına da yardım eder. Bu nedenle okullarda her gün kısa bir okuma saatinin ayrılması, öğrencilerin hem dil hem de sosyal becerilerini güçlendirecektir.';
const MEKTUP =
  'Sevgili kardeşim,\nBuraya geleli bir ay oldu. Sabahları deniz kıyısında yürüyorum; balıkçılar ağlarını toplarken bana el sallıyor. Seni ve annemin çorbasını çok özledim. Yaz gelince sen de gel, birlikte o eski iskelede güneşin batışını izleriz.\nSeni çok seven ağabeyin';
const GEZI =
  'Sabah erkenden Safranbolu’nun dar, taş döşeli sokaklarına girdik. Ahşap cumbalı evler sanki birbirine yaslanmış, eski bir masal anlatıyordu. Arastada bir bakırcı ustası, dedesinden kalma çekiciyle ritmik vuruşlarla bir tepsiyi işliyordu. Öğle vakti Hıdırlık Tepesi’ne çıktığımızda bütün kasaba ayaklarımızın altındaydı; kırmızı kiremitli damlar güneşte parlıyordu.';
const ANI =
  'İlkokula başladığım ilk gün, annemin elini bırakmak istemediğimi hatırlıyorum. Öğretmenimiz yanıma eğildi, cebinden bir kırmızı kalem çıkarıp bana uzattı: “Bunu sen kullan, ilk harfini bununla yazalım.” O gün yazdığım titrek “a” harfi, hâlâ annemin sakladığı defterde duruyor.';
const BIYOGRAFI =
  'Yazar 1890’da bir Anadolu kasabasında doğdu. Babasını erken yaşta kaybedince annesiyle birlikte İstanbul’a göç etti. Gençliğinde gazetelerde öyküler yayımladı; ilk kitabı 1925’te çıktı. Eserlerinde Anadolu insanının yoksulluğunu ve umudunu sade bir dille anlattı. 1955’te hayatını kaybetti.';
const HIKAYE =
  'Kasabanın tek fırını sabaha karşı yanmaya başladı. İhtiyar fırıncı Rıza Efendi, ateşi küllerin altından eşelerken kapı çalındı. Gelen, yıllardır küs olduğu komşusu Hasan’dı. “Torunum hasta,” dedi Hasan, “sıcak bir çorba yapacağım, biraz ekmek...” Rıza Efendi bir an durdu, sonra fırından ilk çıkan somunu kâğıda sarıp uzattı. Sabah ezanı okunurken iki ihtiyar, yıllar sonra aynı fırının önünde çay içiyordu.';
const TIYATRO =
  'AHMET — (Pencereden bakarak) Yine yağmur başladı. Bu tarlanın hasadı da gitti demektir.\nZEHRA — (Örgüsünü bırakarak) Söyleyip durma Ahmet. Toprak bugün vermezse yarın verir.\nAHMET — Yarın, yarın... Benim yarınım kalmadı Zehra.\n(Kapı çalınır. İkisi de birbirine bakar.)';
const ROMAN =
  'Mahalle, savaştan sonra eski hâline hiç dönmedi. Selim, babasının dükkânını açmaya çalışıyor ama şehir artık başka bir şehirdi; yeni gelenler, yıkık evlerin yerine yükselen apartmanlar, ucuz fabrika malları... Kitap, Selim’in on yıl boyunca bu değişen dünyada tutunma çabasını; aşkını, kayıplarını ve kendine yeni bir hayat kurmasını anlatıyor.';
const SIIR =
  'Bir şehir düşünüyorum, adı yok,\nPencereleri sabaha açık;\nÇocuklar koşuyor sokaklarında,\nHer kapı bir ekmek kadar sıcak.';

export const LITERATURE11_OPEN: MaarifSeed[] = [
  // Bir Diyeceğim Var!
  {
    topic: 'Bir Diyeceğim Var!',
    outcome: 'TDE2.3',
    context: KOSE_YAZISI,
    prompt: 'Bu metnin köşe yazısı türünde olduğunu gösteren iki özelliği metinden kanıtla yazınız. Yazarın ana düşüncesini bir cümleyle belirtiniz.',
    answer: 'Özellikler: Yazar kişisel görüşünü açıkça ve “ben” diliyle anlatır (“Bence bir şehrin zenginliği...”). Güncel bir konuyu (parklarda ağaç kesilmesi) ele alır. Okura doğrudan seslenir, samimi bir dil kullanır (“Sevgili okurlar...”). Kısa ve kesin bir kanıta dayanma zorunluluğu yoktur.\nAna düşünce: Bir şehrin gerçek zenginliği yeşil alanları ve ağaçlarıdır; ağaçlar korunmalıdır.',
    rubric: [
      ['Birinci özelliği metinden kanıtla yazdım.', 3],
      ['İkinci özelliği metinden kanıtla yazdım.', 3],
      ['Ana düşünceyi yazdım.', 4],
    ],
  },
  {
    topic: 'Bir Diyeceğim Var!',
    outcome: 'TDE2.4',
    context: MAKALE,
    prompt: 'a) Metinde kullanılan iki düşünceyi geliştirme yolunu örnekleriyle yazınız.\nb) Bu metni köşe yazısından ayıran bir özelliği belirtiniz.',
    answer: 'a) Bilimsel verilerden / araştırmalardan yararlanma (tanık gösterme): “Araştırmalar ... gösteriyor.” Karşılaştırma: “okumayanlara göre belirgin biçimde geniş.” Örnekleme/açıklama: okumanın empati kurmaya yardımı.\nb) Makale bir düşünceyi nesnel kanıtlara ve verilere dayanarak savunur; köşe yazısı ise daha kişisel, öznel ve samimi bir anlatıma sahiptir.',
    rubric: [
      ['a) İki düşünceyi geliştirme yolunu örnekle yazdım.', 6],
      ['b) Makaleyi köşe yazısından ayırdım.', 4],
    ],
  },
  {
    topic: 'Bir Diyeceğim Var!',
    outcome: 'TDE4.3',
    context: 'Okul gazetesi için “Okulumuzda telefon kullanımı” konusunda bir köşe yazısı istenmektedir.',
    prompt: 'Konuyla ilgili görüşünüzü savunan, en az iki gerekçe içeren, okura seslenen kısa bir köşe yazısı yazınız (6–8 cümle). Yazınıza bir başlık koyunuz.',
    answer: 'Örnek: “Ekranın Ötesinde Bir Teneffüs”\nTeneffüs zili çaldığında koridorlarda artık kahkaha değil, ekran ışığı var. Bence okulda telefon yalnızca ders için ve öğretmen izniyle kullanılmalı. Birincisi, sürekli bildirimler dikkatimizi dağıtıyor ve derse odaklanmamızı zorlaştırıyor. İkincisi, teneffüslerde yüz yüze konuşmak yerine telefona bakmak arkadaşlıklarımızı zayıflatıyor. Elbette acil durumlarda ailemize ulaşabilmeliyiz; bunun için de okulun telefonu var. Sevgili okurlar, yarın bir teneffüsü telefonsuz geçirmeyi deneyin; neler kaçırdığınızı görünce şaşıracaksınız.',
    rubric: [
      ['Uygun bir başlık koydum.', 2],
      ['Görüşümü açıkça belirttim.', 3],
      ['En az iki gerekçe yazdım.', 6],
      ['Okura seslendim; yazım ve noktalama doğru.', 4],
    ],
  },
  {
    topic: 'Bir Diyeceğim Var!',
    outcome: 'TDE2.2',
    context: '“Bu konuda söyleyeceklerim bitmedi; ama kimse kulak vermezse sözümüz rüzgâra karışır gider.”',
    prompt: '“kulak vermek” ve “sözü rüzgâra karışmak” söz gruplarının metne kattığı anlamı yazınız. Bu söz gruplarını yazarın ifadeyi güçlendirmek için neden seçmiş olabileceğini açıklayınız.',
    answer: '“Kulak vermek”: dikkatle dinlemek, önemsemek. “Sözü rüzgâra karışmak”: söylenenin etkisiz kalması, boşa gitmesi.\nYazar bu deyimleri, söylediklerinin önemsenmemesinden duyduğu kaygıyı somut ve etkili bir biçimde anlatmak için seçmiştir; deyimler anlatıma canlılık ve duygu katar.',
    rubric: [
      ['İki söz grubunun anlamını yazdım.', 6],
      ['Seçilme nedenini açıkladım.', 4],
    ],
  },
  {
    topic: 'Bir Diyeceğim Var!',
    outcome: 'TDE1.2',
    context: 'Bir sınıf tartışmasında Elif “Sınavlar kaldırılmalı.” diyor ve konuşmasına şöyle devam ediyor: “Çünkü herkes sınavdan nefret ediyor. Zaten benim kuzenim de sınavsız okulda okuyor.”',
    prompt: 'Elif’in konuşmasındaki iki gerekçeyi değerlendiriniz: Bu gerekçeler görüşünü ikna edici biçimde destekliyor mu? Konuşmasını güçlendirmesi için bir öneride bulununuz.',
    answer: 'Değerlendirme: “Herkes sınavdan nefret ediyor” gerekçesi bir genellemedir; kanıta dayanmaz. “Kuzenim sınavsız okulda okuyor” tek bir kişisel örnektir; genel bir sonuç çıkarmak için yetersizdir. Bu nedenle görüşünü ikna edici biçimde desteklemez.\nÖneri: Araştırma sonuçları, uzman görüşleri ya da sınav yerine kullanılabilecek değerlendirme yöntemleri (proje, sunum) gibi somut kanıtlar sunmalı; karşı görüşü de dikkate almalıdır.',
    rubric: [
      ['Birinci gerekçeyi değerlendirdim.', 3],
      ['İkinci gerekçeyi değerlendirdim.', 3],
      ['Uygun bir öneride bulundum.', 4],
    ],
  },
  // Kültür Yolculuğu
  {
    topic: 'Kültür Yolculuğu',
    outcome: 'TDE2.3',
    context: GEZI,
    prompt: 'Metnin gezi yazısı türünde olduğunu gösteren iki özelliği metinden örnekle yazınız. Metinde öne çıkan anlatım biçimini belirtiniz.',
    answer: 'Özellikler: Yazar gezip gördüğü gerçek bir yeri (Safranbolu) birinci ağızdan anlatır (“girdik”, “çıktığımızda”). Yerin tarihî ve kültürel özelliklerini (ahşap cumbalı evler, bakırcı ustası, arasta) tanıtır. Gözlemlerini zaman sırasına göre aktarır (sabah, öğle vakti).\nAnlatım biçimi: Betimleme (cumbalı evler, kırmızı kiremitli damlar) ve öyküleme.',
    rubric: [
      ['Birinci özelliği örnekle yazdım.', 3],
      ['İkinci özelliği örnekle yazdım.', 3],
      ['Anlatım biçimini belirttim.', 4],
    ],
  },
  {
    topic: 'Kültür Yolculuğu',
    outcome: 'TDE2.1',
    context: GEZI,
    prompt: '“Ahşap cumbalı evler sanki birbirine yaslanmış, eski bir masal anlatıyordu.” cümlesindeki söz sanatını adlandırınız ve cümleye kattığı anlamı açıklayınız. Metinden duyulara seslenen iki ayrıntı yazınız.',
    answer: 'Söz sanatı: Kişileştirme (teşhis); evlere birbirine yaslanma ve masal anlatma gibi insana ait özellikler verilmiştir. Bu, evlerin eskiliğini, birbirine yakınlığını ve taşıdığı tarihî geçmişi canlı biçimde hissettirir.\nDuyusal ayrıntılar: “ritmik vuruşlar” (işitme), “kırmızı kiremitli damlar güneşte parlıyordu” (görme), “taş döşeli sokaklar” (görme/dokunma).',
    rubric: [
      ['Söz sanatını adlandırıp anlamını açıkladım.', 6],
      ['İki duyusal ayrıntı yazdım.', 4],
    ],
  },
  {
    topic: 'Kültür Yolculuğu',
    outcome: 'TDE2.3',
    context: MEKTUP,
    prompt: 'Metnin hangi türde (özel mektup, resmî yazı, dilekçe) yazıldığını gerekçesiyle belirtiniz. Bu türün iki yapı ve dil özelliğini metinden örnekle yazınız.',
    answer: 'Tür: Özel mektup; bir kişinin kardeşine duygularını ve yaşadıklarını samimi bir dille anlattığı bir metindir.\nYapı özellikleri: Hitap bölümü (“Sevgili kardeşim”), mektubun asıl bölümü, saygı/sevgi ve imza bölümü (“Seni çok seven ağabeyin”).\nDil özellikleri: Samimi ve içten bir dil (“çok özledim”), birinci kişi anlatımı, günlük konuşma diline yakınlık.',
    rubric: [
      ['Türü gerekçesiyle belirttim.', 3],
      ['Bir yapı özelliğini örnekle yazdım.', 3],
      ['Bir dil özelliğini örnekle yazdım.', 4],
    ],
  },
  {
    topic: 'Kültür Yolculuğu',
    outcome: 'TDE4.3',
    context: 'Okulunuzun bulunduğu şehirde ya da gittiğiniz bir yerde kültürel bir mekânı (müze, cami, han, çarşı vb.) gezdiğinizi düşününüz.',
    prompt: 'Gezdiğiniz yeri tanıtan, en az iki betimleme içeren, 6–8 cümlelik kısa bir gezi yazısı yazınız.',
    answer: 'Örnek: Cumartesi sabahı Bursa’daki Koza Han’a gittik. Avluya girer girmez ortasındaki küçük mescidin etrafında yükselen çınarlar dikkatimi çekti. Taş kemerlerin altındaki dükkânlarda ipek eşarplar rengârenk bir şelale gibi dalgalanıyordu. Bir esnaf, kozadan ipek çekme işinin eskiden burada yapıldığını anlattı. Çay bahçesinde otururken kuş sesleri ile alışverişçilerin uğultusu birbirine karışıyordu. Hanın yüzyıllar önce kervanların konakladığı bir yer olduğunu düşünmek beni geçmişe götürdü. Ayrılırken bir ipek mendil aldım; o gezinin hatırası olarak saklıyorum.',
    rubric: [
      ['Gezilen yeri ve zamanı belirttim.', 3],
      ['En az iki betimleme yaptım.', 6],
      ['Kişisel izlenimimi ekledim.', 3],
      ['Yazım ve noktalama kurallarına uydum.', 3],
    ],
  },
  {
    topic: 'Kültür Yolculuğu',
    outcome: 'TDE3.2',
    context: 'Bir kültür programında bir konuşmacı şöyle diyor: “Bir milletin kültürü, onun mutfağında, türkülerinde ve el sanatlarında yaşar. Bunları unutursak kim olduğumuzu da unuturuz.”',
    prompt: 'Konuşmacının ana fikrini yazınız. Bu fikri destekleyen ya da karşı çıkan bir görüşünüzü bir örnekle açıklayınız.',
    answer: 'Ana fikir: Kültür mutfak, müzik ve el sanatları gibi ögelerle yaşar; bu ögeler korunmazsa milletin kimliği zayıflar.\nÖrnek görüş (destekleyen): “Katılıyorum. Örneğin ebru sanatı UNESCO listesine girmeseydi ve ustalar onu yeni kuşaklara öğretmeseydi, bu sanat unutulabilirdi. Kültürel mirası korumak geçmişle bağımızı güçlendirir.”',
    rubric: [
      ['Ana fikri yazdım.', 4],
      ['Görüşümü örnekle açıkladım.', 6],
    ],
  },
  // Yaşamın İzinde
  {
    topic: 'Yaşamın İzinde',
    outcome: 'TDE2.3',
    context: ANI,
    prompt: 'Metnin anı türünde olduğunu gösteren iki özelliği metinden örnekle açıklayınız. Anıyı biyografiden ayıran bir özelliği yazınız.',
    answer: 'Özellikler: Yazar kendi yaşadığı bir olayı (okulun ilk günü) birinci kişi ağzından anlatır (“hatırlıyorum”, “yazdığım”). Olay geçmişte yaşanmıştır ve yazarın duygularıyla birlikte aktarılır (annesinin elini bırakmak istememesi).\nFark: Anıda yazar kendi yaşadıklarını anlatır; biyografide ise başka birinin hayatı üçüncü kişi ağzından anlatılır.',
    rubric: [
      ['Birinci özelliği örnekle açıkladım.', 3],
      ['İkinci özelliği örnekle açıkladım.', 3],
      ['Biyografiden farkını yazdım.', 4],
    ],
  },
  {
    topic: 'Yaşamın İzinde',
    outcome: 'TDE2.4',
    context: BIYOGRAFI,
    prompt: 'Metnin hangi türe (biyografi, otobiyografi, anı) ait olduğunu gerekçesiyle belirtiniz. Metnin yapısını (olayların sıralanışı) açıklayınız.',
    answer: 'Tür: Biyografi; bir yazarın hayatı başka biri tarafından üçüncü kişi ağzıyla (“doğdu”, “etti”, “anlattı”) ve belgelere dayalı tarihlerle anlatılmıştır.\nYapı: Olaylar doğumdan ölüme doğru kronolojik (zaman) sırayla verilmiştir: doğum (1890) → göç → gençlik yılları ve ilk yazılar → ilk kitap (1925) → eserlerinin özellikleri → ölüm (1955).',
    rubric: [
      ['Türü gerekçesiyle belirttim.', 5],
      ['Kronolojik yapıyı açıkladım.', 5],
    ],
  },
  {
    topic: 'Yaşamın İzinde',
    outcome: 'TDE4.3',
    context: 'Hayatınızda sizi etkileyen bir günü (bir başarı, bir kayıp, bir ilk deneyim) düşününüz.',
    prompt: 'Bu günü anlatan, duygularınızı yansıtan 6–8 cümlelik bir anı yazınız.',
    answer: 'Örnek: Ortaokulun son yılında okulumuzun bilim fuarına katıldım. Haftalarca çalıştığım güneş enerjili saat, sergilemeden bir gece önce bozuldu. O gece babamla birlikte sabaha kadar kabloları yeniden bağladık. Sabah fuar açıldığında saatin ibreleri yeniden dönmeye başladı. Jüri üyelerinden biri “Bunu kendin mi yaptın?” diye sorduğunda sesim titriyordu. Ödül alamadık ama o gün pes etmemenin ne demek olduğunu öğrendim. Bugün ne zaman zorlansam o gecenin yorgun ama mutlu sabahını hatırlarım.',
    rubric: [
      ['Yaşanmış bir olayı birinci kişi ağzından anlattım.', 4],
      ['Duygularımı yansıttım.', 4],
      ['Olayı sıralı ve tutarlı anlattım.', 4],
      ['Yazım ve noktalama kurallarına uydum.', 3],
    ],
  },
  {
    topic: 'Yaşamın İzinde',
    outcome: 'TDE2.2',
    context: 'Bir otobiyografiden: “Hayat bana her zaman kapıyı yüzüme kapatmadı; bazen bir pencere araladı, bazen de bir dost eli uzattı.”',
    prompt: 'Cümledeki “kapıyı yüzüne kapatmak” ve “el uzatmak” ifadelerinin anlamını açıklayınız. Yazarın hayata bakışını bu cümleden yola çıkarak yorumlayınız.',
    answer: 'Anlamlar: “Kapıyı yüzüne kapatmak” birini reddetmek, fırsat vermemek; “el uzatmak” yardım etmek anlamındadır. “Pencere aralamak” da küçük bir fırsat sunmak anlamında mecazlı kullanılmıştır.\nYorum: Yazar hayatın zorluklarını kabul etmekle birlikte iyimser bir bakışa sahiptir; zor anlarda bile bir fırsatın ya da yardımın geldiğine inanır.',
    rubric: [
      ['İki ifadenin anlamını yazdım.', 5],
      ['Yazarın hayata bakışını yorumladım.', 5],
    ],
  },
  {
    topic: 'Yaşamın İzinde',
    outcome: 'TDE3.3',
    context: 'Bir sınıf etkinliğinde öğrencilerden biri dedesiyle yaptığı söyleşiyi sınıfa sunuyor. Söyleşide dedesine “Çocukluğunuzda okula nasıl giderdiniz?” ve “En unutamadığınız an nedir?” gibi sorular soruyor.',
    prompt: 'Söyleşi türünün iki özelliğini yazınız. Bu söyleşiye eklenebilecek, dedenin hayatını daha iyi tanıtacak iki yeni soru yazınız.',
    answer: 'Özellikler: Söyleşi, bir kişiyle belli bir konuda sohbet havasında yapılan karşılıklı konuşmadır; soru-cevap biçimindedir ama röportajdan daha samimi ve serbesttir. Konuşulan kişinin düşünceleri ve deneyimleri onun ağzından aktarılır.\nÖrnek sorular: “Gençliğinizde hangi işte çalıştınız ve bu iş size ne öğretti?” “O dönemle bugünü karşılaştırdığınızda en çok neyin değiştiğini düşünüyorsunuz?”',
    rubric: [
      ['İki özelliği yazdım.', 4],
      ['Uygun iki yeni soru yazdım.', 6],
    ],
  },
  // Hayatın Aynası
  {
    topic: 'Hayatın Aynası',
    outcome: 'TDE2.3',
    context: HIKAYE,
    prompt: 'a) Hikâyenin olay örgüsünü serim, düğüm ve çözüm bölümleriyle özetleyiniz.\nb) Hikâyenin temasını yazınız.',
    answer: 'a) Serim: Kasabanın fırınında ihtiyar fırıncı Rıza Efendi sabaha karşı ateşi yakmaktadır. Düğüm: Yıllardır küs olduğu komşusu Hasan, hasta torunu için ekmek istemeye gelir; Rıza Efendi bir an tereddüt eder. Çözüm: Rıza Efendi ekmeği verir ve iki ihtiyar barışarak birlikte çay içer.\nb) Tema: Dargınlıkların yardımlaşma ve iyilikle sona ermesi / komşuluk ve bağışlama.',
    rubric: [
      ['a) Serimi yazdım.', 3],
      ['a) Düğümü yazdım.', 4],
      ['a) Çözümü yazdım.', 4],
      ['b) Temayı yazdım.', 4],
    ],
  },
  {
    topic: 'Hayatın Aynası',
    outcome: 'TDE2.4',
    context: TIYATRO,
    prompt: 'Metnin tiyatro türünde olduğunu gösteren iki yapı özelliğini metinden örnekle yazınız. Parantez içindeki ifadelerin görevini açıklayınız.',
    answer: 'Özellikler: Metin karşılıklı konuşmalar (diyalog) üzerine kuruludur; konuşan kişilerin adları başta büyük harfle yazılmıştır (AHMET, ZEHRA). Anlatıcı yoktur; olay kişilerin konuşmaları ve hareketleriyle ilerler; sahnelenmek için yazılmıştır.\nParantez içindeki ifadeler (“Pencereden bakarak”, “Kapı çalınır”) yazarın oyunculara ve yönetmene verdiği yönergelerdir (sahne açıklamaları); kişilerin hareketlerini ve sahnedeki olayları gösterir.',
    rubric: [
      ['İki yapı özelliğini örnekle yazdım.', 6],
      ['Parantezlerin görevini açıkladım.', 4],
    ],
  },
  {
    topic: 'Hayatın Aynası',
    outcome: 'TDE2.3',
    context: ROMAN,
    prompt: 'Romanı hikâyeden ayıran iki özelliği bu tanıtım metninden yola çıkarak açıklayınız. Romanın toplumsal hayatı nasıl yansıttığını yorumlayınız.',
    answer: 'Özellikler: Roman uzun bir zaman dilimini (on yıl) kapsar; hikâye genellikle kısa bir anı ya da olayı anlatır. Romanda birden çok olay ve kişi (aşk, kayıplar, yeni gelenler) iç içe işlenir, karakterler ayrıntılı ve gelişen bir biçimde ele alınır.\nYorum: Roman, savaş sonrası şehrin değişimini (yeni gelenler, apartmanlar, fabrika malları) bir kişinin hayatı üzerinden yansıtır; böylece toplumsal dönüşümün bireyler üzerindeki etkisini gösterir.',
    rubric: [
      ['Birinci farkı açıkladım.', 3],
      ['İkinci farkı açıkladım.', 3],
      ['Toplumsal hayatı yansıtmasını yorumladım.', 4],
    ],
  },
  {
    topic: 'Hayatın Aynası',
    outcome: 'TDE2.1',
    context: SIIR,
    prompt: 'Şiirin konusunu ve şairin dile getirdiği özlemi yazınız. “Her kapı bir ekmek kadar sıcak” dizesindeki söz sanatını adlandırıp anlamını açıklayınız.',
    answer: 'Konu: Şair huzurlu, mutlu ve paylaşımcı insanların yaşadığı hayalî bir şehri anlatır; özlemini duyduğu şey sıcak, dostça, barış içinde bir toplumdur.\nSöz sanatı: Benzetme (teşbih); kapılar sıcaklık yönünden ekmeğe benzetilmiştir. Bu, insanların misafirperverliğini, içtenliğini ve kapılarının herkese açık olduğunu anlatır.',
    rubric: [
      ['Konuyu ve özlemi yazdım.', 4],
      ['Söz sanatını adlandırdım.', 3],
      ['Anlamını açıkladım.', 3],
    ],
  },
  {
    topic: 'Hayatın Aynası',
    outcome: 'TDE4.3',
    context: HIKAYE,
    prompt: 'Hikâyedeki olayı Hasan’ın bakış açısından, birinci kişi ağzıyla anlatan 6–8 cümlelik bir metin yazınız.',
    answer: 'Örnek: O sabah torunumun ateşi düşmeyince ne yapacağımı bilemedim. Kasabada açık olan tek yer Rıza’nın fırınıydı; ama yıllardır onunla tek kelime konuşmamıştım. Kapının önünde durduğumda gururum beni geri çekiyordu. Yine de torunumun yüzü gözümün önüne geldi ve kapıyı çaldım. Rıza bir an bana baktı; hiçbir şey sormadan sıcak bir somunu kâğıda sarıp uzattı. O an aramızdaki bütün kırgınlığın ne kadar küçük olduğunu anladım. Ezan okunurken onunla çay içerken, yıllardır kaybettiğim bir dostu yeniden bulmuştum.',
    rubric: [
      ['Olayı Hasan’ın bakış açısından birinci kişiyle anlattım.', 5],
      ['Hasan’ın duygularını yansıttım.', 4],
      ['Olay örgüsüne bağlı kaldım.', 3],
      ['Yazım ve noktalama kurallarına uydum.', 3],
    ],
  },
];
