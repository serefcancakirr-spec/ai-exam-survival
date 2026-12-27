// Stage 36A: quick wins (teacher chose 1B = zoom allowed + 16px text boxes on iPhone/iPad, 2B = keep data + note on Progress Tracker).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pageTitle } from '../../artifacts/ai-exam-survival/src/seo/page-title';
import { askToKeep, hasStudentData, keepStatus } from '../../artifacts/ai-exam-survival/src/storage/persist';
import { EN } from '../../artifacts/ai-exam-survival/src/i18n/translations-en';
import { TR } from '../../artifacts/ai-exam-survival/src/i18n/translations-tr';

const APP = join(__dirname, '../../artifacts/ai-exam-survival');
const store = (data: Record<string, string>) => ({ getItem: (k: string) => (k in data ? data[k] : null) });

test('tab titles: home keeps the name, every page has its own title in both languages', () => {
  const tr = (k: keyof typeof TR) => TR[k];
  const en = (k: keyof typeof EN) => EN[k];
  assert.equal(pageTitle('/', tr), 'AI Exam Survival');
  assert.equal(pageTitle('', tr), 'AI Exam Survival');
  assert.equal(pageTitle('/quiz-center', tr), 'Test Merkezi – AI Exam Survival');
  assert.equal(pageTitle('/quiz-center/', en), 'Quiz Center – AI Exam Survival');
  assert.equal(pageTitle('/dictionary', tr), 'Sözlük – AI Exam Survival');
  assert.equal(pageTitle('/about', tr), 'Hakkında ve gizlilik – AI Exam Survival');
  assert.equal(pageTitle('/nowhere', tr), 'Sayfa bulunamadı – AI Exam Survival');
  const titles = ['/study-planner', '/quiz-center', '/smart-flashcards', '/ai-study-coach', '/progress-tracker', '/exam-calendar', '/dictionary', '/about'].map((p) => pageTitle(p, tr));
  assert.equal(new Set(titles).size, titles.length, 'all different');
});

test('keeping the data: asked only with student data and only when not kept yet; nothing written', async () => {
  let asks = 0;
  const manager = (kept: boolean) => ({ persisted: async () => kept, persist: async () => { asks += 1; return true; } });
  assert.equal(hasStudentData(store({})), false);
  assert.equal(hasStudentData(store({ 'ai-exam-survival:language:v1': 'en', 'ai-exam-survival:theme:v1': 'dark', 'ai-exam-survival:guide:v1': '{"version":1,"seen":true}' })), false, 'settings only');
  const data = store({ 'ai-exam-survival:quiz-center:v1': '{"version":1,"attempts":[]}' });
  assert.equal(hasStudentData(data), true);
  assert.equal(await askToKeep(manager(false), store({})), false);
  assert.equal(await askToKeep(manager(true), data), false);
  assert.equal(asks, 0);
  assert.equal(await askToKeep(manager(false), data), true);
  assert.equal(asks, 1);
  assert.equal(await askToKeep(undefined, data), false, 'old browsers');
  assert.equal(await askToKeep({ persisted: async () => false, persist: async () => { throw new Error('no'); } }, data), true, 'a refusal is fine');
  assert.equal(await keepStatus(manager(true)), 'kept');
  assert.equal(await keepStatus(manager(false)), 'notKept');
  assert.equal(await keepStatus(undefined), 'unknown');
  assert.equal(await keepStatus({ persisted: async () => { throw new Error('x'); } }), 'unknown');
  const code = readFileSync(join(APP, 'src/storage/persist.ts'), 'utf8') + readFileSync(join(APP, 'src/storage/persist-ui.tsx'), 'utf8');
  assert.ok(!/setItem|removeItem/.test(code), 'writes nothing');
  assert.match(TR['backup.notKeptNote'], /yedek almanı öneririz/);
  assert.match(EN['backup.keptNote'], /keeps your saved data/);
});

test('zoom allowed; iPhone/iPad text boxes 16px; Turkish description; share picture, sitemap and robots', () => {
  const html = readFileSync(join(APP, 'index.html'), 'utf8');
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1.0"/);
  assert.ok(!/maximum-scale|user-scalable/.test(html), 'no zoom limit');
  assert.ok(!/grades 9–12/.test(html), 'old English description gone');
  assert.equal((html.match(/8–12\. sınıflar için ücretsiz çalışma sitesi: LGS ve YKS denemeleri/g) || []).length, 3);
  assert.match(html, /property="og:image" content="https:\/\/aiexamsurvival\.com\.tr\/og-image\.png"/);
  assert.match(html, /name="twitter:image"/);
  const css = readFileSync(join(APP, 'src/index.css'), 'utf8');
  assert.match(css, /@supports \(-webkit-touch-callout: none\) \{[^}]*select,\s*textarea \{\s*font-size: 16px !important;/);
  const png = readFileSync(join(APP, 'public/og-image.png'));
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  const sitemap = readFileSync(join(APP, 'public/sitemap.xml'), 'utf8');
  assert.equal((sitemap.match(/<loc>https:\/\/aiexamsurvival\.com\.tr\/[a-z-]*<\/loc>/g) || []).length, 9);
  assert.match(readFileSync(join(APP, 'public/robots.txt'), 'utf8'), /Sitemap: https:\/\/aiexamsurvival\.com\.tr\/sitemap\.xml/);
});

test('Google Search Console ownership tag stays in index.html (built pages and 404 copy too)', () => {
  const html = readFileSync(join(APP, 'index.html'), 'utf8');
  const tags = html.match(/<meta name="google-site-verification" content="([^"]+)" \/>/g) ?? [];
  assert.equal(tags.length, 1, 'exactly one verification tag');
  assert.ok(tags[0].includes('O_rBGr-t_e6yzmMw-AYQml3KhUVln_Ka0oxhcz-t-sA'), 'the teacher\'s code');
});
