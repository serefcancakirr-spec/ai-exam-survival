# Stage 34 test photos

Made for the tests (no real school, no student names): the HTML pages here were turned into pictures with Playwright.

- `one-class.jpg` (840 × 560): `one-class.html` as a slightly turned, blurred photo of one class's schedule.
- `two-classes-tilted.jpg` (2424 × 1364): `two-classes-tilted.html` at double size, then with ImageMagick a perspective
  (taken at an angle), a 3° turn, a shadow in the top left corner and a little blur:
  `convert multi.png -background '#ddd' -distort Perspective '0,0 40,30  2360,0 2300,0  0,1240 0,1240  2360,1240 2360,1200' -rotate 3 \( +clone -fill white -colorize 100 -fill '#00000030' -draw 'polygon 0,0 900,0 0,1300' -blur 0x60 \) -compose multiply -composite -blur 0x1.2 -quality 80 two-classes-tilted.jpg`
- `school-real-layout.jpg` (1408 × 895): `school-real-layout.html`, the layout of a real school schedule the teacher sent
  (school name and logos left out): "5.Oca.26" dates with the year 26 written for January 2027, electives ("SEÇ."), classes 8A–8D.
  The teacher's own photo is not stored in the repository; the text Tesseract read from it is in `tests/model/stage34-model.test.ts`.
