#!/usr/bin/env bash
# Runs every AI Exam Survival test. Usage (from the repository root): bash tests/run-tests.sh
# Needs: pnpm install done, Node 20+, Playwright with Chromium (npx playwright install chromium).
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
T="$ROOT/tests"; APP="$ROOT/artifacts/ai-exam-survival"; OUT="$T/out"; PORT="${PORT:-4180}"
mkdir -p "$OUT"
ESBUILD="$(find "$ROOT/node_modules/.pnpm" -path '*esbuild@*/node_modules/esbuild/bin/esbuild' | head -1)"

echo "== 1. typecheck and build"
(cd "$APP" && PORT=$PORT BASE_PATH=/ pnpm run typecheck && PORT=$PORT BASE_PATH=/ pnpm run build) || exit 1

echo "== 2. logic tests"
python3 "$T/tx-templates.py" "$APP"/src/pages/{smart-flashcards-page,exam-calendar-page,exam-month-view,exam-prep-panel,ai-study-coach-page,progress-tracker-page,progress-charts}.tsx > "$OUT/tx.json"
"$ESBUILD" "$T/dict.ts" --bundle --platform=node --format=cjs --outfile="$OUT/dict.cjs" --log-level=error
for f in "$T"/model/*.test.ts; do
  "$ESBUILD" "$f" --bundle --platform=node --format=cjs --outfile="$OUT/$(basename "$f" .ts).cjs" --log-level=error
done
(cd "$OUT" && TZ=Europe/Istanbul node --test ./*.test.cjs 2>&1 | grep -E '^not ok|^# (tests|pass|fail)')

echo "== 3. browser tests (app served on port $PORT)"
(cd "$APP" && PORT=$PORT BASE_PATH=/ pnpm run serve --port "$PORT" > "$OUT/serve.log" 2>&1 &)
sleep 5
URL="http://127.0.0.1:$PORT"
# Stage 1–7 tests were written for English, so they run with English chosen.
for f in stage01-test stage02-flashcards-test stage04-calendar-test stage05-test stage06-coach-test stage07-test; do
  NODE_OPTIONS="--require $T/browser/lazy-ready.cjs --require $T/browser/guide-seen.cjs --require $T/browser/en-wrap.cjs" node "$T/browser/$f.cjs" "$URL" > "$OUT/$f.log" 2>&1
  echo "$f: $(grep -c '^PASS' "$OUT/$f.log") pass, $(grep -c '^FAIL' "$OUT/$f.log") fail"
done
for f in stage08a-test stage08b-test stage10-test stage11-test stage13-test stage14-test stage15-test stage17-test stage18-test stage20-test stage21-test stage21b-test stage22-test stage22b-test stage22b2-test stage22b2b-test stage22c-test stage22c2-test stage22d-test stage22e-test stage22f-test stage22g-test stage25-test stage27a-test stage27b-test stage27c-test stage28a-test stage28b-test stage29a-test stage29b-test stage29c-test stage30-test stage31a-test stage31b1-test stage31b2-test stage31b3-test stage32-test stage33a-test stage33b1-test stage33b2-test stage33b3-test stage34-test stage35a-test stage35b-test stage35c-test stage36a-test stage36b-test stage36c-test stage36d-test stage36e-test stage37-test stage38-test stage39-test stage43-test stage44a-test stage44b-test stage44c-test stage45-test stage46a-test; do
  NODE_OPTIONS="--require $T/browser/lazy-ready.cjs --require $T/browser/guide-seen.cjs" node "$T/browser/$f.cjs" "$URL" > "$OUT/$f.log" 2>&1
  echo "$f: $(grep -c '^PASS' "$OUT/$f.log") pass, $(grep -c '^FAIL' "$OUT/$f.log") fail"
done
NODE_OPTIONS="--require $T/browser/lazy-ready.cjs" node "$T/browser/stage24-test.cjs" "$URL" > "$OUT/stage24-test.log" 2>&1
echo "stage24-test: $(grep -c '^PASS' "$OUT/stage24-test.log") pass, $(grep -c '^FAIL' "$OUT/stage24-test.log") fail"
echo "Known: stage01-test has 3 old placeholder checks that fail by design since Stages 2, 6 and 7."
pkill -f "vite preview --config vite.config.ts --host 0.0.0.0 --port $PORT" 2>/dev/null || true

echo "== 4. website tests (Stages 9 and 12): built exactly like the GitHub Pages workflow, served like GitHub Pages"
# The workflow builds with BASE_PATH=/ai-exam-survival/ (github.io address) or BASE_PATH=/ (custom domain).
PAGES_PORT=$((PORT + 10))
for MODE in subfolder domain; do
  if [ "$MODE" = subfolder ]; then BP=/ai-exam-survival/; PREFIX=/ai-exam-survival; else BP=/; PREFIX=/; fi
  (cd "$APP" && PORT=$PORT BASE_PATH=$BP NODE_ENV=production pnpm run build --outDir "$OUT/pages-$MODE" --emptyOutDir > "$OUT/pages-$MODE-build.log" 2>&1) || { echo "website build failed (see $OUT/pages-$MODE-build.log)"; exit 1; }
  cp "$OUT/pages-$MODE/index.html" "$OUT/pages-$MODE/404.html"
  node "$T/browser/pages-server.cjs" "$OUT/pages-$MODE" "$PAGES_PORT" "$PREFIX" > "$OUT/pages-server.log" 2>&1 &
  PAGES_PID=$!
  sleep 1
  SITE="http://127.0.0.1:$PAGES_PORT${PREFIX%/}"
  NODE_OPTIONS="--require $T/browser/lazy-ready.cjs --require $T/browser/guide-seen.cjs" node "$T/browser/stage09-test.cjs" "$SITE" > "$OUT/stage09-test-$MODE.log" 2>&1
  echo "stage09-test ($MODE): $(grep -c '^PASS' "$OUT/stage09-test-$MODE.log") pass, $(grep -c '^FAIL' "$OUT/stage09-test-$MODE.log") fail"
  NODE_OPTIONS="--require $T/browser/lazy-ready.cjs --require $T/browser/guide-seen.cjs" node "$T/browser/stage23-test.cjs" "$SITE" "$OUT/pages-$MODE" > "$OUT/stage23-test-$MODE.log" 2>&1
  echo "stage23-test ($MODE): $(grep -c '^PASS' "$OUT/stage23-test-$MODE.log") pass, $(grep -c '^FAIL' "$OUT/stage23-test-$MODE.log") fail"
  { kill "$PAGES_PID"; wait "$PAGES_PID"; } 2>/dev/null || true
done
