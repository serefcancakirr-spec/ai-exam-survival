// Stage 34: copies the on-device reading files (Tesseract) into the build under `ocr/`:
// the worker, the two engine builds (with and without SIMD; the browser loads one) and the Turkish language data.
// They are not precached by the service worker (about 6 MB); they are loaded and kept only when a photo is read.
import fs from 'fs';
import { createRequire } from 'module';
import path from 'path';
import type { Plugin } from 'vite';

const require = createRequire(import.meta.url);

export const OCR_FILES: Array<[string, () => string]> = [
  ['worker.min.js', () => path.join(path.dirname(require.resolve('tesseract.js/package.json')), 'dist/worker.min.js')],
  ['tesseract-core-simd-lstm.wasm.js', () => path.join(path.dirname(require.resolve('tesseract.js-core/package.json', { paths: [path.dirname(require.resolve('tesseract.js/package.json'))] })), 'tesseract-core-simd-lstm.wasm.js')],
  ['tesseract-core-lstm.wasm.js', () => path.join(path.dirname(require.resolve('tesseract.js-core/package.json', { paths: [path.dirname(require.resolve('tesseract.js/package.json'))] })), 'tesseract-core-lstm.wasm.js')],
  ['tur.traineddata.gz', () => path.join(path.dirname(require.resolve('@tesseract.js-data/tur/package.json')), '4.0.0_best_int/tur.traineddata.gz')],
];

export function ocrPlugin(): Plugin {
  return {
    name: 'ai-exam-survival-ocr',
    apply: 'build',
    generateBundle() {
      for (const [name, source] of OCR_FILES) {
        this.emitFile({ type: 'asset', fileName: `ocr/${name}`, source: fs.readFileSync(source()) });
      }
    },
  };
}
