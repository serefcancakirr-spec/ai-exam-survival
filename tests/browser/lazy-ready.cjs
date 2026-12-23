// Stage 36B: pages are downloaded when opened ("Yükleniyor…" for a moment), so after goto / reload / waitForURL / a fixed wait the browser
// tests wait until the page itself is on screen before checking it, as a student would. Loaded with NODE_OPTIONS --require
// for every browser test (see run-tests.sh). It changes nothing in the app and writes nothing.
const pw = require('playwright');

const ready = (page) =>
  page
    .waitForFunction(() => document.querySelector('#root *') && !document.querySelector('[data-testid="page-loading"]'), null, { timeout: 15000 })
    .catch(() => {});

function wrapPage(page) {
  if (page.__lazyReady) return page;
  page.__lazyReady = true;
  // After a tap, tests wait a fixed moment; when a page is still loading then, wait until it is on screen too.
  const pause = page.waitForTimeout.bind(page);
  page.waitForTimeout = async (ms) => {
    await pause(ms);
    await page
      .waitForFunction(() => !document.querySelector('[data-testid="page-loading"]'), null, { timeout: 15000 })
      .catch(() => {});
  };
  for (const name of ['goto', 'reload', 'goBack', 'goForward', 'waitForURL']) {
    const original = page[name].bind(page);
    page[name] = async (...args) => {
      const response = await original(...args);
      await ready(page);
      return response;
    };
  }
  return page;
}

function wrapContext(ctx) {
  const newPage = ctx.newPage.bind(ctx);
  ctx.newPage = async (...args) => wrapPage(await newPage(...args));
  ctx.on('page', wrapPage);
  return ctx;
}

const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async (...args) => {
  const browser = await launch(...args);
  const newContext = browser.newContext.bind(browser);
  browser.newContext = async (...opts) => wrapContext(await newContext(...opts));
  const newPage = browser.newPage.bind(browser);
  browser.newPage = async (...opts) => wrapPage(await newPage(...opts));
  return browser;
};
