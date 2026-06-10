import { Color } from 'three';
import { LEGO_PALETTE } from '../data/blueprints.js';

export const DEFAULT_GRID = 32;

function closestPaletteColor([r, g, b, a], palette) {
  if (a < 20) return '#f2f3f2';
  let best = palette[0];
  let bestDistance = Number.POSITIVE_INFINITY;

  for (const hex of palette) {
    const color = new Color(hex);
    const pr = color.r * 255;
    const pg = color.g * 255;
    const pb = color.b * 255;
    const distance = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = hex;
    }
  }
  return best;
}

export function createSampleImage(sample) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  sample.paint(ctx, 512);
  return canvas.toDataURL('image/png');
}

export function processImage(source, gridSize, colorCount) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = gridSize;
      canvas.height = gridSize;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const scale = Math.max(gridSize / image.width, gridSize / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      const x = (gridSize - width) / 2;
      const y = (gridSize - height) / 2;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, gridSize, gridSize);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(image, x, y, width, height);

      const data = ctx.getImageData(0, 0, gridSize, gridSize).data;
      const palette = LEGO_PALETTE.slice(0, colorCount);
      const pixels = [];
      const counts = new Map();

      for (let row = 0; row < gridSize; row += 1) {
        const line = [];
        for (let col = 0; col < gridSize; col += 1) {
          const index = (row * gridSize + col) * 4;
          const color = closestPaletteColor(
            [data[index], data[index + 1], data[index + 2], data[index + 3]],
            palette,
          );
          counts.set(color, (counts.get(color) || 0) + 1);
          line.push(color);
        }
        pixels.push(line);
      }

      resolve({ pixels, counts, preview: canvas.toDataURL('image/png') });
    };
    image.onerror = () => reject(new Error('图片读取失败，请换一张 JPG 或 PNG。'));
    image.src = source;
  });
}
