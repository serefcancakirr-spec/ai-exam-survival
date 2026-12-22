// Stage 33B-2: grade 10 English open-ended "yazılı" questions, 2 per theme of the MEB English program (themes as in the grade 10
// decks, Stage 22E). Questions in English; model answers and scoring keys in Turkish. Written for the app.
// The first "School Life & Education" question is the sample the teacher approved in the Stage 33B-2 plan.
import type { MaarifSeed } from './exam-prep-maarif';

export const ENGLISH10_OPEN: MaarifSeed[] = [
  // 1 School Life & Education
  {
    topic: 'School Life & Education',
    outcome: '',
    context: 'Read the message.\n“Hi Leo! I’m in Year 10 at a boarding school now. We study until 4 p.m., then I go to the robotics club, my favourite extracurricular activity. — Elif”',
    prompt: 'Answer the questions.\na) What kind of school does Elif go to?\nb) What does she do after lessons?\nc) Write one sentence about your own extracurricular activity.',
    answer: 'a) A boarding school.\nb) She goes to the robotics club.\nc) Örnek: “I play volleyball in the school team.”',
    rubric: [
      ['a) boarding school', 3],
      ['b) robotics club', 3],
      ['c) Dil bilgisi doğru, anlamlı bir cümle yazdım.', 4],
    ],
  },
  {
    topic: 'School Life & Education',
    outcome: '',
    context: 'Words: primary school · secondary education · graduate · qualification · succeed',
    prompt: 'Write a short paragraph (5–6 sentences) about your education so far and your plans for the future. Use at least three of the words above.',
    answer: 'Örnek: “I started primary school when I was six. Now I am in secondary education at an Anatolian high school. I want to graduate with good marks. After that, I want to study engineering at university and get a good qualification. I believe I will succeed if I work hard.”\nGeçmiş (started), şimdiki ve gelecek zaman (want to, will) anlamlı kullanılmalıdır.',
    rubric: [
      ['En az üç kelimeyi anlamına uygun kullandım.', 6],
      ['Geçmiş ve gelecek planlarını anlattım.', 4],
      ['Cümleler dil bilgisi açısından doğru ve anlaşılır.', 5],
    ],
  },
  // 2 Classroom Life & Learning
  {
    topic: 'Classroom Life & Learning',
    outcome: '',
    context: 'Read the text.\nTom has a history exam next week. He usually studies late at night with his phone next to him, and he often feels tired in class. His teacher gives him some advice: “You should make a study plan, take short breaks and keep your phone in another room. You shouldn’t study all night before the exam.”',
    prompt: 'a) What is Tom’s problem? Write two things.\nb) Write two pieces of advice from his teacher.\nc) Give Tom one more piece of advice with “should”.',
    answer: 'a) He studies late at night / with his phone next to him; he feels tired in class.\nb) Make a study plan, take short breaks, keep his phone in another room, not study all night.\nc) Örnek: “You should sleep at least eight hours.”',
    rubric: [
      ['a) İki problemi yazdım.', 4],
      ['b) İki tavsiyeyi yazdım.', 6],
      ['c) “should” ile doğru bir tavsiye yazdım.', 5],
    ],
  },
  {
    topic: 'Classroom Life & Learning',
    outcome: '',
    context: 'Your friend is new in your class and asks: “How do you learn new English words?”',
    prompt: 'Write a reply (4–5 sentences) explaining two learning strategies you use and why they work for you.',
    answer: 'Örnek: “I use flashcards to learn new words. I write the word on one side and an example sentence on the other. It helps me because I review them every day. I also watch short videos with English subtitles. This way I hear how the words are used in real life.”',
    rubric: [
      ['İki öğrenme stratejisini yazdım.', 4],
      ['Neden işe yaradıklarını açıkladım.', 3],
      ['Cümleler anlaşılır ve dil bilgisi doğru.', 3],
    ],
  },
  // 3 Personal Life & Well-being
  {
    topic: 'Personal Life & Well-being',
    outcome: '',
    context: 'Read the blog post.\n“Last year I felt stressed all the time. I didn’t sleep enough and I ate a lot of fast food. Then I decided to change my habits. Now I go to bed before 11 p.m., I walk to school every morning and I eat more fruit and vegetables. I feel much better and more energetic.” — Selin',
    prompt: 'a) How did Selin feel last year? Why?\nb) Write three things she does now.\nc) Compare her life last year and now in one sentence using “used to”.',
    answer: 'a) Stressed, because she didn’t sleep enough and ate a lot of fast food.\nb) She goes to bed before 11 p.m., walks to school, eats more fruit and vegetables.\nc) Örnek: “She used to eat fast food, but now she eats healthy food.”',
    rubric: [
      ['a) Duygusunu ve nedenini yazdım.', 4],
      ['b) Üç alışkanlığı yazdım.', 6],
      ['c) “used to” ile doğru bir karşılaştırma yazdım.', 5],
    ],
  },
  {
    topic: 'Personal Life & Well-being',
    outcome: '',
    context: 'Your cousin writes: “I have exams next month and I feel really anxious. I can’t concentrate.”',
    prompt: 'Write a short reply (4–5 sentences). Show that you understand his feelings and give him three suggestions to feel better.',
    answer: 'Örnek: “I understand how you feel; exams can be stressful. Why don’t you make a daily plan? You could also do some exercise or go for a walk. Try to sleep well and talk to your teacher if you need help. Don’t worry, you will do well!”',
    rubric: [
      ['Duygusunu anladığımı gösterdim.', 2],
      ['Üç öneri yazdım (should / could / why don’t you …).', 6],
      ['Mesaj biçimi ve dil doğru.', 2],
    ],
  },
  // 4 Family Life & Home
  {
    topic: 'Family Life & Home',
    outcome: '',
    context: 'Read the text.\n“In my family everybody shares the housework. My father does the cooking at weekends and my mother does the shopping. My sister and I take turns: one week I do the washing-up and she tidies the living room; the next week we swap. Our grandmother lives with us and she tells us old stories in the evenings.” — Emre',
    prompt: 'a) Who does the cooking at weekends?\nb) How do Emre and his sister share the housework?\nc) Write two sentences about housework in your family.',
    answer: 'a) His father.\nb) They take turns / swap every week: one does the washing-up, the other tidies the living room.\nc) Örnek: “I make my bed every morning. My brother takes out the rubbish.”',
    rubric: [
      ['a) His father', 3],
      ['b) Sırayla / haftalık değişim', 4],
      ['c) İki doğru cümle yazdım.', 8],
    ],
  },
  {
    topic: 'Family Life & Home',
    outcome: '',
    context: 'Words: share · responsibility · get on well with · celebrate · tradition',
    prompt: 'Write a paragraph (5–6 sentences) about a family tradition you have (for example, a holiday or a special meal). Use at least three of the words above.',
    answer: 'Örnek: “In my family we celebrate Ramadan Feast together. It is an old tradition. We visit our grandparents and share a big breakfast. Everybody has a responsibility: I help my mother in the kitchen. I get on well with my cousins, so I love these days.”',
    rubric: [
      ['En az üç kelimeyi anlamına uygun kullandım.', 6],
      ['Geleneği açık ve sıralı anlattım.', 5],
      ['Dil bilgisi ve yazım doğru.', 4],
    ],
  },
  // 5 Life in the Neighbourhood, City & Social Life
  {
    topic: 'Life in the Neighbourhood, City & Social Life',
    outcome: '',
    context: 'Read the notice.\n“NEIGHBOURHOOD CLEAN-UP DAY — Saturday, 10 a.m., Park Street Playground. Bring gloves and a water bottle. Bags will be provided. After the clean-up, there will be free lemonade and music. Contact: Mrs Aksoy, Flat 4.”',
    prompt: 'Answer the questions.\na) When and where is the event?\nb) What should people bring?\nc) What will happen after the clean-up?\nd) Who can people contact?',
    answer: 'a) On Saturday at 10 a.m., at Park Street Playground.\nb) Gloves and a water bottle.\nc) There will be free lemonade and music.\nd) Mrs Aksoy (Flat 4).',
    rubric: [
      ['a) Zaman ve yer', 3],
      ['b) gloves ve water bottle', 3],
      ['c) lemonade ve music', 2],
      ['d) Mrs Aksoy', 2],
    ],
  },
  {
    topic: 'Life in the Neighbourhood, City & Social Life',
    outcome: '',
    context: 'Compare: living in a big city and living in a small town.',
    prompt: 'Write a paragraph (5–6 sentences) comparing the two places. Use at least two comparative forms (e.g. more crowded, quieter) and say which one you prefer and why.',
    answer: 'Örnek: “Living in a big city is more exciting than living in a small town. There are more shopping centres, cinemas and jobs. However, cities are more crowded and noisier. Small towns are quieter and safer, and people know each other. I prefer living in a small town because life is less stressful there.”',
    rubric: [
      ['En az iki karşılaştırma yapısını doğru kullandım.', 6],
      ['İki yerin özelliklerini karşılaştırdım.', 5],
      ['Tercihimi gerekçesiyle yazdım.', 4],
    ],
  },
  // 6 Life in the World & Culture
  {
    topic: 'Life in the World & Culture',
    outcome: '',
    context: 'Read the text.\n“In Japan, people usually bow when they greet each other. They take off their shoes before entering a home. In Brazil, people often greet friends with a kiss on the cheek, and dinner is usually late, around 9 p.m.”',
    prompt: 'a) Write two customs from Japan.\nb) Write one custom from Brazil.\nc) Write two sentences about a custom in Türkiye for a foreign visitor.',
    answer: 'a) People bow when they greet; they take off their shoes before entering a home.\nb) People greet friends with a kiss on the cheek / dinner is late.\nc) Örnek: “In Türkiye, people take off their shoes at home. Guests are usually offered tea or Turkish coffee.”',
    rubric: [
      ['a) İki gelenek', 4],
      ['b) Bir gelenek', 2],
      ['c) Türkiye hakkında iki doğru cümle yazdım.', 4],
    ],
  },
  {
    topic: 'Life in the World & Culture',
    outcome: '',
    context: 'A student from Canada will visit your school for a week as part of an exchange programme.',
    prompt: 'Write an e-mail (5–6 sentences) to the student. Welcome him/her, give information about two places to visit in your city and one piece of cultural advice.',
    answer: 'Örnek: “Dear Emma, Welcome to Trabzon! We are excited to meet you. You should visit Sümela Monastery; it is built on a steep cliff. You can also see Uzungöl, a beautiful lake. In our culture, it is polite to accept the tea people offer you. See you soon, Ahmet.”',
    rubric: [
      ['E-posta biçimi (hitap, kapanış) ve karşılama var.', 3],
      ['İki yer hakkında bilgi verdim.', 6],
      ['Bir kültürel tavsiye yazdım.', 3],
      ['Dil bilgisi ve anlaşılırlık.', 3],
    ],
  },
  // 7 Life in Nature & Global Problems
  {
    topic: 'Life in Nature & Global Problems',
    outcome: '',
    context: 'Read the text.\n“Every year millions of tonnes of plastic end up in the oceans. Sea animals such as turtles think plastic bags are food and eat them. If we don’t reduce plastic waste, there will be more plastic than fish in the sea by 2050, some scientists warn.”',
    prompt: 'a) Why is plastic dangerous for turtles?\nb) What do some scientists warn about?\nc) Write two things we can do to reduce plastic waste.',
    answer: 'a) They think plastic bags are food and eat them.\nb) If we don’t reduce plastic waste, there will be more plastic than fish in the sea by 2050.\nc) Örnek: “We can use cloth bags. We should recycle plastic bottles.”',
    rubric: [
      ['a) Kaplumbağalar için tehlikeyi yazdım.', 3],
      ['b) Bilim insanlarının uyarısını yazdım.', 3],
      ['c) İki öneriyi doğru cümlelerle yazdım.', 4],
    ],
  },
  {
    topic: 'Life in Nature & Global Problems',
    outcome: '',
    context: 'Think about a global problem: climate change, deforestation or water shortage.',
    prompt: 'Choose one problem and write a paragraph (5–6 sentences). Explain its causes and effects and use a first conditional sentence (If …, … will …) to suggest a solution.',
    answer: 'Örnek: “Deforestation is a serious global problem. People cut down trees for farms, wood and new buildings. As a result, many animals lose their homes and there is more carbon dioxide in the air. If we plant more trees, the air will be cleaner. If we use less paper, fewer trees will be cut down.”',
    rubric: [
      ['Nedenleri yazdım.', 4],
      ['Sonuçları yazdım.', 4],
      ['Birinci tip koşul cümlesini doğru kullandım.', 4],
      ['Paragraf düzeni ve dil doğru.', 3],
    ],
  },
  // 8 Life in the Universe & the Future
  {
    topic: 'Life in the Universe & the Future',
    outcome: '',
    context: 'Read the text.\n“Scientists believe that people will live on Mars one day. The first astronauts will probably travel there in the 2030s. The journey will take about seven months. Life on Mars will be difficult because there is very little oxygen and it is extremely cold.”',
    prompt: 'a) When will the first astronauts probably travel to Mars?\nb) How long will the journey take?\nc) Why will life on Mars be difficult? Write two reasons.\nd) Would you like to live on Mars? Answer in one sentence.',
    answer: 'a) In the 2030s.\nb) About seven months.\nc) There is very little oxygen; it is extremely cold.\nd) Örnek: “No, I wouldn’t, because I would miss my family.”',
    rubric: [
      ['a) in the 2030s', 2],
      ['b) about seven months', 2],
      ['c) İki neden', 4],
      ['d) Anlamlı ve doğru bir cümle yazdım.', 2],
    ],
  },
  {
    topic: 'Life in the Universe & the Future',
    outcome: '',
    context: 'Imagine your life in the year 2050.',
    prompt: 'Write a paragraph (5–6 sentences) about your predictions for 2050: technology, school and your own life. Use “will” and “might / may” at least once each.',
    answer: 'Örnek: “In 2050 most people will use flying cars. Robots will do the housework. Students might learn at home with virtual reality instead of going to school. I will probably be a doctor and I may live in another country. I think life will be easier, but people might feel lonelier.”',
    rubric: [
      ['will ile doğru tahminler yazdım.', 5],
      ['might / may ile doğru bir tahmin yazdım.', 5],
      ['Üç alan (teknoloji, okul, kendi hayatım) yer aldı.', 5],
    ],
  },
];
