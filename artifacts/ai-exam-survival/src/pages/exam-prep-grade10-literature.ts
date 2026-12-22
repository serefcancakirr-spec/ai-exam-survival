// Stage 33B-2: grade 10 Türk Dili ve Edebiyatı open-ended "yazılı" questions, 5 per theme (skill codes TDE1.x–TDE4.x listed
// for the theme in the program). Poems, couplets and stories are original, written for the app.
// The first "Sözün Ezgisi" question is the sample the teacher approved in the Stage 33B plan.
import type { MaarifSeed } from './exam-prep-maarif';

const KOSMA_YAYLA =
  'Yaylaya çıktım da baktım ovaya,\nYeşil çimenlere döner bakışım;\nBir turna ses verir ince havaya,\nGurbette kalmışa döner bakışım.';
const GAZEL_BEYIT = 'Gönül bir bülbül olmuş gül yüzünde,\nNe hâl olur ayrılıkta bu gözde.';
const FABL_KARINCA =
  'Bir yaz günü ağustos böceği dalda şarkı söylerken karınca ter içinde tane taşıyordu. Böcek güldü: “Bu sıcakta çalışılır mı hiç?” Kış geldiğinde böcek aç kaldı ve karıncanın kapısını çaldı. Karınca kapıyı açtı, ona ekmeğini böldü ve şöyle dedi: “Paylaşmak da yazın çalışmak kadar değerlidir; ama bir dahaki yaza şarkını işle birlikte söyle.”';
const DESTAN_GOC =
  'Kuraklık yurdu sardığında bilge kağan boyları toplar. Gece gökte bir ak ışık belirir; ışık batıya doğru yol gösterir. Boylar kırk gün kırk gece yürür, dağları aşar, ırmakları geçer. Sonunda yeşil bir vadiye ulaşırlar ve orada yeni yurtlarını kurarlar.';
const HIKAYE_DEDE =
  'Oğuz beylerinden birinin oğlu, babasının ordusu kuşatıldığında tek başına düşman safına at sürdü. Kardeşlerini kurtardı, at sırtında üç gün uyumadı. Döndüğünde Dede Korkut gelip ona ad koydu, dua etti: “Yerli kara dağların yıkılmasın, gölgeli kaba ağacın kesilmesin!”';

export const LITERATURE10_OPEN: MaarifSeed[] = [
  // Sözün Ezgisi
  {
    topic: 'Sözün Ezgisi',
    outcome: 'TDE2.2',
    context: '- Öğretmeni defalarca uyarmasına rağmen o, söylenenlere hiç kulak asmadı.\n- Ödülü kazanan arkadaşının sevinci, Deniz’in de içini ısıttı.',
    prompt: '“kulak asmadı” ve “içini ısıttı” sözlerinin cümleye kattığı anlamı yazınız ve her birini kendi kuracağınız bir cümlede kullanınız.',
    answer: '“Kulak asmamak”: önem vermemek, dikkate almamak. “İçini ısıtmak”: mutlu etmek, gönlünü hoş etmek.\nÖrnek cümleler: “Annemin uyarılarına kulak asmadığım için yağmurda ıslandım.” “Dedemin mektubu hepimizin içini ısıttı.”',
    rubric: [
      ['“kulak asmadı” sözünün anlamını yazdım.', 3],
      ['“içini ısıttı” sözünün anlamını yazdım.', 3],
      ['İki sözü de doğru cümlelerde kullandım.', 4],
    ],
  },
  {
    topic: 'Sözün Ezgisi',
    outcome: 'TDE2.3',
    context: KOSMA_YAYLA,
    prompt: 'Bu dörtlüğün ölçüsünü, nazım birimini ve uyak düzenini yazınız. Dörtlüğün halk şiirinin hangi nazım şekline uygun olduğunu gerekçesiyle belirtiniz.',
    answer: 'Ölçü: 11’li hece ölçüsü (Yay-la-ya çık-tım da bak-tım o-va-ya). Nazım birimi: dörtlük. Uyak düzeni: abab (ovaya – havaya; bakışım – bakışım redif).\nNazım şekli: Koşma; âşık edebiyatında 11’li hece ölçüsüyle, dörtlüklerle yazılır ve doğa, gurbet, sevgi gibi konuları işler.',
    rubric: [
      ['Ölçüyü doğru yazdım.', 3],
      ['Nazım birimini doğru yazdım.', 2],
      ['Uyak düzenini doğru yazdım.', 4],
      ['Nazım şeklini gerekçesiyle belirttim.', 6],
    ],
  },
  {
    topic: 'Sözün Ezgisi',
    outcome: 'TDE2.1',
    context: 'Bir öğrenci sınıfta okuyacağı bir türküyü önce sessiz, sonra sesli okuyacak; türkünün yöresel ağız özellikleri taşıyan kelimelerini anlamakta zorlanıyor.',
    prompt: 'Öğrencinin bu metni anlamak için okuma öncesinde, okuma sırasında ve okuma sonrasında kullanabileceği birer strateji yazınız.',
    answer: 'Okuma öncesi: Türkünün başlığına ve yöresine bakarak tahminde bulunmak, bilinmeyen yöresel kelimeleri sözlükten bulmak.\nOkuma sırasında: Anlamadığı yerleri işaretlemek, dizeleri ezgisiyle (vurgu ve tonlamaya dikkat ederek) okumak.\nOkuma sonrası: Türkünün ana duygusunu bir cümleyle özetlemek, arkadaşlarıyla tartışmak.',
    rubric: [
      ['Okuma öncesi stratejiyi yazdım.', 3],
      ['Okuma sırasında stratejiyi yazdım.', 4],
      ['Okuma sonrası stratejiyi yazdım.', 3],
    ],
  },
  {
    topic: 'Sözün Ezgisi',
    outcome: 'TDE4.3',
    context: 'Bir öğrenci masal hakkında şunu yazmış: “Evvel zaman içinde bir köyde bir delikanlı yaşarmış delikanlı her gün dağa çıkar odun keser akşamları da annesine masal anlatırmış annesi de ona sen ne zaman evleneceksin dermiş.”',
    prompt: 'Bu metni noktalama işaretlerini ve yazım kurallarını uygulayarak yeniden yazınız. Kullandığınız iki noktalama kuralını açıklayınız.',
    answer: 'Düzeltilmiş metin: “Evvel zaman içinde, bir köyde bir delikanlı yaşarmış. Delikanlı her gün dağa çıkar, odun keser; akşamları da annesine masal anlatırmış. Annesi de ona “Sen ne zaman evleneceksin?” dermiş.”\nKurallar: Cümle sonuna nokta konur ve yeni cümle büyük harfle başlar; sıralı cümleler virgülle ayrılır; aktarılan söz tırnak içine alınır; soru cümlesinin sonuna soru işareti konur.',
    rubric: [
      ['Cümleleri nokta ve büyük harfle doğru ayırdım.', 5],
      ['Virgül, tırnak ve soru işaretini doğru kullandım.', 5],
      ['İki kuralı açıkladım.', 5],
    ],
  },
  {
    topic: 'Sözün Ezgisi',
    outcome: 'TDE3.2',
    context: 'Sınıfta “Türkü ve masallar bugün de yaşatılmalı mı?” konulu bir tartışma yapılacak. Siz “yaşatılmalı” görüşünü savunacaksınız.',
    prompt: 'Görüşünüzü savunan bir konuşmanın girişini, iki kanıtını ve sonucunu kısa maddelerle planlayınız.',
    answer: 'Giriş: Dikkat çekici bir soru ya da bilinen bir türküden bir dize, görüşün açıkça ifade edilmesi.\nKanıtlar: Türkü ve masallar dilimizin ve kültürümüzün hafızasıdır; nesiller arasında bağ kurar ve değerleri aktarır (ör. masallarda iyiliğin kazanması).\nSonuç: Görüşü özetleme ve öneri (okulda türkü dinletisi, masal günü düzenlemek).',
    rubric: [
      ['Uygun bir giriş planladım.', 3],
      ['İki kanıt yazdım.', 4],
      ['Sonucu ve öneriyi yazdım.', 3],
    ],
  },
  // Kelimelerin Ritmi
  {
    topic: 'Kelimelerin Ritmi',
    outcome: 'TDE2.3',
    context: `Aşağıdaki beyit uygulama için yazılmıştır:\n${GAZEL_BEYIT}`,
    prompt: 'Bu beyitte kullanılan bir söz sanatını açıklayınız. Beytin nazım birimini ve divan şiirine özgü “bülbül” ile “gül” mazmunlarının anlamını yazınız.',
    answer: 'Söz sanatı: İstiare (açık istiare) / teşbih: Gönül bülbüle benzetilmiş (“Gönül bir bülbül olmuş”), sevgilinin yüzü güle benzetilmiştir.\nNazım birimi: Beyit (iki dize).\nMazmunlar: Bülbül, sevgiliye âşık olan şairi (âşığı); gül ise güzel ama ulaşılması zor sevgiliyi simgeler.',
    rubric: [
      ['Söz sanatını beyitten örnekle açıkladım.', 5],
      ['Nazım birimini yazdım.', 3],
      ['Bülbül ve gül mazmunlarını açıkladım.', 7],
    ],
  },
  {
    topic: 'Kelimelerin Ritmi',
    outcome: 'TDE2.3',
    context: 'Divan edebiyatında gazel ve kaside en çok kullanılan nazım şekillerindendir.',
    prompt: 'Gazel ile kasideyi konu, uzunluk ve bölümleri yönünden karşılaştırınız.',
    answer: 'Konu: Gazelde aşk, güzellik, şarap, ayrılık gibi bireysel duygular; kasidede bir devlet büyüğü ya da din büyüğünün övülmesi.\nUzunluk: Gazel genellikle 5–15 beyit, kaside 33–99 beyit.\nBölümler: Gazelin ilk beyti matla, son beyti makta (şairin adı geçer); kasidenin nesib/teşbib, girizgâh, methiye, tegazzül, fahriye ve dua bölümleri vardır.',
    rubric: [
      ['Konu yönünden karşılaştırdım.', 5],
      ['Uzunluk yönünden karşılaştırdım.', 4],
      ['Bölümler yönünden karşılaştırdım.', 6],
    ],
  },
  {
    topic: 'Kelimelerin Ritmi',
    outcome: 'TDE2.2',
    context: 'Divan şairleri şiirlerinde “la’l (dudak)”, “servi (boy)”, “hilal (kaş)”, “ok (kirpik)” gibi kalıplaşmış benzetmeler kullanır. Bu benzetmelere mazmun denir.',
    prompt: 'Mazmunun ne olduğunu kendi cümlelerinizle açıklayınız. Metindeki örneklerden ikisinde neyin neye neden benzetildiğini yazınız.',
    answer: 'Mazmun: Divan şiirinde ortak kullanılan, anlamı herkesçe bilinen kalıplaşmış benzetme ve simgelerdir.\nÖrnekler: Sevgilinin boyu uzun ve düzgün olduğu için serviye; kaşı kavisli olduğu için hilale; kirpikleri âşığın gönlünü yaraladığı için oka; dudakları kırmızı olduğu için la’le (kırmızı değerli taş) benzetilir.',
    rubric: [
      ['Mazmunu açıkladım.', 4],
      ['Birinci benzetmeyi gerekçesiyle yazdım.', 3],
      ['İkinci benzetmeyi gerekçesiyle yazdım.', 3],
    ],
  },
  {
    topic: 'Kelimelerin Ritmi',
    outcome: 'TDE2.4',
    context: 'Bir öğrenci divan şiirinden seçilmiş bir gazeli okuduktan sonra “Hiçbir şey anlamadım, bu şiirler bize göre değil.” diyor.',
    prompt: 'Öğrencinin bu metni değerlendirebilmesi için okuma sürecini nasıl gözden geçirmesi gerektiğini açıklayınız. Ona iki somut öneri yazınız.',
    answer: 'Öğrenci, anlamadığı noktaları (eski kelimeler, mazmunlar, söz dizimi) belirleyerek okuma sürecini değerlendirmeli; anlamamanın şiirin değersizliğinden değil, eksik ön bilgiden kaynaklandığını fark etmelidir.\nÖneriler: Bilinmeyen kelimeleri sözlükten bulup beyitleri günümüz Türkçesine çevirmek; mazmunları öğrenip beyitleri yeniden okumak; gazelin bestelenmiş hâlini dinlemek.',
    rubric: [
      ['Okuma sürecini değerlendirme yolunu açıkladım.', 6],
      ['İki somut öneri yazdım.', 4],
    ],
  },
  {
    topic: 'Kelimelerin Ritmi',
    outcome: 'TDE4.2',
    context: 'Fuzuli, Baki ve Nedim divan edebiyatının önemli şairleridir. Bir öğrenci bu şairlerden birini tanıtan kısa bir bilgilendirici metin yazacak.',
    prompt: 'Bu şairlerden birini tanıtan, giriş-gelişme-sonuç bölümleri olan 4–5 cümlelik bilgilendirici bir paragraf yazınız.',
    answer: 'Örnek (Fuzuli): “Fuzuli, 16. yüzyılda Bağdat çevresinde yaşamış büyük bir divan şairidir. Şiirlerinde ilahi ve insani aşkı, ayrılık acısını derin bir duyarlılıkla işlemiştir. En tanınmış eseri Leylâ vü Mecnûn mesnevisidir; Türkçe, Arapça ve Farsça divanları vardır. Fuzuli, lirizmi ve içtenliğiyle bugün de okunan bir şair olarak divan edebiyatının zirvelerinden kabul edilir.”',
    rubric: [
      ['Giriş-gelişme-sonuç düzenini kurdum.', 5],
      ['Bilgiler doğru ve şaire ait.', 6],
      ['Yazım ve noktalama kurallarına uydum.', 4],
    ],
  },
  // Dünden Bugüne
  {
    topic: 'Dünden Bugüne',
    outcome: 'TDE2.3',
    context: DESTAN_GOC,
    prompt: 'Bu metni destan türünde kabul etmemizi sağlayan üç özelliği metinden kanıtlarla yazınız.',
    answer: 'Bir milletin hayatını etkileyen büyük bir olayı (kuraklık ve göç) anlatır. Olağanüstü ögeler vardır (gökte yol gösteren ak ışık). Kahramanlar toplumun önderidir (bilge kağan). Kalıplaşmış ifadeler ve sayılar kullanılır (kırk gün kırk gece). Yer ve zaman belirsizdir.',
    rubric: [
      ['Birinci özelliği kanıtıyla yazdım.', 5],
      ['İkinci özelliği kanıtıyla yazdım.', 5],
      ['Üçüncü özelliği kanıtıyla yazdım.', 5],
    ],
  },
  {
    topic: 'Dünden Bugüne',
    outcome: 'TDE2.2',
    context: FABL_KARINCA,
    prompt: 'Bu fablın verdiği iki dersi yazınız. Karıncanın son sözünün metnin bilinen fabllardan farklı yorumunu nasıl ortaya koyduğunu açıklayınız.',
    answer: 'Dersler: Geleceği düşünerek çalışmak gerekir; paylaşmak ve yardımlaşmak da değerlidir.\nFarklılık: Bilinen fablda karınca böceği kapıdan çevirir; bu metinde karınca ekmeğini paylaşır ve eğlence ile çalışmanın dengelenmesi gerektiğini söyler. Böylece ders, cezalandırma yerine paylaşma ve denge üzerine kurulur.',
    rubric: [
      ['Birinci dersi yazdım.', 3],
      ['İkinci dersi yazdım.', 3],
      ['Son sözün yarattığı farklılığı açıkladım.', 4],
    ],
  },
  {
    topic: 'Dünden Bugüne',
    outcome: 'TDE2.1',
    context: 'Bir öğrenci, kişileri ve olayları çok olan uzun bir halk hikâyesini (Kerem ile Aslı) okuyacak.',
    prompt: 'Öğrencinin okumayı yönetmek için kullanabileceği üç stratejiyi yazınız ve her birinin ne işe yarayacağını açıklayınız.',
    answer: 'Kişi şeması çıkarmak: Kişiler arasındaki ilişkileri karıştırmamayı sağlar. Olay akışını zaman çizelgesine dökmek: Olayların sırasını takip etmeyi kolaylaştırır. Bölüm sonlarında kısa özet yazmak: Anlamayı kontrol etmeyi sağlar. Bilinmeyen kelimeleri not alıp sözlükten bakmak: Anlamın kopmasını önler.',
    rubric: [
      ['Üç strateji yazdım.', 9],
      ['Stratejilerin işlevini açıkladım.', 6],
    ],
  },
  {
    topic: 'Dünden Bugüne',
    outcome: 'TDE4.1',
    context: 'Kendi fablınızı yazacaksınız. Kahramanlarınız bir kaplumbağa ve bir tavşan değil; seçeceğiniz iki farklı hayvan olacak.',
    prompt: 'Fablınızın planını yazınız: kahramanlar ve özellikleri, olay örgüsü (başlangıç, gelişme, sonuç) ve vermek istediğiniz ders.',
    answer: 'Örnek plan: Kahramanlar: övüngen bir tavus kuşu ve alçak gönüllü bir serçe. Başlangıç: Tavus kuşu tüyleriyle övünür, serçeyle alay eder. Gelişme: Fırtına çıkar, ağır tüyleri yüzünden tavus kuşu kaçamaz; serçe ona korunacağı bir kovuk gösterir. Sonuç: Tavus kuşu teşekkür eder ve övünmenin değersizliğini anlar.\nDers: Görünüş değil, iyilik ve yardımlaşma değerlidir.',
    rubric: [
      ['Kahramanları ve özelliklerini belirledim.', 3],
      ['Olay örgüsünü üç bölümde planladım.', 4],
      ['Fabla uygun bir ders belirledim.', 3],
    ],
  },
  {
    topic: 'Dünden Bugüne',
    outcome: 'TDE1.2',
    context: 'Sınıfta bir arkadaşınız Köroğlu destanından bir bölümü anlatıyor. Anlatım sırasında bazı olayları atlıyor, bazı kişileri karıştırıyor.',
    prompt: 'Dinleyici olarak anlatılanları anlamak ve değerlendirmek için kullanabileceğiniz iki dinleme stratejisi yazınız. Arkadaşınıza kırmadan nasıl geri bildirim vereceğinizi bir cümleyle örnekleyiniz.',
    answer: 'Stratejiler: Dinlerken kişi ve olayları not almak; anlaşılmayan yerde anlatım bitince soru sormak; ana fikri kendi cümleleriyle özetlemek.\nGeri bildirim örneği: “Anlatımın çok heyecanlıydı; Köroğlu’nun Kırat’ı nasıl bulduğunu biraz daha açarsan olayları daha kolay takip edebiliriz.”',
    rubric: [
      ['İki dinleme stratejisi yazdım.', 6],
      ['Saygılı ve yapıcı bir geri bildirim örneği yazdım.', 4],
    ],
  },
  // Nesillerin Mirası
  {
    topic: 'Nesillerin Mirası',
    outcome: 'TDE2.3',
    context: HIKAYE_DEDE,
    prompt: 'Bu metni Dede Korkut Hikâyeleri’nin özellikleriyle karşılaştırınız. Metinden üç kanıt göstererek benzerlikleri yazınız.',
    answer: 'Oğuz boyunun hayatı ve kahramanlığı anlatılır (Oğuz beylerinden birinin oğlu). Kahramanlık gösteren gence Dede Korkut ad koyar. Hikâyenin sonunda Dede Korkut dua eder (“Yerli kara dağların yıkılmasın…”). Olaylarda at, savaş ve yiğitlik ön plandadır.',
    rubric: [
      ['Birinci benzerliği kanıtıyla yazdım.', 5],
      ['İkinci benzerliği kanıtıyla yazdım.', 5],
      ['Üçüncü benzerliği kanıtıyla yazdım.', 5],
    ],
  },
  {
    topic: 'Nesillerin Mirası',
    outcome: 'TDE2.2',
    context: 'Tanzimat Dönemi şairi şöyle der (uygulama için yazılmış dörtlük):\n“Vatan yolunda düşen ter, gülden aziz;\nHürriyetin ışığıdır gözümüzde iz;\nKalem ile kılıç birdir bu davada,\nMillet uyanmalı, yoktur başka çaremiz.”',
    prompt: 'Dörtlükte işlenen iki temayı belirleyiniz. Bu temaların Tanzimat Dönemi edebiyatının hangi anlayışını yansıttığını açıklayınız.',
    answer: 'Temalar: Vatan sevgisi ve hürriyet; milletin uyanması ve bilinçlenmesi.\nAnlayış: Tanzimat sanatçıları edebiyatı toplumu bilinçlendirmenin aracı olarak gördü (“toplum için sanat”); vatan, millet, hürriyet, adalet gibi kavramları şiire taşıdılar.',
    rubric: [
      ['İki temayı belirledim.', 6],
      ['“Toplum için sanat” anlayışıyla ilişkilendirdim.', 9],
    ],
  },
  {
    topic: 'Nesillerin Mirası',
    outcome: 'TDE2.4',
    context: 'Millî Edebiyat Dönemi yazarları “Yeni Lisan” anlayışıyla eser verdi. Ömer Seyfettin’in hikâyelerinde konuşulan İstanbul Türkçesi kullanıldı.',
    prompt: 'Yeni Lisan anlayışının iki ilkesini yazınız. Bu anlayışın günümüz okurları açısından bir yararını değerlendiriniz.',
    answer: 'İlkeler: Konuşulan sade Türkçeyle yazmak; Türkçeleşmiş yabancı kelimeleri kullanmak, Arapça ve Farsça tamlama ve kuralları bırakmak; İstanbul Türkçesini esas almak; hece ölçüsünü kullanmak.\nYarar: Eserler bugün de kolayca anlaşılır; edebiyat geniş halk kitlelerine ulaşır ve dilimiz zenginleşir.',
    rubric: [
      ['İki ilkeyi yazdım.', 6],
      ['Günümüz okurları açısından yararını değerlendirdim.', 4],
    ],
  },
  {
    topic: 'Nesillerin Mirası',
    outcome: 'TDE4.3',
    context: 'Bir öğrencinin yazdığı tanıtım cümleleri: “ömer seyfettin, millî edebiyat döneminin en önemli hikayecilerindendir. Kaşağı ve Forsa adlı hikayeleri hala okunuyor. Yazar 1884’te gönen’de doğmuştur.”',
    prompt: 'Bu cümlelerdeki yazım yanlışlarını bularak metni doğru biçimde yeniden yazınız. Düzelttiğiniz iki kuralı açıklayınız.',
    answer: 'Doğru metin: “Ömer Seyfettin, Millî Edebiyat Dönemi’nin en önemli hikâyecilerindendir. “Kaşağı” ve “Forsa” adlı hikâyeleri hâlâ okunuyor. Yazar 1884’te Gönen’de doğmuştur.”\nKurallar: Cümle başı, kişi, yer ve dönem adları büyük harfle başlar; özel adlara gelen ekler kesme işaretiyle ayrılır; eser adları tırnak içinde yazılır; “hikâye” ve “hâlâ” düzeltme işaretiyle yazılır.',
    rubric: [
      ['Büyük harf yanlışlarını düzelttim.', 5],
      ['Kesme işareti ve düzeltme işareti yanlışlarını düzelttim.', 5],
      ['İki kuralı açıkladım.', 5],
    ],
  },
  {
    topic: 'Nesillerin Mirası',
    outcome: 'TDE3.3',
    context: 'Okulunuzda “Geçmişten Geleceğe Edebiyat Mirasımız” konulu bir sunum yapacaksınız. Dede Korkut Hikâyeleri’nden bir bölümü sınıfa sesli okuyacaksınız.',
    prompt: 'Etkili bir sesli okuma ve sunum için dikkat edeceğiniz üç noktayı yazınız ve her birinin dinleyiciye katkısını açıklayınız.',
    answer: 'Vurgu ve tonlama: Kahramanlık anlarını heyecanla, dua bölümünü ağır ve saygılı okumak metnin duygusunu aktarır. Göz teması ve beden dili: Dinleyicinin dikkatini canlı tutar. Doğru telaffuz ve uygun hız: Eski kelimelerin anlaşılmasını sağlar; gerekirse kısa açıklama yapılır. Görsel destek: Oğuz boylarını gösteren harita ya da resim konuyu somutlaştırır.',
    rubric: [
      ['Üç nokta yazdım.', 6],
      ['Dinleyiciye katkılarını açıkladım.', 4],
    ],
  },
];
