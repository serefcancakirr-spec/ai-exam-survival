// Stage 23: the service worker that lets AI Exam Survival open without internet once it has been opened.
// vite.config.ts (plugin "ai-exam-survival-pwa") fills in VERSION and FILES and writes this as sw.js.
// It stores only the site's own files (and the Google Fonts it uses) in the browser cache.
// It never reads or changes the students' saved data (localStorage).
// Stage 38: study reminders. While the student has them on, the page keeps a small summary in REMINDER_CACHE; a periodic
// background sync (only in the installed app, Chrome on Android; the browser picks the time) shows at most one notification a day.
/* eslint-disable no-restricted-globals */
const VERSION = '__VERSION__';
const FILES = __FILES__;
const PREFIX = 'ai-exam-survival-';
const APP_CACHE = `${PREFIX}app-${VERSION}`;
const AUDIO_CACHE = `${PREFIX}audio-v1`;
const FONT_CACHE = `${PREFIX}fonts-v1`;
// Stage 34: the on-device reading files (ocr/), kept after the first photo is read. New name when the library changes.
const OCR_CACHE = `${PREFIX}ocr-5.1.1`;
// Stage 38: written by the page (src/reminders), never removed here; the page removes it when reminders are turned off.
const REMINDER_CACHE = `${PREFIX}reminders-v1`;
const KEEP = [APP_CACHE, AUDIO_CACHE, FONT_CACHE, OCR_CACHE, REMINDER_CACHE];

const scope = new URL(self.registration.scope);
const SHELL = new URL('index.html', scope).href;
const urlOf = (file) => new URL(file, scope).href;

self.addEventListener('install', (event) => {
  // cache: 'reload' skips the browser's HTTP cache, so the new version's files are really new.
  event.waitUntil(caches.open(APP_CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(urlOf(file), { cache: 'reload' })))));
  // A first install takes over at once; an update waits until the student taps "Yenile" (message below).
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && !KEEP.includes(name)) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'GET_VERSION' && event.ports[0]) event.ports[0].postMessage(VERSION);
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    if (!url.href.startsWith(scope.href)) return;
    // Pages (any address inside the site): the saved copy of index.html, so sub-pages open offline too.
    if (request.mode === 'navigate') {
      event.respondWith(fromCache(APP_CACHE, SHELL, () => fetch(request)));
      return;
    }
    if (url.pathname.startsWith(`${scope.pathname}audio/`)) {
      event.respondWith(audio(request));
      return;
    }
    if (url.pathname.startsWith(`${scope.pathname}ocr/`)) {
      event.respondWith((async () => {
        const cache = await caches.open(OCR_CACHE);
        const saved = await cache.match(url.href);
        if (saved) return saved;
        const response = await fetch(request);
        if (response.ok) await cache.put(url.href, response.clone());
        return response;
      })());
      return;
    }
    const href = url.origin + url.pathname;
    if (FILES.some((file) => urlOf(file) === href)) {
      event.respondWith(fromCache(APP_CACHE, href, () => fetch(request)));
    }
    return;
  }

  // Google Fonts: the saved copy at once, refreshed in the background when online.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith((async () => {
      const cache = await caches.open(FONT_CACHE);
      const saved = await cache.match(request);
      const fresh = fetch(request).then((response) => {
        if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
        return response;
      }).catch(() => saved || Response.error());
      return saved || fresh;
    })());
  }
});

async function fromCache(cacheName, key, network) {
  const saved = await caches.match(key, { cacheName });
  if (saved) return saved;
  return network();
}

// Listening recordings: saved the first time they are played, then played from the browser cache.
// Audio players ask for parts of the file (Range), so the part is cut from the saved whole file.
async function audio(request) {
  const key = request.url.split('#')[0];
  const cache = await caches.open(AUDIO_CACHE);
  let whole = await cache.match(key);
  if (!whole) {
    const response = await fetch(key);
    if (!response.ok) return response;
    await cache.put(key, response.clone());
    whole = response;
  }
  const range = request.headers.get('range');
  if (!range) return whole;
  const blob = await whole.blob();
  const match = /bytes=(\d*)-(\d*)/.exec(range);
  const start = match && match[1] ? Number(match[1]) : 0;
  const end = match && match[2] ? Math.min(Number(match[2]), blob.size - 1) : blob.size - 1;
  if (start >= blob.size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${blob.size}` } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': whole.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${blob.size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

// ---------- Stage 38: study reminders ----------
// The same rule as notificationNow in src/reminders/reminder-model.ts (stage38-model runs this copy too).
// REMINDER-RULE-START
function reminderNow(summary, lastShown, today, hour) {
  if (!summary || summary.version !== 1) return null;
  if (lastShown === today || !(hour >= summary.hour && hour < 22 && hour >= 8)) return null;
  return summary.days[today] || null;
}
// REMINDER-RULE-END

const localDay = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

async function readReminder(cache, path) {
  try {
    const response = await cache.match(urlOf(path));
    return response ? await response.json() : null;
  } catch {
    return null;
  }
}

async function showReminder() {
  if (!(await caches.has(REMINDER_CACHE))) return;
  const cache = await caches.open(REMINDER_CACHE);
  const summary = await readReminder(cache, '__reminders/summary.json');
  const state = (await readReminder(cache, '__reminders/state.json')) || {};
  const now = new Date();
  const today = localDay(now);
  const message = reminderNow(summary, state.lastShown || null, today, now.getHours());
  if (!message || self.Notification === undefined || Notification.permission !== 'granted') return;
  // A page of the app that is open and visible is enough: the home page shows the same message as a card.
  const open = await self.clients.matchAll({ type: 'window' });
  if (open.some((c) => c.visibilityState === 'visible')) return;
  await self.registration.showNotification(message.title, {
    body: message.body,
    icon: urlOf('icons/icon-192.png'),
    tag: 'study-reminder',
    data: { url: urlOf(message.url) },
  });
  await cache.put(urlOf('__reminders/state.json'), new Response(JSON.stringify({ lastShown: today }), { headers: { 'Content-Type': 'application/json' } }));
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'study-reminder') event.waitUntil(showReminder());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || scope.href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const app = windows.find((c) => c.url.startsWith(scope.href));
    if (app) {
      await app.focus();
      if ('navigate' in app) await app.navigate(url).catch(() => {});
      return;
    }
    await self.clients.openWindow(url);
  })());
});
