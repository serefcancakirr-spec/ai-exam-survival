// Stage 40: texts of the promotion materials (social media pictures, the presentation and the ready messages).
// Every number is counted from the app's own question banks and decks (promoFacts), never typed by hand.
// Rules (CLAUDE.md): no school or student names ("bir okulun AI Kulübü"), never "... onaylı", no invented statistics,
// nothing that goes out of date by itself (no "N gün kaldı").
import { QUIZ_QUESTION_BANK } from '../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { OPEN_QUESTIONS_8 } from '../artifacts/ai-exam-survival/src/pages/exam-prep-grade8';
import { OPEN_QUESTIONS_MAARIF } from '../artifacts/ai-exam-survival/src/pages/exam-prep-maarif';
import { LEVEL_WORDS } from '../artifacts/ai-exam-survival/src/pages/flashcards-english-levels';
import { YDT_WORDS } from '../artifacts/ai-exam-survival/src/pages/flashcards-ydt-words';
import { ENGLISH_GRADE_THEMES } from '../artifacts/ai-exam-survival/src/pages/flashcards-grade-english';
import { SCIENCE_GRADE_DECKS } from '../artifacts/ai-exam-survival/src/pages/flashcards-grade-science';
import { SOCIAL_GRADE_DECKS } from '../artifacts/ai-exam-survival/src/pages/flashcards-grade-social';
import { GRADE8_ENGLISH_UNITS } from '../artifacts/ai-exam-survival/src/pages/flashcards-grade8';
import { GRADE8_UNIT_DECKS } from '../artifacts/ai-exam-survival/src/pages/flashcards-grade8-units';
import { DICTIONARY } from '../artifacts/ai-exam-survival/src/pages/dictionary-model';
import { CONTACT_EMAIL } from '../artifacts/ai-exam-survival/src/pages/about-shared';

export const SITE_ADDRESS = 'aiexamsurvival.com.tr';
export const SITE_URL = `https://${SITE_ADDRESS}/`;
export { CONTACT_EMAIL };

export type PromoFacts = {
  quiz: number; // Quiz Center questions (all grades)
  open: number; // open-ended written exam questions (Yazılıya hazırlık)
  decks: number; // ready decks a student can add with one tap in Smart Flashcards
  cards: number; // cards in those decks
  dict: number; // dictionary words
};

/** The ready decks that still have a button in Smart Flashcards: level, YDT, grade 9–12 English themes,
 *  grade 9–12 key concepts, grade 8 English units and grade 8 unit decks (Stage 27C subject decks have no button). */
export function readyDeckSizes(): number[] {
  const sizes: number[] = [];
  Object.values(LEVEL_WORDS).forEach((words) => sizes.push(words.length));
  Object.values(YDT_WORDS).forEach((words) => sizes.push(words.length));
  Object.values(ENGLISH_GRADE_THEMES).flat().forEach((theme) => sizes.push(theme.words.length));
  Object.values(SCIENCE_GRADE_DECKS).forEach((grade) => Object.values(grade).forEach((deck) => sizes.push(deck.concepts.length)));
  Object.values(SOCIAL_GRADE_DECKS).forEach((grade) => Object.values(grade).forEach((deck) => deck && sizes.push(deck.concepts.length)));
  GRADE8_ENGLISH_UNITS.forEach((unit) => sizes.push(unit.words.length));
  Object.values(GRADE8_UNIT_DECKS).flat().forEach((deck) => sizes.push(deck.cards.length));
  return sizes;
}

export function promoFacts(): PromoFacts {
  const sizes = readyDeckSizes();
  return {
    quiz: QUIZ_QUESTION_BANK.length,
    open: OPEN_QUESTIONS_8.length + OPEN_QUESTIONS_MAARIF.length,
    decks: sizes.length,
    cards: sizes.reduce((sum, size) => sum + size, 0),
    dict: DICTIONARY.length,
  };
}

/** 3593 → "3.593" (tr) or "3,593" (en). */
export const num = (value: number, lang: 'tr' | 'en' = 'tr') => value.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-US');

/** Screens of the site shown inside a phone frame (taken by make-promo.cjs from a built copy of the site). */
export type ShotKey = 'quiz' | 'prep' | 'dict' | 'planner' | 'chat';

export type Post = { file: string; label: string; title: string; highlight: string; text: string; chips: string[]; shot: ShotKey };
export type Story = { file: string; kind: 'overview' | 'start' };
export type Slide =
  | { kind: 'cover'; eyebrow: string; title: string; highlight: string; text: string[] }
  | { kind: 'list'; eyebrow: string; title: string; items: string[]; shot?: ShotKey; menti?: boolean }
  | { kind: 'grid'; eyebrow: string; title: string; cards: [string, string][] }
  | { kind: 'steps'; eyebrow: string; title: string; steps: [string, string][]; note: string }
  | { kind: 'qr'; eyebrow: string; title: string; text: string; contact: string };

export const FOOTER_TR = 'Ücretsiz · Üyelik yok · Reklam yok · Bir okulun AI Kulübü hazırladı';

export function posts(f: PromoFacts): Post[] {
  return [
    {
      file: 'gonderi-1-test-merkezi',
      label: 'Test Merkezi',
      title: `${num(f.quiz)} soru.`,
      highlight: 'Açıklamalı çöz.',
      text: '8–12. sınıflar için, sınıfına ve konuna göre. Yanlışların “Yanlış defterim”e kendiliğinden düşer.',
      chips: ['LGS denemesi', 'TYT denemesi', 'AYT denemesi', 'YDT denemesi'],
      shot: 'quiz',
    },
    {
      file: 'gonderi-2-yaziliya-hazirlik',
      label: 'Yazılıya hazırlık',
      title: 'Yazılıya',
      highlight: 'provayla gir.',
      text: `${num(f.open)} açık uçlu soru ve puanlı cevap anahtarı. Cevabını yaz, anahtarla puanla, kâğıdı yazdır.`,
      chips: ['8. sınıf', '9. sınıf', '10. sınıf', '11. sınıf'],
      shot: 'prep',
    },
    {
      file: 'gonderi-3-kartlar-sozluk',
      label: 'Akıllı kartlar ve sözlük',
      title: `${num(f.cards)} kart.`,
      highlight: 'Tekrar et, unutma.',
      text: `${num(f.decks)} hazır deste: İngilizce kelimeler, YDT kelimeleri, derslerin anahtar kavramları. ${num(f.dict)} kelimelik sözlükten kendi desteni yap.`,
      chips: ['İngilizce A1–C1', 'YDT', 'Ders kavramları'],
      shot: 'dict',
    },
    {
      file: 'gonderi-4-plan-takvim',
      label: 'Çalışma planı ve takvim',
      title: 'Planını yap,',
      highlight: 'sınavını kaçırma.',
      text: 'Haftalık çalışma planı, odak sayacı ve sınav takvimi. Yazılı takvimini fotoğraftan ekle; fotoğraf cihazından çıkmaz.',
      chips: ['Haftalık plan', 'Odak sayacı', 'Sınav takvimi'],
      shot: 'planner',
    },
    {
      file: 'gonderi-5-menti-gizlilik',
      label: 'Menti ve gizlilik',
      title: 'Üyelik yok.',
      highlight: 'Reklam yok.',
      text: 'Kayıtların yalnızca kendi cihazında kalır. Menti kayıtlarına bakıp yol gösterir; kurallarla çalışır, canlı yapay zekâ değildir.',
      chips: ['Ücretsiz', 'Çerez yok', 'Uygulama gibi kurulur'],
      shot: 'chat',
    },
  ];
}

export const STORIES: Story[] = [
  { file: 'hikaye-1-genel', kind: 'overview' },
  { file: 'hikaye-2-nasil-baslanir', kind: 'start' },
];

export function storyStats(f: PromoFacts): [string, string][] {
  return [
    [num(f.quiz), 'test sorusu'],
    [num(f.open), 'yazılı sınav sorusu'],
    [num(f.cards), `kart, ${num(f.decks)} destede`],
    [num(f.dict), 'kelimelik sözlük'],
  ];
}

export const START_STEPS: [string, string][] = [
  [SITE_ADDRESS, 'adresini aç. Hesap açmana gerek yok.'],
  ['Sınıfını seç,', 'ilk testini çöz. Yanlışların deftere düşer.'],
  ['Ana ekrana ekle:', 'uygulama gibi açılır; bir kez açtıktan sonra internetsiz de çalışır.'],
];

export function slides(f: PromoFacts): Slide[] {
  return [
    {
      kind: 'cover',
      eyebrow: 'Bir okulun AI Kulübü projesi',
      title: 'AI Exam',
      highlight: 'Survival',
      text: ['8–12. sınıflar için ücretsiz çalışma sitesi.', 'LGS ve YKS’ye, okul yazılılarına hazırlık.'],
    },
    {
      kind: 'list',
      eyebrow: 'Neden yaptık?',
      title: 'Her şey tek yerde',
      items: [
        'Plan, soru, kart ve sınav takvimi aynı sitede.',
        'Ücretsiz; hesap, şifre ya da e-posta istemez.',
        'Okulun takvimine göre: yazılılar, LGS ve YKS.',
        'Tablette, telefonda ve bilgisayarda çalışır.',
        'Bir öğretmen ve AI Kulübü öğrencileri birlikte hazırladı.',
      ],
      menti: true,
    },
    {
      kind: 'grid',
      eyebrow: 'Neler var?',
      title: 'Altı çalışma aracı, tek sitede',
      cards: [
        ['Test Merkezi', `${num(f.quiz)} açıklamalı soru, sınıfa ve konuya göre. Yanlış defteri; 8. sınıfa ünite karnesi.`],
        ['Deneme sınavları', 'Süreli LGS, TYT, AYT ve YDT denemeleri; net hesabı.'],
        ['Yazılıya hazırlık', `${num(f.open)} açık uçlu soru, puanlı cevap anahtarı, yazdırılabilir kâğıt.`],
        ['Akıllı kartlar ve sözlük', `${num(f.decks)} deste, ${num(f.cards)} kart; ${num(f.dict)} kelimelik sözlük.`],
        ['Çalışma planı ve takvim', 'Haftalık plan, odak sayacı; sınav takvimini fotoğraftan ekleme.'],
        ['Çalışma Koçu ve Menti', 'Kayıtlarına bakıp öneri verir. Kurallarla çalışır, canlı yapay zekâ yok.'],
      ],
    },
    {
      kind: 'list',
      eyebrow: 'Test Merkezi ve deneme sınavları',
      title: 'Soru çöz, açıklamasını oku',
      items: [
        `${num(f.quiz)} soru: 8–12. sınıflar, her dersin konularına göre.`,
        '8. sınıfta ünite ünite sorular ve “Ünite karnem”.',
        'Süreli LGS, TYT, AYT ve YDT denemeleri; doğru, yanlış ve net.',
        '“Yanlış defterim”: yanlış yapılan sorular yeniden sorulur.',
      ],
      shot: 'quiz',
    },
    {
      kind: 'list',
      eyebrow: 'Yazılıya hazırlık',
      title: 'Okul yazılısına prova',
      items: [
        `${num(f.open)} açık uçlu soru, her biri puanlı cevap anahtarıyla.`,
        '8. sınıfta her üniteye 3 soru; 9–11. sınıflarda her öğrenme çıktısına bir soru.',
        '9–11. sınıflar: 7 soruluk ortak yazılı provası, 40 dakika.',
        'Kâğıt yazdırılabilir; cevap anahtarı ayrı sayfada.',
      ],
      shot: 'prep',
    },
    {
      kind: 'list',
      eyebrow: 'Gizlilik ve güven',
      title: 'Öğrencinin kayıtları kendi cihazında',
      items: [
        'Hesap yok; ad, e-posta ya da şifre istenmez.',
        'Kayıtlar yalnızca öğrencinin tarayıcısında saklanır; sunucuya gönderilmez.',
        'Reklam ve çerez yok. Ziyaretler GoatCounter ile sayılır; IP adresi kaydedilmez.',
        'Sınav takvimi fotoğrafı cihazda okunur, hiçbir yere gönderilmez.',
        'Sorular bu uygulama için yazıldı; MEB ya da ÖSYM’nin sorusu değildir. Hata görülürse sorunun altındaki “Hata bildir”.',
      ],
    },
    {
      kind: 'steps',
      eyebrow: 'Nasıl başlanır?',
      title: 'Üç adımda başla',
      steps: START_STEPS,
      note: 'Siteyi ilk açışta “Nasıl kullanılır?” rehberi her aracı tanıtır. Menti’ye de soru sorabilirsin.',
    },
    {
      kind: 'qr',
      eyebrow: 'Hemen dene',
      title: SITE_ADDRESS,
      text: 'Kamerayla QR kodu okut ya da adresi yaz.',
      contact: CONTACT_EMAIL,
    },
  ];
}

// ---------------------------------------------------------------- ready messages (D), Turkish and English

export function messagesMarkdown(f: PromoFacts): string {
  const t = (n: number) => num(n, 'tr');
  const e = (n: number) => num(n, 'en');
  return `# AI Exam Survival · Hazır mesajlar

Bu dosyayı \`promo/make-promo.cjs\` yazar; sayılar sitenin sorularından ve destelerinden sayılır.
Göndermeden önce köşeli parantezli yerleri (ör. [Okulun adı]) siz doldurun. Öğrenci adı ve fotoğrafı eklemeyin.

---

## 1. Kısa tanıtım mesajı (WhatsApp, Telegram)

### Türkçe

Merhaba değerli öğretmenlerim 👋
Bir okulun AI Kulübü öğrencileriyle **AI Exam Survival** adlı ücretsiz bir çalışma sitesi hazırladık: **${SITE_ADDRESS}**

📚 8–12. sınıflar için ${t(f.quiz)} açıklamalı test sorusu
📝 Okul yazılılarına hazırlık: ${t(f.open)} açık uçlu soru, puanlı cevap anahtarı, yazdırılabilir kâğıt
⏱️ Süreli LGS, TYT, AYT ve YDT denemeleri
🃏 ${t(f.cards)} kart ve ${t(f.dict)} kelimelik İngilizce–Türkçe sözlük

Üyelik yok, reklam yok; öğrencinin kayıtları kendi cihazında kalır. Telefona uygulama gibi de kurulabilir.

Sorular bu uygulama için yazıldı; MEB ya da ÖSYM’nin sorusu değildir. Bir hata görürseniz sorunun altındaki **“Hata bildir”** düğmesiyle bize iletebilirsiniz. Katkınız bizim için çok değerli 🙏

### English

Hello dear colleagues 👋
With the students of a school’s AI Club we made **AI Exam Survival**, a free study website: **${SITE_ADDRESS}**

📚 ${e(f.quiz)} quiz questions with explanations for grades 8–12
📝 School written exam practice: ${e(f.open)} open-ended questions with a scoring key and a printable paper
⏱️ Timed LGS, TYT, AYT and YDT practice exams
🃏 ${e(f.cards)} flashcards and an English–Turkish dictionary of ${e(f.dict)} words

No sign-up, no ads; each student’s records stay on their own device. It can also be installed like an app.

The questions were written for this app; they are not questions of the Ministry of Education (MEB) or ÖSYM. If you spot a mistake, please use the **“Hata bildir” (Report a mistake)** button under the question. Thank you for your help 🙏

---

## 2. Okul idaresi ve İlçe/İl Millî Eğitim Müdürlüğü için tanıtım yazısı

### Türkçe

[Okulun adı] Müdürlüğüne / [İlçe] İlçe Millî Eğitim Müdürlüğüne

Okulumuz AI Kulübü öğrencileri ve danışman öğretmenleri, 8–12. sınıf öğrencilerinin derslere ve sınavlara hazırlanmasına yardımcı olmak amacıyla **AI Exam Survival** adlı ücretsiz bir çalışma sitesi hazırlamıştır (${SITE_URL}).

Sitede şunlar bulunmaktadır:
- Test Merkezi: 8–12. sınıflar için ${t(f.quiz)} açıklamalı soru; 8. sınıfta ünite bazlı sorular ve ünite karnesi.
- Deneme sınavları: süreli LGS, TYT, AYT ve YDT denemeleri.
- Yazılıya hazırlık: ${t(f.open)} açık uçlu soru, puanlı cevap anahtarı ve yazdırılabilir sınav kâğıdı.
- Akıllı kartlar: ${t(f.decks)} hazır destede ${t(f.cards)} kart ve ${t(f.dict)} kelimelik İngilizce–Türkçe sözlük.
- Çalışma planı, sınav takvimi, odak sayacı ve kurallarla çalışan bir çalışma koçu.

Site ücretsizdir; üyelik, reklam ve çerez içermez. Öğrencilerin kayıtları yalnızca kendi cihazlarındaki tarayıcıda saklanır, herhangi bir sunucuya gönderilmez. Siteye giriş sayıları kişisel bilgi içermeyen bir sayaçla (GoatCounter) tutulur. Sorular uygulama için özgün olarak yazılmıştır; MEB veya ÖSYM tarafından hazırlanmış ya da incelenmiş değildir. Öğretmenlerimizin gördükleri hataları sitedeki “Hata bildir” düğmesiyle iletmeleri, içeriğin gelişmesine katkı sağlayacaktır.

Sitenin öğrencilerimize ve öğretmenlerimize duyurulması hususunu bilgilerinize arz ederim.

[Tarih]
[Danışman öğretmenin adı soyadı]
[Branşı]

İletişim: ${CONTACT_EMAIL}

### English

To the Principal of [School name] / [District] Directorate of National Education

The AI Club students of our school and their advisor teacher have made **AI Exam Survival**, a free study website that helps students in grades 8–12 prepare for their lessons and exams (${SITE_URL}).

The website offers:
- Quiz Center: ${e(f.quiz)} questions with explanations for grades 8–12; unit-based questions and a unit report for grade 8.
- Practice exams: timed LGS, TYT, AYT and YDT practice exams.
- Written exam practice: ${e(f.open)} open-ended questions with a scoring key and a printable exam paper.
- Smart flashcards: ${e(f.cards)} cards in ${e(f.decks)} ready decks and an English–Turkish dictionary of ${e(f.dict)} words.
- A study planner, an exam calendar, a focus timer and a rule-based study coach.

The website is free and has no sign-up, no ads and no cookies. Students’ records are kept only in the browser on their own device and are never sent to a server. Visits are counted with a counter that stores no personal information (GoatCounter). The questions were written for the app; they were not prepared or reviewed by the Ministry of Education or ÖSYM. Teachers can report any mistake with the “Hata bildir” (Report a mistake) button on the site.

We kindly ask for your support in announcing the website to our students and teachers.

[Date]
[Advisor teacher’s name]
[Subject]

Contact: ${CONTACT_EMAIL}

---

## 3. eTwinning proje tanıtımı

### English

**AI Exam Survival – a free study website made by a school AI Club (Türkiye)**

Students of our school’s AI Club and their teacher built a free, bilingual (Turkish/English) study website for students aged about 13–18 (grades 8–12): ${SITE_URL}

What it offers:
- ${e(f.quiz)} quiz questions with explanations, including English A1–C1 grammar, vocabulary, reading and recorded listening texts.
- ${e(f.cards)} flashcards in ${e(f.decks)} ready decks and an offline English–Turkish dictionary of ${e(f.dict)} words.
- A study planner, a focus timer, an exam calendar and Menti, a friendly mascot that gives rule-based study tips (no live AI).
- Privacy by design: no accounts, no ads, no cookies; every student’s data stays on their own device.

Ideas for partner schools:
- Students try the English levels and compare which questions felt hardest.
- Partner classes write short reading texts or word lists that our club could turn into new decks.
- Students give feedback on the design and suggest a new feature; our club builds it step by step.

Contact: ${CONTACT_EMAIL}

### Türkçe

**AI Exam Survival – bir okulun AI Kulübü’nün hazırladığı ücretsiz çalışma sitesi (Türkiye)**

Okulumuzun AI Kulübü öğrencileri ve öğretmenleri, 8–12. sınıf (yaklaşık 13–18 yaş) öğrencileri için Türkçe ve İngilizce kullanılabilen ücretsiz bir çalışma sitesi hazırladı: ${SITE_URL}

Neler var?
- ${t(f.quiz)} açıklamalı soru; İngilizce A1–C1 dil bilgisi, kelime, okuma ve kayıtlı dinleme metinleri dahil.
- ${t(f.decks)} hazır destede ${t(f.cards)} kart ve internetsiz çalışan ${t(f.dict)} kelimelik İngilizce–Türkçe sözlük.
- Çalışma planı, odak sayacı, sınav takvimi ve kurallarla çalışan, canlı yapay zekâ olmayan maskot Menti.
- Gizlilik baştan düşünüldü: hesap, reklam ve çerez yok; her öğrencinin kayıtları kendi cihazında kalır.

Ortak okullar için fikirler:
- Öğrenciler İngilizce seviyelerini dener ve en zor gelen soruları karşılaştırır.
- Ortak sınıflar kısa okuma metinleri ya da kelime listeleri yazar; kulübümüz bunları yeni destelere dönüştürür.
- Öğrenciler tasarım hakkında görüş bildirir, yeni bir özellik önerir; kulübümüz bunu adım adım yapar.

İletişim: ${CONTACT_EMAIL}

---

## 4. Soru denetimine katkı çağrısı (branş öğretmenleri için)

### Türkçe

Değerli öğretmenlerim,

AI Kulübü öğrencilerimizle hazırladığımız ücretsiz çalışma sitesi **AI Exam Survival**’da (${SITE_ADDRESS}) 8–12. sınıflar için ${t(f.quiz)} test sorusu ve ${t(f.open)} açık uçlu yazılı sorusu var. Sorular uygulama için yazıldı ve MEB ya da ÖSYM tarafından incelenmedi; bu yüzden branş öğretmenlerinin gözüne çok ihtiyacımız var.

Size uygun bir zamanda:
1. Siteyi açın, Test Merkezi’nde kendi branşınızı ve sınıfınızı seçip birkaç test çözün.
2. Testi bitirince her sorunun altında **“Hata bildir”** düğmesi çıkar.
3. Hata türünü seçin (cevap yanlış, açıklama yanlış, yazım hatası, anlaşılmıyor, diğer), isterseniz kısa bir not yazın.
4. E-posta uygulamanız hazır bir mesajla açılır; göndermeniz yeterli. Ya da “Metni kopyala” ile kopyalayıp ${CONTACT_EMAIL} adresine yazabilirsiniz.

Site kendisi hiçbir şey göndermez ve sizden kişisel bilgi istemez. Her düzeltme öğrencilerimize doğrudan yansır. Desteğiniz için şimdiden teşekkür ederiz.

### English

Dear colleagues,

Our free study website **AI Exam Survival** (${SITE_ADDRESS}), made with our AI Club students, has ${e(f.quiz)} quiz questions and ${e(f.open)} open-ended written exam questions for grades 8–12. The questions were written for the app and were not reviewed by the Ministry of Education or ÖSYM, so we really need the eyes of subject teachers.

When you have time:
1. Open the website, choose your subject and grade in the Quiz Center and solve a few quizzes.
2. When you finish a quiz, a **“Hata bildir” (Report a mistake)** button appears under each question.
3. Choose the kind of mistake (wrong answer, wrong explanation, typo, unclear, other) and add a short note if you like.
4. Your e-mail app opens with a ready message; just send it. Or copy the text with “Metni kopyala” and write to ${CONTACT_EMAIL}.

The website itself sends nothing and asks for no personal information. Every correction reaches our students directly. Thank you very much for your support.
`;
}
