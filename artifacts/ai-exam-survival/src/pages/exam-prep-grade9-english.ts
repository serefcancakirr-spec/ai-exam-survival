// Stage 33B-1: grade 9 English open-ended "yazılı" questions, 2 per theme of the MEB English program (themes and target vocabulary
// as in the grade 9 decks, Stage 22E). Questions in English; model answers and scoring keys in Turkish. Written for the app.
import type { MaarifSeed } from './exam-prep-maarif';

export const ENGLISH9_OPEN: MaarifSeed[] = [
  // 1 School Life
  {
    topic: 'School Life',
    outcome: '',
    context: 'Hi! I’m Lena from Norway. My native language is Norwegian, but I speak English fluently. My town is famous for its fjords. Last summer our class went on a boat ride and visited an old castle. Next month we will head to Bergen to see a UNESCO World Heritage Site.',
    prompt: 'Read the text and answer the questions.\na) What is Lena’s native language?\nb) What is her town famous for?\nc) What did her class do last summer? Write two things.\nd) Where will they go next month?',
    answer: 'a) Norwegian. b) Its fjords. c) They went on a boat ride and visited an old castle. d) To Bergen (to see a UNESCO World Heritage Site).',
    rubric: [
      ['a) Norwegian', 2],
      ['b) fjords', 2],
      ['c) boat ride ve castle (ikisi)', 4],
      ['d) Bergen', 2],
    ],
  },
  {
    topic: 'School Life',
    outcome: '',
    context: 'Words: tourist attraction · ancient · monument · square · palace',
    prompt: 'Write a short postcard (4–5 sentences) to a friend about a city you visited on a school trip. Use at least three of the words above.',
    answer: 'Örnek: “Dear Ali, I’m in İstanbul on a school trip. Yesterday we visited Topkapı Palace. It is a famous tourist attraction. Today we walked around Sultanahmet Square and saw an ancient monument. See you soon, Deniz.”\nKartpostal hitap ve kapanış içermeli; en az üç kelime anlamına uygun kullanılmalıdır.',
    rubric: [
      ['Kartpostal biçimi (hitap ve kapanış) var.', 3],
      ['En az üç kelimeyi anlamına uygun kullandım.', 6],
      ['Geçmiş zaman (visited, saw) doğru kullanıldı.', 3],
      ['Cümleler anlaşılır ve konuyla ilgili.', 3],
    ],
  },
  // 2 Classroom Life
  {
    topic: 'Classroom Life',
    outcome: '',
    context: 'Emre’s day: 6.45 wake up · 7.00 make his bed and get dressed · 8.00–14.30 attend classes · 15.00 run errands for his mother · 19.00 work on his project · 22.30 go to bed\nEmre rarely watches TV on weekdays. He occasionally helps with household chores.',
    prompt: 'Write five sentences about Emre’s daily routine using the simple present tense. Use “rarely” or “occasionally” in one of your sentences.',
    answer: 'Örnek: “Emre wakes up at 6.45. He makes his bed and gets dressed at 7.00. He attends classes from 8.00 to 14.30. He runs errands for his mother at 15.00. He works on his project at 19.00. He rarely watches TV on weekdays.”\nÜçüncü tekil şahısta fiile -s takısı gelmelidir (wakes, makes, gets).',
    rubric: [
      ['Beş cümle yazdım.', 3],
      ['Fiillerde -s takısını doğru kullandım.', 5],
      ['Saatleri doğru kullandım.', 3],
      ['“rarely/occasionally” sıklık zarfını doğru yerde kullandım.', 4],
    ],
  },
  {
    topic: 'Classroom Life',
    outcome: '',
    context: 'Study tips: take notes · highlight key words · read aloud · focus on one task · keep up with your homework',
    prompt: 'Your friend says: “I can’t understand the lessons and I forget everything.” Give your friend three pieces of advice using “should” and the study tips above. Explain why each tip helps.',
    answer: 'Örnek: “You should take notes in class because notes help you remember. You should highlight key words so you can find important points quickly. You should keep up with your homework, so you don’t fall behind.”\nHer tavsiye “should + fiil” ile kurulmalı ve bir gerekçe içermelidir.',
    rubric: [
      ['Üç tavsiye yazdım.', 6],
      ['“should + fiil” yapısını doğru kullandım.', 4],
      ['Tavsiyelerin nedenini açıkladım.', 5],
    ],
  },
  // 3 Personal Life
  {
    topic: 'Personal Life: Physical Appearance & Personality',
    outcome: '',
    context: 'My cousin Selin is a medium-height, slim girl with long, curly hair. She is cheerful and outgoing, so she makes friends easily. She is also very generous; she always shares her things. But she is a bit forgetful: she often loses her keys!',
    prompt: 'a) Write two adjectives about Selin’s physical appearance and three adjectives about her personality.\nb) Find one example in the text that shows she is generous.\nc) Is “forgetful” a positive or a negative quality? Explain with an example from the text.',
    answer: 'a) Dış görünüş: medium-height, slim, curly (long). Kişilik: cheerful, outgoing, generous, forgetful.\nb) “She always shares her things.”\nc) Olumsuz bir özelliktir; Selin sık sık anahtarlarını kaybeder (“she often loses her keys”).',
    rubric: [
      ['İki dış görünüş sıfatı yazdım.', 3],
      ['Üç kişilik sıfatı yazdım.', 3],
      ['Cömertliği gösteren örneği buldum.', 2],
      ['“forgetful” için doğru yorum ve örnek yazdım.', 2],
    ],
  },
  {
    topic: 'Personal Life: Physical Appearance & Personality',
    outcome: '',
    context: 'Words: wavy · fair-skinned · well-built · confident · polite · honest · shy',
    prompt: 'Describe a person you know (a friend or a family member) in 5 sentences. Write about both their appearance and their personality, and give one example of their behaviour. Use at least four words from the list.',
    answer: 'Örnek: “My brother Can is tall and well-built. He has short, wavy hair and he is fair-skinned. He is confident and polite. He is also very honest. For example, he always tells the truth even when it is difficult.”\nGörünüş ve kişilik birlikte anlatılmalı, bir davranış örneği verilmelidir.',
    rubric: [
      ['Dış görünüşü anlattım.', 3],
      ['Kişiliği anlattım.', 3],
      ['Bir davranış örneği verdim.', 3],
      ['Listeden en az dört kelime kullandım.', 4],
      ['Dil bilgisi (is/has) doğru.', 2],
    ],
  },
  // 4 Family Life
  {
    topic: 'Family Life',
    outcome: '',
    context: 'a) She works in a pharmacy and gives people medicine.\nb) He designs buildings and houses.\nc) She defends people in court and works for a law firm.\nd) He keeps the money records of a company.\ne) She makes videos and shares them online.',
    prompt: 'Write the job for each description. Then write two sentences about the job of someone in your family (What does he/she do? Where does he/she work?).',
    answer: 'a) pharmacist b) architect c) lawyer d) accountant e) content creator\nÖrnek: “My aunt is a journalist. She works for a newspaper in Ankara.”',
    rubric: [
      ['Beş mesleği doğru yazdım.', 10],
      ['Aile bireyimin mesleğini iki cümleyle anlattım.', 5],
    ],
  },
  {
    topic: 'Family Life',
    outcome: '',
    context: 'Interview with a psychologist:\nQ: What do you do?\nA: I advise people and help them with their problems. Some clients come to my office, and I also work remotely with others.\nQ: Do you like your job?\nA: Yes! I love serving people. I want to retire in twenty years and then write a book.',
    prompt: 'Answer the questions.\na) What does the psychologist do?\nb) How does she work with some clients?\nc) What are her future plans?\nd) Would you like to have this job? Why / why not? (one sentence)',
    answer: 'a) She advises people and helps them with their problems.\nb) She works remotely (online) with some clients.\nc) She wants to retire in twenty years and write a book.\nd) Öğrencinin kendi gerekçeli cevabı (ör. “Yes, I would, because I like helping people.”).',
    rubric: [
      ['a) doğru', 2],
      ['b) doğru (remotely)', 2],
      ['c) doğru (retire + write a book)', 3],
      ['d) gerekçeli kendi cevabım', 3],
    ],
  },
  // 5 House & Neighbourhood
  {
    topic: 'Life in the House & Neighbourhood',
    outcome: '',
    context: 'House A: a small cottage in a village, with a garden and two bedrooms.\nHouse B: a spacious penthouse in the city centre, on the top floor of a block of flats.',
    prompt: 'Compare the two houses in four sentences using comparative adjectives (e.g. bigger, more modern, quieter). Then write which house you would like to live in and why.',
    answer: 'Örnek: “The penthouse is more spacious than the cottage. The cottage is quieter than the penthouse. The penthouse is more modern. The cottage has a garden, so it is better for children. I would like to live in the cottage because I love nature.”\nKarşılaştırma sıfatları doğru kurulmalı (bigger, more spacious … than).',
    rubric: [
      ['Dört karşılaştırma cümlesi yazdım.', 6],
      ['“-er than / more … than” yapısını doğru kullandım.', 5],
      ['Tercihimi gerekçesiyle yazdım.', 4],
    ],
  },
  {
    topic: 'Life in the House & Neighbourhood',
    outcome: '',
    context: 'Household chores: set the table · do the laundry · iron the clothes · tidy up the room · hoover the carpet',
    prompt: 'Write a short dialogue (4–6 lines) between two siblings who share the household chores for Saturday. Use “I will…”, “Can you…?” and at least three chores from the list.',
    answer: 'Örnek:\nA: Mum is busy on Saturday. Can you set the table?\nB: Sure. I will also tidy up our room.\nA: Great! I will do the laundry. Can you hoover the carpet?\nB: OK, I will. Who will iron the clothes?\nA: Dad will!\nDiyalog en az dört satır olmalı; rica ve söz verme kalıpları doğru kullanılmalı.',
    rubric: [
      ['Diyalog biçiminde en az dört satır yazdım.', 3],
      ['“Can you…?” ile rica ettim.', 4],
      ['“I will…” ile söz verdim / teklif ettim.', 4],
      ['En az üç ev işini doğru kullandım.', 4],
    ],
  },
  // 6 City & Country
  {
    topic: 'Life in the City & Country',
    outcome: '',
    context: 'Every year our town has a food fair. Street vendors sell local dishes at small stalls. My favourite is a spicy aubergine stew. My sister prefers seafood, and my dad loves a sweet dessert made with pumpkin. The ingredients are fresh because they come from local farms.',
    prompt: 'a) Where do the street vendors sell the food?\nb) What is the writer’s favourite dish? How does it taste?\nc) Why are the ingredients fresh?\nd) Write one sentence about a local dish from your town and describe its taste with two adjectives.',
    answer: 'a) At small stalls (at the food fair).\nb) A spicy aubergine stew.\nc) Because they come from local farms.\nd) Örnek: “Mantı is a local dish in Kayseri. It is savoury and tender.”',
    rubric: [
      ['a) doğru', 2],
      ['b) yemek ve tadı doğru', 3],
      ['c) doğru', 2],
      ['d) iki tat sıfatıyla kendi cümlem', 3],
    ],
  },
  {
    topic: 'Life in the City & Country',
    outcome: '',
    context: 'A simple recipe — Spinach with yoghurt\nIngredients: spinach, yoghurt, garlic, salt, olive oil',
    prompt: 'Write the recipe in four or five steps using imperatives and sequence words (first, then, after that, finally). Use the verbs “wash”, “chop”, “stir” and “add”.',
    answer: 'Örnek: “First, wash the spinach carefully. Then, chop it into small pieces. After that, cook it with a little olive oil and stir it. Add salt and wait until it cools. Finally, add yoghurt and garlic and serve.”\nEmir kipi (fiille başlayan cümleler) ve sıralama sözcükleri kullanılmalıdır.',
    rubric: [
      ['Dört ya da beş adım yazdım.', 3],
      ['Emir kipini doğru kullandım.', 4],
      ['Sıralama sözcüklerini kullandım.', 4],
      ['Dört fiili doğru kullandım.', 4],
    ],
  },
  // 7 World & Nature
  {
    topic: 'Life in the World & Nature',
    outcome: '',
    context: 'Sea turtles are at risk. Their population is getting smaller every year. Overfishing, marine pollution and habitat loss threaten their existence. Many volunteers protect their nests on the beaches of Türkiye and help baby turtles to reach the sea safely.',
    prompt: 'a) Write three threats to sea turtles.\nb) What do volunteers do to help them?\nc) Write two more things people can do to protect wildlife, using “We should…” or “We must…”.',
    answer: 'a) Overfishing, marine pollution, habitat loss.\nb) They protect their nests on the beaches and help baby turtles reach the sea safely.\nc) Örnek: “We should not leave rubbish on the beach. We must stop illegal hunting. We should donate to wildlife organisations.”',
    rubric: [
      ['a) üç tehdit', 4],
      ['b) gönüllülerin yaptığı', 3],
      ['c) “should/must” ile iki öneri', 3],
    ],
  },
  {
    topic: 'Life in the World & Nature',
    outcome: '',
    context: 'Animal fact file: Cheetah\nHabitat: grasslands of Africa · Speed: up to 110 km/h · Food: hunts small animals · Problem: habitat loss and illegal hunting · Population: about 7,000',
    prompt: 'Write a short paragraph (5 sentences) about the cheetah using the fact file. Include what it can do, where it lives, why it is at risk and one way to protect it.',
    answer: 'Örnek: “The cheetah lives in the grasslands of Africa. It can run up to 110 kilometres an hour. It hunts small animals. Today it is at risk because of habitat loss and illegal hunting. We should protect its habitat to help it survive.”\n“can” ile yetenek, “because of” ile neden belirtilmeli.',
    rubric: [
      ['Yaşam alanını yazdım.', 3],
      ['“can” ile yeteneğini yazdım.', 3],
      ['Neden risk altında olduğunu açıkladım.', 4],
      ['Bir koruma önerisi yazdım.', 3],
      ['Paragraf düzenli ve anlaşılır.', 2],
    ],
  },
  // 8 Universe & Future
  {
    topic: 'Life in the Universe & Future',
    outcome: '',
    context: 'Film reviews:\n“Red Planet” — a science fiction film about space exploration. The crew travels to Mars and discovers an ancient city.\n“The Last Hero” — a superhero film with martial arts. It is exciting but a bit long.\n“Inventors” — a documentary about famous inventions and discoveries.',
    prompt: 'a) Which film is about the history of inventions?\nb) What does the crew discover in “Red Planet”?\nc) What is good and bad about “The Last Hero”?\nd) Which film would you like to watch? Why? (one sentence)',
    answer: 'a) “Inventors” (a documentary).\nb) An ancient city on Mars.\nc) Good: it is exciting. Bad: it is a bit long.\nd) Öğrencinin gerekçeli cevabı (ör. “I would like to watch Red Planet because I am into space.”).',
    rubric: [
      ['a) doğru', 2],
      ['b) doğru', 2],
      ['c) iyi ve kötü yön', 3],
      ['d) gerekçeli kendi cevabım', 3],
    ],
  },
  {
    topic: 'Life in the Universe & Future',
    outcome: '',
    context: 'Topic: Life in 2075\nIdeas: virtual reality schools · time travel · artificial intelligence · trips to the Moon · futuristic cities',
    prompt: 'Write a paragraph (5–6 sentences) about your predictions for life in 2075. Use “will”, “won’t” and “might” at least once each.',
    answer: 'Örnek: “In 2075, students will learn in virtual reality schools. People will take holidays on the Moon. Cars won’t need drivers because of artificial intelligence. Cities will be futuristic and green. People might travel in time, but I am not sure.”\n“will/won’t” kesin tahmin, “might” olasılık bildirmelidir.',
    rubric: [
      ['“will” doğru kullanıldı.', 3],
      ['“won’t” doğru kullanıldı.', 3],
      ['“might” olasılık anlamında kullanıldı.', 3],
      ['Konuya uygun 5–6 cümle yazdım.', 4],
      ['Yazım ve dil bilgisi büyük ölçüde doğru.', 2],
    ],
  },
];
