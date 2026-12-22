// Stage 33B-2: grade 10 Din Kültürü ve Ahlak Bilgisi open-ended "yazılı" questions, one per learning outcome (DKAB.10.x.y).
// Written for the app; verses are given in short meal wording (the Din Kültürü teacher's check is welcome).
// DKAB.10.3.3 is the sample the teacher approved in the Stage 33B-2 plan.
import type { MaarifSeed } from './exam-prep-maarif';

export const RELIGION10_OPEN: MaarifSeed[] = [
  {
    outcome: 'DKAB.10.1.1',
    context: 'İslam düşüncesinde bilginin kaynakları duyular, akıl, doğru haber (vahiy ve peygamber sözü) ve sezgi (ilham) olarak sıralanır. Kur’an’da “Hiç bilenlerle bilmeyenler bir olur mu?” (Zümer suresi, 9. ayet) buyrulur.',
    prompt: 'a) İslam’da bilgi edinmenin önemini ayetten hareketle açıklayınız.\nb) Bilginin kaynaklarından üçünü birer örnekle yazınız.',
    answer: 'a) Ayet, bilgi sahibi olanla olmayanın eşit olmadığını vurgular; İslam bilgiyi değerli görür ve öğrenmeyi teşvik eder.\nb) Duyular: ateşin sıcak olduğunu dokunarak öğrenmek. Akıl: her olayın bir nedeni olduğunu çıkarmak. Doğru haber/vahiy: namazın farz olduğunu Kur’an’dan öğrenmek. Sezgi: bir problemin çözümünün aniden akla gelmesi.',
    rubric: [
      ['a) Bilginin önemini ayetle ilişkilendirdim.', 4],
      ['b) Üç kaynağı örnekleriyle yazdım.', 6],
    ],
  },
  {
    outcome: 'DKAB.10.1.2',
    context: 'Bir öğrenci gece gökyüzünü izlerken yıldızların düzenli hareketini, mevsimlerin birbirini izlemesini ve insan bedenindeki uyumu düşünüyor.',
    prompt: 'Evrendeki düzen ve uyumu Allah-âlem ilişkisi açısından yorumlayınız. Bu düzene iki örnek veriniz.',
    answer: 'İslam’a göre âlem Allah tarafından yaratılmıştır ve O’nun koyduğu yasalarla (sünnetullah) işler. Evrendeki düzen, uyum ve amaçlılık bir yaratıcının varlığına, ilmine ve kudretine işaret eder; âlem Allah’ın varlığının ayetleri (işaretleri) olarak görülür.\nÖrnekler: Dünya’nın Güneş etrafındaki düzenli hareketi ve mevsimler; insan bedenindeki organların uyumlu çalışması; su döngüsü.',
    rubric: [
      ['Âlemin yaratılmış ve yasalarla işlediğini açıkladım.', 6],
      ['Düzenin yaratıcıya işaret ettiğini yorumladım.', 5],
      ['İki örnek verdim.', 4],
    ],
  },
  {
    outcome: 'DKAB.10.1.3',
    context: 'İsra suresi 36. ayet: “Hakkında bilgin olmayan şeyin peşine düşme. Çünkü kulak, göz ve kalp, bunların hepsi ondan sorumludur.”\nMülk suresi 23. ayet: “De ki: Sizi yaratan, size kulaklar, gözler ve gönüller veren O’dur. Ne kadar da az şükrediyorsunuz!”',
    prompt: 'İki ayetin ortak mesajını yazınız. Bu mesajı, sosyal medyada doğruluğu bilinmeyen bir haberi paylaşma durumuyla ilişkilendiriniz.',
    answer: 'Ortak mesaj: Kulak, göz ve kalp (akıl) Allah’ın insana verdiği nimetlerdir; insan bunları doğru bilgiye ulaşmak için kullanmaktan sorumludur ve bu nimetlere şükretmelidir.\nİlişkilendirme: Doğruluğu bilinmeyen bir haberi araştırmadan paylaşmak, bilgisi olmayan bir şeyin peşine düşmektir; önce kaynağı araştırmak, emin olmadan paylaşmamak gerekir.',
    rubric: [
      ['Ortak mesajı yazdım.', 7],
      ['Mesajı sosyal medya örneğiyle ilişkilendirdim.', 8],
    ],
  },
  {
    outcome: 'DKAB.10.2.1',
    context: 'Bir sohbet: Ayşe “Bir saati gören, onu bir ustanın yaptığını düşünür.” diyor. Mert ise “İnsan, içinde bir yaratıcıya inanma duygusu taşır; her toplumda bir inanç vardır.” diye ekliyor.',
    prompt: 'Ayşe ve Mert’in sözleri Allah’ın varlığına ilişkin hangi delillere örnektir? Her delili kısaca açıklayınız.',
    answer: 'Ayşe: Nizam ve gaye (düzen ve amaç) delili; evrendeki düzen ve amaçlılık, bilinçli bir yaratıcıyı gösterir.\nMert: Fıtrat delili; insanın yaratılışında bir yaratıcıya yönelme ve inanma eğilimi vardır, bu yüzden tarih boyunca her toplumda inanç görülür.',
    rubric: [
      ['Ayşe’nin sözündeki delili adlandırıp açıkladım.', 5],
      ['Mert’in sözündeki delili adlandırıp açıkladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.10.2.2',
    context: 'Bir kişi sabah duasında “Ey Rezzâk!” diye rızık istiyor; hasta bir arkadaşı için “Ey Şâfî!” diye dua ediyor; bir hata yaptığında “Ey Gafûr!” diyerek bağışlanma diliyor.',
    prompt: 'Bu isimlerin anlamlarını yazınız. Kişinin bu isimleri bağlamına uygun kullandığını gösteriniz. Allah’ın isim ve sıfatlarını tanımanın insanın davranışlarına bir etkisini açıklayınız.',
    answer: 'Rezzâk: rızık veren. Şâfî: şifa veren. Gafûr: çok bağışlayan.\nKişi rızık isterken Rezzâk, şifa isterken Şâfî, bağışlanma dilerken Gafûr ismini kullanarak duasını isteğine uygun isimle yapmıştır.\nEtki: Allah’ın bağışlayıcı olduğunu bilen kişi umutsuzluğa düşmez ve o da başkalarını affetmeye çalışır; her şeyi gördüğünü bilen kişi davranışlarına dikkat eder.',
    rubric: [
      ['Üç ismin anlamını yazdım.', 6],
      ['Bağlama uygun kullanımı gösterdim.', 4],
      ['Davranışa etkisini açıkladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.10.2.3',
    context: 'Haşr suresi 22–24. ayetler (özet meal): “O, kendisinden başka ilah olmayan Allah’tır. Görüleni de görülmeyeni de bilendir. O, Rahmân’dır, Rahîm’dir. … O, Melik’tir, Kuddûs’tür, Selâm’dır … O, yaratan, var eden ve şekil veren Allah’tır. En güzel isimler O’nundur. Göklerde ve yerde ne varsa O’nu tesbih eder.”',
    prompt: 'Ayetlerde geçen Allah’ın isimlerinden üçünü anlamlarıyla yazınız. “En güzel isimler O’nundur.” ifadesinin mesajını açıklayınız.',
    answer: 'Örnekler: Rahmân (dünyada bütün varlıklara merhamet eden), Rahîm (çok merhametli), Melik (mülkün gerçek sahibi), Kuddûs (her türlü eksiklikten uzak), Selâm (esenlik veren), Hâlık (yaratan), Musavvir (şekil veren).\nMesaj: Allah bütün yetkin özelliklere sahiptir, hiçbir eksikliği yoktur; O’nu tanımak için bu isimleri bilmek ve O’na bu isimlerle dua etmek gerekir.',
    rubric: [
      ['Üç ismi anlamlarıyla yazdım.', 9],
      ['İfadenin mesajını açıkladım.', 6],
    ],
  },
  {
    outcome: 'DKAB.10.3.1',
    context: 'İslam’ın temel ilkesi tevhittir. İhlas suresinde “De ki: O Allah birdir. Allah her şeyden müstağnidir, her şey O’na muhtaçtır. O doğurmamış ve doğmamıştır. Hiçbir şey O’na denk değildir.” buyrulur.',
    prompt: 'Tevhit ilkesini açıklayınız ve tevhit inancının bireyin hayatına iki etkisini yazınız.',
    answer: 'Tevhit: Allah’ın zatında, sıfatlarında ve fiillerinde bir ve tek olduğuna, O’nun hiçbir ortağı ve benzeri olmadığına inanmaktır.\nEtkiler: İnsan yalnızca Allah’a kulluk eder, başka varlıkların önünde boyun eğmez (özgürlük ve onur); bütün insanları aynı yaratıcının kulları olarak görür ve eşitlik bilinci kazanır; zorluklarda Allah’a güvenir.',
    rubric: [
      ['Tevhidi doğru açıkladım.', 5],
      ['İki etkiyi yazdım.', 5],
    ],
  },
  {
    outcome: 'DKAB.10.3.2',
    context: 'Bir okulda sınıf başkanı seçiminde bazı öğrenciler yalnızca kendi arkadaşlarına görev veriyor. Öğretmen, Hz. Peygamber’in “Fatıma bile hırsızlık yapsa elini keserdim.” sözünü hatırlatıyor.',
    prompt: 'İslam’da adalet ve eşitlik kavramlarını açıklayınız. Hadisteki mesajı sınıftaki duruma uygun biçimde kullanınız.',
    answer: 'Adalet: Herkese hakkını vermek, hak ve hukuku gözetmek, kimseye haksızlık yapmamaktır. Eşitlik: İnsanların ırk, renk, soy ve zenginlik farkı gözetilmeksizin hak ve sorumluluklarda eşit olmasıdır.\nKullanım: Hadis, kurallar uygulanırken yakınlık ayrımı yapılmaması gerektiğini anlatır; sınıf başkanı da görev dağıtırken arkadaşlarını kayırmamalı, herkese eşit fırsat vermelidir.',
    rubric: [
      ['Adalet ve eşitliği açıkladım.', 6],
      ['Hadisin mesajını sınıftaki duruma uyguladım.', 4],
    ],
  },
  {
    outcome: 'DKAB.10.3.3',
    context: 'Bir okulda farklı şehirlerden ve kültürlerden gelen öğrenciler arasında kırgınlık çıkıyor. Okul kulübü “barış ve birlikte yaşama” konulu bir pano hazırlıyor.',
    prompt: 'İslam’ın barışa verdiği önemi açıklayınız. Bu kırgınlığı gidermek için panoya yazılabilecek iki öneri yazınız.',
    answer: '“İslam” kelimesi “barış ve esenlik” anlamındaki “silm” kökünden gelir. Selamlaşma, adalet, affetme ve hoşgörü barışı destekler.\nÖneriler: Ortak etkinlik düzenlemek, birbirini dinlemek, haksızlık yapanla da adaletle konuşmak.',
    rubric: [
      ['“İslam” kelimesinin anlamını yazdım.', 5],
      ['Barışı destekleyen değerleri yazdım.', 4],
      ['Birinci öneriyi yazdım.', 3],
      ['İkinci öneriyi yazdım.', 3],
    ],
  },
  {
    outcome: 'DKAB.10.3.4',
    context: 'Nahl suresi 90. ayet: “Allah adaleti, iyilik yapmayı, yakınlara yardım etmeyi emreder; hayâsızlığı, kötülüğü ve azgınlığı yasaklar.”\nNisa suresi 58. ayet: “Allah size emanetleri ehline vermenizi ve insanlar arasında hükmettiğinizde adaletle hükmetmenizi emreder.”\nBakara suresi 208. ayet: “Ey iman edenler! Hep birlikte barışa girin.”',
    prompt: 'Üç ayetin ortak mesajlarını iki madde hâlinde yazınız. Bu mesajlardan birinin toplum hayatına katkısını bir örnekle açıklayınız.',
    answer: 'Ortak mesajlar: Adaletli olmak ve haksızlıktan kaçınmak; iyilik, yardımlaşma ve barış içinde birlikte yaşamak; görevleri (emanetleri) ehline vermek.\nÖrnek: Görevlerin liyakate göre verilmesi (emaneti ehline vermek), işlerin doğru yapılmasını ve topluma güveni sağlar.',
    rubric: [
      ['Birinci ortak mesajı yazdım.', 5],
      ['İkinci ortak mesajı yazdım.', 5],
      ['Toplum hayatına katkısını örnekle açıkladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.10.4.1',
    context: 'Bir köyde dereye atık döken bir fabrika yüzünden balıklar ölüyor. Hz. Peygamber “Kıyamet kopacak olsa ve sizden birinin elinde bir fidan bulunsa, onu dikiversin.” buyurmuştur.',
    prompt: 'İnsan, çevre ve ahlak arasındaki ilişkiyi açıklayınız. Hadisin mesajını bu olayla ilişkilendirerek yorumlayınız.',
    answer: 'İslam’a göre insan, doğaya emanetçi (halife) olarak gönderilmiştir; çevreyi korumak ahlaki bir sorumluluktur. Çevreye zarar vermek hem diğer canlıların hem gelecek nesillerin hakkını çiğnemektir.\nYorum: Hadis, son ana kadar doğaya iyilik yapmayı ve geleceği düşünmeyi öğütler. Fabrikanın davranışı bu öğüde aykırıdır; ahlaklı davranış, atıkları arıtıp dereyi korumaktır.',
    rubric: [
      ['İnsan-çevre-ahlak ilişkisini açıkladım.', 5],
      ['Hadisi olayla ilişkilendirerek yorumladım.', 5],
    ],
  },
  {
    outcome: 'DKAB.10.4.2',
    context: 'Bir öğrenci sosyal medyada arkadaşının izni olmadan fotoğrafını paylaşıyor; bir başkası yapay zekâ ile ödev cevaplarını kopyalayıp kendi çalışması gibi sunuyor.',
    prompt: 'Teknoloji ve ahlak ilişkisini bu iki olay üzerinden çözümleyiniz. Teknolojiyi ahlaki kullanmak için iki ilke yazınız.',
    answer: 'Çözümleme: Teknoloji tek başına iyi ya da kötü değildir; kullanan kişinin niyeti ve davranışı onu ahlaki ya da ahlak dışı yapar. İzinsiz fotoğraf paylaşmak mahremiyet hakkını çiğner; başkasının ürününü kendi çalışması gibi sunmak yalan ve haksızlıktır.\nİlkeler: Başkalarının mahremiyetine saygı göstermek, doğru ve dürüst olmak, kul hakkına girmemek, teknolojiyi faydalı amaçlarla kullanmak.',
    rubric: [
      ['Birinci olayı ahlak açısından çözümledim.', 5],
      ['İkinci olayı ahlak açısından çözümledim.', 5],
      ['İki ilke yazdım.', 5],
    ],
  },
  {
    outcome: 'DKAB.10.4.3',
    context: 'Teknolojik gelişmeler sanayi, ulaşım ve tarımda verimi artırmıştır; ancak elektronik atıklar, hava kirliliği ve aşırı enerji tüketimi çevre sorunlarına yol açmıştır. Diğer yandan güneş panelleri ve atık arıtma sistemleri de birer teknolojidir.',
    prompt: 'Çevre ve teknoloji ilişkisini olumlu ve olumsuz yönleriyle özetleyiniz.',
    answer: 'Olumsuz: Fabrika ve araçların neden olduğu hava kirliliği, elektronik atıklar, doğal kaynakların hızla tüketilmesi.\nOlumlu: Yenilenebilir enerji teknolojileri, arıtma tesisleri, geri dönüşüm ve tasarruflu cihazlar çevreyi korumaya yardımcı olur.\nÖzet: Teknoloji, sorumlulukla kullanılırsa çevre sorunlarının çözümüne de katkı sağlar.',
    rubric: [
      ['Olumsuz yönleri yazdım.', 4],
      ['Olumlu yönleri yazdım.', 4],
      ['İlişkiyi özetledim.', 2],
    ],
  },
  {
    outcome: 'DKAB.10.4.4',
    context: 'Rum suresi 41. ayet: “İnsanların kendi elleriyle yaptıkları yüzünden karada ve denizde bozulma ortaya çıktı. Belki dönerler diye Allah, yaptıklarının bir kısmını onlara tattırıyor.”',
    prompt: 'Ayetin mesajını yazınız. Bu mesajı günümüzden bir çevre sorunuyla ilişkilendirip bireysel olarak yapılabilecek iki davranış öneriniz.',
    answer: 'Mesaj: Doğadaki bozulmanın önemli bir nedeni insanların yanlış davranışlarıdır; insan bu sonuçları görerek davranışlarını düzeltmelidir.\nÖrnek: Denizlerde plastik kirliliği ve deniz canlılarının ölmesi.\nDavranışlar: Tek kullanımlık plastiği azaltmak, çöpleri ayrıştırmak, suyu ve enerjiyi tasarruflu kullanmak.',
    rubric: [
      ['Ayetin mesajını yazdım.', 5],
      ['Güncel bir çevre sorunuyla ilişkilendirdim.', 4],
      ['İki davranış önerdim.', 6],
    ],
  },
  {
    outcome: 'DKAB.10.5.1',
    context: 'Hz. Peygamber’in vefatından sonra Müslümanlar farklı coğrafyalara yayıldı; Arap olmayan toplumlarla karşılaştı, yeni sorunlarla yüz yüze geldi. Ayetlerin ve hadislerin anlaşılmasında da farklı yaklaşımlar ortaya çıktı.',
    prompt: 'Dinî yorum farklılıklarının ortaya çıkış sebeplerinden üçünü yazınız. Bu farklılıkların zenginlik olarak görülebilmesi için gereken tutumu açıklayınız.',
    answer: 'Sebepler: Ayet ve hadislerin farklı anlaşılabilmesi (dilin anlam zenginliği), siyasi olaylar (halifelik tartışmaları), farklı kültür ve coğrafyalarla karşılaşma, yeni ortaya çıkan sorunlar, insanların düşünce ve anlayış farkı.\nTutum: Farklı görüşlere saygı göstermek, birbirini dinlemek, temel inanç ve ibadetlerdeki birliği korumak, kimseyi dışlamamak.',
    rubric: [
      ['Üç sebep yazdım.', 9],
      ['Gereken tutumu açıkladım.', 6],
    ],
  },
  {
    outcome: 'DKAB.10.5.2',
    context: 'İslam düşüncesinde itikadi (inançla ilgili) yorumlar arasında Maturidilik ve Eşarilik; fıkhi (ibadet ve hukukla ilgili) yorumlar arasında Hanefi, Şafii, Maliki ve Hanbeli mezhepleri yer alır.',
    prompt: 'a) İtikadi ve fıkhi yorum farklılıklarını tanımlayınız.\nb) Türkiye’de yaygın olan itikadi ve fıkhi mezhebi yazınız.\nc) Mezheplerin din olmadığını, dinin anlaşılma biçimleri olduğunu açıklayınız.',
    answer: 'a) İtikadi yorumlar Allah’ın sıfatları, kader gibi inanç konularındaki görüş farklılıklarıdır; fıkhi yorumlar ibadet ve günlük hayata ilişkin hükümlerdeki görüş farklılıklarıdır.\nb) İtikadi: Maturidilik. Fıkhi: Hanefilik.\nc) Din, Kur’an ve sünnetle belirlenmiş ilkelerin bütünüdür; mezhepler ise âlimlerin bu kaynakları anlama ve yorumlama çabalarının ürünüdür. Hepsi aynı dinin içindedir.',
    rubric: [
      ['a) İki yorum türünü tanımladım.', 5],
      ['b) Maturidilik ve Hanefiliği yazdım.', 4],
      ['c) Din ile mezhep ayrımını açıkladım.', 6],
    ],
  },
  {
    outcome: 'DKAB.10.5.3',
    context: 'Hucurat suresi 13. ayet: “Ey insanlar! Şüphesiz biz sizi bir erkekle bir dişiden yarattık. Birbirinizle tanışmanız için sizi milletlere ve kabilelere ayırdık. Allah katında en değerliniz, O’na karşı gelmekten en çok sakınanınızdır.”',
    prompt: 'Ayetin mesajlarından ikisini yazınız. Bu mesajları farklı görüşlere sahip insanlarla birlikte yaşama açısından yorumlayınız.',
    answer: 'Mesajlar: Bütün insanlar aynı kökten gelir ve eşittir; farklılıklar çatışmak için değil, tanışmak içindir; üstünlük soy, renk ya da zenginlikle değil takvayla (Allah’a saygı ve iyi davranış) olur.\nYorum: Farklı düşünen, farklı kültürden gelen insanlara saygı göstermek, ön yargıdan kaçınmak ve bir arada barış içinde yaşamak gerekir.',
    rubric: [
      ['Birinci mesajı yazdım.', 3],
      ['İkinci mesajı yazdım.', 3],
      ['Birlikte yaşama açısından yorumladım.', 4],
    ],
  },
];
