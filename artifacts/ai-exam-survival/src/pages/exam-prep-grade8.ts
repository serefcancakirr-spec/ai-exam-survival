// Stage 33A: open-ended "yazılı" practice questions for grade 8 (written for the app, in the style of MEB's ülke geneli ortak yazılı
// booklets: a short context, an open-ended or short-answer question with its points, a model answer and a scoring key).
// The student checks their own answer against the key; nothing is saved. Topics = the grade 8 Quiz Center units.
import { getQuizQuestionPool, type QuizQuestion, type QuizSubject } from './quiz-question-bank';

export type RubricItem = readonly [text: string, points: number];

export type OpenQuestion = {
  id: string;
  subject: QuizSubject;
  topic: string;
  /** Context (may contain line breaks); empty when the question needs none. */
  context: string;
  prompt: string;
  /** Model answer / solution shown after the student's own attempt. */
  answer: string;
  rubric: readonly RubricItem[];
};

type Seed = Omit<OpenQuestion, 'id' | 'subject'>;

const MATHEMATICS: Seed[] = [
  {
    topic: 'Çarpanlar ve Katlar',
    context: 'Bir bahçıvan 48 lale ve 60 gül fidanını sıralar hâlinde dikecektir. Her sırada yalnızca bir tür çiçek olacak ve bütün sıralarda eşit sayıda fidan bulunacaktır.',
    prompt: 'Sıra sayısının en az olması için her sıraya kaç fidan dikilmelidir? Bu durumda toplam kaç sıra oluşur? İşlemlerinizi göstererek bulunuz.',
    answer: '48 = 2⁴ · 3 ve 60 = 2² · 3 · 5 olduğundan EBOB(48, 60) = 2² · 3 = 12’dir.\nHer sıraya 12 fidan dikilir.\nLale sırası: 48 : 12 = 4, gül sırası: 60 : 12 = 5.\nToplam 4 + 5 = 9 sıra oluşur.',
    rubric: [
      ['48 ve 60’ı asal çarpanlarına ayırdım (ya da bölenlerini yazdım).', 5],
      ['Her sıradaki fidan sayısını EBOB = 12 olarak buldum.', 5],
      ['Toplam sıra sayısını 4 + 5 = 9 olarak buldum.', 5],
    ],
  },
];

const SCIENCE: Seed[] = [
  {
    topic: 'Mevsimler ve İklim',
    context: 'Ankara’da yaşayan Deniz, okul bahçesindeki bayrak direğinin öğle vakti oluşan gölgesini yıl içinde iki kez ölçmüştür. 21 Haziran’da ölçtüğü gölgenin, 21 Aralık’ta ölçtüğü gölgeden çok daha kısa olduğunu görmüştür.',
    prompt: 'Bu farkın nedenini Dünya’nın dönme ekseninin eğikliği ve güneş ışınlarının geliş açısı ile açıklayınız.',
    answer: 'Dünya’nın dönme ekseni eğik olduğu ve Dünya Güneş’in etrafında dolandığı için güneş ışınlarının bir yere geliş açısı yıl içinde değişir.\n21 Haziran’da Kuzey Yarım Küre’deki Ankara güneş ışınlarını daha dik açıyla alır; bu yüzden gölge kısa olur.\n21 Aralık’ta ışınlar daha eğik açıyla gelir; bu yüzden gölge uzun olur.',
    rubric: [
      ['Eksen eğikliği (ve dolanma) yüzünden ışınların geliş açısının yıl içinde değiştiğini yazdım.', 5],
      ['21 Haziran’da ışınların daha dik geldiğini ve gölgenin kısa olduğunu yazdım.', 5],
      ['21 Aralık’ta ışınların daha eğik geldiğini ve gölgenin uzun olduğunu yazdım.', 5],
    ],
  },
];

const TURKISH: Seed[] = [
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
];

const HISTORY: Seed[] = [
  {
    topic: 'Bir Kahraman Doğuyor',
    context: 'Mustafa Kemal’in doğduğu Selanik, 20. yüzyılın başında bir liman ve ticaret kentiydi. Kentte farklı dinlerden ve milletlerden insanlar bir arada yaşıyordu. Avrupa ile gemi ve tren yoluyla sürekli bağlantısı olan Selanik’e yeni fikirler ve gazeteler kolayca ulaşıyordu.',
    prompt: 'Selanik’in bu özelliklerinin Mustafa Kemal’in kişiliğine ve düşüncelerine olası iki etkisini yazınız.',
    answer: 'Örnek cevaplar (iki tanesi yeterlidir):\n• Farklı kültürlerden insanları tanıması, onun hoşgörülü ve açık fikirli olmasına katkı sağlamıştır.\n• Avrupa’dan gelen özgürlük, eşitlik ve milliyetçilik gibi yeni fikirlerle erken yaşta tanışmıştır.\n• Gazeteler ve yeni fikirler sayesinde dünyadaki gelişmeleri izleyen, ileri görüşlü bir kişilik kazanmıştır.',
    rubric: [
      ['Selanik’in bir özelliğiyle ilişkili birinci etkiyi açıkladım.', 5],
      ['Selanik’in bir özelliğiyle ilişkili ikinci (farklı) etkiyi açıkladım.', 5],
    ],
  },
];

const RELIGION: Seed[] = [
  {
    topic: 'Kader İnancı',
    context: 'I. Suyun deniz seviyesinde 100 °C’de kaynaması\nII. Bitkilerin güneş ışığını kullanarak kendi besinini üretmesi\nIII. Birlik ve dayanışma içinde yaşayan toplumların güçlenmesi',
    prompt: 'Yukarıdaki durumların her birinin evrendeki yasalardan hangisine (fiziksel, biyolojik, toplumsal) örnek olduğunu yazınız. Bu yasaların varlığının kader inancıyla ilişkisini bir cümleyle açıklayınız.',
    answer: 'I. fiziksel yasa, II. biyolojik yasa, III. toplumsal yasa.\nAllah her şeyi bir ölçüye ve düzene göre yaratmıştır; evrendeki bu değişmeyen yasalar (sünnetullah) da bu ölçü ve düzenin, yani kaderin bir parçasıdır.',
    rubric: [
      ['I. durumun fiziksel yasa olduğunu yazdım.', 3],
      ['II. durumun biyolojik yasa olduğunu yazdım.', 3],
      ['III. durumun toplumsal yasa olduğunu yazdım.', 3],
      ['Yasaların Allah’ın her şeyi bir ölçü ve düzenle yaratmasıyla (kaderle) ilişkisini açıkladım.', 6],
    ],
  },
];

const ENGLISH: Seed[] = [
  {
    topic: 'A2 · LGS · Friendship',
    context: 'Your friend Deniz sent you this message:\n“Would you like to come to my birthday party on Saturday at 3 p.m.?”',
    prompt: 'You can’t go to the party. Write a short reply (2–3 sentences). Refuse politely and give a reason.',
    answer: 'Örnek cevap:\n“I’m sorry, but I can’t come to your party because I have to visit my grandparents on Saturday. I hope you have a great time!”',
    rubric: [
      ['Kibar bir reddetme ifadesi kullandım (I’m sorry, but I can’t … / Sorry, I can’t …).', 4],
      ['“because” ile bir neden yazdım.', 4],
      ['Cümlelerim anlaşılır ve yazımı doğru.', 2],
    ],
  },
];

const BY_SUBJECT: [QuizSubject, string, Seed[]][] = [
  ['Turkish', 'turkish', TURKISH],
  ['Mathematics', 'mathematics', MATHEMATICS],
  ['Science', 'science', SCIENCE],
  ['Revolution History', 'revolution-history', HISTORY],
  ['Religion', 'religion', RELIGION],
  ['English', 'english', ENGLISH],
];

export const OPEN_QUESTIONS_8: OpenQuestion[] = BY_SUBJECT.flatMap(([subject, slug, seeds]) =>
  seeds.map((seed, i) => ({ ...seed, id: `yazili8-${slug}-${i + 1}`, subject })),
);

export const pointsOf = (q: OpenQuestion) => q.rubric.reduce((sum, [, p]) => sum + p, 0);

export function openQuestionsFor(subject: QuizSubject, topics: readonly string[]): OpenQuestion[] {
  const chosen = new Set(topics);
  return OPEN_QUESTIONS_8.filter((q) => q.subject === subject && chosen.has(q.topic));
}

/** Test provası: the chosen units' Quiz Center questions taken in turn (one unit → 10 questions, more units → 20). */
export function prepTestQuestions(subject: QuizSubject, topics: readonly string[]): QuizQuestion[] {
  const pools = topics.map((topic) => getQuizQuestionPool('8', subject, topic, 'medium'));
  const count = topics.length > 1 ? 20 : 10;
  const out: QuizQuestion[] = [];
  for (let i = 0; out.length < count && pools.some((pool) => i < pool.length); i += 1) {
    for (const pool of pools) if (i < pool.length && out.length < count) out.push(pool[i]);
  }
  return out.length >= count ? out : out.slice(0, out.length >= 10 ? 10 : 5);
}
