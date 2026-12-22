// Stage 33B-3: grade 11 Tarih open-ended "yazılı" questions, one per learning outcome (TAR.11.x.y). Written for the app.
// TAR.11.1.3 is the sample the teacher approved in the Stage 33B plan (Lizbon 1755 / İstanbul 1766).
import type { MaarifSeed } from './exam-prep-maarif';

export const HISTORY11_OPEN: MaarifSeed[] = [
  {
    outcome: 'TAR.11.1.1',
    context: '1683’te II. Viyana Kuşatması başarısız oldu. Ardından Kutsal İttifak savaşları başladı ve 1699’da Karlofça Antlaşması imzalandı. 1739 Belgrat Antlaşması ile Osmanlı, Belgrad’ı geri aldı; 1774 Küçük Kaynarca Antlaşması ile Kırım bağımsız oldu ve Rusya Karadeniz’e çıktı.',
    prompt: 'a) Karlofça Antlaşması’nın Osmanlı tarihi açısından önemini yazınız.\nb) Belgrat ve Küçük Kaynarca antlaşmalarını sonuçları bakımından karşılaştırınız.',
    answer: 'a) Osmanlı ilk kez büyük toprak kaybetti (Macaristan’ın büyük kısmı); Batı’ya karşı genişleme dönemi kapandı, savunma ve toprak koruma dönemi başladı.\nb) Belgrat Antlaşması Osmanlı lehine bir diplomatik başarıdır; Fransa’nın aracılığıyla Belgrad geri alındı ve kapitülasyonlar sürekli hâle getirildi. Küçük Kaynarca ise ağır bir yenilgidir: Kırım bağımsız oldu (ilk kez Türk-Müslüman nüfuslu bir toprak kaybedildi), Rusya Karadeniz’de güçlendi ve Ortodoksların koruyuculuğunu üstlenerek iç işlere karışma fırsatı buldu.',
    rubric: [
      ['a) Karlofça’nın önemini yazdım.', 5],
      ['b) Belgrat’ın sonuçlarını yazdım.', 5],
      ['b) Küçük Kaynarca’nın sonuçlarıyla karşılaştırdım.', 5],
    ],
  },
  {
    outcome: 'TAR.11.1.2',
    context: '1718–1730 yılları arasında İstanbul’da Sadabad Köşkü yapıldı, Paris’e elçi (Yirmisekiz Mehmet Çelebi) gönderildi, İbrahim Müteferrika ilk Türk matbaasını kurdu, lale bahçeleri ve eğlenceler yaygınlaştı. Dönem 1730’da Patrona Halil İsyanı ile sona erdi.',
    prompt: 'Lale Devri’nde devlet ve toplum hayatında görülen iki değişikliği yazınız. Dönemin isyanla bitmesini dönemin koşulları içinde yorumlayınız.',
    answer: 'Değişiklikler: Avrupa’yı tanımak için ilk kez geçici elçilikler açıldı; matbaa kuruldu ve kitap basımı başladı; Batı etkisinde mimari ve yaşam tarzı (köşkler, bahçeler) görüldü; çiçek aşısı ve itfaiye (tulumbacılar) gibi yenilikler yapıldı.\nYorum: Yenilikler daha çok saray çevresine ve eğlence hayatına yansıdı; savaşlar ve vergiler halkı yorarken yönetici kesimin lüks yaşamı tepki doğurdu. İran’la savaştaki başarısızlık da eklenince halk ve yeniçeriler ayaklandı.',
    rubric: [
      ['İki değişikliği yazdım.', 6],
      ['İsyanı dönemin koşullarıyla yorumladım.', 4],
    ],
  },
  {
    outcome: 'TAR.11.1.3',
    context: 'Metin 1: 1755 Lizbon depremini tsunami ve yangın izledi. Şehir, Pombal’ın yönetiminde depreme dayanıklı yeni bir yapı tekniğiyle yeniden kuruldu. Voltaire’in yazılarıyla deprem Avrupa’da geniş bir tartışma başlattı.\nMetin 2: 1766 İstanbul depreminde Fatih Camii yıkıldı ve III. Mustafa döneminde yeniden yapıldı. Kapalıçarşı ve surlar gibi pek çok yapı onarıldı.',
    prompt: 'İki depremin etkilerini bir benzerlik ve bir farklılık yönünden karşılaştırınız.',
    answer: 'Benzerlik: İki depremden sonra da devlet yıkılan şehri yeniden imar etti; önemli yapılar yeniden yapıldı ya da onarıldı.\nFarklılık: Lizbon depremi düşünce dünyasında geniş bir tartışma başlattı ve yeni, depreme dayanıklı bir yapı tekniği getirdi. İstanbul depreminin etkisi ise daha çok yıkılan yapıların onarımı ve yeniden yapımı biçiminde oldu.\n(Metinden kanıt: Pombal’ın yapı tekniği ve Voltaire’in yazıları; Fatih Camii ve Kapalıçarşı’nın onarımı.)',
    rubric: [
      ['Bir benzerlik yazdım.', 5],
      ['Bir farklılık yazdım.', 5],
      ['Karşılaştırmayı metinden kanıtla açıkladım.', 5],
    ],
  },
  {
    outcome: 'TAR.11.1.4',
    context: '18. yüzyılın ikinci yarısında İngiltere’de buhar makinesi dokuma fabrikalarında kullanılmaya başlandı. Köylerden şehirlere göç arttı; fabrika işçileri uzun saatler çalıştı. Avrupa devletleri hammadde ve pazar arayışıyla sömürgelerini genişletti.',
    prompt: 'Sanayi Devrimi’nin bir nedenini, bir siyasi, bir sosyal ve bir ekonomik sonucunu yazınız. Osmanlı Devleti’ne etkisini bir cümleyle açıklayınız.',
    answer: 'Neden: Kömür ve demir yatakları, sömürgelerden birikmiş sermaye, buhar makinesi gibi buluşlar, işgücü.\nSiyasi: Hammadde ve pazar arayışı sömürgeciliği ve devletler arası rekabeti artırdı.\nSosyal: Şehirleşme, işçi sınıfının ortaya çıkması, kötü çalışma koşulları ve işçi hareketleri.\nEkonomik: Seri ve ucuz üretim, fabrika sistemi, ticaretin büyümesi.\nOsmanlı: Avrupa’nın ucuz fabrika mallarıyla rekabet edemeyen loncalar geriledi; Osmanlı hammadde kaynağı ve açık pazar hâline geldi.',
    rubric: [
      ['Bir neden yazdım.', 3],
      ['Siyasi, sosyal ve ekonomik sonuç yazdım.', 9],
      ['Osmanlı’ya etkisini açıkladım.', 3],
    ],
  },
  {
    outcome: 'TAR.11.2.1',
    context: '1789 Fransız İhtilali sonrasında “İnsan ve Yurttaş Hakları Bildirisi” yayımlandı; “özgürlük, eşitlik, kardeşlik” düşünceleri Avrupa’ya yayıldı. 1804’te Sırplar, 1821’de Rumlar Osmanlı’ya karşı ayaklandı.',
    prompt: 'Fransız İhtilali’nin iki nedenini yazınız. İhtilalin yaydığı milliyetçilik düşüncesinin Osmanlı Devleti’ni neden diğer devletlerden daha çok etkilediğini açıklayınız.',
    answer: 'Nedenler: Krallığın mutlak yönetimi ve ayrıcalıklı soylu-din adamı sınıfına karşı halkın eşitsizlikten rahatsızlığı; ağır vergiler ve ekonomik kriz; Aydınlanma düşünürlerinin fikirleri; burjuvazinin güçlenmesi.\nOsmanlı çok uluslu bir devlet olduğu için milliyetçilik farklı milletlerin bağımsızlık isteğini güçlendirdi; Sırp ve Rum isyanları başladı, Yunanistan 1830’da bağımsız oldu. Tek uluslu devletler bu akımdan birlik bulurken Osmanlı toprak kaybetti.',
    rubric: [
      ['İki neden yazdım.', 6],
      ['Çok uluslu yapıyla etkisini açıkladım.', 6],
      ['Bir örnek isyan verdim.', 3],
    ],
  },
  {
    outcome: 'TAR.11.2.2',
    context: '1808 Sened-i İttifak, 1826 Yeniçeri Ocağı’nın kaldırılması, 1839 Tanzimat Fermanı, 1856 Islahat Fermanı ve 1876 Kanun-ı Esasi ile I. Meşrutiyet’in ilanı bu dönemin önemli gelişmeleridir.',
    prompt: 'Bu gelişmelerden ikisini seçerek Osmanlı yönetim ve toplum yapısına etkilerini sorgulayınız. Bu yeniliklerin devletin dağılmasını önlemede ne ölçüde başarılı olduğunu tartışınız.',
    answer: 'Örnek: Tanzimat Fermanı ile padişah kendi yetkilerini ilk kez sınırladı; can, mal ve namus güvenliği ile kanun önünde eşitlik ilkesi kabul edildi; hukuk devleti anlayışına geçiş başladı. Kanun-ı Esasi ile ilk anayasa yapıldı, ilk kez meclis açıldı; halk yönetime katılmaya başladı.\nTartışma: Yenilikler modern kurumların temelini attı ama Avrupa devletlerinin iç işlerine karışmasını ve milliyetçi isyanları tam olarak önleyemedi; ekonomik sorunlar ve dış baskılar sürdü. Bu yüzden kısmen başarılı oldu.',
    rubric: [
      ['Birinci gelişmenin etkisini yazdım.', 4],
      ['İkinci gelişmenin etkisini yazdım.', 4],
      ['Başarı ölçüsünü gerekçeli tartıştım.', 7],
    ],
  },
  {
    outcome: 'TAR.11.2.3',
    context: '19. yüzyılda Osmanlı’da Mühendishane-i Berr-i Hümayun ve Mekteb-i Tıbbiye açıldı, Takvim-i Vekayi ilk resmî gazete olarak yayımlandı, 1855’te telgraf hattı kuruldu, 1866’da ilk demiryolu hatlarından biri işletmeye açıldı. Osman Hamdi Bey İstanbul Arkeoloji Müzesi’ni ve Sanayi-i Nefise Mektebi’ni kurdu.',
    prompt: 'Bu uygulamalardan ikisini seçerek devlet ve toplum için ne anlama geldiğini yorumlayınız.',
    answer: 'Örnek: Telgraf, merkez ile taşra arasındaki haberleşmeyi hızlandırdı; devletin uzak bölgelerde otoritesini güçlendirdi ve haberlerin halka ulaşmasını kolaylaştırdı. Sanayi-i Nefise Mektebi ise Batı tarzı resim ve heykel eğitimini başlattı; sanatın kurumsal olarak öğretilmesini ve yeni sanatçıların yetişmesini sağladı. Bu uygulamalar devletin modernleşme ve çağı yakalama çabasını gösterir.',
    rubric: [
      ['Birinci uygulamayı yorumladım.', 5],
      ['İkinci uygulamayı yorumladım.', 5],
    ],
  },
  {
    outcome: 'TAR.11.2.4',
    context: '1838 Balta Limanı Antlaşması ile yabancı tüccarlara düşük gümrük vergisi ve serbest ticaret hakkı tanındı. Osmanlı’da sermaye birikimi azdı, yeni fabrikalar yabancı mallarla rekabet edemedi, teknik eleman sayısı yetersizdi.',
    prompt: 'Osmanlı’nın sanayileşmede geri kalmasının iki nedenini yazınız. Bu nedenleri ortadan kaldırmak için o dönemde uygulanabilecek iki alternatif öneri geliştiriniz.',
    answer: 'Nedenler: Düşük gümrük vergileri ve kapitülasyonlar yerli üretimi korumasız bıraktı; sermaye birikimi azdı; teknik bilgi ve yetişmiş işgücü yetersizdi; ulaşım altyapısı zayıftı.\nÖneriler: Gümrük vergilerini artırarak yerli sanayiyi korumak; teknik okulları çoğaltıp Avrupa’ya öğrenci göndermek; yerli girişimcilere kredi ve vergi kolaylığı sağlamak; demiryolu ve limanlarla iç pazarı birbirine bağlamak.',
    rubric: [
      ['İki neden yazdım.', 6],
      ['Nedenlere uygun iki öneri geliştirdim.', 9],
    ],
  },
  {
    outcome: 'TAR.11.3.1',
    context: '1908’de II. Meşrutiyet ilan edildi. 1911–1912 Trablusgarp Savaşı, 1912–1913 Balkan Savaşları ve 1914–1918 I. Dünya Savaşı birbirini izledi. Balkan Savaşları sonunda Osmanlı, Rumeli’deki topraklarının büyük kısmını kaybetti.',
    prompt: 'Balkan Savaşları’nın iki sonucunu yazınız. Bu savaşların Osmanlı Devleti’nin I. Dünya Savaşı’na girmesindeki etkisini tarihsel bağlamı içinde değerlendiriniz.',
    answer: 'Sonuçlar: Osmanlı, Rumeli’de Edirne ve çevresi dışında topraklarının çoğunu kaybetti; Arnavutluk bağımsız oldu; Rumeli’den Anadolu’ya büyük göç yaşandı; Osmanlıcılık düşüncesi zayıfladı, Türkçülük güçlendi.\nDeğerlendirme: Ağır kayıplar Osmanlı yönetimini yalnız kalmamak ve kaybedilen toprakları geri almak için güçlü bir müttefik aramaya yöneltti. Bu arayış, Almanya ile ittifak kurulmasında ve savaşa girilmesinde etkili oldu.',
    rubric: [
      ['İki sonuç yazdım.', 6],
      ['I. Dünya Savaşı’na girişle ilişkisini değerlendirdim.', 9],
    ],
  },
  {
    outcome: 'TAR.11.3.2',
    context: 'Bir mektuptan: “Balkanlardan kaçıp geldik; yolda çocuklarımızdan biri soğuktan, biri kolera salgınından öldü. İstanbul’da cami avlularında kalıyoruz.”',
    prompt: 'Bu kaynağa göre 1908–1918 yılları arasındaki kitlesel göç ve salgınların Osmanlı devlet ve toplum hayatına iki etkisini yazınız. Göç eden bir ailenin bakış açısından kısa bir değerlendirme yapınız.',
    answer: 'Etkiler: Anadolu ve İstanbul’da nüfus yapısı değişti, barınma ve beslenme sorunları büyüdü; devlet göçmenler için iskân çalışmaları yapmak zorunda kaldı; kolera, tifüs gibi salgınlar asker ve sivil kayıplarını artırdı, sağlık önlemleri (karantina, aşı) önem kazandı; ekonomi ve üretim zayıfladı.\nAilenin bakışı: Yurdunu, yakınlarını ve malını kaybetmiş, belirsiz bir geleceğe giden insanların yaşadığı acı; aynı zamanda yeni yurtta tutunma ve dayanışma çabası.',
    rubric: [
      ['İki etki yazdım.', 6],
      ['Ailenin bakış açısından empatiyle değerlendirdim.', 4],
    ],
  },
  {
    outcome: 'TAR.11.3.3',
    context: 'Osmanlı Devleti’nin insanlığa bıraktığı mirasa örnekler: Mimar Sinan’ın eserleri, Piri Reis’in dünya haritası, vakıf sistemi ile kurulan aşevleri ve darüşşifalar, çiçek aşısı uygulaması, farklı din ve milletlerin bir arada yaşadığı millet sistemi.',
    prompt: 'Bu örneklerden ikisini seçerek insanlık tarihine katkısını açıklayınız. Seçtiğiniz bir eseri tanıtmak için hazırlayacağınız bir sunum ya da afişin başlığını ve içeriğini kısaca yazınız.',
    answer: 'Örnek: Piri Reis haritası, dönemin coğrafya bilgisini birleştirip Amerika kıyılarını gösteren değerli bir bilimsel belgedir. Vakıf sistemi, aşevleri, hastaneler ve çeşmelerle ihtiyaç sahiplerine ücretsiz hizmet sunan bir dayanışma modelidir.\nAfiş: Başlık “Haritanın Ötesinde: Piri Reis”; içerik: haritanın tarihi (1513), kullanılan kaynaklar, gösterdiği bölgeler, bugün nerede saklandığı ve bir görsel.',
    rubric: [
      ['İki katkıyı açıkladım.', 6],
      ['Sunum/afiş için başlık ve içerik yazdım.', 4],
    ],
  },
];
