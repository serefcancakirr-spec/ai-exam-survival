// Stage 33B-1: grade 9 Din Kültürü ve Ahlak Bilgisi open-ended "yazılı" questions, one per learning outcome (DKAB.9.x.y).
// Written for the app; verse contents are given as short meal summaries (the Din Kültürü teacher's check is welcome).
import type { MaarifSeed } from './exam-prep-maarif';

export const RELIGION9_OPEN: MaarifSeed[] = [
  {
    outcome: 'DKAB.9.1.1',
    context: 'Kur’an-ı Kerim’de insanın en güzel biçimde yaratıldığı (Tîn suresi, 4. ayet), kendisine akıl ve irade verildiği, yeryüzünde sorumluluk yüklenmiş bir varlık olduğu bildirilir.',
    prompt: 'Ayetlerden hareketle insanı diğer varlıklardan ayıran üç özelliği yazınız. Bu özelliklerin insana hangi sorumlulukları yüklediğini açıklayınız.',
    answer: 'Özellikler: Akıl sahibi olması, irade (seçme özgürlüğü) sahibi olması, en güzel biçimde yaratılması, iyiliğe ve kötülüğe yatkın olabilmesi, öğrenme ve konuşma yeteneği.\nSorumluluklar: Aklını kullanarak doğruyu araması, iradesiyle iyiyi seçmesi, kendisine, diğer insanlara ve doğaya karşı sorumlu davranması.',
    rubric: [
      ['Üç özellik yazdım.', 9],
      ['Bu özelliklerin getirdiği sorumluluğu açıkladım.', 6],
    ],
  },
  {
    outcome: 'DKAB.9.1.2',
    context: 'Bir öğrenci “Bilgiye yalnızca deneyle ulaşılır.” diyor. Arkadaşı ise “Duyularımız, aklımız ve vahiy de bilgi kaynağıdır.” diye cevap veriyor.',
    prompt: 'İslam düşüncesine göre bilgi kaynaklarını (duyular, akıl, vahiy, sezgi) birer örnekle açıklayınız. Bu kaynakların birbirini tamamlamasını değerlendiriniz.',
    answer: 'Duyular: Görerek, duyarak edinilen bilgiler (ateşin sıcak olduğunu dokunarak öğrenmek). Akıl: Akıl yürüterek ulaşılan bilgiler (bir eserin bir yapanı olduğu çıkarımı). Vahiy: Allah’ın peygamberleri aracılığıyla bildirdiği bilgiler (ahiret, ibadetler). Sezgi: Doğrudan iç kavrayış.\nDuyuların yanılabildiği yerde akıl, aklın ulaşamadığı konularda vahiy yol gösterir; bu yüzden kaynaklar birbirini tamamlar.',
    rubric: [
      ['Bilgi kaynaklarını örnekleriyle açıkladım.', 10],
      ['Kaynakların birbirini tamamladığını değerlendirdim.', 5],
    ],
  },
  {
    outcome: 'DKAB.9.1.3',
    context: 'Bir öğrenci sınavdan önce “Allah’ım, bana kolaylık ver.” diye dua ediyor ve ardından düzenli çalışmaya devam ediyor.',
    prompt: 'Dua ve ibadetin Allah ile insan arasındaki iletişimdeki yerini açıklayınız. Öğrencinin davranışını “fiilî dua” ve “sözlü dua” kavramlarıyla değerlendiriniz.',
    answer: 'İbadet ve dua, insanın Allah’a yönelmesi, O’na saygı, sevgi ve şükrünü dile getirmesi, ihtiyaçlarını O’na arz etmesidir; kul ile Allah arasında aracısız bir iletişimdir.\nSözlü dua: “Allah’ım, bana kolaylık ver.” demesi. Fiilî dua: Sonuca ulaşmak için gereken çabayı göstermesi (düzenli çalışması). İslam’a göre ikisi birlikte olmalıdır.',
    rubric: [
      ['Dua ve ibadetin iletişimdeki yerini açıkladım.', 5],
      ['Sözlü duayı örnekle açıkladım.', 5],
      ['Fiilî duayı örnekle açıkladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.9.1.4',
    context: 'Rum suresinin 20–25. ayetlerinde insanın topraktan yaratılması, eşler arasında sevgi ve merhamet kılınması, dillerin ve renklerin farklılığı, gece ve gündüzün dinlenme ve rızık arama için yaratılması, yağmurla ölü toprağın diriltilmesi Allah’ın varlığının ve kudretinin delilleri (ayetleri) olarak anlatılır.',
    prompt: 'Bu ayetlerde anlatılan üç delili yazınız. İnsanların dil ve renklerinin farklı olmasının bir delil olarak sunulmasından nasıl bir mesaj çıkarılabileceğini açıklayınız. Ayetlerin anlamını araştırırken hangi kaynaklara başvurulabileceğini belirtiniz.',
    answer: 'Deliller: İnsanın topraktan yaratılması; eşler arasındaki sevgi ve merhamet; dil ve renklerin farklılığı; gece ve gündüzün düzeni; yağmurun toprağı diriltmesi.\nMesaj: Farklılıklar bir zenginliktir; insanlar renk ve dil farkından dolayı birbirine üstünlük taslamamalı, birbirini tanımalı ve saygı göstermelidir.\nKaynaklar: Güvenilir Kur’an-ı Kerim mealleri, tefsirler, Diyanet İşleri Başkanlığının yayınları.',
    rubric: [
      ['Üç delil yazdım.', 6],
      ['Farklılıklarla ilgili mesajı açıkladım.', 5],
      ['Başvurulacak kaynakları yazdım.', 4],
    ],
  },
  {
    outcome: 'DKAB.9.2.1',
    context: 'İman; Allah’ın, Hz. Muhammed (sav) aracılığıyla bildirdiklerini kalp ile tasdik etmek ve dil ile ikrar etmektir.',
    prompt: 'İmanın tanımındaki “tasdik” ve “ikrar” kavramlarını açıklayınız. İman ile amel (davranış) arasındaki ilişkiyi bir örnekle yazınız.',
    answer: 'Tasdik: Bildirilenlerin doğruluğunu kalben kabul etmek. İkrar: Bu kabulü dil ile ifade etmek.\nİman ile amel birbirini tamamlar; iman güzel davranışlarla hayata yansır. Örnek: Allah’a inanan kişinin dürüst olması, kul hakkına dikkat etmesi ve ibadetlerini yerine getirmesi.',
    rubric: [
      ['Tasdik kavramını açıkladım.', 4],
      ['İkrar kavramını açıkladım.', 4],
      ['İman–amel ilişkisini örnekle açıkladım.', 7],
    ],
  },
  {
    outcome: 'DKAB.9.2.2',
    context: 'Bakara suresinin 285. ayetinde müminlerin Allah’a, meleklerine, kitaplarına ve peygamberlerine inandıkları bildirilir. Hadislerde bunlara ahiret gününe ve kadere iman da eklenir.',
    prompt: 'İslam’ın altı iman esasını yazınız. Bunlardan ikisini birer cümleyle açıklayınız.',
    answer: 'İman esasları: Allah’a, meleklere, kitaplara, peygamberlere, ahiret gününe, kader ve kazaya iman.\nÖrnek açıklamalar: Meleklere iman — Allah’ın nurdan yarattığı, emirlerini yerine getiren varlıklara inanmak. Ahirete iman — ölümden sonra yeniden dirilişe ve yapılanların karşılığının görüleceğine inanmak.',
    rubric: [
      ['Altı iman esasını yazdım.', 9],
      ['İki iman esasını açıkladım.', 6],
    ],
  },
  {
    outcome: 'DKAB.9.2.3',
    context: 'Ahirete inanan bir esnaf, kimse görmese bile terazide hile yapmıyor. Kadere inanan bir sporcu, çok çalışmasına rağmen kaybettiği maçtan sonra umudunu yitirmiyor ve yeniden çalışmaya başlıyor.',
    prompt: 'Örneklerden hareketle imanın bireye iki, topluma iki katkısını açıklayınız.',
    answer: 'Bireye: Hayata anlam katar, iç huzur ve güven verir, zorluklar karşısında sabır ve umut kazandırır (sporcu), sorumluluk bilinci kazandırır.\nTopluma: Dürüstlük ve güven ortamı oluşturur (esnaf), yardımlaşma ve dayanışmayı artırır, kul hakkına saygıyı ve adaleti güçlendirir.',
    rubric: [
      ['Bireye iki katkı yazdım.', 7],
      ['Topluma iki katkı yazdım.', 8],
    ],
  },
  {
    outcome: 'DKAB.9.2.4',
    context: 'Bakara suresinin 177. ayetinde (meal özeti) iyiliğin yalnızca yüzünü doğuya ya da batıya çevirmek olmadığı; asıl iyiliğin Allah’a, ahiret gününe, meleklere, kitaba ve peygamberlere iman etmek, sevdiği malı yakınlara, yetimlere, yoksullara, yolda kalmışlara ve isteyenlere vermek, namazı kılmak, zekâtı vermek, verdiği sözü tutmak ve zorluk anlarında sabretmek olduğu bildirilir.',
    prompt: 'Ayette iyiliğin hangi boyutlarının (inanç, ibadet, ahlak, sosyal sorumluluk) yer aldığını örnekleriyle yazınız. Ayetten iyilikle ilgili nasıl bir genel sonuç çıkarılabileceğini açıklayınız.',
    answer: 'İnanç: Allah’a, ahirete, meleklere, kitaplara, peygamberlere iman. İbadet: Namaz kılmak, zekât vermek. Ahlak: Sözünü tutmak, sabretmek. Sosyal sorumluluk: Malından yakınlara, yetimlere, yoksullara ve yolda kalmışlara vermek.\nSonuç: İyilik yalnızca şekilden ibaret değildir; inanç, ibadet, güzel ahlak ve başkalarına yardımın bir bütün olarak yaşanmasıdır.',
    rubric: [
      ['Dört boyutu örnekleriyle yazdım.', 10],
      ['İyilikle ilgili genel sonucu açıkladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.9.3.1',
    context: 'İbadetler; Allah’ın rızası gözetilerek (ihlas), samimiyetle, dinin belirlediği ölçülere uygun ve gösterişten uzak yapılmalıdır.',
    prompt: 'İbadetin tanımını yazınız. İbadetlerin temel ilkelerinden üçünü açıklayınız.',
    answer: 'İbadet: Allah’a saygı, sevgi ve bağlılığı göstermek için O’nun emirlerini yerine getirmek; kulluk bilinciyle yapılan her türlü davranış.\nİlkeler: İhlas (yalnızca Allah rızası için yapmak), samimiyet ve gösterişten uzak durmak, kolaylık (dinde zorlama olmaması, güce göre sorumluluk), süreklilik ve düzenlilik, dinin belirlediği şekle ve vakitlere uygunluk.',
    rubric: [
      ['İbadeti tanımladım.', 4],
      ['Üç ilkeyi açıkladım.', 11],
    ],
  },
  {
    outcome: 'DKAB.9.3.2',
    context: 'Namaz, oruç, zekât, hac, kurban, sadaka',
    prompt: 'Bu ibadetleri bedenle yapılan, malla yapılan, hem beden hem malla yapılan ibadetler olarak sınıflandırınız. Hangilerinin farz olduğunu yazınız.',
    answer: 'Bedenle: namaz, oruç. Malla: zekât, sadaka, kurban (mali ibadet). Hem beden hem malla: hac.\nFarz olanlar: namaz (beş vakit), oruç (Ramazan), zekât, hac (gücü yetene ömürde bir kez). Kurban Hanefi mezhebine göre vaciptir; sadaka nafiledir (fıtır sadakası vaciptir).',
    rubric: [
      ['İbadetleri doğru sınıflandırdım.', 9],
      ['Farz olanları doğru yazdım.', 6],
    ],
  },
  {
    outcome: 'DKAB.9.3.3',
    context: '“Namaz, hayasızlıktan ve kötülükten alıkoyar.” (Ankebût suresi, 45. ayet, meal)\nOruç tutan kişi açlığı yaşayarak yoksulların durumunu daha iyi anlar.',
    prompt: 'İbadetlerin insanın kişiliğine ve sosyal hayatına etkilerini bu örneklerden hareketle açıklayınız.',
    answer: 'Kişiliğe etkisi: Namaz düzen, öz denetim ve kötülükten uzak durma bilinci kazandırır; oruç sabrı ve iradeyi güçlendirir.\nSosyal hayata etkisi: Oruç empati ve yardımlaşmayı artırır; zekât ve sadaka yoksulla zengin arasındaki bağı güçlendirir; cemaatle kılınan namaz ve hac kardeşlik ve birlik duygusunu pekiştirir.',
    rubric: [
      ['Kişiliğe etkisini açıkladım.', 7],
      ['Sosyal hayata etkisini açıkladım.', 8],
    ],
  },
  {
    outcome: 'DKAB.9.3.4',
    context: 'Bakara 21 (meal özeti): “Ey insanlar! Sizi ve sizden öncekileri yaratan Rabbinize kulluk edin ki korunasınız.”\nZâriyât 56 (meal özeti): “Ben cinleri ve insanları ancak bana kulluk etsinler diye yarattım.”\nHicr 99 (meal özeti): “Sana ölüm gelinceye kadar Rabbine ibadet et.”',
    prompt: 'Bu ayetlerin her birinden ibadetle ilgili birer mesaj çıkarınız.',
    answer: 'Bakara 21: Kulluk, insanı yaratan Rabbe yöneliktir ve insanı kötülüklerden korur.\nZâriyât 56: İnsanın yaratılış amacı Allah’a kulluk etmektir.\nHicr 99: İbadet ömür boyu sürmelidir; süreklilik esastır.',
    rubric: [
      ['Bakara 21’den mesaj çıkardım.', 5],
      ['Zâriyât 56’dan mesaj çıkardım.', 5],
      ['Hicr 99’dan mesaj çıkardım.', 5],
    ],
  },
  {
    outcome: 'DKAB.9.4.1',
    context: 'Hz. Muhammed (sav) “Ben güzel ahlakı tamamlamak için gönderildim.” buyurmuştur. Ahlak, insanın davranışlarının kaynağı olan iç özelliklerdir; bu özellikler doğuştan gelen yatkınlıklar ile eğitim ve alışkanlıkla şekillenir.',
    prompt: 'Ahlak kavramını tanımlayınız. Ahlakın İslam dinindeki önemini hadisten hareketle açıklayınız. Ahlakın eğitimle değişebileceğine bir örnek veriniz.',
    answer: 'Ahlak: İnsanın düşünmeden, kolaylıkla ortaya çıkan davranışlarının kaynağı olan yerleşik iç özellikler; iyi ve kötü davranışları inceleyen alan.\nÖnemi: Peygamberin gönderiliş amacı güzel ahlakı tamamlamaktır; inanç ve ibadetin amacı da güzel ahlakı kazandırmaktır.\nÖrnek: Sabırsız bir çocuğun aile ve okul eğitimiyle, düzenli alışkanlıklarla sabırlı olmayı öğrenmesi.',
    rubric: [
      ['Ahlakı tanımladım.', 4],
      ['İslam’daki önemini hadisle açıkladım.', 6],
      ['Eğitimle değişebileceğine örnek verdim.', 5],
    ],
  },
  {
    outcome: 'DKAB.9.4.2',
    context: 'İslam ahlakının temel unsurları arasında doğruluk, adalet, merhamet, iffet, tevazu, sabır ve yardımlaşma sayılır.',
    prompt: 'Bu unsurlardan üçünü birer günlük hayat örneğiyle açıklayınız. Bu unsurların bir araya gelmesinin nasıl bir insan modeli ortaya koyduğunu yazınız.',
    answer: 'Doğruluk: Alışverişte fazla verilen para üstünü geri vermek. Adalet: Grup çalışmasında görevleri eşit paylaştırmak. Merhamet: Sokak hayvanlarına su ve yiyecek bırakmak. Tevazu: Başarısıyla övünmemek. Sabır: Zorluklarda vazgeçmemek. Yardımlaşma: Afetzedelere destek olmak.\nBu unsurlar bir araya geldiğinde kendisiyle, Allah’la, insanlarla ve doğayla barışık, güvenilir ve erdemli bir insan modeli ortaya çıkar.',
    rubric: [
      ['Üç unsuru örnekle açıkladım.', 9],
      ['Ortaya çıkan insan modelini yazdım.', 6],
    ],
  },
  {
    outcome: 'DKAB.9.4.3',
    context: 'a) Ece, arkadaşının sınav kâğıdına bakmayı reddediyor.\nb) Mert, sınıfta yalnız kalan yeni öğrenciyle tanışıyor.\nc) Selin, kantinde sırasını bekleyenlerin önüne geçiyor.\nç) Ali, söz verdiği hâlde arkadaşına ödünç aldığı kitabı geri getirmiyor.',
    prompt: 'Her davranışı ahlaki açıdan değerlendiriniz; olumlu davranışlarda hangi ahlak ilkesinin bulunduğunu, olumsuz davranışlarda hangi ilkenin çiğnendiğini yazınız.',
    answer: 'a) Olumlu: Dürüstlük. b) Olumlu: Merhamet, kardeşlik/yardımlaşma. c) Olumsuz: Adalet ve başkalarının hakkına saygı (kul hakkı) çiğnenmiştir. ç) Olumsuz: Sözünde durma (ahde vefa) ve emanete riayet çiğnenmiştir.',
    rubric: [
      ['a) davranışını değerlendirdim.', 2],
      ['b) davranışını değerlendirdim.', 2],
      ['c) davranışını değerlendirdim.', 3],
      ['ç) davranışını değerlendirdim.', 3],
    ],
  },
  {
    outcome: 'DKAB.9.4.4',
    context: 'İsrâ suresinin 23–29. ayetlerinde (meal özeti) yalnızca Allah’a kulluk edilmesi, anne babaya iyilik edilmesi ve yaşlandıklarında onlara “öf” bile denmemesi; akrabaya, yoksula ve yolda kalmışa haklarının verilmesi; malın saçıp savrulmaması (israf edilmemesi); elin ne cimrilikle boyna bağlanması ne de büsbütün açılması istenir.',
    prompt: 'Ayetlerdeki ahlaki ilkelerden üçünü yazınız. “Ne cimri ne savurgan olmak” ilkesini günümüzden bir örnekle açıklayınız.',
    answer: 'İlkeler: Anne babaya iyilik ve saygı; akrabaya, yoksula ve yolda kalmışa yardım; israftan kaçınmak; cimri olmamak; ölçülü harcamak.\nÖrnek: Harçlığının tamamını gereksiz şeylere harcamayan, ama ihtiyacı olan arkadaşına yardım etmekten de kaçınmayan bir öğrenci; elektrik ve suyu israf etmeden kullanmak.',
    rubric: [
      ['Üç ilke yazdım.', 9],
      ['Ölçülülük ilkesini güncel örnekle açıkladım.', 6],
    ],
  },
  {
    outcome: 'DKAB.9.5.1',
    context: 'Hz. Muhammed (sav) evlenmiş, çocuk sahibi olmuş, ticaret yapmış, ev işlerinde ailesine yardım etmiş, hastalanmış ve üzülmüştür. Aynı zamanda Allah’tan vahiy almış ve bu vahyi insanlara tebliğ etmiştir.',
    prompt: 'Hz. Muhammed’in (sav) beşerî (insani) yönüne ve peygamberlik yönüne ikişer örnek yazınız. Peygamberlerin insanlar arasından seçilmesinin önemini açıklayınız.',
    answer: 'Beşerî yönü: Evlenmesi ve aile hayatı, ticaret yapması, hastalanması, sevinip üzülmesi, ev işlerine yardım etmesi.\nPeygamberlik yönü: Vahiy alması, vahyi tebliğ etmesi, Kur’an’ı açıklaması ve uygulaması, insanlara örnek olması.\nÖnemi: İnsan olan bir peygamber, insanların yaşayabileceği bir örnek sunar; insanlar onun hayatını kendi hayatlarına uygulayabilir.',
    rubric: [
      ['Beşerî yönüne iki örnek yazdım.', 5],
      ['Peygamberlik yönüne iki örnek yazdım.', 5],
      ['Peygamberin insan olmasının önemini açıkladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.9.5.2',
    context: 'Hz. Muhammed (sav) peygamberlikten önce de dürüstlüğü nedeniyle “el-Emîn” (güvenilir) olarak tanınırdı. Hicret sırasında bile kendisine bırakılan emanetleri sahiplerine geri verilmek üzere Hz. Ali’ye bırakmıştır.',
    prompt: 'Bu örnekte öne çıkan ahlaki özelliği yazınız. Bu özelliği okul ve aile hayatınızda nasıl uygulayabileceğinizi iki örnekle açıklayınız.',
    answer: 'Öne çıkan özellik: Güvenilirlik, dürüstlük ve emanete riayet.\nÖrnekler: Arkadaşından ödünç aldığı eşyayı zamanında ve sağlam olarak geri vermek; kendisine söylenen sırrı saklamak; ailesine karşı dürüst olmak, verdiği sözü tutmak; sınavda kopya çekmemek.',
    rubric: [
      ['Ahlaki özelliği yazdım.', 5],
      ['İki uygulama örneği yazdım.', 10],
    ],
  },
  {
    outcome: 'DKAB.9.5.3',
    context: 'Kültürümüzde Hz. Muhammed (sav) için yazılan na’t ve mevlitler, Hz. Hasan ve Hz. Hüseyin’e duyulan sevgi, Ehlibeyt sevgisini anlatan ilahiler ve aşure geleneği önemli bir yer tutar.',
    prompt: 'Ehlibeyt kavramını açıklayınız. Kültürümüzde Hz. Muhammed (sav) ve Ehlibeyt sevgisinin yansımalarına üç örnek yazınız.',
    answer: 'Ehlibeyt: Hz. Muhammed’in (sav) ev halkı; eşleri, kızı Hz. Fâtıma, damadı Hz. Ali ve torunları Hz. Hasan ile Hz. Hüseyin.\nÖrnekler: Süleyman Çelebi’nin Mevlid’i ve na’tlar; çocuklara Muhammed, Ali, Fatma, Hasan, Hüseyin gibi isimlerin verilmesi; Muharrem ayında aşure pişirilip dağıtılması; hilyeler; Ehlibeyt sevgisini anlatan ilahi ve nefesler.',
    rubric: [
      ['Ehlibeyt kavramını açıkladım.', 6],
      ['Üç kültürel yansıma örneği yazdım.', 9],
    ],
  },
  {
    outcome: 'DKAB.9.5.4',
    context: 'Ahzâb 45–46 (meal özeti): “Ey Peygamber! Biz seni bir şahit, müjdeleyici ve uyarıcı olarak; Allah’ın izniyle O’na çağıran bir davetçi ve aydınlatan bir kandil olarak gönderdik.”\nNahl 43–44 (meal özeti): Senden önce de kendilerine vahyettiğimiz insanları peygamber olarak gönderdik… İnsanlara kendilerine indirileni açıklaman için sana da Kur’an’ı indirdik.',
    prompt: 'Ahzâb suresindeki ayetlere göre Hz. Muhammed’in (sav) görevlerinden üçünü yazınız. Nahl suresindeki ayetlerden hareketle Peygamberin Kur’an’ı açıklama görevinin önemini değerlendiriniz.',
    answer: 'Görevler: Şahitlik etmek, müjdelemek, uyarmak, Allah’a davet etmek, aydınlatıcı bir kandil gibi insanlara yol göstermek.\nNahl 44’e göre Peygamber, Kur’an’ı insanlara açıklama görevine sahiptir; sünnet Kur’an’ın anlaşılmasında temel kaynaktır (örneğin namazın nasıl kılınacağını uygulamasıyla göstermiştir).',
    rubric: [
      ['Üç görev yazdım.', 9],
      ['Açıklama görevinin önemini değerlendirdim.', 6],
    ],
  },
];
