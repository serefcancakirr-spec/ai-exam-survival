// Stage 34: cleans a schedule photo before reading (pure, tested): black-and-white by the light around each point
// (so shadows and uneven light do not hide text) and table lines removed (they stick to the letters otherwise).

/** Grey values (0 = black … 255 = white) from RGBA pixels. */
export function toGray(rgba: Uint8ClampedArray, width: number, height: number): Uint8Array {
  const gray = new Uint8Array(width * height);
  for (let i = 0, p = 0; i < gray.length; i += 1, p += 4) {
    gray[i] = (rgba[p] * 77 + rgba[p + 1] * 150 + rgba[p + 2] * 29) >> 8;
  }
  return gray;
}

/** 1 = ink, 0 = paper: a point is ink when it is darker than the average around it by more than `offset`. */
export function adaptiveThreshold(gray: Uint8Array, width: number, height: number, radius: number, offset = 20): Uint8Array {
  const sums = new Float64Array((width + 1) * (height + 1));
  for (let y = 0; y < height; y += 1) {
    let row = 0;
    for (let x = 0; x < width; x += 1) {
      row += gray[y * width + x];
      sums[(y + 1) * (width + 1) + x + 1] = sums[y * (width + 1) + x + 1] + row;
    }
  }
  const ink = new Uint8Array(width * height);
  for (let y = 0; y < height; y += 1) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(height, y + radius + 1);
    for (let x = 0; x < width; x += 1) {
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(width, x + radius + 1);
      const total = sums[y1 * (width + 1) + x1] - sums[y0 * (width + 1) + x1] - sums[y1 * (width + 1) + x0] + sums[y0 * (width + 1) + x0];
      const mean = total / ((x1 - x0) * (y1 - y0));
      ink[y * width + x] = gray[y * width + x] < mean - offset ? 1 : 0;
    }
  }
  return ink;
}

/** Removes straight lines: ink runs of at least `length` points across or down (letters are much shorter). */
export function removeLines(ink: Uint8Array, width: number, height: number, length: number): Uint8Array {
  const out = ink.slice();
  for (let y = 0; y < height; y += 1) {
    let start = -1;
    for (let x = 0; x <= width; x += 1) {
      const on = x < width && ink[y * width + x] === 1;
      if (on && start < 0) start = x;
      if (!on && start >= 0) {
        if (x - start >= length) for (let i = start; i < x; i += 1) out[y * width + i] = 0;
        start = -1;
      }
    }
  }
  for (let x = 0; x < width; x += 1) {
    let start = -1;
    for (let y = 0; y <= height; y += 1) {
      const on = y < height && ink[y * width + x] === 1;
      if (on && start < 0) start = y;
      if (!on && start >= 0) {
        if (y - start >= length) for (let i = start; i < y; i += 1) out[i * width + x] = 0;
        start = -1;
      }
    }
  }
  return out;
}

/** The cleaned picture as RGBA (black ink on white). */
export function cleanSchedule(rgba: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray {
  const gray = toGray(rgba, width, height);
  const side = Math.max(width, height);
  const ink = removeLines(adaptiveThreshold(gray, width, height, Math.max(10, Math.round(side / 120))), width, height, Math.max(40, Math.round(side / 40)));
  const out = new Uint8ClampedArray(width * height * 4);
  for (let i = 0, p = 0; i < ink.length; i += 1, p += 4) {
    const v = ink[i] ? 0 : 255;
    out[p] = v; out[p + 1] = v; out[p + 2] = v; out[p + 3] = 255;
  }
  return out;
}
