// Stage 33B-2: grade 10 Felsefe open-ended "yazılı" questions, one per learning outcome (FEL.10.x.y). Written for the app.
// FEL.10.1.1 is the sample the teacher approved in the Stage 33B-2 plan.
import type { MaarifSeed } from './exam-prep-maarif';

export const PHILOSOPHY10_OPEN: MaarifSeed[] = [
  {
    outcome: 'FEL.10.1.1',
    context: 'Bir öğrenci arkadaşına “Felsefe hiçbir soruya kesin cevap vermiyor, o hâlde ne işe yarar?” diyor.',
    prompt: 'Felsefenin anlamını açıklayınız. Kesin cevap vermese bile insan hayatına sağladığı iki katkıyı yazınız.',
    answer: 'Felsefe, “bilgelik sevgisi” anlamına gelir. Varlık, bilgi ve değer üzerine sorgulayıcı, eleştirel ve sistemli düşünme etkinliğidir.\nKatkılar: Eleştirel düşünmeyi geliştirir, ön yargıları sorgulatır, bilime ve topluma yeni sorular kazandırır.',
    rubric: [
      ['Felsefenin anlamını açıkladım.', 4],
      ['Birinci katkıyı yazdım.', 3],
      ['İkinci katkıyı yazdım.', 3],
    ],
  },
  {
    outcome: 'FEL.10.2.1',
    context: 'Wittgenstein “Dilimin sınırları dünyamın sınırlarıdır.” der. Bir toplulukta kar için çok sayıda farklı sözcük bulunurken başka bir dilde yalnızca bir sözcük vardır.',
    prompt: 'Düşünme ile dil arasındaki ilişkiyi açıklayınız. Verilen örneği bu ilişki açısından yorumlayınız.',
    answer: 'Düşünce dille ifade edilir ve dil, düşünceyi biçimlendirir; kavramlar olmadan düşünce gelişemez, düşünce geliştikçe dil de zenginleşir. İkisi birbirini etkiler.\nYorum: Kar için çok sözcüğü olan topluluk, karın farklı türlerini daha ince ayırt edebilir; dilimizde olan kavramlar dünyayı algılama ve düşünme biçimimizi etkiler.',
    rubric: [
      ['Dil ve düşünce arasındaki karşılıklı ilişkiyi açıkladım.', 8],
      ['Örneği bu ilişkiyle yorumladım.', 7],
    ],
  },
  {
    outcome: 'FEL.10.2.2',
    context: 'Öncül 1: Bütün canlılar ölümlüdür.\nÖncül 2: Kediler canlıdır.\nSonuç: O hâlde kediler ölümlüdür.\nBir başka konuşmada Ali şöyle diyor: “Bu filmi milyonlarca kişi izledi, demek ki en iyi film budur.”',
    prompt: 'a) İlk akıl yürütmedeki öncül ve sonucu belirleyip akıl yürütmenin geçerli olup olmadığını yazınız.\nb) Ali’nin argümanındaki hatayı açıklayınız.',
    answer: 'a) Öncüller: “Bütün canlılar ölümlüdür.” ve “Kediler canlıdır.”; sonuç: “Kediler ölümlüdür.” Öncüller doğruysa sonuç zorunlu olarak doğru çıktığı için geçerli bir (tümdengelimli) akıl yürütmedir.\nb) Ali, bir şeyin çok kişi tarafından kabul edilmesini doğruluğunun kanıtı saymıştır (çoğunluğa başvurma safsatası). İzlenme sayısı, filmin en iyi olduğunu kanıtlamaz.',
    rubric: [
      ['a) Öncül ve sonucu belirledim.', 4],
      ['a) Geçerliliği gerekçesiyle yazdım.', 5],
      ['b) Safsatayı açıkladım.', 6],
    ],
  },
  {
    outcome: 'FEL.10.3.1',
    context: 'Thales “Her şeyin ana maddesi sudur.” der. Platon, gördüğümüz dünyanın asıl gerçekliğin (idealar) gölgesi olduğunu ileri sürer. Bir başka filozof ise yalnızca maddenin var olduğunu savunur.',
    prompt: 'Varlık felsefesinin temel sorusunu yazınız. Metindeki görüşlerden ikisini karşılaştırarak varlığın ne olduğu sorusuna verilen farklı cevapları açıklayınız.',
    answer: 'Temel soru: “Varlık var mıdır? Varsa nedir? Varlığın ana maddesi (arkhe) nedir?”\nKarşılaştırma: Thales varlığın temelini somut bir maddede (su) arar; Platon ise asıl gerçekliği duyularla algılanamayan idealarda görür (idealizm). Materyalistler yalnızca maddenin var olduğunu savunur. Görüşler, gerçekliğin maddi mi düşünsel mi olduğu konusunda ayrılır.',
    rubric: [
      ['Temel soruyu yazdım.', 4],
      ['İki görüşü doğru açıkladım.', 6],
      ['İki görüşü karşılaştırdım.', 5],
    ],
  },
  {
    outcome: 'FEL.10.4.1',
    context: 'Descartes her şeyden şüphe ettikten sonra “Düşünüyorum, öyleyse varım.” der ve bilginin kaynağının akıl olduğunu savunur. Locke ise insan zihninin doğuştan boş bir levha olduğunu, bütün bilgilerin deneyimle kazanıldığını ileri sürer.',
    prompt: 'Bilgi felsefesinin temel problemlerinden birini yazınız. Descartes ve Locke’un bu probleme verdiği cevapları karşılaştırınız.',
    answer: 'Problem: Doğru bilginin kaynağı nedir? (Ayrıca: Doğru bilgi mümkün müdür? Bilginin sınırı nedir?)\nDescartes (rasyonalizm/akılcılık): Doğru bilginin kaynağı akıldır; duyular yanıltabilir.\nLocke (empirizm/deneycilik): Bilginin kaynağı deneyim ve duyulardır; zihin doğuştan bilgi taşımaz.',
    rubric: [
      ['Bilgi felsefesinin bir problemini yazdım.', 3],
      ['Descartes’ın görüşünü açıkladım.', 6],
      ['Locke’un görüşünü açıkladım ve karşılaştırdım.', 6],
    ],
  },
  {
    outcome: 'FEL.10.5.1',
    context: 'Bir öğrenci sınavda arkadaşının kopya çektiğini görüyor. Öğretmene söylerse arkadaşı ceza alacak; söylemezse sınıfta adaletsizlik olacak.',
    prompt: 'Bu durumu ahlak felsefesinin “iyi”, “ödev” ve “özgürlük” kavramlarıyla değerlendiriniz. Kant’ın ödev ahlakına göre öğrencinin nasıl davranması gerektiğini yazınız.',
    answer: 'Değerlendirme: Öğrenci, kendi iradesiyle (özgürlük) neyin iyi ve doğru olduğuna karar vermek zorundadır; dürüstlük bir ödevdir, arkadaşlık ise duygusal bir bağdır. Ahlak felsefesi bu tür ikilemlerde evrensel bir ölçüt arar.\nKant: Eylem, sonucuna ya da duygulara göre değil, herkes için geçerli olabilecek bir ilkeye (ödeve) göre yapılmalıdır. Herkesin kopyayı görmezden gelmesi evrenselleşemeyeceği için öğrenci dürüst davranıp durumu bildirmelidir.',
    rubric: [
      ['Durumu üç kavramla değerlendirdim.', 8],
      ['Kant’ın ödev ahlakına göre davranışı açıkladım.', 7],
    ],
  },
  {
    outcome: 'FEL.10.6.1',
    context: 'Bir müzede bir pisuar “Çeşme” adıyla sergileniyor. Ziyaretçilerden biri “Bu sanat değil!” derken diğeri “Sanatçı onu sanat olarak sunduğu için sanattır.” diyor.',
    prompt: 'Estetiğin temel sorularından birini yazınız. Ziyaretçilerin tartışmasını “sanat eseri nedir” sorusu açısından değerlendiriniz.',
    answer: 'Temel soru: Güzel nedir? Sanat nedir? Bir eseri sanat eseri yapan nedir?\nDeğerlendirme: Birinci ziyaretçi, sanatı ustalık ve güzellik gibi geleneksel ölçütlerle tanımlar. İkinci ziyaretçi, sanatçının niyetinin ve sunulduğu bağlamın (müze) bir nesneyi sanat eseri yapabileceğini savunur. Tartışma, sanatın tanımının tarih içinde değiştiğini ve kesin bir tanımının olmadığını gösterir.',
    rubric: [
      ['Estetiğin bir sorusunu yazdım.', 3],
      ['İki görüşü değerlendirdim.', 4],
      ['Sanat tanımının tartışmalı olduğunu yorumladım.', 3],
    ],
  },
  {
    outcome: 'FEL.10.7.1',
    context: 'Hobbes’a göre doğa durumunda “insan insanın kurdudur”; insanlar güvenlik için güçlü bir devlete haklarını devreder. Locke’a göre ise devletin görevi insanların yaşam, özgürlük ve mülkiyet haklarını korumaktır; bunu yapmayan yönetim değiştirilebilir.',
    prompt: 'Siyaset felsefesinin temel problemlerinden birini yazınız. Hobbes ve Locke’un görüşlerini iktidarın sınırı açısından karşılaştırınız.',
    answer: 'Problem: İktidarın kaynağı ve meşruluğu nedir? İdeal devlet nasıl olmalıdır? Bireysel özgürlük ile devlet otoritesi nasıl dengelenir?\nKarşılaştırma: Hobbes, düzen ve güvenlik için mutlak ve güçlü bir iktidarı savunur. Locke, iktidarın doğal haklarla sınırlı olduğunu, halkın rızasına dayandığını ve hakları çiğneyen yönetimin değiştirilebileceğini savunur.',
    rubric: [
      ['Siyaset felsefesinin bir problemini yazdım.', 4],
      ['Hobbes’un görüşünü açıkladım.', 5],
      ['Locke’un görüşünü açıklayıp karşılaştırdım.', 6],
    ],
  },
  {
    outcome: 'FEL.10.8.1',
    context: 'Din felsefesi; Tanrı’nın varlığı, kötülük problemi, inanç ile akıl arasındaki ilişki gibi soruları akıl yoluyla inceler. Farabi ve İbn Sina, Tanrı’nın varlığını akli delillerle temellendirmeye çalışmıştır.',
    prompt: 'Din felsefesinin konusunu yazınız. Din felsefesini dinden ayıran bir özelliği açıklayınız ve bu alanın bir problemini örnekleyiniz.',
    answer: 'Konu: Dinin temel kavram ve iddialarını (Tanrı, evren, insan, ölümden sonra hayat) akıl ve mantık yoluyla incelemek.\nFark: Din inanca ve vahye dayanır; din felsefesi ise bir inancı benimsetmeyi değil, iddiaları akıl yoluyla sorgulamayı ve temellendirmeyi amaçlar.\nProblem örneği: Tanrı’nın varlığı akılla kanıtlanabilir mi? Kötülük problemi: Tanrı iyiyse dünyada neden kötülük vardır?',
    rubric: [
      ['Din felsefesinin konusunu yazdım.', 4],
      ['Dinden ayıran özelliği açıkladım.', 6],
      ['Bir problemi örnekledim.', 5],
    ],
  },
  {
    outcome: 'FEL.10.9.1',
    context: 'Uzun yıllar “Bütün kuğular beyazdır.” diye düşünülüyordu; Avustralya’da siyah kuğular görülünce bu genelleme çürüdü. Karl Popper, bilimsel bir teorinin yanlışlanabilir olması gerektiğini söyler.',
    prompt: 'Bilim felsefesinin bir problemini yazınız. Siyah kuğu örneğini Popper’ın yanlışlanabilirlik ilkesiyle açıklayınız.',
    answer: 'Problem: Bilimsel bilginin ölçütü nedir? Bilimi bilim olmayandan ayıran nedir? Bilimsel bilgi kesin midir?\nAçıklama: Ne kadar çok beyaz kuğu gözlenirse gözlensin, genelleme kesin olarak doğrulanamaz; ama tek bir siyah kuğu onu yanlışlar. Popper’a göre bilimsel bir teori, yanlışlanmaya açık olmalıdır; bilim, yanlışlanan teorileri bırakarak ilerler.',
    rubric: [
      ['Bilim felsefesinin bir problemini yazdım.', 4],
      ['Tümevarımın kesin olmadığını örnekle açıkladım.', 5],
      ['Yanlışlanabilirlik ilkesini açıkladım.', 6],
    ],
  },
];
