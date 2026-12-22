// Stage 34: reads the text of a schedule photo ON THE DEVICE with Tesseract (open source, Apache-2.0).
// The reading files (worker, engine, Turkish language data) are the site's own files under `ocr/` (copied from
// node_modules by pwa/ocr-plugin.ts at build time), loaded only when a student chooses a photo, then kept by the
// service worker for offline use. The photo is never uploaded or saved; nothing is written to localStorage or IndexedDB.

import { cleanSchedule } from './exam-scan-image';

export type OcrProgress = (fraction: number) => void;

const MAX_SIDE = 2400;

/** How many lines look like an exam row (a date and some letters); used to pick the better of two readings. */
export function scoreText(text: string) {
  return text.split('\n').filter((line) => /\d{1,2}\s?[./-]\s?\d{1,2}|\d{1,2}\s+\p{L}{3,}/u.test(line) && /\p{L}{4,}/u.test(line)).length;
}

/** The photo at a size Tesseract reads well (phone photos are huge), as a canvas, and a cleaned copy (exam-scan-image.ts). */
async function prepare(file: Blob): Promise<{ photo: HTMLCanvasElement; cleaned: HTMLCanvasElement }> {
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('image'));
      img.src = url;
    });
    const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas');
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const cleaned = document.createElement('canvas');
    cleaned.width = canvas.width;
    cleaned.height = canvas.height;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const clean = ctx.createImageData(canvas.width, canvas.height);
    clean.data.set(cleanSchedule(pixels.data, canvas.width, canvas.height));
    cleaned.getContext('2d')?.putImageData(clean, 0, 0);
    return { photo: canvas, cleaned };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** The site's own address of a file under `ocr/` (works at "/" and "/ai-exam-survival/"). */
const ocrUrl = (file: string) => new URL(`${import.meta.env.BASE_URL}ocr/${file}`, window.location.href).href;

export async function readSchedulePhoto(file: Blob, onProgress: OcrProgress): Promise<string> {
  onProgress(0.02);
  const { photo, cleaned } = await prepare(file);
  const { createWorker, OEM, PSM } = await import('tesseract.js');
  onProgress(0.08);
  let pass = 0; // 0 = cleaned copy, 1 = the photo as it is (only when the first reading finds few rows)
  const worker = await createWorker('tur', OEM.LSTM_ONLY, {
    workerPath: ocrUrl('worker.min.js'),
    corePath: ocrUrl(''),
    langPath: ocrUrl(''),
    cacheMethod: 'none',
    gzip: true,
    logger: (m: { status: string; progress: number }) => {
      if (m.status === 'recognizing text') onProgress(pass === 0 ? 0.3 + 0.6 * m.progress : 0.9 + 0.1 * m.progress);
      else if (m.status.startsWith('loading')) onProgress(0.08 + 0.2 * m.progress);
    },
  });
  try {
    await worker.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_COLUMN, preserve_interword_spaces: '1' });
    const first = (await worker.recognize(cleaned, { rotateAuto: true })).data.text;
    if (scoreText(first) >= 3) {
      onProgress(1);
      return first;
    }
    pass = 1;
    const second = (await worker.recognize(photo, { rotateAuto: true })).data.text;
    onProgress(1);
    return scoreText(second) > scoreText(first) ? second : first;
  } finally {
    await worker.terminate();
  }
}
