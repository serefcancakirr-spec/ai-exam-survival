// Stage 36C: Quiz Center sections are in tabs. Tests open a tab the way a student does: by tapping it.
// openQuizTab(page, 'test' | 'deneme' | 'yazili' | 'karne' | 'defter' | 'gecmis') does nothing when that tab is already open,
// when the tab row is hidden (a quiz, practice exam or round is open) or when the page has no such tab (e.g. no unit report).
async function openQuizTab(page, tab) {
  if (!(await page.locator('[data-testid="quiz-tabs"]').count())) return;
  const button = page.locator(`[data-testid="button-quiz-tab-${tab}"]`);
  // The row can close a moment later (a round starting), so look only briefly.
  const selected = await button.getAttribute('aria-selected', { timeout: 1000 }).catch(() => 'gone');
  if (selected !== 'false') return;
  await button.click({ timeout: 5000 });
  await page.waitForTimeout(50);
}
module.exports = { openQuizTab };
