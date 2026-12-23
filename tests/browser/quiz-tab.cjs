// Stage 36C: Quiz Center sections are in tabs. Tests open a tab the way a student does: by tapping it.
// openQuizTab(page, 'test' | 'deneme' | 'yazili' | 'karne' | 'defter' | 'gecmis') does nothing when that tab is already open,
// when the tab row is hidden (a quiz, practice exam or round is open) or when the page has no such tab (e.g. no unit report).
async function openQuizTab(page, tab) {
  if (!(await page.locator('[data-testid="quiz-tabs"]').count())) return;
  const button = page.locator(`[data-testid="button-quiz-tab-${tab}"]`);
  if (!(await button.count()) || (await button.getAttribute('aria-selected')) === 'true') return;
  await button.click();
  await page.waitForTimeout(50);
}
module.exports = { openQuizTab };
