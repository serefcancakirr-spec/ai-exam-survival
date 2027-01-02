# AI Exam Survival – working rules for Claude Code

A study web app for students in grades 8–12 (grade 8 added in Stage 27 for the LGS), built by a teacher and four students in an AI Club.
The teacher works only on an Android tablet and is a beginner: explain things in simple language, step by step.
Reply in the language the teacher writes in (usually Turkish).

## How we work (always)
- Work in numbered stages. Before a stage: explain the plan and wait for approval.
- Before editing: make a backup (a git branch or tag such as `backup/before-stage-09`).
- After a stage: typecheck, build, run all tests (new and previous), compare untouched pages, give a preview link and tablet testing steps.
- Never start the next stage without the teacher's approval.
- Do not redesign. Keep the design (Stage 26 "Sakin turkuaz", which replaced Stage 20A/20B), navigation, all modules and all saved student data.
- No live AI, paid APIs, API keys, authentication or database unless the teacher approves.
- Do not change unrelated modules. Never invent statistics or readiness percentages.

## The app
- Code: `artifacts/ai-exam-survival` (React 19 + TypeScript + Vite 7 + Tailwind v4, wouter routing). pnpm workspace.
- Run locally: `pnpm install`, then in `artifacts/ai-exam-survival`:
  `PORT=4180 BASE_PATH=/ pnpm run build` and `PORT=4180 BASE_PATH=/ pnpm run serve` (both variables are required).
- Typecheck: `pnpm run typecheck` in `artifacts/ai-exam-survival`.
- All tests (typecheck, build, logic tests, browser tests): `bash tests/run-tests.sh` from the repository root.
  Expected today: logic 557/557; browser stage01 59 pass + 3 known old failures, all other suites 0 failures
  (stage09-test 18/18 twice: github.io sub-folder and custom domain; stage10-test 23/23: Menti; stage11-test 19/19: Turkish content; stage13-test 26/26: focus timer and moods; stage14-test 13/13: deck names and study advice; stage15-test 31/31: grade 9, 10 and 11 MEB questions; stage17-test 15/15: About and Privacy; stage18-test 21/21: Menti chat; stage20-test 32/32: readable text (WCAG AA) and the Stage 26 "Sakin turkuaz" look; stage21-test 10/10: English levels and level decks; stage21b-test 9/9: English reading and listening; stage22-test 10/10: TYT exam mode; stage22b-test 7/7: AYT Sayısal exams; stage22b2-test 8/8: AYT Sözel, EA and full AYT; stage22b2b-test 8/8: Felsefe and Din Kültürü in Quiz Center; stage22c-test 8/8: YDT; stage22c2-test 5/5: YDT in the real booklet layout; stage22d-test 5/5: YDT word decks; stage22e-test 5/5: English grade decks; stage22f-test 5/5: Mathematics and science grade decks; stage22g-test 5/5: social sciences and literature grade decks; stage23-test 6/6 twice: install as an app, offline, new version notice; stage24-test 8/8: "Nasıl kullanılır?" guide; stage25-test 6/6: Turkish subjects in Study Planner and Exam Calendar; stage27a-test 5/5: grade 8 and LGS questions; stage27b-test 6/6: LGS practice exams; stage27c-test 6/6: grade 8 decks; stage28a-test 6/6: countdown and streak on the home page; stage28b-test 7/7: GoatCounter visitor counter; stage29a-test 7/7: wrong-answer notebook; stage29b-test 7/7: back up and restore; stage29c-test 11/11: dark mode; stage30-test 9/9: grade 12 YKS questions in Quiz Center; stage31a-test 6/6: grade 8 unit decks; stage31b1-test 6/6: grade 8 Matematik and Fen per unit in Quiz Center; stage31b2-test 7/7: grade 8 Türkçe, İnkılap and Din per unit; stage31b3-test 6/6: grade 8 English per unit; stage32-test 9/9: grade 8 unit report; stage33a-test 9/9: grade 8 written exam prep and printing; stage33b1-test 9/9: grade 9 Maarif written exam prep and the 7-question paper; stage33b2-test 8/8: grade 10 written exam prep (with Felsefe); stage33b3-test 8/8: grade 11 written exam prep (no English); stage34-test 10/10: exam schedule from a photo; stage35a-test 5/5: grade 9 English per theme; stage35b-test 7/7: dictionary; stage35c-test 6/6: focus mode; stage36a-test 4/4: tab titles, share picture, keeping saved data; stage36b-test 5/5: pages loaded when opened; stage36c-test 7/7: Quiz Center tabs; stage36d-test 7/7: "Hata bildir"; stage36e-test 5/5: real "Çalışma haftan" card; stage37-test 7/7: New Year theme; stage38-test 6/6: study reminders; stage39-test 6/6: fixes before promoting the site; stage43-test 5/5: three full TYT practice exams; stage44a-test 4/4: AYT Sayısal by topic; stage44b-test 5/5: AYT Edebiyat, Tarih and Coğrafya by topic; stage44c-test 5/5: AYT Felsefe grubu and Din Kültürü by topic; stage45-test 6/6: three full AYT practice exams; stage46a-test 6/6: grade 9 term worksheets; stage33b3-test also checks the grade 11 Test provası uses its own questions).
  Every browser test runs with `tests/browser/lazy-ready.cjs` (Stage 36B: after goto/reload/waitForURL and fixed waits it also waits until "Yükleniyor…" is gone).
  Quiz Center sections are in tabs (Stage 36C): tests tap the tab first with `openQuizTab(page, tab)` from `tests/browser/quiz-tab.cjs`
  (or open `/quiz-center#deneme`); it does nothing while the tab row is hidden.
  Every browser test except stage24 runs with `tests/browser/guide-seen.cjs` (the app reads the guide as seen, nothing is written, so it does not open over the page).
  Add new tests for each stage under `tests/model` (node:test, TypeScript) or `tests/browser` (Playwright, clock fixed to 5 Nov 2026, Europe/Istanbul).
- Pages: Home, Study Planner, Quiz Center, Smart Flashcards, Exam Calendar (month view + preparation steps), AI Study Coach (rule-based, no live AI), Progress Tracker, About and Privacy (`/about`, Stage 17), Dictionary (`/dictionary`, Stage 35B).

## Design helper skill (installed at the teacher's request, 19 Nov 2026)
- `.claude/skills/ui-ux-pro-max/`: the "UI UX Pro Max" skill (github.com/nextlevelbuilder/ui-ux-pro-max-skill, MIT; see its SOURCE.md).
  Local design data and a search script only (no network, installs nothing). Its advice never overrides these rules: keep the
  Stage 26 design and pass the stage20 contrast test; any visual change still needs a plan, samples and the teacher's approval.

## Saved data (localStorage) – never rename, never change the shape
- `ai-exam-survival:study-planner:v1`
- `ai-exam-survival:quiz-center:v1` (up to 30 attempts, newest first)
- `ai-exam-survival:flashcards:v1`
- `ai-exam-survival:exam-calendar:v1`
- `ai-exam-survival:exam-prep:v1`
- `ai-exam-survival:study-coach:v1`
- `ai-exam-survival:language:v1` (`tr` or `en`; written only when the student taps TR/EN)
- `ai-exam-survival:exam-mode:v1` (Stage 22A, teacher approved: YKS exam mode – `{version: 1, results: last 20 exam results,
  current: the exam in progress or null}`; written only after an exam starts or finishes, never by a visit)
- `ai-exam-survival:focus:v1` (Stage 13, teacher approved: focus timer settings only – workMinutes 15/25/45, sound, volume 0–100, chime; written only when a setting changes)
- `ai-exam-survival:guide:v1` (Stage 24, teacher approved: `{version: 1, seen: true}`, written only when the "Nasıl kullanılır?" guide is closed)
- `ai-exam-survival:mistakes:v1` (Stage 29A, teacher approved (1A): `{version: 1, solved: {"quiz:<id>" | "exam:<id>": ISO date}}` = questions later
  solved correctly in the wrong-answer notebook; written only when a notebook round ends with at least one right answer)
- `ai-exam-survival:theme:v1` (Stage 29C, teacher approved (1A): plain text `light` or `dark`; written only when the student taps the
  moon/sun button; a setting like the language: not counted as student data by the guide or "nothing to back up")
- `ai-exam-survival:season:v1` (Stage 37, teacher approved (2A): plain text `off` / `on`; written only on a ❄ tap; a setting like the theme)
- `ai-exam-survival:reminders:v1` (Stage 38, teacher approved (1A): `{version: 1, on, hour: 18|19|20|21, hiddenDay: date | null}`; written only on a tap
  in the reminder box or "Bugün gizle"; a setting like the theme. While on, the summary for the service worker is kept in Cache Storage
  `ai-exam-survival-reminders-v1`, removed when reminders are turned off)
Each tool checks its saved data and never overwrites data it cannot read.
Progress Tracker is completely read-only: it reads the other tools' data and never writes.

## Turkish / English (Stage 8A + 8B)
- Turkish is the default; TR/EN switch in the header; choice remembered after refresh.
- `src/i18n/i18n.tsx`: `useI18n()` gives `t(key)`, `tn()`, `tx(englishTemplate, vars)`, `phrase(englishSentence)`, `subject(name)`, `locale`.
- Home, header, Study Planner, Quiz Center: keyed texts in `translations-en.ts` / `translations-tr.ts`.
- Flashcards, Exam Calendar, Study Coach, Progress Tracker: English sentence as key in `phrases-tr.ts` (`{placeholder}` templates).
- Only display text is translated. Saved values, IDs, routes and storage keys stay in English.
- Keep in English: the English subject's quiz questions and the two English vocabulary starter decks (they teach English).
- Stage 11: all other quiz questions/options/explanations, quiz topic names and starter decks are shown in Turkish
  (`src/i18n/quiz-questions-tr.ts` in the same order as `QUESTION_SEEDS`, `src/i18n/flashcards-starter-tr.ts`,
  helpers in `src/i18n/content.ts`). Display only: saved quiz results, topics and cards stay English.
  A starter deck/card text is shown in Turkish only while it still equals the original English text (student edits win).
- Never translate text a student typed. New example data is created in the language in use.
- English mode must look exactly as before when adding translations.

## Website (Stage 9)
- `.github/workflows/deploy-pages.yml` deploys `dist/public` on every push to `main` (or Actions → Run workflow).
  Stage 12: BASE_PATH comes from `actions/configure-pages` (`base_path`): `/` with the custom domain
  aiexamsurvival.com.tr, `/ai-exam-survival/` without it. After changing the custom domain, run the workflow again.
- `404.html` is a copy of `index.html` (made in the workflow) so refreshing a sub-page works on GitHub Pages.
- Address: https://aiexamsurvival.com.tr/ (domain bought at METUnic; DNS: 4 GitHub A records + www CNAME).
  Old address https://serefcancakirr-spec.github.io/ai-exam-survival/ redirects there once the custom domain is set.
  Saved data is per address: students had not used the site before the move (teacher confirmed).
- Use `%BASE_URL%` in `index.html` and wouter `Link` in the app; never hard-code a leading `/` for files.

## Menti, the mascot (Stage 10)
- A friendly blue cow drawn as SVG in `src/components/menti.tsx` (based on the teacher's picture).
  `<Menti pose size message bubble testId />` = Menti + speech bubble; `<MentiArt pose faceOnly />` = drawing only.
  Poses: wave, think, cheer, encourage, surprised, point, clap. Animations: `menti-*` classes in `index.css`, off with reduced motion.
- Where: home hero (wave), AI Study Coach (think; face icon on narrow screens), Quiz results (cheer at 70% or more,
  otherwise encourage), Flashcards round finished (clap), empty Study Planner / Exam Calendar / Progress Tracker (point/wave),
  page not found (surprised + home button). Texts: `menti.*` keys in translations-en.ts / translations-tr.ts.
- Tab icon `public/favicon.svg` is Menti's face; rebuild it with `bash scripts/menti/make-favicon.sh`.
- Menti is decoration only: it never reads or writes saved data. Exception (Stage 18, teacher approved): the chat reads
  saved data to give personal advice; it still never writes.

## Focus timer and moods (Stage 13)
- `src/pages/focus-timer.tsx` (card on the Study Planner page, under the three tiles), logic in `src/pages/focus-model.ts`.
  Pomodoro: study 15/25/45 min, 5-min break (starts by itself), 15-min long break after 4 blocks; a finished break waits.
  Time comes from the clock (endsAt), so it stays right in background tabs. Nothing about studying is saved.
- `src/components/focus-sounds.ts`: rain / soft hum / waves and a two-note bell made with Web Audio (no audio files);
  created only after a tap, never autoplay, stopped when leaving the page.
- New Menti poses: sleepy, calm, focused, proud, comfort. Rules in `src/components/menti-moods.ts`:
  home greeting by hour (05–11 morning, 12–17 day, 18–22 evening, 23–04 night = sleepy); quiz 70%+ cheer, 40–69% encourage,
  below 40% comfort; proud on the Study Planner when every study session of the week is ticked.

## Flashcards: deck names and study advice (Stage 14)
- `src/pages/flashcards-guide.ts`: no two decks with the same name (any grade/subject; letter case, Turkish İ/ı and extra
  spaces ignored; unchanged starter decks count with their Turkish and English names). An edited deck may keep its own name;
  duplicates saved before Stage 14 are kept untouched.
- Menti study advice under the mode tabs (from real progress): all new → Learn, cards marked "Review again" → Review,
  all mastered or mostly known → Practice, 3+ "Review again" in one round (not in Review) → reassurance. Writes nothing.

## Current look: "Sakin turkuaz" (Stage 26, teacher's choice B of three variants made with the UI UX Pro Max skill)
- Replaces the Stage 20A/20B look below (kept as history). Styling only: every page's text, structure and logic is unchanged.
- Colours: teal main colour (#0D9488 family; page-header margin line #2a7f7a), orange call-to-action buttons and small labels,
  page background light teal-white #f5faf9, tool headers #f4f9f8, white cards with soft grey-green borders (#dee8e5), deep teal blocks
  (home hero #1d4748, dark summary/CTA blocks), fresh green for "good / done", slate text. Menti keeps its own blue (`menti.tsx` untouched).
- Font: Plus Jakarta Sans for headings and text (Google Fonts import in `index.css`; `body` word-spacing .05em); headings weight 700.
- Rounder corners (buttons 10px, small boxes 12px, cards 16px) and soft, light teal-tinted shadows (alpha ≤ .25). No capital letter-spaced
  labels, no decorative circles, no highlighter line under section titles. App icons and `theme-color` use the deep teal #1d4748.
- `tests/browser/stage20-test.cjs` checks contrast on every page plus these rules (font, soft shadows only, teal header line, background).
- Made by re-colouring by hue and role (keeping each colour's brightness so contrast stays the same); preview branches were local only.

## Calm design "Sisli Mavi ve Kum" (Stage 20A, teacher's choice B) — replaced by Stage 26
- Only colours, fonts and decoration changed; every page's text and structure is the same as before (checked page by page).
- Colours: misty blue main colour, warm clay accents (home call-to-action buttons, labels on the deep blue header blocks),
  sage green for "good / done / mastered / strong / ok", soft orange for "needs work", warm cream background. The deep blue
  blocks stay (home hero, page headers). Menti keeps its own blue and its drawing (`menti.tsx` untouched).
- Fonts: headings Lora (`--app-font-serif`, `.font-display`), text Source Sans 3 (`--app-font-sans`); Google Fonts import in `index.css`.
  Big titles: letter spacing -.015em (no tight negative tracking).
- Calm details: no grid pattern (`.hero-grid` kept but empty), home preview cards do not float (`float-card` classes kept, no animation).
- Readable text: every visible text meets WCAG AA contrast (4.5:1, large text 3:1); `tests/browser/stage20-test.cjs` checks all
  pages on tablet and phone, empty pages, a quiz and the Menti chat. New colours must keep this test green.
- Weekly chart series: planner blue, quiz sage, flashcards clay, exam prep sand.

## "Okul Defteri" touches (Stage 20B, teacher's choice B: "less AI-looking, more natural") — replaced by Stage 26
- Labels in normal case (no small CAPITAL letter-spaced labels), no decorative circles/blobs, no soft floating shadows
  (thin selection rings stay; Menti, its speech bubble and the chat button keep their own look), smaller corners
  (cards 10px, small boxes 8px, buttons 6px), white boxes are warm paper `#fffdf8` with pencil-grey borders `#ddd5c6`,
  page background `#f7f3ea`, "how it works" band `#efe9dc`.
- Tool page headers: light paper `#fbf8f1` with a 6px blue left margin line `#5376a0` (the home hero and the dark
  summary/CTA blocks stay deep blue). Section titles (`h2.font-display`) get a soft highlighter line in `index.css`
  (`.no-mark` turns it off, used on dark blocks).
- Home tool cards have no 01–06 numbers. Home texts simplified by the teacher's wish (plain, teacher's voice, TR and EN):
  e.g. "Sınavlara adım adım hazırlan.", "Altı çalışma aracı.", "Hemen bir araç seç."
- `tests/browser/stage20-test.cjs` also checks these touches; new code must keep it green.

## Grade 9, 10 and 11 MEB questions (Stages 15, 16, 19)
- `src/pages/quiz-bank-meb9.ts`: grade 9 questions written for the MEB Türkiye Yüzyılı Maarif Modeli programs
  (Stage 15A: Mathematics 20, Physics 21, Chemistry 24, Biology 23; Stage 15B: History 22, Geography 22, Literature 20).
  Each has its learning outcome code (MAT/FİZ/KİM/BİY/TAR/COĞ.9.x.y; Türk Dili ve Edebiyatı uses the program's skill codes
  TDE2.x reading / TDE4.3 writing rules, 5 questions per theme, original texts written for the app); the topic is the MEB theme. In the source the first option is the correct one; the bank moves it to A–D.
- Stage 16: `src/pages/quiz-bank-meb10.ts`, grade 10 Mathematics 25, Physics 25, Chemistry 24, Biology 26 (16A) and History 24,
  Geography 23, Literature 20 (16B; 5 per theme: Sözün Ezgisi, Kelimelerin Ritmi, Dünden Bugüne, Nesillerin Mirası) (every outcome covered;
  official list `tests/data/meb10-outcomes.json`). `src/pages/quiz-bank-meb.ts` joins the grades: `MEB_SEEDS[grade][subject]`,
  `mebOutcome(question)` (by grade + subject + question text) and `usesMeb(grade, subject)`.
- Stage 19A: `src/pages/quiz-bank-meb11.ts`, grade 11 Mathematics 30, Physics 38, Chemistry 32, Biology 26 (every outcome covered;
  official list `tests/data/meb11-outcomes.json`: MAT 15, FİZ 33, KİM 25, BİY 22 outcomes; the Biology plan's typo "HOME0STAZİ"
  is written HOMEOSTAZİ, Chemistry's code-less "11.3.3." is KİM.11.3.3). Stage 19B: History 25 (TAR 11 outcomes),
  Geography 23 (COĞ 19 outcomes, from the 4-hour plan, which includes all of the 2-hour plan), Literature 20 (5 per theme:
  Bir Diyeceğim Var!, Kültür Yolculuğu, Yaşamın İzinde, Hayatın Aynası; TDE2.x reading and TDE4.3 writing rules).
- Ids `<grade>-<subject>-meb-<n>`. English (grades 9–11) keeps the shared samples; grade 12 uses the YKS questions (Stage 30). The note says the grade (`quiz.mebNote` has `{grade}`).
- Turkish in both languages. Quiz shows a note (`quiz.mebNote`; the "öğretmen kontrolü sürüyor" sentence was removed in Stage 21A
  at the teacher's request after their check: corrections are still welcome) and "Öğrenme çıktısı: CODE"
  under each question and in the review (found by question text, so nothing new is saved). Never write "MEB onaylı".
- Official outcome list for the tests: `tests/data/meb9-outcomes.json` (from the 2026-2027 Anadolu Lisesi frame plans on
  tymm.meb.gov.tr). Questions follow the MEB "Bağlam Temelli Çoktan Seçmeli Soru Yazım Kılavuzu" (context, misconception
  distractors, no "hepsi/hiçbiri").
- Network: the personal cloud environment "ai-exam-survival" allows tymm.meb.gov.tr (use curl; WebFetch cannot reach it).

## English A1–C1 (Stage 21A)
- `src/pages/quiz-bank-english.ts`: 250 original questions, 25 grammar + 25 vocabulary per CEFR level (A1, A2, B1, B2, C1),
  for every grade. Prompt and options in English, explanation in Turkish (both app languages). First source option is the
  correct one; difficulty by position in the level (1–8 easy, 9–17 medium, 18–25 hard). Topics `"<level> · Grammar"` /
  `"<level> · Vocabulary"` (Turkish names in `TOPICS_TR`). Ids `<grade>-english-<level>-<n>`, added after the 20 older
  English samples (their ids are unchanged; they are the level "Genel (ileri)" / `general`).
- Quiz Center: when English is chosen, a level picker (`button-quiz-level-a1` … `-c1`, `-general`) filters topics and questions.
  Suggested level per grade (also on grade/subject change): 9 A2, 10 B1, 11 B1, 12 B2. The level is not saved; a whole-level
  quiz is saved with the level as its topic (e.g. "B1"), one topic as that topic. Under each question and in the review:
  "Seviye B1 · focus" (`quiz-english-focus`, found by question text like the MEB outcome).
- Smart Flashcards: "Seviyelere göre İngilizce kelime desteleri" (`button-add-level-deck-a1` …): 30 words per level in
  `src/pages/flashcards-english-levels.ts` (front "word — “example”", answer Turkish meaning). A deck is added only on tap,
  as an ordinary deck (id `english-level-<level>`, not a starter deck), named in the language in use, under the grade in the
  filter or A1/A2 → 9, B1 → 10, B2 → 11, C1 → 12. Its button shows ✓ while the deck exists.
- The teacher (an English teacher) reviewed all 250 questions and the decks and approved them, so the level note no longer
  says "öğretmen kontrolü sürüyor". Never write "MEB onaylı".

## English reading and listening (Stage 21B)
- `src/pages/english-passages.ts`: per level 3 reading texts (4 questions each) and 3 listening texts (3 questions each),
  105 questions, original texts; questions in English, explanations in Turkish. Topics `"<level> · Reading"` /
  `"<level> · Listening"` (Turkish "Okuma" / "Dinleme"). Ids `<grade>-english-<passage id>-<n>` (e.g. `10-english-b1-listen-2-3`):
  the text is found from the saved question id (`passageOfQuestion`), so the saved data shape is unchanged. All questions of
  a text share its difficulty (1st easy, 2nd medium, 3rd hard) so they stay together in a quiz.
- `src/pages/english-passage-view.tsx` (`PassageBlock`): reading text above the question; listening = `<audio>` player with
  "Normal hız / Yavaş" (0.8×); while answering, the listening text is hidden; the review shows the recording and
  "Dinleme metnini göster" (with speaker names).
- Recordings (teacher approved, after the browser's own voices sounded unnatural): `public/audio/en/<passage id>.mp3`
  (15 files, about 2.3 MB), made once offline with the free open-source Kokoro voice model; no live AI, no paid service,
  nothing is sent anywhere. Each speaker has an age, a gender and a matching voice (`V` in `english-passages.ts`; no child
  voices exist, so no young children speak). Speed by level (`LISTENING_SPEED`: A1 0.85 … C1 1.05).
  Re-record after changing a listening text: `scripts/english-audio/README.md`. `stage21b-model` checks every file exists.

## YKS exam mode: TYT (Stage 22A)
- `src/pages/tyt-bank.ts`: 120 original TYT questions in the real distribution (Türkçe 40; Tarih, Coğrafya, Felsefe,
  Din Kültürü 5 each; Temel Matematik 40; Fizik 7, Kimya 7, Biyoloji 6), five options A–E, Turkish in both languages.
  First source option = correct; number answers (and I–V) are shown in increasing order like ÖSYM, others rotated.
  Ids `tyt-<subject>-<n>`. Never write "ÖSYM onaylı" / "MEB onaylı": they are original questions in the ÖSYM style.
  Explanations never name an option by its letter (options move; the teacher found a mismatch): quote the option instead.
  `stage22b-model` checks this for every exam question.
- `src/pages/exam-mode-model.ts` (pure, tested): mini exam 30 questions / 41 min (Türkçe 10, Sosyal 5, Matematik 10, Fen 5,
  same proportions and time per question as the real 120 / 165 min), full exam 120 / 165 min; real TYT order; each new
  mini continues where the last one stopped (`round`). Time from `endsAt` (keeps running if the page closes; an exam whose
  time ran out while closed is finished as timed out on the next visit). Net = correct − wrong ÷ 4, per test and total;
  no scores, rankings or university estimates.
- `src/pages/exam-mode.tsx` (`ExamMode`, in Quiz Center under the quiz card; label "12. sınıf · YKS", open to everyone):
  start screen + saved results, exam screen (timer, test tabs, number grid, five options, "İşareti kaldır", finish with
  confirmation and the number of blanks), result table + explained review (all / wrong / blank). While an exam or its
  result is open, the normal quiz card and history are hidden.
- Stage 22B-1 (AYT Sayısal): `src/pages/ayt-bank.ts`, 80 questions: Matematik 40, Fizik 14, Kimya 13, Biyoloji 13 (real AYT
  distribution), same format (`buildQuestions` in tyt-bank.ts; ids `ayt-<subject>-<n>`, subject keys `aytmatematik` …).
  `src/pages/exam-bank.ts` joins TYT and AYT (`EXAM_BY_ID`). New kinds: `ayt-say-mini` (Matematik 20 + Fen 20, 45 min;
  Fen 7/7/6 with the 6 taking turns), `ayt-mat` and `ayt-fen` (40 questions, 45 min each; real AYT gives 180 min for
  160 questions). Start screen groups: TYT and AYT · Sayısal; title "Deneme sınavı · YKS". Answers spread over A–E.
- Stage 22B-2a (AYT Sözel): `src/pages/ayt-sozel-bank.ts`, 80 questions: Edebiyat–Sosyal Bilimler-1 (Edebiyat 24, Tarih-1 10,
  Coğrafya-1 6; section `ayttde`) and Sosyal Bilimler-2 (Tarih-2 11, Coğrafya-2 11, Felsefe/Mantık/Psikoloji/Sosyoloji 3 each,
  Din 6; section `aytsos2`). New kinds: `ayt-soz-mini` (20 + 20, 45 min, every subject present, turns by `round`),
  `ayt-ea-mini` (Edebiyat–Sosyal-1 20 + Matematik 20), `ayt-tde`, `ayt-sos2` (40 / 45 each) and `ayt-full` (all 160 in the
  booklet order Edebiyat–Sosyal-1, Sosyal-2, Matematik, Fen; 180 min; unanswered tests count as blank).
  Start screen groups: TYT, AYT · Sayısal, AYT · Sözel ve Eşit Ağırlık, AYT · Tam deneme.
- Stage 22C (YDT, English; teacher asked for more than one exam and chose 240 questions): `src/pages/ydt-set1.ts` … `ydt-set3.ts`,
  three full sets of 80 original questions in the booklet order (Kelime 6, Dil bilgisi 10, Cloze 2×5, Cümle tamamlama 10,
  Çeviri 3 İng→Tr + 3 Tr→İng, Okuma 5×4, Diyalog 5, Anlamca en yakın 4, Paragraf tamamlama 4, Anlam bütünlüğünü bozan 5;
  these counts were written from memory of recent booklets, the teacher may correct them). Helpers and plan in `ydt-common.ts`
  (`YDT_TOPIC`, `YDT_PLAN`), bank in `ydt-bank.ts` (ids `ydt-<set>-<n>`, subject/section `ydt`). Questions in English
  (instructions Turkish), explanations Turkish; texts in `passage` (dialogues with line breaks). Kinds `ydt-mini` (half of a set,
  40 / 90 min; a text never split) and `ydt-full` (80 / 180 min): full exams take sets 1→2→3, minis the six halves in turn.
  Start screen group "YDT · İngilizce" (`exam-group-ydt`, note `exam-ydt-note`).
- Stage 22C-2 (teacher approved): the 22C counts were wrong. The real layout, the same in all ÖSYM YDT English booklets
  2018–2026 (dokuman.osym.gov.tr, read in Stage 22D research): 1–8 Kelime, 9–15 Dil bilgisi, 16–20 Cloze (1 text),
  21–28 Cümle tamamlama, 29–43 Okuma (5 texts × 3), 44–48 Diyalog, 49–53 Anlamca en yakın, 54–58 Durumda söylenecek söz
  (situation in English ending with "----"), 59–63 Paragraf tamamlama, 64–69 Çeviri İng→Tr, 70–75 Tr→İng, 76–80 Anlam bütünlüğü.
  `ydt-extra.ts`: 15 new questions per set (`YDT_EXTRA`, ids `ydt-<set>-81…95`) and 15 retired per set (`YDT_RETIRED`:
  3 grammar, 2 sentence, the second cloze text, the 4th question of each reading text). Retired questions stay in
  `YDT_ALL_QUESTIONS` / `EXAM_BY_ID` so exams saved before can be reviewed; old ids keep their question and option order.
  `ydt-bank.ts` builds the sets in the booklet order from `YDT_TOPIC` order. Minis: first half has the cloze text and
  2 reading texts, second half 3 reading texts (no cloze). Never copy ÖSYM questions (their booklets forbid it).
- Next: grade word decks for MEB English themes (approved as a later stage, plan first), then Stage 23 PWA. Separate approvals.

## YDT word decks (Stage 22D)
- `src/pages/flashcards-ydt-words.ts`: 10 decks × 30 words (`YDT_DECK_KEYS`: verbs1, verbs2, adjectives, nouns, adverbs,
  phrasal, prepositions, connectors, science, society), chosen by counting the words (all forms) of the nine ÖSYM YDT English
  booklets 2018–2026 and checked against the Academic Word List (Victoria University of Wellington). Each word:
  `[word, Turkish, original example, years (of 9 booklets), synonym, tested]` where `tested` = years it was an option of a
  vocabulary (1–8) or grammar (9–15) question. These are real counts: never edit them by hand; recount from the booklets
  (scripts were one-off in the session scratchpad; the booklets are not stored in the repo, ÖSYM forbids copying).
- Smart Flashcards box "YDT kelime desteleri" (`ydt-word-decks`, buttons `button-add-ydt-deck-<key>`) under the level decks:
  a deck is added only on tap, like the level decks (id `ydt-words-<key>`, grade 12 or the grade in the filter, subject English,
  name "YDT – …" in the language in use). Card front "word — “example”", answer Turkish meaning, explanation = synonym +
  booklet count + option years (`ydtWordNote`, TR/EN, Turkish number endings 9’unda, 6’sında …).

## Grade decks: English (Stage 22E)
- `src/pages/flashcards-grade-english.ts`: one deck of 25 words per theme of the MEB "İngilizce Dersi (9-12) Öğretim Programı"
  (grade 9: 8, 10: 8, 11: 8, 12: 6 themes = 30 decks, 750 cards). Every word is from the theme's official "Target Vocabulary";
  the official lists are kept in `tests/data/meb-english-target-vocabulary.json` and `stage22e-model` checks each word against them.
  Country/language names and easy revision words were left out. Turkish meanings and example sentences are written for the app.
- Smart Flashcards box "Sınıfıma göre desteler" (`grade-decks`, above the level decks): grade buttons `button-grade-decks-<grade>`
  (not saved; follows the grade filter when one is chosen), then the grade's English themes `button-add-grade-deck-english-<grade>-<theme>`.
  Added only on tap like the level decks: id `english-grade-<grade>-t<theme>`, grade = the theme's grade, subject English,
  name "9. sınıf İngilizce – Okul Hayatı" / "English 9 – School Life", topic "MEB · <theme>", explanation names the grade and theme.
  The other subjects join this box in 22F (Mat/Fiz/Kim/Biy) and 22G (Tar/Coğ/Edb/Fel/Din). Never write "MEB onaylı".

## Grade decks: Mathematics, Physics, Chemistry, Biology (Stage 22F)
- `src/pages/flashcards-grade-science.ts`: one deck of 25 concepts per subject and grade (16 decks, 400 cards), from the units'
  "Anahtar Kavramlar" in the MEB Maarif programs (Fizik calls them "ünite", the others "tema"). Only Biology 10, 11, 12 have fewer than
  25 key concepts: they are filled from the unit's "İçerik Çerçevesi" (5, 9, 12 cards, `fromContent`, note "programın içeriğinden").
  Front = concept, answer = short Turkish definition written for the app (subject teachers' check welcome), explanation names
  program, grade and unit. Official lists in `tests/data/meb-science-key-concepts.json` (Matematik program text starts at grade 9;
  the part before it is not a grade); `stage22f-model` checks every concept against them.
- Same "Sınıfıma göre desteler" box, row "Matematik ve fen: anahtar kavramlar": buttons `button-add-grade-deck-<subject>-<grade>`
  (subject lower case: mathematics, physics, chemistry, biology). Id `<subject>-grade-<grade>`, grade = that grade, subject as saved
  everywhere, name "10. sınıf Fizik – anahtar kavramlar" / "Physics 10 – key concepts", topic "MEB · Anahtar kavramlar" / "MEB · Key concepts".

## Grade decks: History, Geography, Literature, Philosophy, Religion (Stage 22G)
- `src/pages/flashcards-grade-social.ts`: one deck of 25 key concepts per subject and grade (18 decks, 450 cards; Felsefe only in
  grades 10–11, `socialSubjectsOf(grade)`), all from the units' "Anahtar Kavramlar" (every grade has 25 or more, so no content fill).
  Grade 12 History = T.C. İnkılap Tarihi ve Atatürkçülük program (`program` on each deck; the note names it). Türk Dili ve Edebiyatı
  themes are found by the "N. SINIF TEMALARI" headings (its outcomes have no grade code; the hazırlık themes are left out).
  Official lists in `tests/data/meb-social-key-concepts.json`; `stage22g-model` checks every concept and unit title.
- Same box, row "Sosyal bilimler ve edebiyat: anahtar kavramlar": buttons `button-add-grade-deck-<subject>-<grade>` (history, geography,
  literature, philosophy, religion). Id `<subject>-grade-<grade>`, name "9. sınıf Tarih – anahtar kavramlar" / "History 9 – key concepts".
  The box's second line now covers all non-English subjects. Definitions: subject teachers' check welcome (Din Kültürü especially).

## Install as an app (PWA, Stage 23)
- `public/manifest.webmanifest` (name "AI Exam Survival", short name "Exam Survival", standalone, theme `#2f4255`, background `#f7f3ea`,
  relative addresses so it works at `/` and `/ai-exam-survival/`). Icons in `public/icons/` (teacher's choice A: Menti's face on the
  deep blue of the home hero; maskable versions with a smaller face): rebuild with `node scripts/menti/make-app-icons.cjs`.
- Service worker: source `pwa/service-worker.js`; `pwa/vite-plugin.ts` (in vite.config.ts) writes `sw.js` into the build with every
  built file + public file (not `audio/`, not robots.txt) and a VERSION hash of all of them. Pages = the saved `index.html` (sub-pages
  open offline), listening recordings are saved when first played (Range requests are cut from the saved file), Google Fonts are kept
  too. Caches start with `ai-exam-survival-`; only old ones of these are removed. It never touches localStorage. An update waits until
  the student taps "Yenile" in the notice "Yeni sürüm hazır. Kayıtların yerinde kalır." (`UpdateNotice`, bottom left, every page).
- `src/pwa/pwa.ts` registers sw.js only in the built site; `src/pwa/pwa-state.ts` (pure, tested); `src/pwa/pwa-ui.tsx`: install button
  under "Sıradaki adımını bul" on the home hero (`button-install-app`) and on About (`about-install` panel, `button-install-app-about`,
  with Android and iPad/iPhone steps). Shown only when the browser offers installing (`beforeinstallprompt`) and not inside the app.
- Privacy: `about.privacy6` says the site's files, fonts and played recordings are kept in the browser cache. No new storage key.

## "Nasıl kullanılır?" guide (Stage 24, teacher's choice B: opens by itself once)
- `src/guide/guide-model.ts` (pure, tested): 7 steps `GUIDE_STEPS` (welcome, planner, quiz, cards, calendar, coach, progress; a different
  Menti pose each, tool link "Bu araca git" except welcome), texts `GUIDE_TEXTS` tr/en, `shouldAutoOpen` (only on `/`, only when no
  saved-data key exists except the language choice, and the guide key is absent), `markGuideSeen` (never overwrites an unreadable value).
- `src/guide/usage-guide.tsx`: `UsageGuide` (mounted once in App.tsx inside the router; centred window on tablets, bottom sheet on phones;
  Atla / ✕ / Escape / tap outside / Bitir / "Bu araca git" close it and save the key) and `GuideButton` ("Nasıl kullanılır?"):
  home hero under "Sıradaki adımını bul" (`button-open-guide`, next to the install button) and About under Menti (`button-open-guide-about`).
  `openGuide()` can be called from anywhere: Menti chat "app help" answer's first link "Rehberi başlat" (`ChatLink.action: 'guide'`).

## Turkish high school subjects in Study Planner and Exam Calendar (Stage 25)
- The first lists were American (Algebra I/II, Geometry, English Language Arts, Spanish, World History). Now both offer the same 13
  subjects (`PLANNER_SUBJECT_OPTIONS` = `EXAM_SUBJECT_CHOICES`): Mathematics, Physics, Chemistry, Biology, Literature, History,
  Revolution History (T.C. İnkılap Tarihi ve Atatürkçülük), Geography, Philosophy, Religion, English, Health (Sağlık Bilgisi ve Trafik
  Kültürü), Other — the same saved names as Quiz Center; display names are `subject.*` keys (teacher asked for İnkılap Tarihi and Sağlık Bilgisi).
- Old names stay readable and keep their name: `LEGACY_EXAM_SUBJECTS` are part of `EXAM_SUBJECTS` (the calendar's read check), an exam
  with an old subject keeps it in the edit form, planner subjects are plain strings. Old Progress Tracker rows stay (shown only with data).
- Progress Tracker: each Quiz Center row now also has `plannerName` (planner sessions and calendar exams join the same row);
  new rows `revolution-history` (History group) and `health`. Study Coach `CALENDAR_SUBJECT_MAP` knows the new names.
  Planner example = Biology + Mathematics; calendar examples = Biology, Mathematics, History.

## Grade 8 and LGS questions (Stage 27A; 27B LGS exam mode and 27C grade 8 decks below)
- Grade '8' is the first grade in every tool (`QUIZ_GRADES` = `FLASHCARD_GRADES`, `EXAM_GRADES`, `COACH_GRADES`, planner grades;
  `SUGGESTED_LEVEL['8']` = A2, `GRADE_TIPS['8']`). Texts say "8–12" (home, quiz note, flashcards intro, error messages); `about.content1` names grade 8.
  Stage 27C added grade 8 to the "Sınıfıma göre desteler" box (see below).
- `src/pages/quiz-bank-lgs8.ts`: 90 original LGS-style questions (Türkçe 20, Matematik 20, Fen Bilimleri 20, T.C. İnkılap Tarihi 10,
  Din Kültürü 10, İngilizce 10), 4 options, topics = grade 8 LGS units (this year's grade 8 still follows the earlier programs).
  First source option = correct; ids `8-<subject>-lgs-<n>`; explanations never name a letter; English topic `A2 · LGS` (shows under A2).
  Grade 8 has no shared high-school samples (`seedsFor`); English grade 8 also gets the A1–C1 level questions and texts.
  Quiz note `quiz.lgsNote` (`quiz-lgs-note`); prompts keep line breaks (`whitespace-pre-line`, used for dialogues). Never "MEB onaylı".
- New quiz subjects appended at the END of `QUIZ_SUBJECTS`: `Turkish` (Türkçe), `Science` (Fen Bilimleri), `Revolution History`
  (only grade 8 has questions for them). Planner and calendar lists also offer Türkçe and Fen Bilimleri (15 subjects);
  Progress Tracker rows `turkish`, `science`, and `revolution-history` now also read Quiz Center.

## LGS practice exams (Stage 27B; teacher chose A = 90 new questions + the Quiz Center 90)
- `src/pages/lgs-set1.ts`: 90 new original LGS-style questions for the exam mode only (Türkçe 20, İnkılap 10, Din 10, İngilizce 10,
  Matematik 20, Fen 20; 4 options, first = correct, context in `passage`). They must not repeat a Quiz Center grade 8 question
  (`stage27b-model` checks the prompts; a first draft had too many look-alikes, replaced before the PR).
- `src/pages/lgs-bank.ts`: two sets in the booklet order (Sözel: Türkçe, İnkılap, Din, İngilizce; Sayısal: Matematik, Fen):
  set 1 = lgs-set1, set 2 = `LGS8_SEEDS` from Quiz Center. Ids `lgs-<set>-<subject>-<n>`; numbers sorted, other answers rotated over A–D.
  Subjects `lgsturkce … lgsfen` (in `LGS_SUBJECTS`, tyt-bank.ts); each subject is its own test/section (result row per subject).
- Kinds `lgs-soz` (50 / 75 min), `lgs-say` (40 / 80), `lgs-soz-mini` (25 / 38), `lgs-say-mini` (20 / 40): full sections take the sets in
  turn, minis the halves (`lgsIds`). Net = correct − wrong ÷ 3 for LGS kinds (`wrongPerCorrect`), YKS stays ÷ 4. Results saved in the same
  `exam-mode:v1` key and shape. Start screen group "8. sınıf · LGS" (`exam-group-lgs`, note `exam-lgs-note`, last group); title
  "Deneme sınavı · YKS ve LGS"; result note `exam.lgsNetNote`. No score, percentile or high school estimate. Never "MEB onaylı".

## Grade 8 decks (Stage 27C; teacher chose A and 40 cards per deck)
- `src/pages/flashcards-grade8.ts`: 15 decks × 40 cards (600). Grade 8 and LGS 2027 still follow the earlier MEB programs (Fen, Matematik,
  İnkılap, Din Kültürü, İngilizce 2018; Türkçe 2019; mufredat.meb.gov.tr), not Maarif.
  English: one deck per unit (10: Friendship … Natural Forces, Turkish names Arkadaşlık … Doğa Olayları); the unit's official vocabulary
  first (13–24 words), then words and phrases from the unit's "Functions & Useful Language" examples and outcomes (`fromUnit`, back says
  "ünitenin dil örneklerinden"). Card front "word — “example”", answer Turkish meaning.
  Subjects (Türkçe, Matematik, Fen Bilimleri, İnkılap Tarihi, Din Kültürü): front = concept, answer = short definition written for the app
  (subject teachers' check welcome), from the program's concept lists; where there is no list or too few (Türkçe none, İnkılap 8, Din 26,
  Matematik 39 + "çizgi grafiği") the rest come from the grade 8 outcomes (`fromContent`, "kazanımlardan").
- Official lists and grade 8 program texts in `tests/data/meb8-2018-lists.json`; `stage27c-model` checks every word and concept against them.
- Smart Flashcards box: grade button `button-grade-decks-8` first (`BOX_GRADES`; follows the filter), then English units
  `button-add-grade8-english-<n>` and subjects `button-add-grade8-<turkish|mathematics|science|revolution-history|religion>` (Stage 31A replaced
  these five subject buttons with unit decks, see below; saved subject decks stay).
  Added only on tap; ids `english-grade-8-u<n>`, `<subject>-grade-8`; grade 8; names "8. sınıf İngilizce – Arkadaşlık",
  "8. sınıf Fen Bilimleri – anahtar kavramlar" / "Science 8 – key concepts". No new storage key. Never "MEB onaylı".

## Grade 8 unit decks (Stage 31A; teacher chose 1C = 40 cards per deck, 2A = unit buttons replace the subject buttons, 4A = decks first)
- `src/pages/flashcards-grade8-units.ts` (helpers) + data files `flashcards-grade8-units-<turkish|math|science|history|religion>.ts`: 41 decks × 40 cards
  (1,640): Türkçe 10 LGS topics (Sözcükte Anlam … Noktalama İşaretleri; "Paragraf ve Metin" also holds the story and text-type concepts),
  Matematik 12 sub-learning areas (Çarpanlar ve Katlar … Geometrik Cisimler), Fen 7, İnkılap 7, Din 5 program units (2018; Türkçe 2019).
  Card `[front, back, P?]`: P = the front is found in the program text (`tests/data/meb8-2018-lists.json`); the rest are written for the app
  ("ünitenin konusundan" / "konunun içeriğinden"). Every Stage 27C concept is a card in its subject's unit decks. `short` = shorter title for
  deck names over 60 characters (e.g. "8. sınıf İnkılap Tarihi – Millî Uyanış").
- Smart Flashcards grade 8 box: subject chips `button-grade8-subject-<slug>` (not saved, Türkçe first), unit buttons
  `button-add-grade8-<slug>-<n>` in `grade8-unit-decks` (✓ when added). Id `<slug>-grade-8-u<n>`, grade 8, subject as saved, name
  "8. sınıf Fen Bilimleri – Basınç" / "Science 8 – Pressure", topic "MEB · <unit title>". Added only on tap; no new storage key.
  The Stage 27C one-deck-per-subject decks (`<slug>-grade-8`) stay readable; their buttons are gone. Never "MEB onaylı".
- Stage 31B (Quiz Center grade 8 per unit, 10 questions per unit; teacher chose 1A = split in parts, 2A = English per unit too; 5 samples approved).
  31B-1: `src/pages/quiz-bank-lgs8-units.ts` (`LGS8_UNIT_SEEDS`): Matematik 100 + Fen Bilimleri 50 new questions, so every unit (topic = unit name,
  the same as the Stage 27A topics) has exactly 10 with easy, medium and hard ones. `seedsFor` joins them AFTER `LGS8_SEEDS`, so the old ids stay and
  the new ids continue (`8-mathematics-lgs-21` …). They are NOT in `LGS8_SEEDS`: the LGS exam set 2 (`lgs-bank.ts`) stays the same 90 questions.
  Same format (4 options, first = correct, explanations never name a letter). `stage31b1-model` also checks that no new prompt repeats or looks like
  (word overlap ≥ 0.7) a Quiz Center or LGS set 1 question.
  31B-2 (teacher chose 1A = Sözel Mantık gets 10 too; samples approved): `src/pages/quiz-bank-lgs8-units-verbal.ts` (`TURKISH_UNITS` 90,
  `HISTORY_UNITS` 60, `RELIGION_UNITS` 40), joined into `LGS8_UNIT_SEEDS`; Türkçe 11 topics (10 + Sözel Mantık), İnkılap 7, Din 5 units, 10 each.
  The approved Mondros and Montrö samples were left out (they repeat a Quiz Center / LGS set 1 question); the approved Fiilimsiler sample's prompt
  was reworded (set 1 has the same stem). `stage31b2-model` checks look-alikes on prompt + options (Türkçe stems repeat on purpose);
  `stage31b1-model` now checks only Matematik and Fen.
  31B-3 English (teacher chose 1A, 3 samples approved): `src/pages/quiz-bank-lgs8-units-english.ts` (`ENGLISH_UNITS` 90, `LGS8_ENGLISH_UNITS`,
  `lgsEnglishUnitTopic`): topics "A2 · LGS · <unit>" (Friendship … Natural Forces; Turkish names in `TOPICS_TR`, the same as the grade 8 decks), so they
  stay under level A2. The 10 Stage 27A English questions (one per unit, in unit order) show under their unit in Quiz Center only (`seedsFor`); `LGS8_SEEDS`
  and the LGS exam keep "A2 · LGS", which is no longer a Quiz Center topic (old saved results keep it). 9 new per unit, questions in English,
  explanations Turkish. `stage31b3-model` checks look-alikes against all grade 8 English questions and LGS set 1.

## Unit report "Ünite karnem" (Stage 32; teacher chose 1A = grade 8 only, 2A = LGS practice exam answers count too; samples approved)
- `src/pages/unit-report-model.ts` (pure, tested) and `src/pages/unit-report.tsx` (`UnitReport`): a card in Quiz Center above "Yanlış defterim",
  only for grade 8 (`hasUnitReport`), for the chosen subject; hidden during a quiz, an exam, a notebook round and while a quiz result is open.
- One row per unit in Quiz Center order (`unitsOf`: English = the 10 "A2 · LGS · <unit>" topics): "{total} sorudan {correct} doğru · %rate",
  last date, label by the Progress Tracker rule (Güçlü 80%+, Çalışılmalı below 60%, Yolda between, at least 4 questions, else
  "Henüz yeterli veri yok"; "Henüz çözülmedi" with no answers) and "Bu üniteyi çalış" (`button-unit-report-study-<n>`: selects the unit in
  `#quiz-topic`, English also level A2; nothing saved).
- Counted from saved Quiz Center attempts (each answer by its question's unit today, found by id, so mixed quizzes and old "A2 · LGS" answers
  go to their unit) and LGS practice exams (`examUnit`: the unit of the same Quiz Center prompt, set 2 English "A2" → its unit; blanks count as not
  right). 179 of 180 LGS exam questions have a unit (the Türkçe "Görsel Okuma" question is not counted). Real numbers only.
- Read only (getItem): no new storage key, nothing written. Texts `report.*` keys.

## Written exam prep "Yazılıya hazırlık" (Stage 33A; teacher chose 1A = school written exams, 2B = units + test + open-ended, 1B = 3 per unit, plus printing)
- `src/pages/exam-prep-grade8.ts` (`OPEN_QUESTIONS_8`, `openQuestionsFor`, `pointsOf`, `prepTestQuestions`) + data files
  `exam-prep-grade8-<turkish|math|science|history|religion|english>.ts`: 156 original open-ended questions, exactly 3 per grade 8 unit (52 units,
  topics = `unitsOf`), in the style of the MEB ODSGM ortak yazılı booklets: context, question with its points, model answer, scoring key
  (`rubric` = [text, points], 10 or 15 points per question). Ids `yazili8-<slug>-<n>`. English questions in English, answers and keys in Turkish.
  The approved samples are the first question of their unit. Written for the app; subject teachers' check welcome. Never "MEB onaylı".
- `src/pages/exam-prep.tsx` (`ExamPrep`): card in Quiz Center above "Ünite karnem", grade 8 only, for the chosen subject. Unit chips
  (`button-prep-unit-<n>`, not saved). "Test provası" (`button-prep-test`): one unit → 10, more → 20 Quiz Center questions taken in turn from the units,
  started as a normal quiz and saved like any quiz (reaches the unit report and the notebook). "Açık uçlu yazılı provası" (`button-prep-open`):
  one question at a time, the student writes (kept in memory only), opens the model answer, ticks the key items; own score at the end; nothing saved.
  While a round is open the quiz card, unit report, notebook, exam mode and history are hidden.
- Printing (`exam-prep-print`, `button-prep-print`, `prep-print-key`): `PrintSheet` is portaled into `<body>` and hidden on screen; `window.print()`
  with the class `prep-printing` on `<html>` shows only the sheet (black on white, `@media print` in `index.css`): title, name/class/date lines,
  units, total points, each question with "(N puan)" and an empty answer box; the answer key and scoring on a new page only when ticked.
- No new storage key. Texts `prep.*` keys. The ODSGM "Ortak Yazılı Sınav Sistemi" (2026-2027) covers grades 5–7 and 9–11, not grade 8
  (checked on odsgm.meb.gov.tr, allowed in the environment).

## Written exam prep for grades 9–11 (Stage 33B; teacher chose 1A = one stage per grade, 2A = one question per outcome, 3A = 7-question paper, 4A = English 2 per theme)
- 33B-1 grade 9: `src/pages/exam-prep-grade9-<math|physics|chemistry|biology|history|geography|literature|religion|english>.ts` (`MaarifSeed`):
  169 original open-ended questions, one per Maarif learning outcome in program order (MAT 20, FİZ 24, KİM 23, BİY 14, TAR 13, COĞ 19, DKAB 20),
  Türk Dili ve Edebiyatı 5 per theme (skill codes TDE2.x / TDE4.x listed for that theme), English 2 per theme of the MEB English program (16, no code;
  English 11 is not in the ODSGM ortak yazılı, so grade 11 gets none). Same shape as grade 8 (context, prompt, model answer, key of 10 or 15 points).
- `src/pages/exam-prep-maarif.ts`: theme from the outcome code (`themeOfOutcome`: `MEB9_THEMES` / `FEL_DKAB_THEMES`, = the Quiz Center topics),
  `OPEN_QUESTIONS_MAARIF` (ids `yazili<grade>-<slug>-<n>`, `grade` and `outcome` on `OpenQuestion`), `maarifThemes`, `englishThemeTr`, and the
  "Ortak yazılı provası" (`commonPaper`: 7 questions taken in turn from the chosen themes, "Başka kâğıt" = next variant; `paperPoints` = 100 in steps of 5,
  7 → 10 + 6 × 15 like the ODSGM papers; `scaleRubric` scales the key to those points). 40-minute timer in memory only; nothing saved.
- `ExamPrep` takes `grade`: grades 9–11 show theme chips (English in Turkish names), "Öğrenme çıktısı: CODE" (`exam-prep-outcome`) in the round and
  on the printed sheet, the paper box `exam-prep-paper` (`button-prep-paper`, `button-prep-paper-other`, `button-prep-paper-print`, timer
  `exam-prep-timer`, "Süre doldu" after 40 minutes). Test provası uses the theme's Quiz Center questions; English 9–11 uses the grade's suggested
  level (A2 grammar + vocabulary). `startPrepTest` uses the chosen grade. Shown when the grade has open questions for the subject (`hasExamPrep`).
- 33B-2 grade 10 (teacher chose 1A = Felsefe included; new samples FEL.10.1.1, DKAB.10.3.3 and English theme 1 approved):
  `exam-prep-grade10-<math|physics|chemistry|biology|history|geography|literature|philosophy|religion|english>.ts`, 178 questions
  (MAT 21, FİZ 22, KİM 21, BİY 19, TAR 14, COĞ 18, FEL 10, DKAB 17, TDE 4 themes × 5, English 8 themes × 2). `themeOfOutcome` also reads
  `MEB10_THEMES`. English test provası uses level B1 (`SUGGESTED_LEVEL['10']`). `stage33b2-model` checks every outcome, theme and the approved samples.
- 33B-3 grade 11 (teacher chose 1A = all 33 Fizik outcomes; samples MAT.11.3.6, FEL.11.6.2, TDE2.3 "Bir Diyeceğim Var!" approved, plus TAR.11.1.3
  from the 33B plan): `exam-prep-grade11-<math|physics|chemistry|biology|history|geography|literature|philosophy|religion>.ts`, 173 questions
  (MAT 15, FİZ 33, KİM 25, BİY 22, TAR 11, COĞ 19, FEL 12, DKAB 16, TDE 4 themes × 5). No English (English 11 is not in the ODSGM ortak yazılı).
  `themeOfOutcome` also reads `MEB11_THEMES`. `stage33b3-model` checks every outcome, theme and the approved samples. Stage 33 is done. Never "MEB onaylı".

## Own Test provası questions for grade 8 (Stage 41A; teacher noticed the Test provası repeated Quiz Center; chose 1A = new questions only for Yazılıya hazırlık, 2A = 10 per unit, 3A = one grade per stage; 3 samples approved)
- `src/pages/exam-prep-test8.ts` (`PREP_TEST_8`, `prepTestPool8`) + data files `exam-prep-test8-<turkish|math|science|history|religion|english>.ts`: 520 original
  4-option questions, 10 per grade 8 unit (52 units = `unitsOf`, 3 easy, 4 medium, 3 hard), first source option = correct, answers spread over A–D,
  explanations never name a letter. English in English with Turkish explanations; seed topic = unit name, saved as "A2 · LGS · <unit>".
  Ids `8-<slug>-prep-<n>`. NOT in `QUIZ_QUESTION_BANK`: Quiz Center, the LGS exams and their counts are unchanged.
- `prepTestQuestions` (exam-prep-grade8.ts) uses them for grade 8: one unit → its 10 (easy, medium, hard in turn), more units → 20 taken in turn
  (each further unit starts one difficulty later). Grades 9–11 still use Quiz Center questions until 41B (grade 9), 41C (10), 41D (11), each with its own approval.
- Saved like any quiz (the attempt keeps the whole question, same shape): Geçmiş, Yanlış defterim and Ünite karnem (by topic) see them. No new storage key.
- `stage41a-model` checks counts, difficulties, format, the approved samples and no look-alike (word overlap ≥ 0.7, prompt + options) with any grade 8
  Quiz Center or LGS set 1 question (Türkçe stems may repeat). Written for the app; subject teachers' check welcome. Never "MEB onaylı".

## Own Test provası questions for grade 9 (Stage 41B; teacher chose 1A = all nine subjects with English, 2A = outcome shown; 3 samples approved)
- `src/pages/exam-prep-test9.ts` (`PREP_TEST_9`, `prepTestPool9`, `PREP9_OUTCOMES`, `PREP9_ENGLISH_FOCUS`) + `exam-prep-test9-seed.ts` (`p9` = outcome code → theme,
  `t9` = theme given: TDE skill codes, English) + data files `exam-prep-test9-<math|physics|chemistry|biology|history|geography|literature|religion|english>.ts`:
  430 original 4-option questions, 10 per grade 9 Maarif theme (43 themes = `maarifThemes('9', s)`; Mat 70, Fiz 40, Kim 30, Biy 20, Tar 30, Coğ 70, Edb 40, Din 50,
  İng 80; 3 easy, 4 medium, 3 hard), first source option = correct, answers spread over A–D, explanations never name a letter. English in English (target
  grammar and vocabulary of each theme as in 35A), Turkish explanations, saved as "A2 · Grade 9 · <theme>". Ids `9-<slug>-prep-<n>`. NOT in `QUIZ_QUESTION_BANK`.
- 2A: `mebOutcome` also reads `PREP9_OUTCOMES` ("Öğrenme çıktısı: MAT.9.1.1", Edebiyat TDE2.x/TDE4.x) and `englishFocus` reads `PREP9_ENGLISH_FOCUS` ("Seviye A2 · <theme>"),
  both by question text, so the saved shape is unchanged. Every prompt is unique (the lookups need it).
- `prepTestQuestions` grade 9 = like grade 8 (one theme → 10, more → 20 in turn). Card text `prep.testTextOwn`. Grade 10 has its own since 41C; grade 11 still uses Quiz Center until 41D.
- `stage41b-model` checks counts, difficulties, format, official outcome codes and their themes, the approved samples (bakteri 3 · 2¹⁰, pet şişe M, Sümerler) and
  no look-alike (≥ 0.7, prompt + options; the English instruction line is a stem) with grade 9 Quiz Center or each other. Subject teachers' check welcome. Never "MEB onaylı".

## Own Test provası questions for grade 10 (Stage 41C; teacher chose 1A = all ten subjects with Felsefe and English, 2A = outcome shown; 3 samples approved)
- `src/pages/exam-prep-test10.ts` (`PREP_TEST_10`, `prepTestPool10`, `PREP10_OUTCOMES`, `PREP10_ENGLISH_FOCUS`, `grade10EnglishTopic`) + `exam-prep-test10-seed.ts`
  (`p10` = outcome code → theme from `MEB10_THEMES` / `FEL_DKAB_THEMES`, `t10` = theme given) + data files
  `exam-prep-test10-<math|physics|chemistry|biology|history|geography|literature|philosophy|religion|english>.ts`: 520 original 4-option questions,
  10 per grade 10 Maarif theme (52 themes = `maarifThemes('10', s)`; Mat 70, Fiz 40, Kim 30, Biy 20, Tar 30, Coğ 70, Edb 40, Fel 90, Din 50, İng 80; 3 easy, 4 medium,
  3 hard), first source option = correct, answers spread over A–D, explanations never name a letter. English level B1 with each theme's words (as in the grade 10
  decks), Turkish explanations; question topic "B1 · Grade 10 · <theme>" (Turkish "B1 · 10. sınıf · …" in `TOPICS_TR`); a grade 10 English prep quiz is still saved
  with topic "all" + level B1 (that topic is not in Quiz Center). Ids `10-<slug>-prep-<n>`. NOT in `QUIZ_QUESTION_BANK`.
- 2A: `mebOutcome` also reads `PREP10_OUTCOMES`, `englishFocus` reads `PREP10_ENGLISH_FOCUS` ("Seviye B1 · <theme>"). Every prompt is unique across the banks.
- `prepTestQuestions` grade 10 = like grades 8–9 (one theme → 10, more → 20). Card text `prep.testTextOwn` (grades 9 and 10; grade 11 too since 41D).
- `stage41c-model` checks counts, difficulties, format, official outcome codes (FEL and DKAB too) and their themes, the approved samples (seri direnç 2 A, ahlak
  felsefesi, nuclear family) and no look-alike (≥ 0.7) with grade 10 Quiz Center, grade 9 prep or each other. Subject teachers' check welcome. Never "MEB onaylı".

## Own Test provası questions for grade 11 (Stage 41D; teacher chose 1A = all nine subjects with Felsefe, 2A = outcome shown; 3 samples approved; Stage 41 is done)
- `src/pages/exam-prep-test11.ts` (`PREP_TEST_11`, `prepTestPool11`, `PREP11_OUTCOMES`) + `exam-prep-test11-seed.ts` (`p11` = outcome code → theme from `MEB11_THEMES` /
  `FEL_DKAB_THEMES`, `t11` = theme given: TDE skill codes) + data files `exam-prep-test11-<math|physics|chemistry|biology|history|geography|literature|philosophy|religion>.ts`:
  360 original 4-option questions, 10 per grade 11 Maarif theme (36 themes = `maarifThemes('11', s)`; Mat 30, Fiz 30, Kim 30, Biy 20, Tar 30, Coğ 70, Edb 40, Fel 60, Din 50;
  3 easy, 4 medium, 3 hard), first source option = correct, answers spread over A–D, explanations never name a letter. No English (grade 11 has no English in
  Yazılıya hazırlık). Ids `11-<slug>-prep-<n>`. NOT in `QUIZ_QUESTION_BANK`.
- 2A: `mebOutcome` also reads `PREP11_OUTCOMES`. Every prompt is unique across the banks. `prepTestQuestions` grade 11 = like grades 8–10; card text `prep.testTextOwn`.
- `stage41d-model` checks counts, difficulties, format, official outcome codes (FEL and DKAB too) and their themes, the approved samples (bakteri 500 · 2ᵗ = 16 000 → 5,
  havuz 2 m → 1,5 m, Fransız İhtilali → Milliyetçilik) and no look-alike (≥ 0.7) with grade 11 Quiz Center or each other. Subject teachers' check welcome. Never "MEB onaylı".

## YKS konu konu (Stage 42; teacher: "AYT ve TYT'ye yönelik konuları ayıralım, soru sayısını artıralım"; chose 1A = 10 per topic, 2B = new questions with 5 options, 3B = all TYT first, then AYT)
- Split (each part its own approval): 42A TYT Matematik, 42B TYT Türkçe, 42C TYT Fen, 42D TYT Sosyal; after 42D new full TYT practice exams from the new
  questions (5 options); then the AYT parts.
- 42A (3 samples approved: kek tarifi 8 yumurta, mont "ne kâr ne zarar", 1–5 rakamları 1/10): `src/pages/yks-tyt-math.ts`: `TYT_MATH_KONU` = 16 topics
  (Temel Kavramlar ve Sayı Basamakları … Çember, Daire ve Katı Cisimler), `TYT_MATH_EXISTING` places the 40 practice-exam questions (topic + difficulty),
  `TYT_MATH_EXTRA` = 120 new original questions in exam format (5 options, first source option = correct, `buildQuestions`, ids `tyt-matematik-x<n>`,
  explanations never name a letter), `TYT_MATH_EXTRA_PLACE`. Every topic has 10 (3 easy, 4 medium, 3 hard).
- `quiz-bank-yks12.ts`: grade 12 Mathematics topics are "TYT · <konu>" (16, in order) + "AYT · Matematik"; Quiz Center ids `12-mathematics-yks-tyt-matematik-x<n>`,
  4 options by `fourOptions`, source line "TYT · Temel Matematik · <exam topic>". The new questions are NOT in a practice exam yet (`TYT_QUESTIONS` stays 120;
  `EXAM_BY_ID` unchanged). Old saved results with "TYT · Temel Matematik" still show. `quiz.yksNote` mentions the new topic questions. No new storage key.
- `stage42a-model` checks counts, difficulties, format, samples, answer spread, no look-alike (≥ 0.7) with any TYT/AYT question or each other. Never "ÖSYM onaylı".
- 42B TYT Türkçe (teacher chose 1A = 13 topics, 2A = every paragraph question with its own short text; samples "Açık" = anlaşılır, uyku paragrafı IV,
  "güveniyor ve destekliyoruz" approved): `src/pages/yks-tyt-turkce.ts`: `TYT_TURKCE_KONU` = 13 topics (Sözcükte Anlam … Anlatım Bozuklukları),
  `TYT_TURKCE_EXISTING` (the 40 exam questions), `TYT_TURKCE_EXTRA` = 90 new (ids `tyt-turkce-x<n>`, 5 options), `TYT_TURKCE_EXTRA_PLACE`; 10 per topic
  (3/4/3). Grade 12 Türkçe topics are now "TYT · <konu>" (the three Stage 30 topics are gone; old saved results keep them). `placeOf` in
  quiz-bank-yks12.ts covers both subjects. Not in a practice exam yet. `stage42b-model` checks the same as 42A (look-alikes on text + prompt + options).
- 42C TYT Fen split by the teacher (1A): 42C-1 Fizik, 42C-2 Kimya, 42C-3 Biyoloji. 42C-1 (samples tuğla basıncı, öz ısı 2, paralel kol 1 A approved):
  `src/pages/yks-tyt-fizik.ts`: `TYT_FIZIK_KONU` = 9 topics (Fizik Bilimine Giriş … Optik), `TYT_FIZIK_EXISTING` (the 7 exam questions, all easy),
  `TYT_FIZIK_EXTRA` = 83 new (ids `tyt-fizik-x<n>`), `TYT_FIZIK_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 Physics topics = "TYT · <konu>" (9) +
  "AYT · Fizik". `placeOf` order: Türkçe 1–13, Matematik 101–116, Fizik 201–209. `stage42c1-model` checks the same as 42A.
- 42C-2 Kimya (samples alev işareti = yanıcı, magnezyum oksit 20 g, %20'lik şekerli su → %36 approved): `src/pages/yks-tyt-kimya.ts`: `TYT_KIMYA_KONU` = 8 topics
  (Kimya Bilimi … Kimya Her Yerde), `TYT_KIMYA_EXISTING` (the 7 exam questions, all easy), `TYT_KIMYA_EXTRA` = 73 new (ids `tyt-kimya-x<n>`),
  `TYT_KIMYA_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 Chemistry topics = "TYT · <konu>" (8) + "AYT · Kimya". `placeOf` order: Kimya 301–308.
  `stage42c2-model` checks the same as 42A.
- 42C-3 Biyoloji (samples karbonhidratlar, plazmoliz, AO × BO → 1/4 approved): `src/pages/yks-tyt-biyoloji.ts`: `TYT_BIYOLOJI_KONU` = 8 topics
  (Canlıların Ortak Özellikleri … Ekosistem Ekolojisi ve Güncel Çevre Sorunları), `TYT_BIYOLOJI_EXISTING` (the 6 exam questions, all easy),
  `TYT_BIYOLOJI_EXTRA` = 74 new (ids `tyt-biyoloji-x<n>`), `TYT_BIYOLOJI_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 Biology topics = "TYT · <konu>" (8) +
  "AYT · Biyoloji". `placeOf` order: Biyoloji 401–408. `stage42c3-model` checks the same as 42A. TYT Fen is done.
- 42D TYT Sosyal split by the teacher (1A): 42D-1 Tarih, 42D-2 Coğrafya, 42D-3 Felsefe, 42D-4 Din Kültürü (plan: Coğrafya 8 topics, Felsefe 8, Din 6).
  42D-1 Tarih (samples Devletçilik, Talas, Sivas–TBMM–Sakarya–Lozan sırası approved): `src/pages/yks-tyt-tarih.ts`: `TYT_TARIH_KONU` = 8 topics
  (Tarih Bilimi ve Zaman … Atatürk İlkeleri ve İnkılapları), `TYT_TARIH_EXISTING` (the 5 exam questions, all easy), `TYT_TARIH_EXTRA` = 75 new
  (ids `tyt-tarih-x<n>`), `TYT_TARIH_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 History topics = "TYT · <konu>" (8) + "AYT · Tarih-1", "AYT · Tarih-2".
  `placeOf` order: Tarih 501–508. `stage42d1-model` checks the same as 42A.
  42D-2 Coğrafya (samples günlük hareket, karstik şekiller, tarımsal yoğunluk 200 approved): `src/pages/yks-tyt-cografya.ts`: `TYT_COGRAFYA_KONU` = 8 topics
  (Doğa, İnsan ve Dünya’nın Hareketleri … Doğal Afetler ve Çevre), `TYT_COGRAFYA_EXISTING` (the 5 exam questions, all easy), `TYT_COGRAFYA_EXTRA` = 75 new
  (ids `tyt-cografya-x<n>`), `TYT_COGRAFYA_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 Geography topics = "TYT · <konu>" (8) + "AYT · Coğrafya-1", "AYT · Coğrafya-2".
  `placeOf` order: Coğrafya 601–608. `stage42d2-model` checks the same as 42A.
  42D-3 Felsefe (samples felsefi düşüncenin özelliği, Popper yanlışlanabilirlik, Hobbes–Locke approved; the two thinkers are "birinci / ikinci düşünür",
  not A / B, so they are not confused with option letters): `src/pages/yks-tyt-felsefe.ts`: `TYT_FELSEFE_KONU` = 8 topics (Felsefeyi Tanıma ve Felsefe ile
  Düşünme … Sanat Felsefesi), `TYT_FELSEFE_EXISTING` (the 5 exam questions, all easy), `TYT_FELSEFE_EXTRA` = 75 new (ids `tyt-felsefe-x<n>`),
  `TYT_FELSEFE_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 Philosophy topics = "TYT · <konu>" (8) + "AYT · Felsefe grubu". `placeOf` order: Felsefe 701–708.
  `stage42d3-model` checks the same as 42A.
  42D-4 Din Kültürü (samples Semi, oruç ve yardımlaşma, "Kolaylaştırınız" hadisi approved): `src/pages/yks-tyt-din.ts`: `TYT_DIN_KONU` = 6 topics
  (Bilgi ve İnanç, İslam ve İbadet, Kur’an-ı Kerim ve Vahiy, Hz. Muhammed’in Örnekliği, Ahlak ve Değerler, Din, Kültür ve Toplum), `TYT_DIN_EXISTING`
  (the 5 exam questions, all easy), `TYT_DIN_EXTRA` = 55 new (ids `tyt-din-x<n>`; verses and hadiths in short meal wording with their source, the Din Kültürü
  teacher's check welcome), `TYT_DIN_EXTRA_PLACE`; 10 per topic (3/4/3). Grade 12 Religion topics = the 5 Maarif themes + "TYT · <konu>" (6) +
  "AYT · Din Kültürü ve Ahlak Bilgisi". `placeOf` order: Din 801–806. `stage42d4-model` checks the same as 42A. TYT Sosyal is done (TYT konu konu is done).
- Stage 43 (teacher chose 1A = two new full TYTs from the topic questions, 2A = balanced over topics and levels, easy → hard): `src/pages/tyt-sets.ts`
  (`TYT_SETS`, `tytSetIds`, `tytQuarterIds`, `levelTargets`, `TYT_EXTRA_QUESTIONS` = the 720 Stage 42 topic questions, now also in `EXAM_QUESTIONS` /
  `EXAM_BY_ID`). Set 1 = the 120 Stage 22A questions (unchanged), sets 2 and 3 = topic questions (each in one set only, never in set 1), real TYT
  distribution, same level mix in both (Türkçe 9/17/14, Matematik 12/15/13, small subjects about a third each), topics in turn so the two sets
  together cover every topic; inside a subject easy → hard. `tyt-full` takes the sets in turn (`round % 3`); `tyt-mini` = a quarter of a set
  (question i of a subject → quarter (i + shift) mod 4: Türkçe 10, Sosyal 5, Matematik 10, Fen 5), quarters in turn, 12 minis show all 360.
  Start screen note `exam-tyt-note` (`exam.tytNote`). Quiz Center unchanged. No new storage key. `stage43-model`, `stage43-test`. Next: AYT konu konu (own approval).
- Stage 44 AYT konu konu (teacher chose 1A = three parts: 44A Sayısal, 44B Sözel and EA (Edebiyat, Tarih, Coğrafya), 44C Felsefe grubu and Din;
  2A = afterwards 2 new full AYT practice exams from the new questions, its own stage and approval). 44A (4 samples approved: parabol h(t) = −5t² + 20t + 1 → 21,
  yay 4 katı kütle → 2T, ₁₆S 2 yarı dolu orbital, iki balık türü → Rekabet): `src/pages/yks-ayt-matematik.ts` (`AYT_MAT_KONU` 16 topics Fonksiyonlar … Dönüşüm
  Geometrisi ve Katı Cisimler, `AYT_MAT_EXISTING` = the 40 exam questions, `AYT_MAT_EXTRA` 120 new, `AYT_MAT_EXTRA_PLACE`), `yks-ayt-fizik.ts` (`AYT_FIZIK_*`,
  10 topics, 86 new), `yks-ayt-kimya.ts` (`AYT_KIMYA_*`, 9 topics, 77 new), `yks-ayt-biyoloji.ts` (`AYT_BIYOLOJI_*`, 9 topics, 77 new): 360 new questions,
  ids `ayt-<subject>-x<n>`, 5 options, first source option = correct, explanations never name a letter; every topic has 10 (3/4/3). Grade 12 Mathematics,
  Physics, Chemistry and Biology topics = "TYT · <konu>" + "AYT · <konu>" (the single "AYT · Matematik" … topics are gone; old saved results keep them).
  `placeOf` order: AYT Mat 901–916, Fiz 1001–1010, Kim 1101–1109, Biy 1201–1209; `aytBank()` sorts them like `tytBank()`. NOT in a practice exam yet
  (`AYT_QUESTIONS` stays 80 Sayısal, `EXAM_BY_ID` unchanged). `quiz.yksNote` says "yeni TYT ve AYT soruları". `stage44a-model` checks counts, levels, format,
  samples, answer spread and no look-alike (≥ 0.7) with any TYT/AYT exam or topic question or each other; `stage44a-test`. Never "ÖSYM onaylı".
- 44B AYT Sözel and EA (plan and 3 samples approved: Ahmet Haşim / Fecr-i Âti, Kanun-i Esasi → seçilen meclis, yaşlanan nüfus → doğum yardımı):
  `src/pages/yks-ayt-edebiyat.ts` (`AYT_EDEBIYAT_KONU` 12 topics Şiir Bilgisi … Edebî Akımlar, `AYT_EDEBIYAT_EXISTING` = the 24 exam questions, 96 new, ids
  `ayt-edebiyat-x<n>`), `yks-ayt-tarih.ts` (`AYT_TARIH_*`, 10 topics Türk-İslam Devletleri … Soğuk Savaş ve Küreselleşme, 21 exam + 79 new; new questions of topics
  1, 2, 4–7 are Tarih-1 `ayt-tarih1-x<n>`, topics 3, 8–10 Tarih-2 `ayt-tarih2-x<n>`), `yks-ayt-cografya.ts` (`AYT_COGRAFYA_*`, 9 topics Ekosistemler ve Biyoçeşitlilik …
  Çevre Sorunları ve Doğal Afetler, 17 exam + 73 new; topics 1–4, 7 Coğrafya-1, topics 5, 6, 8, 9 Coğrafya-2): 248 new questions, same format, 10 per topic (3/4/3).
  Grade 12 Literature topics = the 12 "AYT · <konu>"; History and Geography = "TYT · <konu>" + "AYT · <konu>" (the topics "AYT · Tarih-1/-2", "AYT · Coğrafya-1/-2" and
  "AYT · Türk Dili ve Edebiyatı" are gone from Quiz Center; old saved results keep them). `placeOf` order: Edebiyat 1301–1312, Tarih 1401–1410, Coğrafya 1501–1509;
  `aytSozelBank()` sorts them (Felsefe grubu and Din stay one topic until 44C). NOT in a practice exam yet (`AYT_SOZEL_QUESTIONS` stays 80). `stage44b-model`
  checks the same as 44A (look-alikes also against the 44A questions); `stage44b-test`. Never "ÖSYM onaylı".
- 44C AYT Felsefe grubu and Din Kültürü (teacher chose 1A = one stage, 2A = 24 topics; 4 samples approved: Descartes, orta terim "metal", zil → Klasik koşullanma,
  Teslis; the Descartes prompt was reworded to methodical doubt because the practice exam already asks the same quote): `src/pages/yks-ayt-felsefe.ts`
  (`AYT_FELSEFE_KONU` 18 topics: Felsefe 1–5 MÖ 6. Yüzyıl – MS 2. Yüzyıl Felsefesi … 20. Yüzyıl Felsefesi, Mantık 6–9 Mantığa Giriş … Sembolik Mantık, Psikoloji 10–13
  Psikoloji Bilimini Tanıyalım … Ruh Sağlığının Temelleri, Sosyoloji 14–18 Sosyolojiye Giriş … Toplumsal Kurumlar; `AYT_FELSEFE_EXISTING` = the 12 exam questions,
  168 new, ids `ayt-felsefe|mantik|psikoloji|sosyoloji-x<n>` by topic number) and `yks-ayt-din.ts` (`AYT_DIN_*`, 6 topics Dünya ve Ahiret … Hint ve Çin Dinleri,
  6 exam + 54 new, ids `ayt-din-x<n>`; verses and hadiths in short meal wording with their source, the Din Kültürü teacher's check welcome): 222 new questions, same
  format, 10 per topic (3/4/3). Grade 12 Philosophy topics = "TYT · <konu>" (8) + the 18 "AYT · <konu>"; Religion = 5 Maarif themes + TYT (6) + AYT (6) (the topics
  "AYT · Felsefe grubu" and "AYT · Din Kültürü ve Ahlak Bilgisi" are gone from Quiz Center; old saved results keep them). `placeOf` order: Felsefe grubu 1601–1618,
  Din 1701–1706. NOT in a practice exam yet (`AYT_SOZEL_QUESTIONS` stays 80). `stage44c-model` checks the same as 44B (look-alikes also against the 44B questions);
  `stage44c-test`. AYT konu konu is done (Stage 44). Never "ÖSYM onaylı".
- Stage 45 (teacher chose 1A = two new full AYT practice exams from the Stage 44 topic questions, 2A = balanced over topics and levels, easy → hard;
  no new questions, so no samples): `src/pages/ayt-sets.ts` (`AYT_SETS`, `aytSetIds`, `aytHalfIds`, `AYT_TESTS`, `AYT_EXTRA_QUESTIONS` = the 830 Stage 44
  topic questions, now also in `EXAM_QUESTIONS` / `EXAM_BY_ID`). Set 1 = the 160 Stage 22B questions (unchanged), sets 2 and 3 = topic questions (each in
  one set only), real AYT distribution, same level mix in both, topics in turn (both sets together cover every Stage 44 topic), easy → hard inside a subject;
  built with `twoNewSets` (moved out of the Stage 43 code in tyt-sets.ts; TYT sets unchanged). `ayt-full` and the single tests (`ayt-mat`, `ayt-fen`, `ayt-tde`,
  `ayt-sos2`) take the sets in turn (`round % 3`); the minis (`ayt-say-mini`, `ayt-soz-mini`, `ayt-ea-mini`) take the halves in turn (question i of a subject
  → half (i + shift) mod 2; Fen 7/7/6 and 7/6/7, Sosyal-2 every subject), six minis show all three sets. The old per-subject chunk code in `buildExam` is gone.
  Note `exam-ayt-note` (`exam.aytNote`) under the full AYT group. Quiz Center unchanged. No new storage key. `stage45-model`, `stage45-test`. Never "ÖSYM onaylı".

## Term worksheets "1. dönem 2. yazılı çalışma kâğıdı" (Stage 46A grade 9; teacher (a student's idea) sent MEB's "Yazılıya Hazırlanıyorum" booklets from ogmmateryal.eba.gov.tr; chose 1A = never copy MEB's questions, write original ones in the same layout, 2B = two papers per subject; samples Tarih K1 S5 Mısır–Persler and Matematik K1 S3 mum h(t) = −3t + 27 approved)
- `src/pages/exam-prep-term9.ts` (`TERM9_SLOTS` = per subject the booklet's outcome + points of each question number, the only thing taken from MEB;
  `TERM9_QUESTIONS`, `termPaper`, `termTopics`, `termThemes`, `termTestQuestions`, `hasTermPapers` (grade 9 only), `MEB_BOOKLETS_URL`) + data files
  `exam-prep-term9-<literature|math|physics|chemistry|biology|history|geography|english>.ts` (`MaarifSeed` pairs [paper 1, paper 2]): 112 original open-ended
  questions (8 subjects × 2 papers; Din Kültürü had no booklet). Each paper = 100 points; question n measures the booklet's outcome n with its points
  (multi-part questions "a) … (6 puan)"). English: themes School Life / Classroom Life / Personal Life (question 1 = grade 8 food words in a school setting, as the
  booklet and MEB's "Konu Soru Dağılım Tablosu" senaryo 4); TDE: TDE2.2 reading, TDE4.3 writing. Ids `donem9-<slug>-<paper>-<n>`. Never "MEB onaylı".
- `ExamPrep` box `exam-prep-term` at the top of the card (grade 9, these 8 subjects): topics `exam-prep-term-topic`, papers `exam-prep-term-paper-<n>` with
  `button-term-solve-<n>` (open-ended round with the 40-minute timer, label `prep.termRound`) and `button-term-print-<n>` (print sheet with `exam-prep-sheet-term`,
  key with `term-print-key`), `button-term-test` (Test provası from the Stage 41B grade 9 prep questions of the same outcome codes; TDE and English by theme;
  at most 20, saved like any quiz), `link-term-meb` (EBA page, new tab). Texts `prep.term*`, `prep.sheetTerm`. Nothing saved; no new storage key.
- PDFs and their text stay out of the repo. Grade 10 (46B) and grade 11 (46C) booklets were sent too; each needs its own approval.

## Grade 9 English per theme (Stage 35A; teacher chose 1A = under level A2, 2A = 10 per theme, 3A = the exam prep test uses them; 3 samples approved)
- `src/pages/quiz-bank-meb9-english-units.ts` (`MEB9_ENGLISH_UNITS`, `MEB9_ENGLISH_THEMES`, `grade9EnglishTopic`): 80 original questions, 10 per theme
  of the 8 grade 9 themes of the MEB English program (School Life … Life in the Universe & Future, the same names as the grade 9 decks), each with the
  theme's target vocabulary and target grammar (to be + can, simple present + frequency, too/enough, jobs + prepositions of place, present progressive,
  simple present vs progressive, was/were + there was/were + should, will). Easy 2–3, medium 4–5, hard 3 per theme; questions in English,
  explanations Turkish; first option = correct; explanations never name a letter. Topics "A2 · Grade 9 · <theme>" (Turkish "A2 · 9. sınıf · Okul Hayatı"
  in `TOPICS_TR`), so they show first under level A2 in grade 9 only. Ids `9-english-meb-<n>` (`ENGLISH9_UNIT_BANK` in quiz-question-bank.ts, its own
  answer spread over A–D; older ids unchanged). "Seviye A2 · <theme>" under each question (`englishFocus`).
- 3A: grade 9 English "Test provası" in Yazılıya hazırlık takes the chosen themes' questions (one theme = saved with that topic); since Stage 41B these are
  its own prep questions with the same theme topics, not the Quiz Center ones; grade 10 has its own B1 theme questions since 41C; grade 11 has no English in Yazılıya hazırlık.
  `stage35a-model` checks counts, samples, look-alike prompts and the prep test. Never "MEB onaylı".

## Dictionary "Sözlük" (Stage 35B; teacher chose 1A = own page, 2A = search both ways, 3A = "Desteme ekle"; samples approved)
- `src/pages/dictionary-model.ts` (pure, tested) and `src/pages/dictionary-page.tsx` at `/dictionary`: an offline English–Turkish dictionary made ONLY
  from the app's English word decks (level A1–C1, grade 8 units, grade 9–12 themes, YDT: 1,600 lines → 1,432 words, `DICTIONARY`). One entry per word
  (`fold`: lower case, Turkish letters folded), meanings joined when the same (any order or fewer parts), one example per meaning, and the decks it is in
  (`sourceLabel`, e.g. "11. sınıf · Sınıf Hayatı ve Öğrenme", "B2 kelimeleri", "YDT – İsimler"). `searchDictionary`: English (exact, beginning, a later word
  of a phrase) first, then Turkish meanings ("başar" → achieve …), at most 30. No new words, no network, no live AI.
- "Desteme ekle" (`button-dict-add-<slug>`): adds the word to ONE ordinary Smart Flashcards deck `dictionary-words` "Sözlüğümden kelimeler" / "Words from
  my dictionary" (subject English, topic "Sözlük", grade chosen in `select-dict-grade` before the first word, default 9; "2" added if the name is taken).
  Card id `dictionary-words-<slug>`, front "word — “example”", answer the meanings, explanation the decks. Written to `flashcards:v1` (same shape; the
  starter data Smart Flashcards would make when nothing is saved) only on tap; an unreadable value is never overwritten (`dict-cannot-read`, no add buttons).
- Links: top bar `link-nav-dictionary` (from 1024 px; teacher's choice: the big "Araçları keşfet" button `link-explore-tools` is hidden on 1024–1279 px to make room, "Diğer araçlar" goes to the same place), menu `link-mobile-dictionary`, home box `link-home-dictionary` under the six
  tool cards (still six). Texts `dict.*`, `nav.dictionary`, `home.dict*`. stage20 and stage29c also check `/dictionary`. No new storage key.

## Focus mode "Odak modu" (Stage 35C; teacher chose 1B = focus timer + Quiz Center + practice exam, 2A = nothing saved, 3A = pinning steps in the box; samples approved)
- A web page cannot lock the tablet. `src/focus/focus-mode-model.ts` (pure, tested: `focusModeReducer`, `summaryMessage`, `PINNING_STEPS`) and
  `src/focus/focus-mode.tsx`: `FocusModeProvider` (once in App.tsx, around the pages) + `FocusModeBox` ("Odak modunu başlat"
  `button-focus-mode-start-<timer|quiz|exam>` and the details box "Tableti tamamen kilitlemek ister misin?" `focus-pinning-guide-<source>` with the
  Android screen pinning steps) in the focus timer card (also starts a study block), in a quiz in progress (compact) and in the practice exam runner (compact).
- After a tap: full screen (`requestFullscreen`, "Tam ekran" button in the bar when the student leaves it) and Screen Wake Lock (asked again on return).
  `visibilitychange` to hidden while on = one "leave": bar `focus-mode-bar` ("Odak modu açık · N kez çıktın", "Odaktan çık"), on return the window
  `focus-mode-return` "Tekrar hoş geldin! Odaktan N kez çıktın. Kaldığın yerden devam edelim." (Menti encourage).
- Ends by itself only for its own source: a finished study block ("25 dakikalık odak bloğu bitti. Bu blokta odaktan 0 kez çıktın. Harika!"), the quiz handed
  in or left, the exam finished; leaving the Study Planner ends a timer one ("Odak modu kapandı …"). End window `focus-mode-summary` (cheer at 0 leaves).
- Nothing saved, no new storage key. Texts `focusMode.*`.

## Quick wins after the review (Stage 36A; teacher chose 1B = zoom + 16px text boxes on iPhone/iPad, 2B = keep data + note; share picture and description approved)
- `index.html`: no zoom limit (`maximum-scale` removed); Turkish description "8–12. sınıflar için ücretsiz çalışma sitesi: …" (also og/twitter);
  share picture `public/og-image.png` (1200×630, Menti's face on deep teal; rebuild with `node scripts/menti/make-share-image.cjs`), full address
  `https://aiexamsurvival.com.tr/og-image.png` (link previews need it). `public/sitemap.xml` (9 pages) and the Sitemap line in robots.txt.
  The service worker does not precache robots.txt, sitemap.xml or og-image.png.
- `index.css`: on iPhone/iPad only (`@supports (-webkit-touch-callout: none)`) text boxes and lists use 16px, so tapping one does not zoom by itself.
- Tab titles `src/seo/page-title.ts` (pure) + `PageTitle` in App.tsx (before VisitTracker): "Test Merkezi – AI Exam Survival" in the language in use;
  home keeps "AI Exam Survival"; unknown pages "Sayfa bulunamadı – …" (`title.notFound`).
- `src/storage/persist.ts` (pure) + `StorageKeeper` in App.tsx: `navigator.storage.persist()` once per visit, only when there is student data
  (`hasData` of the backup model) and the data is not kept yet. Progress Tracker backup box shows `progress-storage-kept` / `progress-storage-not-kept`
  (`backup.keptNote` / `backup.notKeptNote`; nothing when the browser cannot tell). Writes nothing; no new storage key.

## Faster first load (Stage 36B; plan approved, teacher chose the "Yükleniyor…" text)
- Before: one 3.1 MB script (≈1 MB compressed) for every page; home 2.4 s on 4G, 21.7 s on slow 3G. After: the home page loads ≈0.6 MB
  (≈0.2 MB compressed): 0.7 s on 4G, 5.4 s on slow 3G. A page opened directly (e.g. Quiz Center) needs its own files, so it stays about the same.
- `src/pages/study-tool-pages.tsx`: every page (planner, quiz, cards, coach, progress, calendar, about, dictionary) is `React.lazy`; `App.tsx` wraps the
  routes in `<Suspense fallback={<PageLoading />}>` ("Yükleniyor…" / "Loading…", `page-loading`, `common.loading`). Not found stays in the main file.
- Light files so the home page (streak, countdown), the backup/keep-data helpers and the readers never import the question banks:
  `pages/quiz-constants.ts` (QUIZ_GRADES, QUIZ_SUBJECTS, QUIZ_QUESTION_COUNTS; re-exported by quiz-question-bank.ts), `pages/exam-mode-data.ts`
  (saved practice-exam key, shape and `readExamData`; re-exported by exam-mode-model.ts), `pages/about-shared.tsx` (APP_STORAGE_KEYS and
  FooterAboutLink; re-exported by about-page.tsx). Import these light files in code that the home page uses.
- Menti chat: `components/menti-chat-launcher.tsx` (`MentiChatLauncher` in App.tsx, `MentiChatButton`) shows the button; the chat is downloaded on
  the first tap and then stays loaded (talk kept in memory as before). `scrollWhenReady` (scroll-manager) waits up to 5 s for a section of a page
  that is still loading (chat focus link, `#scan`, `#all-tools`).
- The service worker still saves every file for offline use. Nothing about saved data changed; no new storage key.

## Quiz Center tabs (Stage 36C; teacher chose 1A = one row that scrolls sideways on phones, 2B = the tab in the address, 3B = "Deneme sınavı" second; samples approved)
- `src/pages/quiz-tabs-model.ts` (pure, tested: `QUIZ_TABS`, `visibleTabs`, `initialTab`, `shownTab`, `hashOf`) and `src/pages/quiz-tabs.tsx` (`QuizTabs`,
  `quiz-tabs`, buttons `button-quiz-tab-<test|deneme|yazili|karne|defter|gecmis>`, role tab / aria-selected, texts `quiz.tab.*`): Test çöz · Deneme sınavı ·
  Yazılıya hazırlık (only with `hasExamPrep`) · Ünite karnem (only grade 8) · Yanlış defterim (number of notebook questions, `quiz-tab-mistakes-count`) · Geçmiş.
- Each tab shows only its section (panels `quiz-panel-<tab>`). The row is hidden during a quiz, a practice exam (or its result), a notebook round and
  an exam prep round. The open tab is in the address (`/quiz-center#deneme`, `history.replaceState`, "Test çöz" has none; `hashchange` opens a tab);
  an unfinished practice exam (`exam-mode:v1` current) always opens "Deneme sınavı". "Bu üniteyi çalış" and "Test provası" open "Test çöz".
  The exam prep card now also shows while a quiz result is open (it is on its own tab). Nothing saved, no new storage key.

## "Hata bildir" per question (Stage 36D; teacher chose 1A = only after answering, 2A = e-mail app + "Metni kopyala", 3A = ready kinds + optional note; samples approved)
- `src/report/report-model.ts` (pure, tested: `REPORT_KINDS` answer/explanation/typo/unclear/other, `buildReport`, `mailtoHref`, `copyText`, `cut`),
  `src/report/quiz-report.ts` (`quizReportQuestion`: a shown Quiz Center question with its outcome and YKS reading text) and
  `src/report/report-error.tsx` (`ReportButton`, `button-report-error` with `data-question-id`; window `report-dialog` portaled into `<body>`,
  kind chips `button-report-kind-<kind>`, note `report-note` (500 chars), `button-report-copy`, `link-report-mail` (only after a kind is chosen),
  notes `report-copied` / `report-mailed` / `report-manual`; Escape, ✕ and tap outside close it). Texts `bug.*` keys.
- Where (1A): Quiz Center review, Yanlış defterim review, practice exam review and Yazılıya hazırlık under the model answer (open-ended and paper rounds).
  Never while a question is being answered. The button is on the left (Menti's chat button covers the right corner).
- The e-mail goes to `CONTACT_EMAIL` (moved to `about-shared.tsx`, re-exported by about-page). Its text is always Turkish (it is for the teacher): kind,
  note, question id, grade, subject, topic, outcome, screen, reading text, question, options, the app's answer, the student's answer (or "boş"),
  model answer, site and date; long texts are cut. The site sends nothing itself and saves nothing; no new storage key. `about.privacy8` explains it.

## Real "Çalışma haftan" card (Stage 36E; teacher noticed the home hero card never changed; chose 1A = real week; samples approved)
- Before: a fixed example (days 12–16, "Biyo · 20 dk tekrar", made-up bars, an "Örnek" label) plus an empty decoration box. Now `src/pages/home-week.tsx`
  (`HomeWeekCard`, `home-week`, inside the hero's `float-card`) with `buildHomeWeek` / `mondayOf` in `home-today-model.ts` (pure, tested) and the shared
  read-only hook `useHomeTodayData` (home-today.tsx). Same data and rules as Progress Tracker and the streak (`buildActivity`): quizzes, practice exams,
  cards, ticked planner sessions, prep steps.
- Shows: today's date (`home-week-date`), this week Monday–Sunday with today marked and a dot on days with activity (`home-week-days`, `data-active`),
  the last 7 days as bars with counts (`home-week-bars`, `data-total`), "{days} gün çalıştın · {count} etkinlik" (`home-week-summary`), "Planından X / Y oturum bitti"
  (`home-week-plan`, only while the plan's last day is at most 6 days ago; breaks not counted), next unticked planner session from today on
  (`home-week-session`, missed ones skipped) and the nearest Exam Calendar exam (`home-week-exam`). No plan → "Henüz planın yok." + `home-week-make-plan`.
  Nothing ever saved → `home-week-empty` "Henüz çalışma kaydın yok." + `home-week-solve` (no bars). Dark strip links to Progress Tracker (`home-week-progress`).
- The empty box is gone; the floating "Her seferinde bir iş" note is hidden on phones (it covered the card). Texts `home.week.*` (the old `home.card*` example
  texts were removed). Read only: nothing written, no new storage key.

## New Year theme "Yılbaşı teması" (Stage 37; teacher chose 1A = on by date, 2A = ❄ choice remembered, 3A = snow on the home page only, then B = the whole site red)
- `src/season/season-model.ts` (pure, tested: `isNewYearSeason` 20 Dec – 3 Jan every year, `isNewYearDay` 31 Dec / 1 Jan, `daysToNewYear`, `newYear`,
  `yearWithDe` "2027’de", `seasonGreeting`, `seasonChoice`, `saveSeasonChoice` never overwrites an unreadable value) and `src/season/season.tsx`
  (`SeasonProvider` once in App.tsx: class `season-newyear` on `<html>` and the `theme-color` meta `#662927` while active; `SeasonButton` ❄
  `button-season` next to the moon button from 640 px, `button-season-mobile` row in the phone menu; `SeasonSnow` `season-snow` on the home hero
  only, behind the text (-z-10), 42 fixed flakes + a string of lights, still with reduced motion; `useSeasonGreeting`).
- Menti (`menti.tsx`, teacher approved): a red hat `menti-season-hat` and the scarf paths `menti-scarf` turn red only under `html.season-newyear` (index.css).
  Home greeting: "Merhaba, ben Menti! Yeni yıla {count} gün kaldı; …" (20–30 Dec, not at night), "Mutlu yıllar! 2027’de de birlikte çalışalım." (31 Dec, 1 Jan).
- Whole site red (B): `src/season/season-colors.css` is GENERATED by `node scripts/theme/make-season-css.mjs` from every colour class (teal family,
  OKLCH hue 165–225 → red hue 25, same lightness, chroma ×1.9; light and dark mode); greens, orange, greys and Menti keep their colours.
  Re-run it after adding or changing colour classes (`stage37-model` fails when it is out of date). Contrast checked: stage20 and stage29c run
  on 23 Dec pass every contrast check (stage20's "teal margin line" rule is expected to differ in the season).
- Saved: `ai-exam-survival:season:v1` = plain text `off` / `on`, only on a ❄ tap (teacher approved, 2A). A setting like the theme: in
  `APP_STORAGE_KEYS` (now 13), not student data for the guide or "nothing to back up"; restore accepts only on/off.

## Study reminders "Çalışma hatırlatmaları" (Stage 38; teacher chose 1A = notification in the installed Android app + a home card everywhere, 2A = four kinds, 3A = 18:00; samples approved)
- No server: a web page cannot promise a notification at a fixed time. `src/reminders/reminder-model.ts` (pure, tested): settings (`readReminderSettings`,
  `saveReminderSettings` never overwrites an unreadable value), messages `messageFor` (exam in the Exam Calendar tomorrow → "Yarın Matematik yazılın var"
  (link `quiz-center#yazili`); a streak of 2+ that ends today → "Çalışma serin N gün!"; else "Bugün henüz çalışmadın" + "LGS’ye / YKS’ye N gün kaldı" only for
  grade 8 / 12 (`bigExamFor`, grade from the newest quiz, practice exam or calendar exam: `reminder-facts.ts`); nothing on a day with activity, same rule as
  the streak), `buildSummary` (the message of each of the next 14 days), `inWindow` (chosen hour until 22:00, never 22–08), `notificationNow`, `cardNow`.
- `src/reminders/reminders.tsx`: `ReminderBox` (Study Planner, under the focus timer: `reminder-box` with `data-support` background / install / none,
  hours `button-reminder-hour-<h>`, `button-reminder-on` (asks for notification permission only where background notifications exist), `button-reminder-off`,
  `button-reminder-test` (only with permission), notes `reminder-note`, `reminder-denied`, `reminder-cannot-read`), `ReminderCard` (home page above the
  countdown: `home-reminder` with `data-kind`, `home-reminder-go`, `button-home-reminder-hide` = hiddenDay) and `ReminderKeeper` (App.tsx: after every page
  change, tab hide and setting change it writes the summary to Cache Storage while on, or deletes it and unregisters the background sync while off).
- `pwa/service-worker.js`: keeps `ai-exam-survival-reminders-v1`; `periodicsync` tag `study-reminder` (Chrome, installed app only; the browser picks the time,
  some days none) shows at most one notification a day (state `__reminders/state.json`), not while a page of the app is visible; `notificationclick` opens the
  link. Its rule between `REMINDER-RULE-START/END` is run by `stage38-model` against `notificationNow`. iPad, iPhone and most computers: only the home card.
- Texts `reminder.*` (22) and `about.privacy9`. In `APP_STORAGE_KEYS` (now 14); not student data for the guide or "nothing to back up"; restore accepts
  only a readable setting. Headless Chromium says "denied" for notifications even when granted: `stage38-test` replaces `Notification` with a stand-in.

## Before promoting the site (Stage 39; teacher asked for a full review before advertising outside the school)
- Review (26 Dec 2026): every page on phone, tablet and computer, TR and EN, at the real date: no errors, no broken links, no sideways
  scrolling; Lighthouse accessibility 100, SEO 100. An automatic scan of every question found no real problem. The biggest remaining risk is a
  wrong answer that only a subject teacher can spot: the teacher chose 2C = no question review now (a wider group of teachers is needed).
- 39A (teacher chose 1B; samples approved): the coach is shown as "Çalışma Koçu" / "Study Coach" (route `/ai-study-coach`, keys and saved data
  unchanged); home badge and About say "Ortaokul ve lise öğrencileri" / grades 8–12 and "bir okulun AI Kulübü" (no "okulumuzun"); the made-up
  "M J A" avatar circles on the home hero are gone; Quiz Center no longer calls its questions "örnek" ("Testi başlat"; "canlı yapay zekâ yok"
  once; the side note points to "Hata bildir"); no text smaller than 12px (`stage39-model` checks the classes); the footer
  "Hakkında · Gizlilik" link is at least 24px tall. Nothing saved changed; no new storage key.

## Promotion materials (Stage 40; teacher chose B social media pictures, C presentation, D ready messages; 1A = in `promo/`, 2A = PDF only, 3A = Turkish slides; samples approved)
- `promo/` (not part of the site): `promo-content.ts` (pure: `promoFacts()` counts Quiz Center questions, open-ended questions, ready decks/cards and
  dictionary words from the app's code; texts of `posts`, `STORIES`, `slides`, `messagesMarkdown`), `make-promo.cjs` (takes phone screenshots from a
  built copy of the site at a fixed date outside the season, light theme, no student data; draws the pictures in the Stage 26 colours with Menti; QR code
  with `qrcode`), `README.md` (how to remake). Output in `promo/out/`: 5 posts 1080×1080, 2 stories 1080×1920, `sunum.pdf` (8 slides 16:9, Turkish,
  QR on the last), `mesajlar.md` (4 messages TR + EN: short message, letter for school / MEM with [placeholders], eTwinning, call for question review),
  `facts.json`. Root dev tools `qrcode` 1.5.4 and `jsqr` 1.4.0 (promo and its test only).
- `stage40-model` fails when `promo/out` is out of date (numbers changed; remade in Stage 44C: 5,143 questions): run `node promo/make-promo.cjs <site address>`. It also checks: no "onaylı",
  no school names on pictures/slides ("Bir okulun AI Kulübü"), nothing that goes out of date, sizes, 8 PDF pages, the QR code opens the site.

## Exam schedule from a photo (Stage 34; teacher chose 1A = on-device reading, 2A = calendar + plan, 1B = box on Exam Calendar + link on Study Planner, 3A = choose the class)
- `src/pages/exam-scan.tsx` (`ExamScan`): box "Yazılı takvimini fotoğraftan ekle" (`exam-scan`, `id="scan"`) on Exam Calendar under the month view;
  Study Planner has a small link box above its first card (`planner-scan-link`, `link-planner-scan` → `/exam-calendar#scan`).
  Steps (`data-step`): idle (photo button `button-scan-photo` = `input-scan-photo accept="image/*"`, camera or gallery; `button-scan-type` = type by hand)
  → reading (progress) → check (editable rows `scan-date-n`, `scan-subject-n`, `scan-slot-n`, remove `button-scan-remove-n`, `button-scan-add-row`,
  grade `select-scan-grade`, class picker `button-scan-group-n` when the photo has several classes; orange = unsure or empty; nothing saved)
  → "Takvime ekle" (`button-scan-save`) → "Çalışma programını oluşturayım mı?" (daily minutes, `button-scan-plan`; with a plan: warning
  `exam-scan-replace` "Yeni plan onun yerine geçer"; unreadable plan: note, no button, never written over) → done (`link-scan-planner`).
- Reading (`exam-scan-ocr.ts`): tesseract.js 5.1.1 (Apache-2.0), loaded only on the first photo (dynamic import), Turkish `tur` 4.0.0_best_int.
  The worker, engine (SIMD and plain) and language file are the site's own files under `ocr/` (copied from node_modules at build time by
  `pwa/ocr-plugin.ts`; about 6 MB downloaded once), never a CDN; `cacheMethod: 'none'` (no IndexedDB). The service worker does not precache
  them (`vite-plugin.ts` skips `ocr/`) but keeps them in `ai-exam-survival-ocr-5.1.1` once used, so it works offline later (rename the cache
  when the library changes). The photo is drawn on a canvas, cleaned (`exam-scan-image.ts`: black-and-white by local light, table lines removed)
  and read with PSM 4 + rotateAuto; when the cleaned copy gives fewer than 3 date rows the photo itself is read too and the better text is used.
  The photo is never uploaded or saved.
- Parser `exam-scan-model.ts` (pure, tested): dates 05.01.2027, 5/1/2027, 05-01-27, 5 Ocak 2027, and 5.1 / 5 Ocak without a year (next one
  from a month ago); subjects from Turkish school names to the saved names (İnkılap → Revolution History, Türk Dili ve Edebiyatı → Literature,
  Fen Bilimleri → Science; Sosyal Bilgiler, Görsel Sanatlar, Müzik … → Other with the name as title); time HH:MM or "N. ders" (saved in notes);
  grade from "8. SINIFLAR" or the chosen class; "2. yazılı" round from the title. Grade columns ("7. SINIF 8. SINIF") split by cells; dates read
  as their own block are used in order (orange unless the day name matches). A wrong day name or a date far away = orange.
- Saving: ordinary exams in `exam-calendar:v1` (title "Türkçe 2. yazılı" / "Turkish 2. written exam" in the language in use; same grade +
  subject + date = skipped). The plan uses the planner's own `generateWeeklyStudyTasks` (`planFromExams`: one subject per subject with its first
  exam from tomorrow on, difficulty medium, topics "Yazılı konularını tekrar et") and is written to `study-planner:v1` only after "Evet".
  No new storage key. Texts `scan.*`; `about.privacy7` says the photo is read only on the device.
- The teacher sent a real school schedule (22 Dec 2026): "5.Oca.26" dates (short month names; the reader sometimes gives "0ca" / "0Oca"),
  the year 26 written for January 2027 (fixed by the day names: `fixedYear`, note `exam-scan-year-fixed`), electives "SEÇ. …", Sosyal Bilgiler and
  Teknoloji ve Tasarım (→ "Other" with their names; two "Other" exams on one day are kept apart by title), classes 8A–8D on every row (no picker),
  one date read as "4 60326" (guessed from its day name and the next row, orange). All 10 exams right. Lessons and dates read as two blocks
  are paired in order (sure only when the counts match). The photo is not stored; its OCR text is in `stage34-model`.
- Test photos `tests/data/stage34/` (made for the tests, see its README; `school-real-layout` copies the teacher's school layout without its name and logos).

## Countdown and streak on the home page (Stage 28A; teacher chose 1A = LGS and YKS both, 2A = home page only)
- `src/pages/home-today-model.ts` (pure, tested) and `src/pages/home-today.tsx` (`HomeToday`, in `App.tsx` right under the home hero):
  card "Sınavlara kalan gün" (`home-countdown`: `countdown-lgs-days`, `countdown-yks-days`, nearest Exam Calendar exam `countdown-calendar`)
  and card "Çalışma serisi" (`home-streak`: value, best, 7-day row, Menti message by tone start / today / keep / restart, links to Quiz Center
  and Progress Tracker). Texts are `home.today.*` keys.
- Official dates in `BIG_EXAMS` (checked 10 Dec 2026): LGS 13 June 2027 (MEB announcement), YKS TYT 19 June, AYT and YDT 20 June 2027
  (ÖSYM 2027 calendar PDF). A row disappears after its (last) exam day; add the 2028 dates when MEB and ÖSYM announce them.
- Streak = the Progress Tracker rule (days in a row up to today or yesterday). Stage 28A added finished practice exams (exam mode
  `finishedAt`) as days with activity, counted as quizzes in the weekly chart (`examDates` parameter of `buildActivity` / `buildOverview`).
- Read only (getItem): no new storage key, nothing written.

## Visitor counter (Stage 28B; teacher chose to show the number on the site and to see details on goatcounter.com)
- GoatCounter account `aiexamsurvival` (made by the teacher; "Allow adding visitor counts" turned on; Claude never has the password).
  `src/analytics/visit-counter.ts` (pure, tested) and `visit-counter-ui.tsx`: `VisitTracker` (mounted once in `App.tsx` next to
  `UsageGuide`) sends a 1×1 image request to `https://aiexamsurvival.goatcounter.com/count` for every opened page (path, title,
  referring site only, screen size, cache buster), only on aiexamsurvival.com.tr / www and never when `navigator.webdriver` is true
  (tests, dev and previews never count). No count.js, no cookies, no storage. `VisitTotal` at the bottom of the home footer
  (`visit-total`): "Bu site şimdiye kadar {count} kez ziyaret edildi." from `/counter/TOTAL.json` (GoatCounter caches it up to 4 hours);
  asked for only on the real site with the same rule as counting (so tests and previews never contact GoatCounter); hidden when it cannot be read. The service worker leaves GoatCounter requests alone.
- Privacy: `about.privacy3` says what is sent and that GoatCounter stores no IP address or browser string (checked in the GoatCounter
  source docs: sessions.md, gdpr.md); `about.updated` = Aralık 2026. Tests answer GoatCounter's addresses inside the browser
  (`stage28b-test` maps aiexamsurvival.com.tr to the local server).

## Wrong-answer notebook "Yanlış defterim" (Stage 29A; teacher chose 1A = own small key, 2 = blanks in practice exams count too)
- `src/pages/mistakes-model.ts` (pure, tested) and `src/pages/mistakes-notebook.tsx` (`MistakeNotebook`, in Quiz Center under the quiz
  setup card, above the exam mode; hidden during a quiz or an exam; while a round is open, the quiz card, exam mode and history are hidden).
- Worked out from saved data: Quiz Center attempts (last 30) and finished practice exams (last 20). A question is in the notebook when its
  latest answer was wrong (or blank in a practice exam); a right answer later (normal quiz, exam or notebook round) takes it out.
  Groups: grade + subject (`quiz-<grade>-<subject>`) and exam tests (`exam-<section>`, names `mistakes.exam.*` such as "TYT · Türkçe").
  A round = up to 10 questions of one group, newest first, one at a time ("Deftere dön" saves nothing); then summary + review with explanations.
- Only the notebook writes `mistakes:v1`; keys of questions no longer in any saved attempt or exam are dropped. An unreadable value is shown
  as a note (`mistakes-cannot-save`) and never overwritten. The key is in `APP_STORAGE_KEYS` (delete) and the guide's student keys.

## Back up and restore (Stage 29B; teacher chose 1B = About + a box on Progress Tracker, 2A = the backup replaces this device's data)
- `src/backup/backup-model.ts` (pure, tested) and `src/backup/backup-ui.tsx`: `BackupPanel` on About ("Kayıtlarım · Yedekle ve geri yükle",
  `about-backup`, above "delete all my data") and `BackupLink` at the bottom of Progress Tracker (`progress-backup`: download button + link to About).
- Backup file `ai-exam-survival-yedek-YYYY-MM-DD.json` = `{app: "ai-exam-survival", version: 1, createdAt, data: {key: raw saved text}}` for every key in
  `APP_STORAGE_KEYS` that exists (raw text, so shapes never change). Only the language choice or the guide note = "nothing to back up".
  Made with a Blob download on the device; nothing is sent anywhere. Downloading writes nothing (Progress Tracker stays read-only).
- Restore: choose a file → summary (date, tests, practice exams, decks, calendar exams, plan, settings) and the warning → "Evet, geri yükle" removes
  this app's keys and writes the backup's (other sites' data untouched); if the browser refuses, everything is put back. A broken, foreign or
  too large (5 MB) file is refused and nothing changes. "Devam et" reloads the page. No new storage key.

## Dark mode (Stage 29C; teacher chose 1A = moon/sun button next to TR/EN, first visit follows the device, and sample A "Gece turkuazı")
- `src/theme/theme.ts` (pure, tested: `themeFor`, `saveTheme` never overwrites an unreadable value) and `src/theme/theme-switch.tsx`
  (`ThemeSwitch`, `button-theme`, labels `theme.toDark` / `theme.toLight`; follows the device while nothing is saved). The class
  `theme-dark` on `<html>`; a small script in `index.html` sets it before the first paint (no light flash).
- Colours: `src/theme/dark-colors.css` is GENERATED by `node scripts/theme/make-dark-css.mjs` from every colour class in `src`
  (OKLCH by role: light surfaces → dark teal surfaces, dark text → light text, light borders → dark borders; buttons, deep teal blocks
  and orange keep their colour; Menti keeps its drawing, only its bubble text follows). Re-run it after adding or changing colour
  classes: `stage29c-model` fails when the file is out of date. The light look is unchanged (stage20 still checks it).
- `stage29c-test` checks every page (tablet + phone, TR + EN, empty pages, quiz, exam, notebook, cards, guide, chat) for WCAG AA in dark mode.
- Backups include the theme choice; restoring accepts only `light` / `dark` for it.

## Grade 12 in Quiz Center (Stage 30; teacher chose 1A = the YKS questions replace the shared samples in grade 12, 2A = 4 options, YDT level: yes)
- `src/pages/quiz-bank-yks12.ts`: `YKS12_BANK` = every TYT (120), AYT (160) and active YDT (240) question as a grade 12 Quiz Center question (520; retired
  YDT and LGS questions are not used). No new questions. Ids `12-<subject>-yks-<exam id>` (e.g. `12-mathematics-yks-tyt-matematik-3`), so the exam
  question, its source and its reading text are found from a saved result (`examIdOf`, `yksSource`, `splitYksPrompt`); the saved data shape is unchanged.
- Subjects: Türkçe (TYT 40), Mathematics 80, Physics 21, Chemistry 20, Biology 19, Literature 24, History 26, Geography 22, Philosophy 17 (TYT Felsefe +
  AYT felsefe group; Felsefe now also in grade 12), Religion 11 + its 20 Maarif questions, English = YDT 240. The old shared samples are no longer
  offered in grade 12 (`seedsFor`), but saved results with them still show and are still translated.
- 4 options (`fourOptions`): the exam's 5 without one wrong option, never one the explanation talks about (only 5 explanations explain every option;
  then the last wrong one). Number answers (and I–V) keep the increasing order; other answers are moved over A–D by position.
- Topics = the exam test (`quizTopic`: "TYT · Temel Matematik", "AYT · Tarih-2", "AYT · Felsefe grubu"; Türkçe in three: anlam, paragraf, dil bilgisi;
  YDT by question type "YDT · Okuma"), each with 5+ questions; the exam's own topic is in the source line under each question and in the review
  ("Kaynak: TYT · Temel Matematik · Ters orantı", `quiz-yks-source`). Difficulty = position in the exam subject (thirds).
- Reading texts (Türkçe paragraphs, YDT texts) are joined to the prompt in saved data; `QuizPrompt` (`quiz-prompt.tsx`) shows the text as normal text
  (`quiz-yks-passage`) and the question in bold, in Quiz Center and in "Yanlış defterim".
- English level picker: `getQuizLevels(grade)`; grade 12 = A1–C1 + YDT (`button-quiz-level-ydt`, saved topic "YDT" for a whole-YDT quiz), no "general".
- Note `quiz.yksNote` (`quiz-yks-note`): practice-exam questions, 4 options, not made or approved by ÖSYM. `about.content2` updated. Never "ÖSYM onaylı".
- Same questions as the practice exams: a student may meet a question again in an exam (teacher knew). tyt-biyoloji-6's explanation named a letter
  ("B aynı …"); fixed, and `stage22b-model` now also catches "<letter> aynı".

## Felsefe and Din Kültürü in Quiz Center (Stage 22B-2b)
- New quiz subjects `Philosophy` (Felsefe, grades 10–11 only) and `Religion` (Din Kültürü ve Ahlak Bilgisi, grades 9–12),
  appended at the END of `QUIZ_SUBJECTS` (the answer letters of the older questions depend on the subject order). English
  labels "Philosophy" / "Religious Culture and Ethics"; saved values stay `Philosophy` / `Religion`. No shared samples
  (`QUESTION_SEEDS` empty): `getQuizSubjects(grade)` lists only subjects with questions; changing to a grade without the
  chosen subject goes back to the first subject. Smart Flashcards (shared subject list) and Progress Tracker rows include them;
  Study Coach and Exam Calendar are unchanged.
- `src/pages/quiz-bank-felsefe-din.ts`: 124 original questions (Felsefe 10: 20, 11: 24; Din Kültürü 20 per grade), every outcome
  covered; joined in `quiz-bank-meb.ts` (grade 12 now has MEB questions for Din Kültürü only). Ids `<grade>-philosophy-meb-<n>`,
  `<grade>-religion-meb-<n>`. Programs: tymm.meb.gov.tr/ogretim-programlari (the Din Kültürü program is not on the frame-plan
  page; found with `/Ders/GetDerslerBySinif?sinifId=11..14&kademe=3`, sinifId 11 = grade 9). Official list for the tests:
  `tests/data/meb-fel-dkab-outcomes.json` (FEL 10 + 12, DKAB 20 + 17 + 16 + 20 outcomes). Verse questions use short meal wording:
  the Din Kültürü teacher's check is welcome. Never write "MEB onaylı".

## About and Privacy (Stage 17)
- `src/pages/about-page.tsx` at `/about`; texts are `about.*` keys. Every page footer has a small “Hakkında · Gizlilik” link
  (`FooterAboutLink`, test id `link-footer-about`) added inside the footer text, so the footer layout stays the same.
- Says “AI Kulübü” only (no school or student names, teacher's choice). Contact: aiexamsurvival@gmail.com (teacher approved).
- Privacy text must stay true: no account, no server, data only in this browser, no ads, no cookies; page visits are counted with
  GoatCounter (Stage 28B, `about.privacy3`); GitHub Pages and Google Fonts can see the IP address. Update it if any of this changes. MEB note: questions are not approved by MEB
  (`about.content1` names grades 9, 10, 11, Felsefe (10–11), Din Kültürü (9–12) and English A1–C1; mistakes can be reported by e-mail).
- “Delete all my data on this device” (teacher approved): asks first, then removes only the keys in `APP_STORAGE_KEYS`
  (the 14 saved-data keys above). A model test checks the list matches every key used in the code.

## Chat with Menti (Stage 18)
- `src/components/menti-chat.tsx` (mounted once in `App.tsx`, so it is on every page): round Menti button bottom-right
  (`menti-chat-button`), opens a chat window (bottom sheet on phones, small window on tablets). Escape/close button closes it.
- Rules and texts: `src/components/menti-chat-model.ts` (pure, tested). `intentOf(text)` = keyword stems after `normalize()`
  (Turkish letters folded); safety words (self-harm, bullying) always win and answer with a trusted adult, rehber öğretmen
  and 112, without quick buttons. Quick buttons: today, exams, weak topics, cards, how to study, mood, anxiety, app help.
- Personal facts come from the Progress Tracker readers (`readAllSources`, `buildTopicResults`, `buildExamReadiness`,
  `buildPlannerWeek`): only real saved numbers, never estimates. Every answer links to a tool (focus link scrolls to
  `#focus-timer`). Read only (`getItem`); the conversation is kept in memory only and is gone after a refresh.
- Menti says it is a mascot that works with rules, not a live AI and not a person. Texts in `CHAT_TEXTS` (tr/en, same keys).

## Where we are
- Done: Stages 1–8B, all tested on the tablet and approved by the teacher.
- Stage 9 (website): done, merged into `main` (PR #1), deployed, tested on the tablet and approved by the teacher.
  The site updates on every push to `main`.
- Stage 10 (Menti mascot): done, merged into `main` (PR #2), deployed, tested on the tablet and approved by the teacher.
- Stage 11 (Turkish quiz questions and starter decks): done, merged into `main` (PR #3), deployed, tested on the tablet
  and approved by the teacher.
- Stage 12 (custom domain): done, merged into `main` (PR #4). DNS set at METUnic, custom domain saved in Settings → Pages,
  workflow re-run (built with BASE_PATH=/). The site is live at https://aiexamsurvival.com.tr/ (teacher confirmed).
- Stage 13 (focus timer, calm sounds, new Menti moods): done, merged into `main` (PR #5), deployed, tested on the tablet
  and approved by the teacher.
- Stage 14 (no duplicate deck names, Menti study advice): done, merged into `main` (PR #6), deployed, tested on the tablet
  and approved by the teacher.
- Stage 15A (grade 9 MEB questions: Mathematics, Physics, Chemistry, Biology): done, merged into `main` (PR #7), deployed,
  tested on the tablet and approved by the teacher. Review list given to the subject teachers (their check is still going on).
- Stage 15B (grade 9 History, Geography, Türk Dili ve Edebiyatı): done, merged into `main` (PR #8), deployed, tested on the
  tablet and approved by the teacher. English and Din Kültürü left out (English plan only as RAR; Din Kültürü plan not on the page).
- Stage 16A (grade 10 MEB questions: Mathematics, Physics, Chemistry, Biology): done, merged into `main` (PR #9), deployed,
  tested on the tablet and approved by the teacher. Review list given to the teacher.
- Stage 16B (grade 10 History, Geography, Türk Dili ve Edebiyatı): done, merged into `main` (PR #10), deployed,
  tested on the tablet and approved by the teacher.
- Stage 17 (About and Privacy page): done, merged into `main` (PR #11), deployed, tested on the tablet and approved
  by the teacher.
- Stage 18 (chat with Menti, rule-based, no live AI): done, merged into `main` (PR #12), deployed, tested on the tablet
  and approved by the teacher.
- Ideas discussed for later (not approved yet): install as an app (PWA); live AI only later, with school approval, a small server
  to hide the key and a spending cap.
- Stage 19A (grade 11 MEB questions: Mathematics, Physics, Chemistry, Biology): done, merged into `main` (PR #13), deployed,
  tested on the tablet and approved by the teacher. Review list given to the teacher.
- Stage 19B (grade 11 History, Geography, Türk Dili ve Edebiyatı): done, merged into `main` (PR #14), deployed,
  tested on the tablet and approved by the teacher. Review list given to the teacher.
- Stage 20 (calm design): split by the teacher into 20A (colours + fonts, approved) and 20B (light interface touches, "not all at
  once"; show 2 samples of the home page and one tool page first). Samples shown: A, B, C, then B2, D, E; teacher chose B.
  20A: done, merged into `main` (PR #15), deployed, tested on the tablet and approved by the teacher.
  20B: teacher said the site felt "AI-made"; samples A (Sade Defter) and B (Okul Defteri) shown, teacher chose B and asked
  for simpler slogans. Done, merged into `main` (PR #16), deployed, tested on the tablet and approved by the teacher.
- Stage 21A (English A1–C1 grammar + vocabulary, 250 questions, Turkish explanations, 5 level word decks; samples shown and
  approved first; the teacher, an English teacher, reviewed all of it): done, merged into `main` (PR #17), deployed,
  tested on the tablet and approved by the teacher. The "öğretmen kontrolü sürüyor" note was removed from all subjects at the teacher's request.
- Stage 21B (English reading + listening, 105 questions, 15 recorded listening texts; samples shown first, voices chosen
  with the teacher): done, merged into `main` (PR #18), deployed, tested on the tablet and approved by the teacher.
- Stage 22 split by the teacher into 22A TYT, 22B AYT, 22C YDT. Results saved (last 20, new key approved); open to everyone
  with a "12. sınıf · YKS" label. 22A (120 TYT questions, mini and full timed exams; samples shown and approved first):
  done, merged into `main` (PR #19), deployed, tested on the tablet and approved by the teacher.
- 22B split by the teacher into 22B-1 Sayısal and 22B-2 Sözel; Felsefe and Din Kültürü join the normal Quiz Center subjects
  with 22B-2. 22B-1 (80 AYT Sayısal questions; samples shown and approved first): built and tested, backup tag
  `backup/before-stage-22b1` (local only); merged into `main` (PR #20), deployed, tested on the tablet and approved by the
  teacher (one explanation/option mismatch found and fixed in PR #21).
- 22B-2 split by the teacher into 22B-2a (80 AYT Sözel questions, Sözel and EA minis, full AYT) and 22B-2b (Felsefe and
  Din Kültürü in Quiz Center, grade-specific MEB questions). 22B-2a (samples shown and approved first): built and tested,
  backup tag `backup/before-stage-22b2a` (local only); merged into `main` (PR #22), deployed, tested on the tablet and approved by the teacher.
  22B-2b (124 Felsefe and Din Kültürü questions; samples shown and approved first, teacher chose one stage): built and tested,
  backup tag `backup/before-stage-22b2b` (local only); merged into `main` (PR #23), deployed, tested on the tablet and approved by the teacher.
- 22C (YDT English; plan and 5 samples shown and approved; teacher asked for more questions and chose 240 = 3 full YDTs):
  built and tested, backup tag `backup/before-stage-22c` (local only); merged into `main` (PR #24), deployed.
- 22C-2 (YDT sets in the real ÖSYM booklet layout, 45 new questions incl. the missing "Durumda söylenecek söz" type;
  samples shown and approved): built and tested, backup tag `backup/before-stage-22c-2` (local only); merged into `main` (PR #25), deployed,
  tested on the tablet and approved by the teacher.
- 22D (YDT word decks, 300 words from the real booklet word count; teacher asked for frequent words from a reliable source;
  sample deck and lists shown and approved): built and tested, backup tag `backup/before-stage-22d` (local only); merged into `main` (PR #26), deployed, tested on the tablet and approved by the teacher.
- 22D tablet test approved by the teacher. Next, planned with the teacher (plan shown; teacher chose 25 cards per deck, all subjects,
  keep grade 12; split and order approved the next day): grade decks from the MEB Maarif programs on tymm.meb.gov.tr
  (PDFs at `https://tymm.meb.gov.tr/assets/pdf/<pdf name from /Ders/GetDerslerBySinif>`). English: one deck per theme from the theme's
  official "Target Vocabulary" (grade 9: 8, 10: 8, 11: 8, 12: 6 themes; program `ingilizce_9_12_ogretim_programi.pdf`). Other subjects:
  one deck per subject per grade from the units' "Anahtar Kavramlar" (filled up to 25 with terms from the outcomes, marked as such);
  front = concept, back = short Turkish definition; grade 12 History = T.C. İnkılap Tarihi ve Atatürkçülük. 64 decks, 1,600 cards.
  Proposed split: 22E English (30 decks; show grade 9's 8 decks first), 22F Mat/Fiz/Kim/Biy (16), 22G Tar/Coğ/Edb/Fel/Din (18).
  A "Sınıfıma göre desteler" box filtered by grade; added only on tap; no new storage key. 22E: grade 9 sample (8 decks) shown and approved; built and tested, backup tag `backup/before-stage-22e` (local only); merged into `main` (PR #27), deployed, tested on the tablet and approved by the teacher. 22F: grade 9 sample (4 decks) shown and approved; built and tested, backup tag `backup/before-stage-22f` (local only); merged into `main` (PR #28), deployed, tested on the tablet and approved by the teacher. 22G: grade 9 sample (4 decks) shown and approved; built and tested, backup tag `backup/before-stage-22g` (local only); merged into `main` (PR #29), deployed, tested on the tablet and approved by the teacher. All 64 grade decks (1,600 cards) are done.
- Stage 23 (install as an app, PWA; plan and samples shown, teacher chose icon A and the button place): built and tested,
  backup tag `backup/before-stage-23` (local only); merged into `main` (PR #30), deployed, tested on the tablet and approved by the teacher. All planned stages (1–23) are done.
- After Stage 23 (teacher agreed): a 1–2 week pause while students use the site; only corrections from students and subject
  teachers in that time. Then, proposed as the next stage (plan and samples first, not approved yet): grade 12 in Quiz Center
  using the existing TYT/AYT/YDT questions per subject (the Maarif program reaches grade 12 only next year, so no new grade 12
  Maarif questions this year). Live AI not recommended for now.
- Stage 24 ("Nasıl kullanılır?" guide; suggestion came during the pause; plan shown, teacher chose B = opens by itself once, left the
  button places to Claude; samples approved): built and tested, backup tag `backup/before-stage-24` (local only); merged into `main` (PR #31), deployed, tested on the tablet and approved by the teacher.
- Stage 25 (Turkish subjects in Study Planner and Exam Calendar; teacher noticed "İngilizce Dil ve Edebiyatı", İspanyolca …; plan approved,
  teacher added İnkılap Tarihi and Sağlık Bilgisi): built and tested, backup tag `backup/before-stage-25` (local only); merged into `main` (PR #32), deployed, tested on the tablet and approved by the teacher.
- Design skill (PR #33, merged): UI UX Pro Max installed as a project skill. A first indigo preview, then three variants made by three
  sub-agents (A indigo clay 51, B calm teal 53, C bright blue-yellow 48 of 60; scores from the stage20/stage24 tests plus Claude's review).
- Stage 26 ("Sakin turkuaz" look = variant B; plan approved, icon background follows the new deep teal): built and tested, backup tag
  `backup/before-stage-26` (local only); merged into `main` (PR #34), deployed, tested on the tablet and approved by the teacher.
- Grade 8 (teacher's idea; plan approved: 27A grade 8 + 90 LGS questions, then 27B LGS exam, 27C decks; 6 sample questions approved):
  27A built and tested, backup tag `backup/before-stage-27a` (local only); merged into `main` (PR #35), deployed, tested on the tablet and approved by the teacher.
  27B (LGS exam mode; teacher chose A: 90 new questions; samples approved): built and tested, backup tag `backup/before-stage-27b` (local only); merged into `main` (PR #36), deployed, tested on the tablet and approved by the teacher. 
  27C (grade 8 decks; plan and samples approved, teacher chose A = fill English decks from the unit's language examples and asked for
  40 cards per deck): built and tested, backup tag `backup/before-stage-27c` (local only); merged into `main` (PR #37), deployed, tested on the tablet and approved by the teacher. Stage 27 (grade 8) is done.
- Stage 28 (teacher's idea "Seri takibi ve sayaç"; split: 28A countdown + streak, 28B visitor counter): 28A plan (1A, 2A) and samples
  approved; built and tested, backup tag `backup/before-stage-28a` (local only); merged into `main` (PR #38), deployed, tested on the tablet and approved by the teacher.
  28B (GoatCounter; teacher made the account `aiexamsurvival`; plan and samples approved): built and tested, backup tag
  `backup/before-stage-28b` (local only); merged into `main` (PR #39), deployed, tested on the tablet and approved by the teacher. Stage 28 is done.
- Stage 29 (teacher chose ideas 2, 3, 4 on 11 Dec 2026, in that order): 29A wrong-answer notebook (plan 1A + blanks, samples approved): built and
  tested, backup tag `backup/before-stage-29a` (local only); merged into `main` (PR #40), deployed, tested on the tablet and approved by the teacher. 29B back up / restore as a file (plan 1B 2A,
  samples approved): built and tested, backup tag `backup/before-stage-29b` (local only); merged into `main` (PR #41), deployed, tested on the tablet and approved by the teacher. 29C dark mode (plan 1A; samples A "Gece turkuazı"
  and B "Yumuşak gri" shown, teacher chose A): built and tested, backup tag `backup/before-stage-29c` (local only); merged into `main` (PR #42), deployed, tested on the tablet and approved by the teacher. Stage 29 (ideas 2, 3, 4) is done.
- Stage 30 (grade 12 in Quiz Center from the TYT/AYT/YDT questions; idea 1; plan 1A 2A + YDT level, samples approved): built and tested,
  backup tag `backup/before-stage-30` (local only); merged into `main` (PR #44), deployed, tested on the tablet and approved by the teacher.
- Stage 31 (teacher: grade 8 should be unit based, both decks and questions; plan 1C 2A 3A 4A): 31A grade 8 unit decks (sample deck
  "Fen Bilimleri – Basınç" approved): built and tested, backup tag `backup/before-stage-31a` (local only); merged into `main` (PR #46), deployed, tested on the tablet and approved by the teacher.
  31B (plan 1A 2A, samples approved): 31B-1 Matematik + Fen built and tested, backup tag `backup/before-stage-31b1` (local only); merged into `main` (PR #47), deployed, tested on the tablet and approved by the teacher.
  31B-2 Türkçe + İnkılap + Din (1A, samples approved): built and tested, backup tag `backup/before-stage-31b2` (local only); merged into `main` (PR #48), deployed, tested on the tablet and approved.
  31B-3 English per unit (1A, samples approved): built and tested, backup tag `backup/before-stage-31b3` (local only); merged into `main` (PR #49), deployed, tested on the tablet and approved by the teacher. Stage 31 is done.
- Stage 32 ("Ünite karnem", grade 8 unit report; plan 1A 2A, samples approved): built and tested, backup tag `backup/before-stage-32` (local only); merged into `main` (PR #50), deployed, tested on the tablet and approved by the teacher ("Çalışıyor").
- Stage 33 ("Sınav dönemi"; teacher: grade 8 exam prep, grades 9–11 Maarif; plan 1A 2B 3B 4A): 33A grade 8 (samples approved, 1B = 3 open-ended
  questions per unit, plus printing): built and tested, backup tag `backup/before-stage-33a` (local only); merged into `main` (PR #51), deployed. Next, order chosen by the teacher (3A):
  Stage 34 exam dates from a photo → study plan (1A = on-device OCR with Tesseract, photo never leaves the device, check screen before saving;
  2A = add to Exam Calendar and build the Study Planner plan, ask before replacing a plan; plan 1B 2 3A approved): built and tested, backup tag
  `backup/before-stage-34` (local only); merged into `main` (PR #52), deployed; the teacher's real school schedule photo reads all 10 exams. Then 33B grades 9–11 Maarif open-ended questions in the ODSGM ortak yazılı format (plan 1A 2A 3A 4A and samples approved): 33B-1 grade 9 built and tested, backup tag `backup/before-stage-33b1` (local only); merged into `main` (PR #53), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 33B-2 grade 10 (1A = with Felsefe, samples approved): built and tested, backup tag `backup/before-stage-33b2` (local only); merged into `main` (PR #54), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 33B-3 grade 11 (1A, samples approved): built and tested, backup tag `backup/before-stage-33b3` (local only); merged into `main` (PR #55), deployed. Next ideas approved in this order (each needs a plan and samples first): 35A grade 9 English per unit in Quiz Center (plan 1A 2A 3A and samples approved: built and tested, backup tag `backup/before-stage-35a` (local only); merged into `main` (PR #56), deployed), 35B offline English–Turkish dictionary from the app's word lists (plan 1A 2A 3A and samples approved: built and tested, backup tag `backup/before-stage-35b` (local only); merged into `main` (PR #57), deployed), 35C focus mode (fullscreen, leave-tab notice, Android screen pinning steps; plan 1B 2A 3A and samples approved: built and tested, backup tag `backup/before-stage-35c` (local only); merged into `main` (PR #58), deployed; fix for the closed pinning box merged in PR #59). After the teacher asked for a professional review (22 Dec 2026), proposed 36A quick wins, 36B faster first load, 36C Quiz Center tabs, 36D "Hata bildir" per question. 36A (1B 2B, samples approved): built and tested, backup tag `backup/before-stage-36a` (local only); merged into `main` (PR #60), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 36B (plan approved, "Yükleniyor…"): built and tested, backup tag `backup/before-stage-36b` (local only); merged into `main` (PR #61), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 36C Quiz Center tabs (plan 1A 2B 3B, samples approved): built and tested, backup tag `backup/before-stage-36c` (local only); merged into `main` (PR #62), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 36D "Hata bildir" per question (plan 1A 2A 3A, samples approved): built and tested, backup tag `backup/before-stage-36d` (local only); merged into `main` (PR #63), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 36E real "Çalışma haftan" card on the home hero (teacher noticed the sample card never changes; plan 1A = real week, last 7 days, next session/exam, empty state; samples approved): built and tested, backup tag `backup/before-stage-36e` (local only); merged into `main` (PR #64), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 37 New Year theme (plan 1A 2A 3A, samples approved, then colour B = whole site red): built and tested, backup tag `backup/before-stage-37` (local only); merged into `main` (PR #65), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 38 study reminders (plan 1A 2A 3A, samples approved): built and tested, backup tag `backup/before-stage-38` (local only); merged into `main` (PR #66), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 39 before promoting the site outside the school (full review; plan 1B 2C, samples approved): 39A built and tested, backup tag `backup/before-stage-39` (local only); merged into `main` (PR #67), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Promotion ideas for outside the school come after 39A. Stage 40 promotion materials (teacher chose B posts/stories, C presentation, D messages; plan 1A 2A 3A, samples approved): built and tested, backup tag `backup/before-stage-40` (local only); merged into `main` (PR #68), deployed (the site itself did not change). Google Search Console (teacher asked how; URL-prefix property, HTML tag method): the ownership tag `google-site-verification` is in `index.html` (`stage36a-model` keeps it), backup tag `backup/before-search-console` (local only); merged into `main` (PR #69), deployed; ownership verified by the teacher in Search Console (27 Dec 2026). `sitemap.xml` submitted by the teacher the same day. Stage 41 (teacher: the Yazılıya hazırlık Test provası repeats Test Merkezi questions; plan 1A 2A 3A, samples approved): 41A grade 8 (520 new questions) built and tested, backup tag `backup/before-stage-41a` (local only); merged into `main` (PR #70), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 41B grade 9 (430 new questions, 1A 2A, samples approved): built and tested, backup tag `backup/before-stage-41b` (local only); merged into `main` (PR #71), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 41C grade 10 (520 new questions, 1A 2A, samples approved): built and tested, backup tag `backup/before-stage-41c` (local only); merged into `main` (PR #72), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 41D grade 11 (360 new questions, 1A 2A, samples approved): built and tested, backup tag `backup/before-stage-41d` (local only); merged into `main` (PR #73), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 41 is done. Stage 42 YKS konu konu (teacher's idea after a grade 12 student said they use the site; plan 1A 2B 3B): 42A TYT Matematik (16 topics × 10, 120 new questions; samples approved): built and tested, backup tag `backup/before-stage-42a` (local only); merged into `main` (PR #74), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42B TYT Türkçe (13 topics × 10, 90 new questions; 1A 2A, samples approved): built and tested, backup tag `backup/before-stage-42b` (local only); merged into `main` (PR #75), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42C TYT Fen (teacher chose 1A = three parts): 42C-1 Fizik (9 topics × 10, 83 new questions; samples approved): built and tested, backup tag `backup/before-stage-42c1` (local only); merged into `main` (PR #76), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42C-2 Kimya (8 topics × 10, 73 new questions; samples approved): built and tested, backup tag `backup/before-stage-42c2` (local only); merged into `main` (PR #77), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42C-3 Biyoloji (8 topics × 10, 74 new questions; samples approved): built and tested, backup tag `backup/before-stage-42c3` (local only); merged into `main` (PR #78), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42D TYT Sosyal (teacher chose 1A = four parts): 42D-1 Tarih (8 topics × 10, 75 new questions; samples approved): built and tested, backup tag `backup/before-stage-42d1` (local only); merged into `main` (PR #79), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42D-2 Coğrafya (8 topics × 10, 75 new questions; samples approved): built and tested, backup tag `backup/before-stage-42d2` (local only); merged into `main` (PR #80), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42D-3 Felsefe (8 topics × 10, 75 new questions; samples approved): built and tested, backup tag `backup/before-stage-42d3` (local only); merged into `main` (PR #81), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 42D-4 Din Kültürü (6 topics × 10, 55 new questions; samples approved): built and tested, backup tag `backup/before-stage-42d4` (local only); merged into `main` (PR #82), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). TYT konu konu is done. Stage 43 new full TYT practice exams (1A 2A): built and tested, backup tag `backup/before-stage-43` (local only); merged into `main` (PR #83), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 44 AYT konu konu (teacher chose 1A = three parts 44A Sayısal, 44B Sözel/EA, 44C Felsefe grubu + Din; 2A = afterwards 2 new full AYT exams): 44A AYT Sayısal (44 topics × 10, 360 new questions; plan and samples approved): built and tested, backup tag `backup/before-stage-44a` (local only); merged into `main` (PR #84), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 44B AYT Edebiyat, Tarih, Coğrafya (31 topics × 10, 248 new questions; plan and samples approved): built and tested, backup tag `backup/before-stage-44b` (local only); merged into `main` (PR #85), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). 44C AYT Felsefe grubu and Din Kültürü (24 topics × 10, 222 new questions; 1A 2A, samples approved): built and tested, backup tag `backup/before-stage-44c` (local only); merged into `main` (PR #86), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 45 two new full AYT practice exams (1A 2A): built and tested, backup tag `backup/before-stage-45` (local only); merged into `main` (PR #87), deployed, tested on the tablet and approved by the teacher ("Çalışıyor"). Stage 46 term worksheets from MEB's "Yazılıya Hazırlanıyorum" layout (1A 2B, samples approved): 46A grade 9 built and tested, backup tag `backup/before-stage-46a` (local only); merged into `main` (PR #88), deployed. Next: 46B grade 10, 46C grade 11 (booklets received; each after the teacher's go-ahead).
- Next stage ideas proposed on 10 Dec 2026 (teacher chose 2, 3, 4): 1) grade 12 in Quiz Center from the
  existing TYT/AYT/YDT questions (recommended), 2) wrong-answer notebook (may need a new storage key, ask first), 3) back up / restore
  saved data as a file on the device, 4) dark mode (samples first, stage20 contrast test must stay green).
- Network: the personal environment also allows dokuman.osym.gov.tr, www.osym.gov.tr, dergipark.org.tr, www.wgtn.ac.nz
  (ÖSYM booklets and word-list sources for Stage 22D).
- Order approved by the teacher: 19A → 19B (grade 11 History, Geography, Literature) → Stage 20 new calm design (teacher asked
  for a softer, calmer, less "AI-looking" look; show 2–3 samples first; the "do not redesign" rule is lifted for that stage only,
  keep pages, navigation, modules, saved data and Menti) → Stage 21 English A1–C1 for every grade (21A grammar + vocabulary,
  21B reading + listening; listening was first planned with the browser's built-in speech, the teacher found it unnatural
  and approved recorded files made once with a free offline voice model; original texts)
  → Stage 22 grade 12 TYT / AYT / YDT exam mode for all subjects (original ÖSYM-style questions, timed mini exams, net =
  correct − wrong ÷ 4; no score or ranking estimates) → Stage 23 PWA. Teacher approved adding Felsefe (philosophy group) and
  Din Kültürü as new subjects (needed for TYT Sosyal / AYT); saved data shape stays the same.
  Corrections from the subject teachers whenever they arrive.
