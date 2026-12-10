// Stage 28B: GoatCounter visitor counter (counting only on the real site; site total on the home page; privacy text).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  COUNTED_HOSTS,
  GOATCOUNTER_SITE,
  TOTAL_URL,
  countUrl,
  formatTotal,
  parseTotal,
  referrerSite,
  shouldCount,
} from '../../artifacts/ai-exam-survival/src/analytics/visit-counter';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const SRC = join(__dirname, '../../artifacts/ai-exam-survival/src');

test('account and addresses', () => {
  assert.equal(GOATCOUNTER_SITE, 'https://aiexamsurvival.goatcounter.com');
  assert.equal(TOTAL_URL, 'https://aiexamsurvival.goatcounter.com/counter/TOTAL.json');
  assert.deepEqual([...COUNTED_HOSTS], ['aiexamsurvival.com.tr', 'www.aiexamsurvival.com.tr']);
});

test('counts only on the real site and never in an automated browser', () => {
  assert.equal(shouldCount('aiexamsurvival.com.tr', false), true);
  assert.equal(shouldCount('WWW.aiexamsurvival.com.tr', false), true);
  assert.equal(shouldCount('aiexamsurvival.com.tr', true), false);
  for (const host of ['localhost', '127.0.0.1', 'serefcancakirr-spec.github.io', 'aiexamsurvival.com.tr.example.com', '']) {
    assert.equal(shouldCount(host, false), false, host);
  }
});

test('count address: path, title, referring site only, screen, cache buster; nothing else', () => {
  const url = new URL(countUrl({ path: '/quiz-center', title: 'AI Exam Survival', referrer: 'https://www.google.com/search?q=lgs', screen: '800,1280,2' }, 'abc'));
  assert.equal(url.origin + url.pathname, 'https://aiexamsurvival.goatcounter.com/count');
  assert.deepEqual([...url.searchParams.keys()].sort(), ['p', 'r', 'rnd', 's', 't'].sort());
  assert.equal(url.searchParams.get('p'), '/quiz-center');
  assert.equal(url.searchParams.get('r'), 'https://www.google.com');
  assert.equal(url.searchParams.get('s'), '800,1280,2');
  const own = new URL(countUrl({ path: '', title: '', referrer: 'https://aiexamsurvival.com.tr/about', screen: '' }, 'x'));
  assert.deepEqual([...own.searchParams.keys()], ['p', 'rnd']);
  assert.equal(own.searchParams.get('p'), '/');
});

test('referrer: only http(s) sites, never our own, never a full address', () => {
  assert.equal(referrerSite(''), '');
  assert.equal(referrerSite('not a url'), '');
  assert.equal(referrerSite('android-app://com.google.android.gm/'), '');
  assert.equal(referrerSite('https://www.aiexamsurvival.com.tr/quiz-center'), '');
  assert.equal(referrerSite('https://classroom.google.com/c/123?x=1'), 'https://classroom.google.com');
});

test('site total: reads GoatCounter answers in any number format; nothing usable = hidden', () => {
  assert.equal(parseTotal({ count_unique: '1,234', count: '1,234' }), 1234);
  assert.equal(parseTotal({ count: '1 234 567' }), 1234567);
  assert.equal(parseTotal({ count: '1.234' }), 1234);
  assert.equal(parseTotal({ count: 56 }), 56);
  for (const bad of [null, undefined, 'x', {}, { count: '' }, { count: '0' }, { count: 'abc' }, { count: '9'.repeat(13) }, { count: ['1'] }]) {
    assert.equal(parseTotal(bad), null, JSON.stringify(bad));
  }
  assert.equal(formatTotal(1234, 'tr'), '1.234');
  assert.equal(formatTotal(1234, 'en'), '1,234');
});

test('texts: total line and an honest privacy text in both languages', () => {
  assert.equal(TR['home.visitTotal'], 'Bu site şimdiye kadar {count} kez ziyaret edildi.');
  assert.equal(EN['home.visitTotal'], 'This site has been visited {count} times so far.');
  for (const [lang, text] of [['tr', TR['about.privacy3']], ['en', EN['about.privacy3']]] as const) {
    assert.ok(text.includes('GoatCounter'), lang);
    assert.ok(!/analiz aracı|analytics\)/.test(text), `${lang}: still says there is no analytics`);
  }
  assert.ok(TR['about.privacy3'].includes('çerez kullanmaz') && TR['about.privacy3'].includes('IP adresini'));
  assert.equal(TR['about.updated'], 'Son güncelleme: Aralık 2026');
  assert.equal(EN['about.updated'], 'Last updated: December 2026');
});

test('the counter never touches saved data and loads no GoatCounter script', () => {
  const code = ['analytics/visit-counter.ts', 'analytics/visit-counter-ui.tsx'].map((f) => readFileSync(join(SRC, f), 'utf8')).join('\n');
  assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB/.test(code));
  const all = readFileSync(join(SRC, 'App.tsx'), 'utf8') + readFileSync(join(SRC, '../index.html'), 'utf8');
  assert.ok(!/count\.js|gc\.zgo\.at/.test(all + code), 'no external count.js');
});
