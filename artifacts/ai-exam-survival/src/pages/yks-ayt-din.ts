// Stage 44C (teacher chose 1A = one stage for Felsefe grubu and Din, 2A = 24 topics; plan and samples approved): AYT Din Kültürü ve Ahlak
// Bilgisi by topic ("konu konu") for grade 12 in Quiz Center. 6 topics, each with 10 questions (3 easy, 4 medium, 3 hard): the 6 AYT Din
// questions of the practice exam (each placed in its topic) + 54 new ones. Five options like the exam; Quiz Center shows four of them
// (`fourOptions`). Original questions written for the app; not made or approved by ÖSYM. Verses and hadiths are given in short meal wording
// with their source (the Din Kültürü teacher's check is welcome). In each source question the FIRST option is the correct one.
// Explanations never name an option by its letter (options move).
import { buildQuestions, q, type Seed, type TytQuestion } from './tyt-bank';
import type { QuizDifficulty } from './quiz-question-bank';

export const AYT_DIN_KONU = [
  'Dünya ve Ahiret',
  'Kur’an’a Göre Hz. Muhammed',
  'Kur’an’da Bazı Kavramlar',
  'İnançla İlgili Meseleler',
  'Yahudilik ve Hristiyanlık',
  'Hint ve Çin Dinleri',
] as const;

type D = QuizDifficulty;
/** The 6 practice-exam questions: topic number (1–6) and difficulty in Quiz Center. */
export const AYT_DIN_EXISTING: Record<string, [number, D]> = {
  'ayt-din-3': [1, 'easy'],
  'ayt-din-1': [4, 'easy'], 'ayt-din-2': [4, 'easy'], 'ayt-din-6': [4, 'easy'],
  'ayt-din-4': [6, 'easy'], 'ayt-din-5': [6, 'easy'],
};

type New = [number, D, Seed];
const r = (n: number, d: D, topic: string, prompt: string, options: Seed['options'], explanation: string): New =>
  [n, d, q('aytdin', topic, '', prompt, options, explanation)];

const NEW: New[] = [
  // 1 Dünya ve ahiret
  r(1, 'easy', 'Ahiret hayatı', 'İslam inancına göre ölümle başlayıp kıyamette yeniden dirilişe kadar süren hayata ne ad verilir?',
    ['Berzah', 'Haşr', 'Mizan', 'Sırat', 'Ba’s'],
    'Berzah “engel, perde” demektir; Mü’minun suresi 100. ayette ölenlerin önünde diriltilecekleri güne kadar bir berzah bulunduğu bildirilir.'),
  r(1, 'easy', 'Ahiret hayatı', 'Kıyametin kopmasından sonra bütün insanların Allah tarafından yeniden diriltilmesine ne ad verilir?',
    ['Ba’s (yeniden diriliş)', 'Berzah', 'Şefaat', 'Tevbe', 'Tevekkül'],
    'Yasin suresi 78–79. ayetlerde “Çürümüş kemikleri kim diriltecek?” diyenlere “Onları ilk defa yaratan diriltecek.” cevabı verilir; bu dirilişe ba’s denir.'),
  r(1, 'medium', 'Ahiret hayatı', 'Yeniden dirilişten sonra bütün insanların hesap vermek üzere mahşer yerinde bir araya toplanmasına ne ad verilir?',
    ['Haşr', 'Berzah', 'Mizan', 'Tenasüh', 'Tevhid'],
    'Haşr “toplanma” anlamına gelir. Diriltilen insanlar mahşer yerinde toplanır, ardından dünyadaki davranışlarının hesabını verir.'),
  r(1, 'medium', 'Dünya hayatı', '“O, hanginizin daha güzel amel yapacağını sınamak için ölümü ve hayatı yaratandır.” (Mülk suresi, 2. ayet) ayetine göre dünya hayatı en çok nasıl nitelendirilebilir?',
    ['Bir imtihan yeri', 'Sonsuz bir yaşam', 'Anlamsız bir tesadüf', 'Yalnızca bir eğlence', 'Ahiretten bağımsız bir süreç'],
    'Ayet, hayatın ve ölümün insanın güzel davranışlarını ortaya çıkaracak bir sınav olarak yaratıldığını bildirir; ahiret ise bu sınavın karşılığının verildiği yerdir.'),
  r(1, 'medium', 'Ahiret inancı', 'Ahirette yaptığı her şeyden hesaba çekileceğine inanan bir kişinin davranışlarında en çok hangisi görülür?',
    ['Sorumluluk bilinci', 'Umursamazlık', 'Aşırı tüketim', 'Kaderi bahane etme', 'Dünyadan tamamen el etek çekme'],
    'Ahiret inancı, insana yaptıklarının karşılıksız kalmayacağını hatırlatır; bu da hem Allah’a hem insanlara hem de çevreye karşı sorumlu davranmayı sağlar.'),
  r(1, 'medium', 'Ahiret hayatı', 'Ahirette herkese dünyadaki iyi ve kötü bütün davranışlarının yazılı olduğu belgenin verilmesine ne ad verilir?',
    ['Amel defterinin verilmesi', 'Şefaat', 'Berzah', 'Tenasüh', 'Tevbe'],
    'İsra suresi 14. ayette “Kitabını oku! Bugün hesap sorucu olarak sen kendine yetersin.” denir; amel defteri kişinin yaptıklarının eksiksiz kaydıdır.'),
  r(1, 'hard', 'Dünya ve ahiret dengesi', '“Allah’ın sana verdiği şeylerde ahiret yurdunu ara; dünyadan da nasibini unutma.” (Kasas suresi, 77. ayet) ayetinden çıkarılabilecek en doğru sonuç hangisidir?',
    ['Dünya ve ahiret arasında denge kurulmalıdır.', 'Yalnızca dünya için çalışılmalıdır.', 'Dünya nimetlerinden tamamen uzak durulmalıdır.', 'Ahiret için çalışmak gereksizdir.', 'Mal ve servet ahirette işe yaramaz, bu yüzden kazanılmamalıdır.'],
    'Ayet, dünyadaki imkânların ahireti kazanmak için kullanılmasını isterken dünyadan payını almayı da unutmamayı öğütler; İslam bu iki hayat arasında dengeyi gözetir.'),
  r(1, 'hard', 'Kıyamet', 'Kur’an’da kıyametin kopması ve yeniden diriliş için “sur’a üfürülmesi” ifadesi kullanılır. İslam geleneğinde bu görevi yapacağı bildirilen melek hangisidir?',
    ['İsrafil', 'Cebrail', 'Mikail', 'Azrail', 'Kiramen Katibin'],
    'İsrafil’in sura ilk üfürüşüyle kıyamet kopar, ikinci üfürüşüyle insanlar yeniden dirilir. Cebrail vahiy, Azrail ise can almakla görevlidir.'),
  r(1, 'hard', 'Ahiret hayatı', 'Ahirette Allah’ın izin verdiği kişilerin, bağışlanmaları için başkalarına aracılık etmesine ne ad verilir?',
    ['Şefaat', 'Mizan', 'Haşr', 'Berzah', 'Ba’s'],
    'Şefaat ancak Allah’ın izniyle gerçekleşir (Bakara suresi, 255. ayet); bu yüzden kimse şefaate güvenerek sorumluluğunu ihmal etmemelidir.'),

  // 2 Kur’an’a göre Hz. Muhammed
  r(2, 'easy', 'Hz. Muhammed’in özellikleri', '“Biz seni ancak âlemlere rahmet olarak gönderdik.” (Enbiya suresi, 107. ayet) ayeti Hz. Muhammed’in hangi özelliğini vurgular?',
    ['Bütün insanlığa rahmet olarak gönderilmesini', 'Yalnızca Mekkelilere gönderilmesini', 'Gaybı bilmesini', 'Hükümdar olmasını', 'Kendisine kitap verilmemesini'],
    'Ayet, Hz. Muhammed’in belli bir topluma değil bütün insanlığa ve tüm varlıklara merhamet ve iyilik getiren bir elçi olarak gönderildiğini bildirir.'),
  r(2, 'easy', 'Son peygamber', '“Muhammed, sizin adamlarınızdan hiçbirinin babası değildir; fakat o, Allah’ın elçisi ve peygamberlerin sonuncusudur.” (Ahzab suresi, 40. ayet) ayetinde Hz. Muhammed için hangi özellik belirtilmiştir?',
    ['Son peygamber olması', 'İlk peygamber olması', 'Melek olması', 'Kitapsız bir peygamber olması', 'Yalnızca bir kavme gönderilmesi'],
    '“Hâtemü’n-nebiyyîn” (peygamberlerin sonuncusu) ifadesi, Hz. Muhammed’den sonra başka bir peygamber gelmeyeceğini bildirir.'),
  r(2, 'easy', 'Hz. Muhammed’in örnekliği', '“Andolsun, Allah’ın Resulünde sizin için güzel bir örnek vardır.” (Ahzab suresi, 21. ayet) ayetine göre Müslümanlar Hz. Muhammed’i nasıl görmelidir?',
    ['Hayatın her alanında örnek alınacak bir model olarak', 'Yalnızca tarihsel bir kişi olarak', 'Sadece bir komutan olarak', 'Sadece bir tüccar olarak', 'İnsanüstü bir varlık olarak'],
    'Ayetteki “üsve-i hasene” (güzel örnek) ifadesi, Hz. Muhammed’in ahlakı, ibadeti ve insan ilişkileriyle Müslümanlara model olduğunu gösterir.'),
  r(2, 'medium', 'Tebliğ görevi', '“Ey Peygamber! Rabbinden sana indirileni tebliğ et.” (Maide suresi, 67. ayet) ayeti Hz. Muhammed’in hangi görevini ifade eder?',
    ['Vahyi insanlara duyurma', 'Vahyi değiştirme', 'Yeni bir kitap yazma', 'Gaybı haber verme', 'Savaş ilan etme'],
    'Tebliğ, Allah’tan gelen vahyi hiçbir ekleme ya da eksiltme yapmadan insanlara ulaştırmaktır; peygamberlerin ilk ve temel görevidir.'),
  r(2, 'medium', 'Beşer yönü', '“De ki: Ben de ancak sizin gibi bir insanım; yalnız bana ilahınızın tek bir ilah olduğu vahyolunuyor.” (Kehf suresi, 110. ayet) ayeti Hz. Muhammed’in hangi yönünü vurgular?',
    ['İnsan (beşer) olduğunu', 'Melek olduğunu', 'Ölümsüz olduğunu', 'Her şeyi bildiğini', 'Tanrısal bir varlık olduğunu'],
    'Hz. Muhammed yiyen, içen, hastalanan bir insandır; onu diğer insanlardan ayıran vahiy almasıdır. Bu ayet onun yüceltilerek tanrılaştırılmasının önüne geçer.'),
  r(2, 'medium', 'Açıklama görevi', '“İnsanlara kendilerine indirileni açıklaman için sana da bu Kur’an’ı indirdik.” (Nahl suresi, 44. ayet) ayetine göre Hz. Muhammed’in görevlerinden biri hangisidir?',
    ['Kur’an’ı açıklama ve örneklendirme', 'Kur’an’ın ayetlerini değiştirme', 'Yalnızca ayetleri ezberletme', 'Kendi sözlerini vahiy diye sunma', 'Kur’an’ı sadece belli kişilere okuma'],
    'Hz. Muhammed, namazın nasıl kılınacağı gibi Kur’an’da genel olarak geçen hükümleri sözleri ve uygulamalarıyla açıklamıştır; bu açıklamalar sünneti oluşturur.'),
  r(2, 'medium', 'İstişare', '“İş hakkında onlarla istişare et; karar verdiğin zaman da Allah’a dayan.” (Al-i İmran suresi, 159. ayet) ayeti Hz. Muhammed’e hangi davranışı öğütler?',
    ['Danışarak karar vermeyi', 'Tek başına karar vermeyi', 'Kararları ertelemeyi', 'Yalnızca kura çekmeyi', 'Başkalarının fikrini önemsememeyi'],
    'Hz. Muhammed Bedir ve Uhud gibi önemli olaylarda ashabıyla istişare etmiştir. Ayet, danıştıktan sonra kararlı davranıp Allah’a güvenmeyi de öğütler.'),
  r(2, 'hard', 'Sünnetin bağlayıcılığı', '“Peygamber size ne verdiyse onu alın, sizi neden sakındırdıysa ondan sakının.” (Haşr suresi, 7. ayet) ayeti en çok hangi konuya dayanak olarak gösterilir?',
    ['Sünnetin dindeki bağlayıcılığına', 'Ticaretin yasaklanmasına', 'Peygamberin gaybı bildiğine', 'Kur’an’ın yalnızca Araplara indirildiğine', 'Peygamberin melek olduğuna'],
    'Ayet, Peygamber’in emir ve yasaklarına uymayı istediği için İslam âlimleri bu ayeti sünnetin Kur’an’dan sonra ikinci temel kaynak olmasının delili saymıştır.'),
  r(2, 'hard', 'Gayb bilgisi', '“De ki: Allah’ın dilemesi dışında ben kendime bir fayda ya da zarar verme gücüne sahip değilim. Eğer gaybı bilseydim daha çok hayır yapardım.” (A’raf suresi, 188. ayet) ayetinden hangi sonuç çıkarılır?',
    ['Peygamber, Allah’ın bildirdikleri dışında gaybı bilmez.', 'Peygamber her şeyi bilir.', 'Peygamber hiç yanılmayan bir melektir.', 'Peygamber insanlara zarar verebilir.', 'Peygamberin görevi yalnızca hayır yapmaktır.'],
    'Gaybı yalnızca Allah bilir. Hz. Muhammed de bir insan olarak geleceği bilmez; ancak Allah’ın vahiyle bildirdiklerini haber verir.'),
  r(2, 'hard', 'Ahlaki örneklik', '“Şüphesiz sen yüce bir ahlak üzeresin.” (Kalem suresi, 4. ayet) ayeti ile Hz. Aişe’nin Peygamber’in ahlakı sorulduğunda verdiği “Onun ahlakı Kur’an’dı.” cevabı birlikte düşünüldüğünde hangi sonuca ulaşılır?',
    ['Hz. Muhammed, Kur’an’ın öğrettiği ahlakı hayatında en güzel biçimde yaşamıştır.', 'Hz. Muhammed’in ahlakı Kur’an’dan farklıdır.', 'Kur’an yalnızca ibadetlerden söz eder.', 'Ahlak, dinle ilgisi olmayan bir konudur.', 'Peygamber’in ahlakı yalnızca kendi dönemine özgüdür.'],
    'Kur’an’ın övdüğü doğruluk, merhamet, adalet ve tevazu gibi değerler Hz. Muhammed’in yaşantısında somut hâle gelmiştir; bu yüzden o “yaşayan Kur’an” diye anılır.'),

  // 3 Kur’an’da bazı kavramlar
  r(3, 'easy', 'Tevhid', '“De ki: O Allah birdir.” (İhlas suresi, 1. ayet) ayetinde ifade edilen, Allah’ın zatında, sıfatlarında ve fiillerinde bir ve tek olduğunu anlatan kavram hangisidir?',
    ['Tevhid', 'Şirk', 'Takva', 'İsraf', 'Tezkiye'],
    'Tevhid İslam inancının temelidir; Allah’a herhangi bir şeyi ortak koşmak ise onun zıddı olan şirktir.'),
  r(3, 'easy', 'Takva', '“Allah katında en değerliniz, O’na karşı gelmekten en çok sakınanınızdır.” (Hucurat suresi, 13. ayet) ayetinde insanların değerinin ölçüsü olarak hangi kavram gösterilmiştir?',
    ['Takva', 'Zenginlik', 'Soy', 'Güç', 'Şöhret'],
    'Takva, Allah’ın emir ve yasaklarına saygı göstererek kötülüklerden sakınmaktır. Ayet üstünlüğün soyda ya da zenginlikte değil takvada olduğunu bildirir.'),
  r(3, 'easy', 'Şükür', '“Eğer şükrederseniz elbette size nimetimi artırırım.” (İbrahim suresi, 7. ayet) ayetinde geçen şükür kavramı en doğru biçimde nasıl açıklanır?',
    ['Nimetin sahibini bilip nimeti yerinde kullanarak teşekkür etmek', 'Nimetleri saklamak', 'Nimetleri israf etmek', 'Nimetlerden hiç yararlanmamak', 'Nimetleri yalnızca kendine ayırmak'],
    'Şükür yalnızca dille teşekkür etmek değildir; nimetin Allah’tan geldiğini bilmek ve onu Allah’ın rızasına uygun biçimde kullanmaktır.'),
  r(3, 'medium', 'Salih amel', 'Kur’an’da iman ile birlikte sıkça geçen, Allah’ın rızasına uygun, kişiye ve topluma yararlı iyi işler için kullanılan kavram hangisidir?',
    ['Salih amel', 'Şirk', 'Nifak', 'Fısk', 'Zulüm'],
    'Asr suresinde kurtuluşun iman edip salih amel işleyenlere ait olduğu bildirilir; iman ile iyi iş Kur’an’da birbirini tamamlar.'),
  r(3, 'medium', 'İhsan', 'Hz. Muhammed’in “Allah’ı görüyormuşçasına kulluk etmendir; sen O’nu görmesen de O seni görüyor.” (Buhari, Müslim) sözüyle tanımladığı kavram hangisidir?',
    ['İhsan', 'İsraf', 'Fitne', 'Şirk', 'Nifak'],
    'İhsan, her işi Allah’ın gözetiminde olduğunun bilinciyle en güzel biçimde yapmaktır; ibadette ve insan ilişkilerinde özenli olmayı kapsar.'),
  r(3, 'medium', 'Sabır', '“Ey iman edenler! Sabır ve namazla Allah’tan yardım isteyin. Şüphesiz Allah sabredenlerle beraberdir.” (Bakara suresi, 153. ayet) ayetindeki sabır kavramı en doğru biçimde nasıl açıklanır?',
    ['Zorluklar karşısında direnç gösterip doğru yoldan ayrılmamak', 'Haksızlığa karşı hiçbir şey yapmamak', 'Çalışmadan sonucu beklemek', 'Sorunlardan kaçmak', 'Her isteğe hemen ulaşmak'],
    'Sabır pasif bir bekleyiş değildir; sıkıntılara dayanmak, kötülüğe direnmek ve iyilikte sebat etmek anlamlarını birlikte taşır.'),
  r(3, 'medium', 'İsraf', '“Yiyin, için fakat israf etmeyin. Çünkü Allah israf edenleri sevmez.” (A’raf suresi, 31. ayet) ayetine göre israf nedir?',
    ['Nimetleri gereğinden fazla ve yersiz harcamak', 'Nimetlerden hiç yararlanmamak', 'İhtiyaç sahiplerine yardım etmek', 'Nimetler için şükretmek', 'Birikim yapmak'],
    'İsraf yalnızca para harcamakla sınırlı değildir; su, yiyecek, zaman ve enerji gibi bütün nimetleri boşa harcamak da israftır.'),
  r(3, 'hard', 'Tezkiye', '“Nefsini arındıran kurtuluşa ermiştir.” (Şems suresi, 9. ayet) ayetinde anlatılan, kişinin kendini kötü huylardan temizleyip güzel ahlakla geliştirmesine ne ad verilir?',
    ['Tezkiye', 'Tevhid', 'Fitne', 'Şirk', 'Tenasüh'],
    'Tezkiye “arınma, gelişme” anlamına gelir; Kur’an peygamberlerin görevleri arasında insanları arındırmayı da sayar.'),
  r(3, 'hard', 'Fitne', '“Fitne öldürmekten daha kötüdür.” (Bakara suresi, 191. ayet) ayetinde geçen ve toplumda kargaşa, huzursuzluk ve inanç baskısı anlamlarını taşıyan kavram hangisidir?',
    ['Fitne', 'Takva', 'Salih amel', 'İhsan', 'Tevekkül'],
    'Fitne; insanları inançlarından dolayı baskı altına almak, toplumda bozgunculuk çıkarmak ve huzuru bozmak anlamlarında kullanılır.'),
  r(3, 'hard', 'Zulüm', '“Şüphesiz şirk büyük bir zulümdür.” (Lokman suresi, 13. ayet) ayetinde geçen zulüm kavramının temel anlamı hangisidir?',
    ['Bir şeyi olması gereken yerin dışına koymak, hakkı çiğnemek', 'Allah’a şükretmek', 'Bir işi en güzel biçimde yapmak', 'Sabırla beklemek', 'Kendini kötülüklerden arındırmak'],
    'Zulüm sözlükte bir şeyi yerli yerine koymamaktır. Allah’a ortak koşmak, yalnızca O’na ait olan bir hakkı başkasına verdiği için en büyük zulüm sayılmıştır.'),

  // 4 İnançla ilgili meseleler
  r(4, 'medium', 'Kader ve irade', '“Bir toplum kendi durumunu değiştirmedikçe Allah onların durumunu değiştirmez.” (Ra’d suresi, 11. ayet) ayeti insanın hangi özelliğini vurgular?',
    ['İradesiyle yaptıklarından sorumlu olduğunu', 'Hiçbir şeyi değiştiremeyeceğini', 'Her şeyin rastlantı olduğunu', 'Kaderin bahane edilebileceğini', 'Çalışmanın gereksiz olduğunu'],
    'İnsana seçme özgürlüğü (cüz’i irade) verilmiştir; Allah kişiyi ve toplumu kendi tercihleri ve çabalarıyla sorumlu tutar. Bu nedenle kader tembelliğe gerekçe yapılamaz.'),
  r(4, 'medium', 'Tevekkül', 'Hz. Muhammed’in devesini bağlamadan Allah’a güvendiğini söyleyen bedeviye “Deveni bağla, sonra tevekkül et.” (Tirmizi) demesi tevekkülün nasıl anlaşılması gerektiğini gösterir?',
    ['Gereken her şeyi yaptıktan sonra sonucu Allah’a bırakmak', 'Hiç çalışmadan sonucu beklemek', 'Sonuçtan hiç endişe duymamak için tedbiri bırakmak', 'Her şeyi yalnızca kendi gücüne bağlamak', 'Dua etmeyi bırakmak'],
    'Tevekkül, tedbiri alıp elden gelen çabayı gösterdikten sonra Allah’a güvenmektir; tembellik ve tedbirsizlik tevekkül değildir.'),
  r(4, 'medium', 'Farklı inanç anlayışları', 'Evreni bir yaratıcının yarattığını kabul eden, ancak yaratıcının evrene karışmadığını, peygamber ve vahiy göndermediğini savunan görüş hangisidir?',
    ['Deizm', 'Ateizm', 'Agnostisizm', 'Tevhid', 'Nihilizm'],
    'Deistler Tanrı’nın varlığını akılla kabul eder ama vahyi ve peygamberliği reddeder. İslam ise Allah’ın evreni her an yönettiğini ve insanlara vahiyle yol gösterdiğini bildirir.'),
  r(4, 'medium', 'Farklı inanç anlayışları', 'Ruhun ölümden sonra başka bir bedene geçerek tekrar tekrar dünyaya geldiğini savunan inanca ne ad verilir?',
    ['Reenkarnasyon (tenasüh)', 'Ba’s', 'Berzah', 'Haşr', 'Tevhid'],
    'Reenkarnasyon Hint kökenli dinlerde yaygındır. İslam’a göre ise insan bir kez yaşar, ölümden sonra ahirette aynı kişiliğiyle diriltilir.'),
  r(4, 'hard', 'Allah’ın varlığı', 'Evrendeki düzen, uyum ve incelikli yapıdan yola çıkarak bu düzeni kuran bilinçli bir yaratıcının varlığını kanıtlamaya çalışan delil hangisidir?',
    ['Nizam (düzen) delili', 'Ontolojik delil', 'Fıtrat delili', 'Tarih delili', 'Ahlak delili'],
    'Nizam delili, bir saatin saatçisi olması gibi evrendeki düzenin de bir düzenleyicisi olduğunu savunur; Kur’an da insanları göklerdeki ve yerdeki düzeni düşünmeye çağırır.'),
  r(4, 'hard', 'Farklı inanç anlayışları', 'Hayatın, değerlerin ve bilginin hiçbir anlamı ve temeli olmadığını savunan, her türlü inancı ve ahlaki değeri reddeden görüş hangisidir?',
    ['Nihilizm', 'Deizm', 'Agnostisizm', 'Tevhid', 'Teslis'],
    'Nihilizm “hiççilik” demektir. İslam ise insan hayatının bir amacı olduğunu, yaratılışın boş yere olmadığını bildirir (Mü’minun suresi, 115. ayet).'),
  r(4, 'hard', 'Farklı inanç anlayışları', 'Tanrı’nın varlığının ya da yokluğunun insan aklıyla kesin olarak bilinemeyeceğini savunan görüş hangisidir?',
    ['Agnostisizm (bilinemezcilik)', 'Deizm', 'Ateizm', 'Nihilizm', 'Panteizm'],
    'Agnostikler Tanrı konusunda kesin bir yargıya varılamayacağını söyler; ateizm Tanrı’yı açıkça inkâr eder, deizm ise varlığını kabul edip vahyi reddeder.'),

  // 5 Yahudilik ve Hristiyanlık
  r(5, 'easy', 'Yahudilik', 'Yahudiliğin kutsal kitabı Tevrat hangi peygambere indirilmiştir?',
    ['Hz. Musa', 'Hz. İsa', 'Hz. Davud', 'Hz. İbrahim', 'Hz. Nuh'],
    'Tevrat Hz. Musa’ya indirilmiştir; Zebur Hz. Davud’a, İncil ise Hz. İsa’ya verilmiştir.'),
  r(5, 'easy', 'Hristiyanlık', 'Hristiyanlığın kutsal kitabı hangisidir?',
    ['İncil (Yeni Ahit)', 'Tevrat', 'Vedalar', 'Talmud', 'Tripitaka'],
    'Hristiyanlar Hz. İsa’nın hayatını ve öğretisini anlatan dört İncil ile mektuplardan oluşan Yeni Ahit’i kutsal kitap olarak kabul eder.'),
  r(5, 'easy', 'Yahudilik', 'Yahudilerin ibadet ettiği ve toplandığı mabede ne ad verilir?',
    ['Sinagog (havra)', 'Kilise', 'Tapınak (pagoda)', 'Cemevi', 'Cami'],
    'Sinagog Yahudilerin dua ettiği, Tevrat okuduğu ve toplandığı yerdir; Hristiyanların ibadethanesi ise kilisedir.'),
  r(5, 'medium', 'Hristiyanlık', 'Hristiyanlıkta Tanrı’nın Baba, Oğul ve Kutsal Ruh olmak üzere üç unsurdan oluştuğu inancına ne ad verilir?',
    ['Teslis', 'Tevhid', 'Karma', 'Nirvana', 'Tenasüh'],
    'Teslis (üçleme) inancı Hristiyanlığın temel inançlarındandır. İslam’ın Allah’ın bir ve tek olduğunu bildiren tevhid inancı ise teslisi kabul etmez.'),
  r(5, 'medium', 'Yahudilik', 'Yahudilikte cuma gün batımından cumartesi gün batımına kadar çalışmanın yasak olduğu, ibadet ve dinlenmeye ayrılan kutsal güne ne ad verilir?',
    ['Şabat', 'Hanuka', 'Paskalya', 'Noel', 'Yom Kippur'],
    'Şabat, Tevrat’taki on emirden birine dayanır. Yom Kippur ise oruç tutulan kefaret günüdür; Paskalya ve Noel Hristiyan bayramlarıdır.'),
  r(5, 'medium', 'Hristiyanlık', 'Hristiyanlıkta kişinin suya daldırılarak ya da üzerine su serpilerek Hristiyan topluluğuna katıldığı ayin hangisidir?',
    ['Vaftiz', 'Evharistiya', 'Şabat', 'Hac', 'Sünnet'],
    'Vaftiz, Hristiyanlıktaki yedi sakramentin (kutsal ayin) ilkidir ve kişinin günahlardan arınıp kiliseye üye olduğunu simgeler.'),
  r(5, 'medium', 'Hristiyan mezhepleri', 'Merkezi Vatikan olan ve en yüksek dinî lider olarak Papa’yı kabul eden Hristiyan mezhebi hangisidir?',
    ['Katoliklik', 'Ortodoksluk', 'Protestanlık', 'Anglikanlık', 'Süryanilik'],
    'Katolikler Papa’yı Hz. İsa’nın havarisi Petrus’un halefi sayar. Ortodokslar Papa’nın üstünlüğünü kabul etmez; Protestanlar ise bu anlayışa tepki olarak doğmuştur.'),
  r(5, 'hard', 'Hristiyan mezhepleri', '1517’de Martin Luther’in endüljans (günah çıkarma belgesi) satışını eleştirmesiyle başlayan reform hareketi sonucunda ortaya çıkan mezhep hangisidir?',
    ['Protestanlık', 'Katoliklik', 'Ortodoksluk', 'Nesturilik', 'Monofizitlik'],
    'Luther, kurtuluşun Kilise’nin aracılığıyla değil inançla olacağını ve herkesin Kutsal Kitap’ı kendisinin okuyabileceğini savunmuştur; bu görüşler Protestanlığı doğurmuştur.'),
  r(5, 'hard', 'Yahudilik', 'Tevrat, Peygamberler (Neviim) ve Kitaplar (Ketuvim) bölümlerinden oluşan Yahudi kutsal metinler bütününe ne ad verilir?',
    ['Tanah', 'Talmud', 'İncil', 'Mişna', 'Zebur'],
    'Tanah adı bu üç bölümün baş harflerinden oluşur; Hristiyanlar bu metinleri “Eski Ahit” olarak da kabul eder.'),
  r(5, 'hard', 'Yahudilik', 'Sözlü geleneğin yazıya geçirilmiş hâli olan Mişna ile bunun açıklaması Gemara’dan oluşan, Yahudi hukukunun ve yorumlarının temel kaynağı olan eser hangisidir?',
    ['Talmud', 'Tanah', 'Yeni Ahit', 'Vedalar', 'Avesta'],
    'Talmud, Tevrat’ın günlük hayatta nasıl uygulanacağını tartışan rabbilerin yorumlarını içerir; Yahudilikte Tevrat’tan sonra en önemli metindir.'),

  // 6 Hint ve Çin dinleri
  r(6, 'easy', 'Budizm', 'Budizmin kurucusu olarak kabul edilen ve “aydınlanmış kişi” anlamında Buda diye anılan kişi kimdir?',
    ['Siddhartha Gautama', 'Lao Tzu', 'Konfüçyüs', 'Guru Nanak', 'Mahavira'],
    'Prens olarak doğan Siddhartha Gautama, insanların çektiği acıların nedenini araştırmış ve aydınlandıktan sonra Buda olarak anılmıştır.'),
  r(6, 'medium', 'Budizm', 'Budizmde arzulardan ve acılardan tamamen kurtulup yeniden doğuş döngüsünün sona ermesiyle ulaşılan son mutluluk hâline ne ad verilir?',
    ['Nirvana', 'Karma', 'Tao', 'Teslis', 'Kami'],
    'Budizme göre acının kaynağı arzudur; “Sekiz Dilimli Yol” izlenerek arzular söndürülür ve nirvanaya ulaşılır.'),
  r(6, 'medium', 'Hinduizm', 'Toplumu doğuştan belirlenen ve aralarında geçişin çok zor olduğu tabakalara ayıran kast sistemi hangi dinin öğretileriyle yakından ilişkilidir?',
    ['Hinduizm', 'Taoizm', 'Sihizm', 'Şintoizm', 'Konfüçyüsçülük'],
    'Hinduizmde toplum Brahmanlar, Kşatriyalar, Vaişyalar ve Şudralar olmak üzere kastlara ayrılır; kişinin kastının önceki hayatındaki karmaya bağlı olduğuna inanılır.'),
  r(6, 'medium', 'Taoizm', 'Kurucusu Lao Tzu kabul edilen, evrenin doğal akışı olan “Tao”ya uyum içinde, sade ve doğal bir hayat yaşamayı öğütleyen Çin dini hangisidir?',
    ['Taoizm', 'Konfüçyüsçülük', 'Budizm', 'Caynizm', 'Şintoizm'],
    'Taoizm, doğaya müdahale etmeden onunla uyum içinde yaşamayı önerir; yin ve yang karşıtlıklarının dengesi bu dinin önemli sembolüdür.'),
  r(6, 'medium', 'Sihizm', '15. yüzyılda Guru Nanak tarafından kurulan, kutsal mekânı Amritsar’daki Altın Tapınak olan din hangisidir?',
    ['Sihizm', 'Hinduizm', 'Budizm', 'Caynizm', 'Taoizm'],
    'Sihizm Hindistan’ın Pencap bölgesinde doğmuştur; tek Tanrı inancını benimser ve kutsal kitabına Guru Granth Sahib denir.'),
  r(6, 'hard', 'Şintoizm', 'Japonya’ya özgü olan, doğadaki varlıklarda ve atalarda “kami” adı verilen kutsal güçlerin bulunduğuna inanan din hangisidir?',
    ['Şintoizm', 'Taoizm', 'Konfüçyüsçülük', 'Sihizm', 'Hinduizm'],
    'Şintoizmde dağlar, ağaçlar, nehirler ve atalar kami olarak saygı görür; Japon kültüründe Budizmle birlikte yaşamaktadır.'),
  r(6, 'hard', 'Caynizm', 'Hiçbir canlıya zarar vermeme (ahimsa) ilkesini en katı biçimde uygulayan, bazı mensuplarının küçük böcekleri bile ezmemek için yolu süpürerek yürüdüğü Hint dini hangisidir?',
    ['Caynizm', 'Sihizm', 'Şintoizm', 'Taoizm', 'Konfüçyüsçülük'],
    'Mahavira’nın öğretilerine dayanan Caynizmde ahimsa en temel ahlak ilkesidir; Caynistler katı bir vejetaryenlik uygular.'),
  r(6, 'hard', 'Hinduizm', 'Hinduizmin en eski ve en temel kutsal metinleri olarak kabul edilen, ilahiler ve dualardan oluşan metinlere ne ad verilir?',
    ['Vedalar', 'Tripitaka', 'Analektler', 'Tao Te Ching', 'Talmud'],
    'Vedalar, Sanskritçe yazılmış en eski Hint metinleridir. Tripitaka Budizmin, Analektler Konfüçyüsçülüğün, Tao Te Ching ise Taoizmin temel metnidir.'),
];

/** The new questions in exam format (five options, ids "ayt-din-x<n>"). */
export const AYT_DIN_EXTRA: TytQuestion[] = buildQuestions('ayt', NEW.map(([, , seed]) => seed))
  .map((question) => ({ ...question, id: question.id.replace(/-(\d+)$/, '-x$1') }));

/** Topic number and difficulty of each new question by its id. */
export const AYT_DIN_EXTRA_PLACE: Record<string, [number, D]> = Object.fromEntries(
  AYT_DIN_EXTRA.map((question, i) => [question.id, [NEW[i][0], NEW[i][1]]]),
);
