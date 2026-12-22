// Stage 33A: grade 8 English open-ended "yazılı" questions, 3 per unit (2018 program, E8.x units; functions and vocabulary from
// tests/data/meb8-2018-lists.json). Questions in English (they teach English); model answers and scoring keys in Turkish.
import type { OpenSeed } from './exam-prep-grade8';

export const ENGLISH_OPEN: OpenSeed[] = [
  // Unit 1 Friendship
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
  {
    topic: 'A2 · LGS · Friendship',
    context: '',
    prompt: 'Describe a true friend. Write three sentences. Use at least two of these: “count on”, “trust”, “share”, “support”, “get on well with”.',
    answer: 'Örnek cevap:\n“A true friend always supports you when you have a problem. You can count on her and trust her with your secrets. We get on well with each other and share everything.”',
    rubric: [
      ['Verilen ifadelerden en az ikisini anlamına uygun kullandım.', 4],
      ['Üç cümle yazdım ve hepsi iyi bir arkadaşı anlatıyor.', 4],
      ['Cümlelerim anlaşılır ve yazımı doğru.', 2],
    ],
  },
  {
    topic: 'A2 · LGS · Friendship',
    context: 'A: Would you like some fruit juice?\nB: (1) ………… I’m full.\nA: How about going to the cinema this Saturday?\nB: (2) ………… I love films!',
    prompt: 'Complete the dialogue. In (1) refuse the offer, in (2) accept the invitation.',
    answer: 'Örnek cevaplar:\n(1) “No, thanks.” / “No, thank you.”\n(2) “Sure, that sounds great!” / “Yeah, why not?” / “That would be great.”',
    rubric: [
      ['(1) için uygun bir reddetme ifadesi yazdım.', 5],
      ['(2) için uygun bir kabul etme ifadesi yazdım.', 5],
    ],
  },

  // Unit 2 Teen Life
  {
    topic: 'A2 · LGS · Teen Life',
    context: '',
    prompt: 'Write about your free time. Write two things you like doing and one thing you dislike. Use “love / like / enjoy” and “hate / can’t stand / dislike”.',
    answer: 'Örnek cevap:\n“I love playing basketball with my friends. I also enjoy listening to rap music. But I can’t stand shopping with my parents because it is boring.”',
    rubric: [
      ['Sevdiğim iki şeyi uygun yapıyla (love/like/enjoy + -ing) yazdım.', 5],
      ['Sevmediğim bir şeyi uygun yapıyla (hate/can’t stand/dislike + -ing) yazdım.', 3],
      ['Cümlelerim anlaşılır ve yazımı doğru.', 2],
    ],
  },
  {
    topic: 'A2 · LGS · Teen Life',
    context: 'Ece’s week:\nMonday–Friday: does her homework in the evening.\nSaturday: sometimes goes to the cinema.\nShe never listens to pop music.',
    prompt: 'Answer the questions in full sentences.\na) What does Ece usually do in the evenings?\nb) Does she listen to pop music? How often?',
    answer: 'a) “She usually does her homework in the evenings.”\nb) “No, she doesn’t. She never listens to pop music.”',
    rubric: [
      ['a) sorusunu “She usually does her homework…” biçiminde doğru cevapladım.', 5],
      ['b) sorusunu “never” kullanarak doğru cevapladım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Teen Life',
    context: 'Choose one: rock concerts or hip-hop concerts / reading the news online or reading a newspaper',
    prompt: 'Write your preference for each pair with a reason. Use “I prefer …” and “because”.',
    answer: 'Örnek cevap:\n“I prefer hip-hop concerts because I think they are terrific.”\n“I prefer reading the news online because it is faster.”',
    rubric: [
      ['Birinci tercih cümlesini “I prefer …” ve bir nedenle yazdım.', 5],
      ['İkinci tercih cümlesini “I prefer …” ve bir nedenle yazdım.', 5],
    ],
  },

  // Unit 3 In the Kitchen
  {
    topic: 'A2 · LGS · In the Kitchen',
    context: 'How to make an omelette',
    prompt: 'Write the steps for making an omelette. Use at least four sequence words: First, Second / Then, After that, Finally.',
    answer: 'Örnek cevap:\n“First, put some oil into a pan and heat it. Second, mix two eggs in a bowl. Then add some salt. After that, add some cheese and milk. Finally, pour the mixture into the hot pan.”',
    rubric: [
      ['En az dört sıralama sözcüğünü doğru kullandım.', 6],
      ['Adımları mantıklı bir sırayla yazdım (fiillerle: put, mix, add, pour…).', 6],
      ['Cümlelerim anlaşılır ve yazımı doğru.', 3],
    ],
  },
  {
    topic: 'A2 · LGS · In the Kitchen',
    context: 'lemon · chili pepper · chips · coffee without sugar',
    prompt: 'Write how each food tastes. Use: salty, sour, spicy, bitter.',
    answer: '“Lemon is sour.” · “Chili pepper is spicy.” · “Chips are salty.” · “Coffee without sugar is bitter.”',
    rubric: [
      ['Limonu “sour” ile eşleştirdim.', 2],
      ['Acı biberi “spicy” ile eşleştirdim.', 3],
      ['Cipsi “salty” ile eşleştirdim.', 2],
      ['Şekersiz kahveyi “bitter” ile eşleştirdim.', 3],
    ],
  },
  {
    topic: 'A2 · LGS · In the Kitchen',
    context: '',
    prompt: 'Do you prefer cooking pizza or pasta? Write your answer and two ingredients you need for it.',
    answer: 'Örnek cevap:\n“I prefer cooking pizza. I need flour and cheese for it.”\n(ya da: “I usually prefer cooking pasta. I need pasta, tomatoes and oil.”)',
    rubric: [
      ['Tercihimi “I prefer cooking …” biçiminde yazdım.', 5],
      ['Gerekli iki malzemeyi İngilizce yazdım.', 5],
    ],
  },

  // Unit 4 On the Phone
  {
    topic: 'A2 · LGS · On the Phone',
    context: 'Secretary: Good morning, Star Company. How can I help you?\nYou: (1) …………\nSecretary: I’m afraid he is not available at the moment.\nYou: (2) …………',
    prompt: 'Complete the phone conversation. In (1) ask to speak to Mr. Aydın. In (2) say that you will call back later.',
    answer: 'Örnek cevaplar:\n(1) “May I speak to Mr. Aydın, please?” / “Can I speak to Mr. Aydın?”\n(2) “OK, I’ll call back later.” / “I’ll get back to him in an hour, then.”',
    rubric: [
      ['(1) için kibar bir “konuşmak isteme” cümlesi yazdım.', 5],
      ['(2) için “will” ile anlık bir karar cümlesi yazdım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · On the Phone',
    context: 'hang up · hang on · keep in touch',
    prompt: 'Write the meaning of each phrase in Turkish and use one of them in an English sentence.',
    answer: 'hang up: telefonu kapatmak\nhang on: beklemek, hatta kalmak\nkeep in touch: iletişimi sürdürmek, görüşmeye devam etmek\nÖrnek cümle: “Hang on a minute; I’ll get her.”',
    rubric: [
      ['Üç ifadenin Türkçe anlamını doğru yazdım.', 6],
      ['Birini anlamına uygun bir İngilizce cümlede kullandım.', 4],
    ],
  },
  {
    topic: 'A2 · LGS · On the Phone',
    context: 'You call your friend Can, but his mother answers: “Sorry, Can isn’t here. He has gone out.”',
    prompt: 'Leave a message for Can (2 sentences). Say who is calling and ask him to call you back.',
    answer: 'Örnek cevap:\n“This is Elif calling. Can you tell him to call me back, please?”',
    rubric: [
      ['Kim olduğumu “This is … calling.” gibi bir yapıyla söyledim.', 5],
      ['Geri aramasını kibarca istedim.', 5],
    ],
  },

  // Unit 5 The Internet
  {
    topic: 'A2 · LGS · The Internet',
    context: '',
    prompt: 'Write two rules for being safe on the internet. Use “should” or “shouldn’t”.',
    answer: 'Örnek cevaplar:\n“You shouldn’t share your password with anyone.”\n“You should log off after using a public computer.”\n“You shouldn’t download files from unknown websites.”',
    rubric: [
      ['Birinci güvenlik kuralını should/shouldn’t ile doğru yazdım.', 5],
      ['İkinci (farklı) güvenlik kuralını should/shouldn’t ile doğru yazdım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · The Internet',
    context: 'Steps to open a new account on a social networking site (not in order):\n• log in with your new password\n• confirm your e-mail address\n• sign up with your name and e-mail',
    prompt: 'Put the steps in the correct order and write them with “First, Then, Finally”.',
    answer: '“First, sign up with your name and e-mail. Then, confirm your e-mail address. Finally, log in with your new password.”',
    rubric: [
      ['Adımları doğru sıraya koydum (sign up → confirm → log in).', 6],
      ['First, Then, Finally sözcüklerini doğru kullandım.', 4],
    ],
  },
  {
    topic: 'A2 · LGS · The Internet',
    context: 'Your friend asks: “Why don’t we chat online at two o’clock?”',
    prompt: 'Refuse and make an excuse (1–2 sentences).',
    answer: 'Örnek cevap:\n“I’m sorry, but I can’t. My internet connection isn’t working properly.”',
    rubric: [
      ['Kibar bir reddetme ifadesi kullandım.', 5],
      ['İnternetle ya da bilgisayarla ilgili uygun bir bahane yazdım.', 5],
    ],
  },

  // Unit 6 Adventures
  {
    topic: 'A2 · LGS · Adventures',
    context: 'bungee-jumping / canoeing',
    prompt: 'Compare the two activities in two sentences. Use “more … than” or “less … than” with: dangerous, challenging, exciting.',
    answer: 'Örnek cevap:\n“I think bungee-jumping is more dangerous than canoeing. Canoeing is less exciting than bungee-jumping.”',
    rubric: [
      ['Birinci karşılaştırma cümlesini “more/less … than” ile doğru kurdum.', 5],
      ['İkinci karşılaştırma cümlesini “more/less … than” ile doğru kurdum.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Adventures',
    context: 'What do you prefer doing on summer holidays: rafting or kayaking?',
    prompt: 'Answer with “I would rather … than …” and give a reason with “because”.',
    answer: 'Örnek cevap:\n“I would rather go rafting than kayaking because it is more entertaining.”',
    rubric: [
      ['“I would rather … than …” yapısını doğru kullandım.', 5],
      ['“because” ile bir neden yazdım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Adventures',
    context: 'Melis tried paragliding last summer. She says it was “fascinating”.',
    prompt: 'What does “fascinating” mean? Write the Turkish meaning. Then write one adjective with the opposite meaning from this list: amusing, disappointing, exciting.',
    answer: '“fascinating”: büyüleyici, çok ilginç.\nZıt anlamlı: “disappointing” (hayal kırıklığı yaratan).',
    rubric: [
      ['“fascinating” sözcüğünün Türkçe anlamını yazdım.', 5],
      ['Zıt anlamlı olarak “disappointing” sözcüğünü seçtim.', 5],
    ],
  },

  // Unit 7 Tourism
  {
    topic: 'A2 · LGS · Tourism',
    context: 'Your friend asks: “What do you think about Cappadocia? Did you enjoy your trip?”',
    prompt: 'Describe the place in two sentences. Use at least two of these words: incredible, ancient, historic site, fascinating, culture.',
    answer: 'Örnek cevap:\n“It was incredible! There are many ancient churches and historic sites, and the culture is fascinating.”',
    rubric: [
      ['Verilen sözcüklerden en az ikisini anlamına uygun kullandım.', 5],
      ['Yeri anlatan iki anlaşılır cümle yazdım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Tourism',
    context: 'Which one do you prefer: historic sites or the seaside?',
    prompt: 'Write your preference with a reason. Use “I’d rather …” and “because”. Then add your opinion with “In my opinion, …”.',
    answer: 'Örnek cevap:\n“I’d rather visit historic sites because they are more interesting. In my opinion, they teach us a lot about culture.”',
    rubric: [
      ['“I’d rather …” ile tercihimi yazdım.', 4],
      ['“because” ile bir neden yazdım.', 3],
      ['“In my opinion, …” ile görüşümü yazdım.', 3],
    ],
  },
  {
    topic: 'A2 · LGS · Tourism',
    context: 'all-inclusive · urban · rural',
    prompt: 'Write the meaning of each word in Turkish. Then complete the sentence: “I prefer a rural holiday because …”.',
    answer: 'all-inclusive: her şey dahil · urban: kentsel, şehre ait · rural: kırsal\nÖrnek: “I prefer a rural holiday because the countryside is quiet and peaceful.”',
    rubric: [
      ['Üç sözcüğün Türkçe anlamını doğru yazdım.', 6],
      ['Cümleyi uygun bir nedenle tamamladım.', 4],
    ],
  },

  // Unit 8 Chores
  {
    topic: 'A2 · LGS · Chores',
    context: '',
    prompt: 'Write three chores you do at home. Use “I must …” or “I have to …” and “I’m responsible for …”.',
    answer: 'Örnek cevap:\n“I must make my bed every morning. I have to set the table for dinner. I’m responsible for taking out the garbage.”',
    rubric: [
      ['must / have to ile iki ev işi yazdım.', 6],
      ['“I’m responsible for + -ing” yapısını doğru kullandım.', 4],
    ],
  },
  {
    topic: 'A2 · LGS · Chores',
    context: 'Library rules:\n• Return books on time.\n• Keep quiet.\n• Don’t eat or drink.',
    prompt: 'Rewrite the rules with “must” or “mustn’t”.',
    answer: '“You must return books on time.”\n“You must keep quiet.”\n“You mustn’t eat or drink.”',
    rubric: [
      ['Birinci kuralı “must” ile doğru yazdım.', 3],
      ['İkinci kuralı “must” ile doğru yazdım.', 3],
      ['Üçüncü kuralı “mustn’t” ile doğru yazdım.', 4],
    ],
  },
  {
    topic: 'A2 · LGS · Chores',
    context: '',
    prompt: 'Write one thing you like and one thing you don’t like about chores. Use “I like it when …” and “I don’t like it when …”.',
    answer: 'Örnek cevap:\n“I like it when my parents give me some pocket money for helping. I don’t like it when my brother doesn’t tidy up his room.”',
    rubric: [
      ['“I like it when …” yapısıyla uygun bir cümle yazdım.', 5],
      ['“I don’t like it when …” yapısıyla uygun bir cümle yazdım.', 5],
    ],
  },

  // Unit 9 Science
  {
    topic: 'A2 · LGS · Science',
    context: 'Archimedes / invent / water screw\nAlexander Fleming / discover / penicillin',
    prompt: 'Write two sentences about these scientific achievements in the simple past tense.',
    answer: '“Archimedes invented the water screw.”\n“Alexander Fleming discovered penicillin.”',
    rubric: [
      ['Birinci cümleyi geçmiş zamanla (invented) doğru yazdım.', 5],
      ['İkinci cümleyi geçmiş zamanla (discovered) doğru yazdım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Science',
    context: 'Your friend asks: “What are you and your classmates doing these days?”',
    prompt: 'Answer in two sentences using the present continuous tense. Talk about a science project.',
    answer: 'Örnek cevap:\n“We are preparing a science project nowadays. We are doing some experiments in the lab.”',
    rubric: [
      ['Birinci cümlede “am/is/are + -ing” yapısını doğru kullandım.', 5],
      ['İkinci cümlede “am/is/are + -ing” yapısını doğru kullandım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Science',
    context: 'invent · discover',
    prompt: 'Explain the difference between “invent” and “discover” in Turkish. Write one example sentence for each.',
    answer: 'invent: daha önce olmayan bir şeyi icat etmek (Example: “Edison invented the light bulb.”)\ndiscover: var olan ama bilinmeyen bir şeyi keşfetmek (Example: “Scientists discovered a new planet.”)',
    rubric: [
      ['İki sözcüğün anlam farkını açıkladım.', 4],
      ['“invent” için doğru bir örnek cümle yazdım.', 3],
      ['“discover” için doğru bir örnek cümle yazdım.', 3],
    ],
  },

  // Unit 10 Natural Forces
  {
    topic: 'A2 · LGS · Natural Forces',
    context: 'People waste too much water.',
    prompt: 'Make a prediction about the future with “will” and give a solution with “should”.',
    answer: 'Örnek cevap:\n“I think we will have a water shortage in the future because we waste too much water. So we should stop wasting water.”',
    rubric: [
      ['“will” ile geleceğe yönelik bir tahmin yazdım.', 5],
      ['“should” ile uygun bir çözüm önerisi yazdım.', 5],
    ],
  },
  {
    topic: 'A2 · LGS · Natural Forces',
    context: 'earthquake · flood · drought',
    prompt: 'Write one sentence about what people should do before or during each disaster.',
    answer: 'Örnek cevaplar:\nearthquake: “During an earthquake, you should drop, cover and hold on.”\nflood: “You should go to a high place during a flood.”\ndrought: “We should save water to prevent drought.”',
    rubric: [
      ['Deprem için uygun bir cümle yazdım.', 3],
      ['Sel için uygun bir cümle yazdım.', 3],
      ['Kuraklık için uygun bir cümle yazdım.', 4],
    ],
  },
  {
    topic: 'A2 · LGS · Natural Forces',
    context: 'Do you think there will be more hurricanes in the future?',
    prompt: 'Answer the question with “Yes, …” or “No, …” and give a reason related to global warming (2 sentences).',
    answer: 'Örnek cevap:\n“Yes, there will be more hurricanes. Because of global warming, the oceans will get warmer and the weather will become more extreme.”',
    rubric: [
      ['Soruyu “will / won’t” ile cevapladım.', 5],
      ['Küresel ısınmayla ilişkili bir neden yazdım.', 5],
    ],
  },
];
