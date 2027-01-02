// Stage 46A: grade 9 English "1. dönem 2. yazılı" worksheets (two papers). Each question number measures the same theme/skill
// and carries the same points as the MEB "Yazılıya Hazırlanıyorum" booklet (question 1 revises grade 8 food vocabulary, set in a
// school context). Texts are original; questions in English, model answers and scoring keys in Turkish.
import type { MaarifSeed } from './exam-prep-maarif';

const SCHOOL = 'School Life';
const CLASSROOM = 'Classroom Life';
const PERSONAL = 'Personal Life: Physical Appearance & Personality';

const PAPER_1: MaarifSeed[] = [
  {
    outcome: '',
    topic: SCHOOL,
    context:
      'Students from different countries write about their favourite school lunch for the school’s international day.\nWords: spicy · dessert · vegetarian · homemade · delicious · dish · sour · raw\nMarco (Italy): Our most popular (1) ______ is pasta with tomato sauce. It tastes (2) ______!\nPriya (India): I don’t eat meat because I am (3) ______. I love curry, but it is very hot and (4) ______.\nAnna (Sweden): After lunch, we have apple cake for (5) ______. My grandma makes it at home, so it is (6) ______.\nKenji (Japan): At home we sometimes eat sushi. It has (7) ______ fish in it, so it is not cooked.',
    prompt: 'Read the texts and fill in the blanks with the correct words from the box. One word is extra. (7 × 2 = 14 pts)',
    answer: '1. dish · 2. delicious · 3. vegetarian · 4. spicy · 5. dessert · 6. homemade · 7. raw\nFazla kelime: sour.',
    rubric: [
      ['1. ve 2. boşlukları doğru doldurdum (dish, delicious).', 4],
      ['3. ve 4. boşlukları doğru doldurdum (vegetarian, spicy).', 4],
      ['5. ve 6. boşlukları doğru doldurdum (dessert, homemade).', 4],
      ['7. boşluğu doğru doldurdum (raw).', 2],
    ],
  },
  {
    outcome: '',
    topic: SCHOOL,
    context:
      'A NEW CLASSMATE FROM JAPAN\nYuki is 15 years old and she is from Osaka, Japan. This year she is an exchange student at a high school in İzmir. She speaks Japanese and English, and now she is learning Turkish.\nTokyo is the capital of Japan. Yuki says the most famous tourist attraction there is the Tokyo Tower, and people also love visiting old temples in Kyoto.\nIn Japan, “Children’s Day” is on 5 May. Families hang colourful fish-shaped flags outside their houses. Yuki was surprised to learn that Türkiye also celebrates children on 23 April.\nYuki’s classmates want to visit Japan one day. They are excited to try Japanese food and see the cherry blossoms in spring.',
    prompt:
      'a. Complete the notes according to the text. (6 × 1 = 6 pts)\n1. Yuki’s hometown: ______\n2. Languages she speaks or learns: ______\n3. Capital of Japan: ______\n4. Famous tourist attraction in the capital: ______\n5. Date of Children’s Day in Japan: ______\n6. What families hang outside on Children’s Day: ______\nb. Answer the questions. (4 × 2 = 8 pts)\n1. Why is Yuki in İzmir this year?\n2. Which city in Japan has old temples?\n3. What surprised Yuki about Türkiye?\n4. What do her classmates want to do in Japan?',
    answer:
      'a. 1. Osaka · 2. Japanese, English (and Turkish) · 3. Tokyo · 4. the Tokyo Tower · 5. 5 May · 6. colourful fish-shaped flags\nb. 1. She is an exchange student at a high school there. 2. Kyoto. 3. Türkiye also celebrates children (on 23 April). 4. They want to try Japanese food and see the cherry blossoms.',
    rubric: [
      ['a. Altı notu doğru tamamladım (her biri 1 puan).', 6],
      ['b. 1. ve 2. soruları doğru cevapladım (her biri 2 puan).', 4],
      ['b. 3. ve 4. soruları doğru cevapladım (her biri 2 puan).', 4],
    ],
  },
  {
    outcome: '',
    topic: CLASSROOM,
    context:
      'MY DESK MATE AND I\nMy name is Efe and my desk mate is Can. We are in the same class, but our days are very different. I get up at 6.30 every morning, but Can usually gets up at 7.15 because he lives near the school. I always have breakfast at home; Can often buys a sandwich from the canteen.\nIn lessons, I take notes carefully and I never talk to my friends. Can asks a lot of questions and he sometimes helps our teacher with the smart board.\nAfter school, I do my homework first and then I play basketball. Can plays the guitar for an hour, and after that he studies. On Fridays, we study together in the school library and we test each other before exams.',
    prompt:
      'a. Complete the table about Efe and Can. Short answers are acceptable. (6 × 1 = 6 pts)\nWake-up time — Efe: ______ / Can: ______\nBreakfast — Efe: ______ / Can: ______\nAfter school, first — Efe: ______ / Can: ______\nb. Answer the questions. (4 × 2 = 8 pts)\n1. Why does Can get up later than Efe?\n2. What does Efe do in lessons?\n3. How does Can help the teacher?\n4. How do Efe and Can help each other?',
    answer:
      'a. Wake-up time: Efe 6.30 / Can 7.15 · Breakfast: Efe at home / Can a sandwich from the canteen · After school, first: Efe does his homework / Can plays the guitar.\nb. 1. Because he lives near the school. 2. He takes notes carefully (and never talks to his friends). 3. He sometimes helps with the smart board. 4. They study together in the library on Fridays and test each other before exams.',
    rubric: [
      ['a. Tablodaki altı bilgiyi doğru yazdım (her biri 1 puan).', 6],
      ['b. 1. ve 2. soruları doğru cevapladım (her biri 2 puan).', 4],
      ['b. 3. ve 4. soruları doğru cevapladım (her biri 2 puan).', 4],
    ],
  },
  {
    outcome: '',
    topic: CLASSROOM,
    context:
      'Deniz writes a post for the class blog:\n“Hi everyone! I’m Deniz. I usually get up at 7 o’clock. My sister Lale (1) ______ (get) up earlier because she (2) ______ (walk) to school. I (3) ______ (not / have) a big breakfast, just a glass of milk. In class, we often (4) ______ (work) in groups. Our English teacher (5) ______ (not / give) homework on Fridays. What time (6) ______ you usually ______ (start) your homework?”',
    prompt:
      'a. Choose the correct option. (2 × 2 = 4 pts)\n1. “I always check my bag before school.” In this sentence, Deniz talks about … (a) a habit (b) a future plan (c) a past event\n2. Which sentence has the correct word order? (a) She is never late for class. (b) She never is late for class. (c) Never she is late for class.\nb. Complete Deniz’s post with the correct form of the verbs in brackets. (6 × 2 = 12 pts)',
    answer:
      'a. 1. (a) a habit · 2. (a) She is never late for class. (Sıklık zarfı “be” fiilinden sonra gelir.)\nb. 1. gets · 2. walks · 3. don’t have · 4. work · 5. doesn’t give · 6. do … start',
    rubric: [
      ['a. İki seçeneği doğru işaretledim (her biri 2 puan).', 4],
      ['b. 1–3. boşlukları doğru doldurdum (her biri 2 puan).', 6],
      ['b. 4–6. boşlukları doğru doldurdum (her biri 2 puan).', 6],
    ],
  },
  {
    outcome: '',
    topic: CLASSROOM,
    context:
      'An online school magazine asks students from different countries to write about their classroom life. Here is Lucas’s paragraph from Brazil:\n“My name is Lucas and I’m 14. My school starts at 7.30, so I get up early. I always pack my bag the night before. There are 28 students in my class. My best friend is Pedro; he is funny and helpful. In science lessons, we do experiments in pairs. At break time, we play football in the schoolyard. After school, I usually revise my notes for half an hour.”',
    prompt:
      'Write a short paragraph (at least six sentences) about your classroom life for the magazine. Use Lucas’s paragraph as a guide, but write in your own words. Include:\n1. information about yourself\n2. the time your school day starts and one of your morning routines\n3. your classmates and a close friend\n4. an activity you do with your classmates in lessons\n5. an activity you enjoy at break time\n6. one of your study habits after school (20 pts)',
    answer:
      'Örnek paragraf: “My name is Elif and I’m 15 years old. My school starts at 8.00, and I always have breakfast with my family before school. There are 30 students in my class and my close friend is Ece; she is kind and hard-working. In English lessons, we often make dialogues in pairs. At break time, we usually chat and eat snacks in the canteen. After school, I do my homework first and then I read a book.”',
    rubric: [
      ['İçerik: Altı maddenin hepsini yazdım (her madde 1 puan, en az altı cümle 2 puan).', 8],
      ['Dil bilgisi: Geniş zamanı (simple present) ve sıklık zarflarını doğru kullandım.', 6],
      ['Kelime: Okul ve sınıf hayatıyla ilgili uygun kelimeler kullandım.', 3],
      ['Düzen: Cümlelerim anlamlı, sıralı ve yazım kurallarına uygun.', 3],
    ],
  },
  {
    outcome: '',
    topic: PERSONAL,
    context:
      'Words: curly · generous · shy · medium-height · hard-working\nThis is my cousin Melis. She is (1) ______ — not very tall or short. She has long, (2) ______ hair. She is very (3) ______: she always shares her things with her friends. She is a bit (4) ______ when she meets new people, so she doesn’t talk much at first. She is also (5) ______ and she gets good marks at school.',
    prompt: 'Complete the text with the words in the box. Use each word once. (5 × 2 = 10 pts)',
    answer: '1. medium-height · 2. curly · 3. generous · 4. shy · 5. hard-working',
    rubric: [
      ['1. ve 2. boşlukları doğru doldurdum.', 4],
      ['3. ve 4. boşlukları doğru doldurdum.', 4],
      ['5. boşluğu doğru doldurdum.', 2],
    ],
  },
  {
    outcome: '',
    topic: PERSONAL,
    context:
      'Two friends are talking about a new student.\nAyla: Is there a new student in your class?\nBurak: Yes, his name is Arda.\nAyla: What (1) ______ he look like?\nBurak: He (2) ______ tall and slim. He (3) ______ got short, straight hair and brown eyes.\nAyla: What is he (4) ______?\nBurak: He is friendly and talkative. He (5) ______ (not) shy at all.\nAyla: (6) ______ he got glasses?\nBurak: No, he hasn’t.',
    prompt: 'Complete the dialogue with the correct words. (6 × 2 = 12 pts)',
    answer:
      '1. does · 2. is · 3. has · 4. like · 5. isn’t · 6. Has\n(“What does he look like?” dış görünüşü, “What is he like?” kişiliği sorar.)',
    rubric: [
      ['1. ve 2. boşlukları doğru doldurdum (does, is).', 4],
      ['3. ve 4. boşlukları doğru doldurdum (has, like).', 4],
      ['5. ve 6. boşlukları doğru doldurdum (isn’t, Has).', 4],
    ],
  },
];

const PAPER_2: MaarifSeed[] = [
  {
    outcome: '',
    topic: SCHOOL,
    context:
      'The school cooking club prepares a menu for the international food fair.\nWords: salty · grilled · recipe · ingredients · sweet · boiled · fried · bitter\nStarter: A soup with lentils. The (1) ______ are lentils, onion and carrot.\nMain course: (2) ______ chicken — cooked on a barbecue — with (3) ______ potatoes, cooked in hot water.\nSnack: Chips are (4) ______ in oil, and they are a bit (5) ______ because we add salt.\nDessert: Baklava is very (6) ______. We learned the (7) ______ from our teacher’s grandmother.',
    prompt: 'Read the menu and fill in the blanks with the correct words from the box. One word is extra. (7 × 2 = 14 pts)',
    answer: '1. ingredients · 2. Grilled · 3. boiled · 4. fried · 5. salty · 6. sweet · 7. recipe\nFazla kelime: bitter.',
    rubric: [
      ['1. ve 2. boşlukları doğru doldurdum (ingredients, grilled).', 4],
      ['3. ve 4. boşlukları doğru doldurdum (boiled, fried).', 4],
      ['5. ve 6. boşlukları doğru doldurdum (salty, sweet).', 4],
      ['7. boşluğu doğru doldurdum (recipe).', 2],
    ],
  },
  {
    outcome: '',
    topic: SCHOOL,
    context:
      'A VIRTUAL TRIP TO CANADA\nLast week, Class 9-C joined an online meeting with a school in Ottawa, the capital of Canada. Their Canadian friend Emma showed them Parliament Hill, the most famous place in the city.\nEmma speaks English and French, because both are official languages in Canada. She told the class about Canada Day on 1 July. On that day, people wear red and white, watch parades and enjoy fireworks.\nAfter the meeting, the students of 9-C made a poster about Türkiye’s national days. They want to send it to Emma’s class and meet them online again next month.',
    prompt:
      'a. Complete the notes according to the text. (6 × 1 = 6 pts)\n1. Type of activity: ______\n2. Capital of Canada: ______\n3. Famous place in the capital: ______\n4. Official languages of Canada: ______\n5. Date of Canada Day: ______\n6. What students made after the meeting: ______\nb. Answer the questions. (4 × 2 = 8 pts)\n1. Who is Emma?\n2. What colours do people wear on Canada Day?\n3. What do people do on Canada Day?\n4. What does Class 9-C want to do next month?',
    answer:
      'a. 1. an online (virtual) meeting · 2. Ottawa · 3. Parliament Hill · 4. English and French · 5. 1 July · 6. a poster about Türkiye’s national days\nb. 1. She is their Canadian friend (a student in Ottawa). 2. Red and white. 3. They watch parades and enjoy fireworks. 4. They want to send the poster and meet Emma’s class online again.',
    rubric: [
      ['a. Altı notu doğru tamamladım (her biri 1 puan).', 6],
      ['b. 1. ve 2. soruları doğru cevapladım (her biri 2 puan).', 4],
      ['b. 3. ve 4. soruları doğru cevapladım (her biri 2 puan).', 4],
    ],
  },
  {
    outcome: '',
    topic: CLASSROOM,
    context:
      'STUDY BUDDIES\nZehra and Mert are classmates and study buddies. Zehra is an early bird: she studies for an hour before school, at 6 o’clock. Mert is a night owl: he studies after dinner, from 8 to 10 p.m.\nZehra studies in silence and makes colourful mind maps. Mert listens to soft music and writes short summaries.\nBefore exams, they meet on Saturday mornings. They explain the topics to each other and solve practice questions together. They think that teaching a friend is the best way to learn.',
    prompt:
      'a. Complete the table about Zehra and Mert. Short answers are acceptable. (6 × 1 = 6 pts)\nStudy time — Zehra: ______ / Mert: ______\nStudy place/mood — Zehra: ______ / Mert: ______\nStudy method — Zehra: ______ / Mert: ______\nb. Answer the questions. (4 × 2 = 8 pts)\n1. What does “early bird” mean in the text?\n2. When do they meet before exams?\n3. What do they do together?\n4. What is the best way to learn for them?',
    answer:
      'a. Study time: Zehra before school (at 6 a.m.) / Mert after dinner (8–10 p.m.) · Mood: Zehra in silence / Mert with soft music · Method: Zehra makes mind maps / Mert writes summaries.\nb. 1. A person who gets up and works early in the morning. 2. On Saturday mornings. 3. They explain the topics to each other and solve practice questions. 4. Teaching a friend.',
    rubric: [
      ['a. Tablodaki altı bilgiyi doğru yazdım (her biri 1 puan).', 6],
      ['b. 1. ve 2. soruları doğru cevapladım (her biri 2 puan).', 4],
      ['b. 3. ve 4. soruları doğru cevapladım (her biri 2 puan).', 4],
    ],
  },
  {
    outcome: '',
    topic: CLASSROOM,
    context:
      'Arda writes about his school day:\n“My friend Bora and I (1) ______ (go) to the same school. Bora (2) ______ (take) the school bus, but I (3) ______ (ride) my bike. Our maths teacher (4) ______ (always / start) the lesson with a question. Bora (5) ______ (not / like) maths, but he loves art. (6) ______ your teacher ______ (give) quizzes every week?”',
    prompt:
      'a. Choose the correct option. (2 × 2 = 4 pts)\n1. “We sometimes study in the library.” The word “sometimes” tells us … (a) how often (b) where (c) when in the past\n2. Which question is correct? (a) How often do you play chess? (b) How often you play chess? (c) How often does you play chess?\nb. Complete Arda’s text with the correct form of the verbs in brackets. (6 × 2 = 12 pts)',
    answer:
      'a. 1. (a) how often · 2. (a) How often do you play chess?\nb. 1. go · 2. takes · 3. ride · 4. always starts · 5. doesn’t like · 6. Does … give',
    rubric: [
      ['a. İki seçeneği doğru işaretledim (her biri 2 puan).', 4],
      ['b. 1–3. boşlukları doğru doldurdum (her biri 2 puan).', 6],
      ['b. 4–6. boşlukları doğru doldurdum (her biri 2 puan).', 6],
    ],
  },
  {
    outcome: '',
    topic: CLASSROOM,
    context:
      'Your English teacher wants to put students’ e-mails on the classroom board. Here is Maya’s e-mail to a pen friend:\n“Hi Tom! My school day starts at 8.15. I usually take the bus with my neighbour. My class is noisy but friendly. My close friend is Su; she is clever and always helps me in maths. In history lessons, we sometimes make presentations. At lunch break, we play table tennis. In the evening, I revise my notes and prepare my bag. Write soon! Maya”',
    prompt:
      'Write an e-mail (at least six sentences) to a pen friend about your classroom life. Use Maya’s e-mail as a guide, but write in your own words. Include:\n1. a greeting and information about yourself\n2. the time your school day starts and how you go to school\n3. your class and a close friend\n4. an activity you do in lessons\n5. an activity at break or lunch time\n6. one of your study habits in the evening and an ending (20 pts)',
    answer:
      'Örnek e-posta: “Hi Alex! I’m Kaan and I’m 14 years old. My school starts at 8.00 and I walk to school with my brother. My class is big and we get on well. My close friend is Emir; he is funny and helpful. In science lessons, we often do experiments in groups. At break time, we play basketball in the schoolyard. In the evening, I always study for an hour and then read a book. Write back soon! Kaan”',
    rubric: [
      ['İçerik: Altı maddenin hepsini yazdım (her madde 1 puan, en az altı cümle 2 puan).', 8],
      ['Dil bilgisi: Geniş zamanı (simple present) ve sıklık zarflarını doğru kullandım.', 6],
      ['Kelime: Okul ve sınıf hayatıyla ilgili uygun kelimeler kullandım.', 3],
      ['Düzen: E-posta biçimine (selamlama, kapanış) uydum ve cümlelerim anlamlı.', 3],
    ],
  },
  {
    outcome: '',
    topic: PERSONAL,
    context:
      'Words: beard · slim · talkative · patient · wavy\nOur PE teacher, Mr Kaya, is tall and (1) ______. He has short, (2) ______ hair and a black (3) ______. He is very (4) ______: he never gets angry when we make mistakes. He is also (5) ______ — he loves chatting with students after the lesson.',
    prompt: 'Complete the text with the words in the box. Use each word once. (5 × 2 = 10 pts)',
    answer: '1. slim · 2. wavy · 3. beard · 4. patient · 5. talkative',
    rubric: [
      ['1. ve 2. boşlukları doğru doldurdum.', 4],
      ['3. ve 4. boşlukları doğru doldurdum.', 4],
      ['5. boşluğu doğru doldurdum.', 2],
    ],
  },
  {
    outcome: '',
    topic: PERSONAL,
    context:
      'Look at the information about two friends and write sentences.\nNil: tall / long, blonde hair / blue eyes / cheerful\nOzan: short / curly, black hair / glasses / calm',
    prompt:
      'a. Write two sentences about Nil’s appearance and one sentence about her personality. (3 × 2 = 6 pts)\nb. Write one question and its answer about Ozan’s appearance, and one question and its answer about his personality. (2 × 3 = 6 pts)',
    answer:
      'a. Nil is tall. She has got long, blonde hair and blue eyes. She is cheerful.\nb. What does Ozan look like? — He is short and he has got curly, black hair. He wears glasses.\nWhat is Ozan like? — He is calm.',
    rubric: [
      ['a. Nil’in görünüşüyle ilgili iki doğru cümle yazdım (be / have got).', 4],
      ['a. Nil’in kişiliğiyle ilgili doğru bir cümle yazdım.', 2],
      ['b. “What does … look like?” sorusunu ve cevabını doğru yazdım.', 3],
      ['b. “What is … like?” sorusunu ve cevabını doğru yazdım.', 3],
    ],
  },
];

export const TERM9_ENGLISH: readonly [MaarifSeed[], MaarifSeed[]] = [PAPER_1, PAPER_2];
