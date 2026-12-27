// Stage 40: promotion materials (teacher chose B social media pictures, C presentation, D ready messages; 1A 2A 3A; samples approved).
import { test } from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import {
  promoFacts, posts, slides, STORIES, START_STEPS, storyStats, messagesMarkdown, FOOTER_TR, SITE_URL, SITE_ADDRESS, CONTACT_EMAIL, num,
} from '../../promo/promo-content';
import { QUIZ_QUESTION_BANK } from '../../artifacts/ai-exam-survival/src/pages/quiz-question-bank';
import { DICTIONARY } from '../../artifacts/ai-exam-survival/src/pages/dictionary-model';

const PROMO = join(__dirname, '../../promo');
const OUT = join(PROMO, 'out');
const facts = promoFacts();

const pngSize = (file: string) => {
  const b = readFileSync(file);
  assert.equal(b.toString('ascii', 1, 4), 'PNG', file);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

const shownTexts = () => [
  FOOTER_TR,
  ...posts(facts).flatMap((p) => [p.label, p.title, p.highlight, p.text, ...p.chips]),
  ...START_STEPS.flat(),
  ...storyStats(facts).flat(),
  ...slides(facts).flatMap((s) => Object.values(s).flatMap((v) => (Array.isArray(v) ? v.flat() : typeof v === 'string' ? [v] : []))),
];

test('1. the numbers are counted from the app and the pictures were made with today’s numbers', () => {
  assert.equal(facts.quiz, QUIZ_QUESTION_BANK.length);
  assert.equal(facts.dict, DICTIONARY.length);
  assert.ok(facts.quiz > 3000 && facts.open > 600 && facts.decks > 100 && facts.cards > 4000 && facts.dict > 1000, JSON.stringify(facts));
  assert.deepEqual(JSON.parse(readFileSync(join(OUT, 'facts.json'), 'utf8')), facts,
    'promo/out is out of date: run node promo/make-promo.cjs <site address> (see promo/README.md)');
  assert.equal(num(3593), '3.593');
  assert.equal(num(3593, 'en'), '3,593');
});

test('2. the ready messages file is up to date and has the four messages in Turkish and English', () => {
  const md = readFileSync(join(OUT, 'mesajlar.md'), 'utf8');
  assert.equal(md, messagesMarkdown(facts), 'promo/out/mesajlar.md is out of date: run make-promo.cjs');
  assert.equal((md.match(/^## \d\. /gm) || []).length, 4);
  assert.equal((md.match(/^### Türkçe$/gm) || []).length, 4);
  assert.equal((md.match(/^### English$/gm) || []).length, 4);
  for (const n of [facts.quiz, facts.open, facts.cards, facts.dict]) {
    assert.ok(md.includes(num(n)) && md.includes(num(n, 'en')), `number ${n}`);
  }
  assert.ok(md.includes(SITE_ADDRESS) && md.includes(CONTACT_EMAIL));
  assert.ok(md.includes('Hata bildir'));
});

test('3. CLAUDE.md rules: no "onaylı", no school or student names, nothing that goes out of date, the AI Club named', () => {
  const all = [...shownTexts(), messagesMarkdown(facts), readFileSync(join(PROMO, 'make-promo.cjs'), 'utf8')].join('\n');
  assert.ok(!/onaylı|approved by/i.test(all), 'onaylı');
  const words = [...shownTexts(), messagesMarkdown(facts)].join('\n');
  assert.ok(!/gün kaldı|days? left|\b20(2[6-9])\b/.test(words), 'something that goes out of date');
  const shown = shownTexts().join('\n');
  assert.ok(!/okulumuz|Lisesi|Ortaokulu|Koleji/i.test(shown), 'a school name on a picture or slide');
  assert.ok(/Bir okulun AI Kulübü/.test(FOOTER_TR));
  assert.ok(!/canlı yapay zekâ ile|live AI tutor/i.test(all));
  // The letter is a template: the school's name is left for the teacher to fill in.
  assert.ok(messagesMarkdown(facts).includes('[Okulun adı]'));
});

test('4. five posts (1080×1080), two stories (1080×1920) and an 8-page 16:9 presentation', () => {
  const list = posts(facts);
  assert.equal(list.length, 5);
  assert.equal(new Set(list.map((p) => p.shot)).size, 5, 'each post shows a different screen');
  for (const p of list) assert.deepEqual(pngSize(join(OUT, `${p.file}.png`)), [1080, 1080], p.file);
  assert.equal(STORIES.length, 2);
  for (const s of STORIES) assert.deepEqual(pngSize(join(OUT, `${s.file}.png`)), [1080, 1920], s.file);
  const deck = slides(facts);
  assert.equal(deck.length, 8);
  assert.equal(deck[0].kind, 'cover');
  assert.equal(deck[deck.length - 1].kind, 'qr');
  const pdf = readFileSync(join(OUT, 'sunum.pdf')).toString('latin1');
  assert.ok(pdf.startsWith('%PDF'));
  assert.equal((pdf.match(/\/Type\s*\/Page[^s]/g) || []).length, 8);
  const box = pdf.match(/\/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)\s*\]/);
  assert.ok(box && Math.abs(Number(box[1]) / Number(box[2]) - 16 / 9) < 0.01, 'slides are 16:9');
  assert.ok(existsSync(join(PROMO, 'README.md')));
});

test('5. the QR code on the last slide opens the site', () => {
  const qr = QRCode.create(SITE_URL, { errorCorrectionLevel: 'M' });
  const size = qr.modules.size;
  const scale = 6;
  const border = 4;
  const width = (size + 2 * border) * scale;
  const pixels = new Uint8ClampedArray(width * width * 4).fill(255);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!qr.modules.get(y, x)) continue;
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) {
          const i = (((y + border) * scale + dy) * width + (x + border) * scale + dx) * 4;
          pixels[i] = pixels[i + 1] = pixels[i + 2] = 0;
        }
      }
    }
  }
  assert.equal(jsQR(pixels, width, width)?.data, SITE_URL);
  const script = readFileSync(join(PROMO, 'make-promo.cjs'), 'utf8');
  assert.ok(/QRCode\.toString\(c\.SITE_URL, \{[^}]*errorCorrectionLevel: 'M'/.test(script), 'the slide draws the same code');
  assert.equal(SITE_URL, 'https://aiexamsurvival.com.tr/');
});
