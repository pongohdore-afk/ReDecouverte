/**
 * Détourage automatique des logos Re-Découverte.
 *
 * Les fichiers sources ont un fond uni (orange, vert, blanc/crème, sombre).
 * On échantillonne la couleur du fond dans les coins de l'image, puis on
 * rend transparents les pixels proches de cette couleur avec un fondu
 * progressif sur les bords (évite les halos disgracieux). Le résultat est
 * ensuite recadré sur le contenu utile et mis en cache mémoire : chaque
 * logo n'est traité qu'une seule fois par session.
 */

const processedCache = new Map<string, Promise<string>>();

const MAX_DIMENSION = 1024;
const INNER_THRESHOLD = 30; // distance couleur en dessous : alpha = 0
const OUTER_THRESHOLD = 100; // distance couleur au-dessus : alpha = 1

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function processLogo(src: string): Promise<string> {
  const img = await loadImage(src);
  const scale = Math.min(
    1,
    MAX_DIMENSION / Math.max(img.naturalWidth, img.naturalHeight)
  );
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return src;
  ctx.drawImage(img, 0, 0, width, height);

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  const pixelAt = (x: number, y: number): number[] => {
    const i = (y * width + x) * 4;
    return [data[i], data[i + 1], data[i + 2]];
  };

  // Couleur de fond = moyenne des 4 coins de l'image
  const corners = [
    pixelAt(0, 0),
    pixelAt(width - 1, 0),
    pixelAt(0, height - 1),
    pixelAt(width - 1, height - 1),
  ];
  const bg = [0, 1, 2].map((c) =>
    Math.round(corners.reduce((sum, p) => sum + p[c], 0) / corners.length)
  );

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const dr = data[i] - bg[0];
      const dg = data[i + 1] - bg[1];
      const db = data[i + 2] - bg[2];
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);

      let factor =
        (dist - INNER_THRESHOLD) / (OUTER_THRESHOLD - INNER_THRESHOLD);
      factor = Math.max(0, Math.min(1, factor));
      data[i + 3] = Math.round(data[i + 3] * factor);

      if (data[i + 3] > 12) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);

  // Recadrage sur le contenu utile (avec une petite marge de respiration)
  if (maxX >= 0) {
    const pad = 6;
    const cx = Math.max(0, minX - pad);
    const cy = Math.max(0, minY - pad);
    const cw = Math.min(width - cx, maxX - minX + 1 + pad * 2);
    const ch = Math.min(height - cy, maxY - minY + 1 + pad * 2);
    const cropped = document.createElement("canvas");
    cropped.width = cw;
    cropped.height = ch;
    const croppedCtx = cropped.getContext("2d");
    if (croppedCtx) {
      croppedCtx.drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
      return cropped.toDataURL("image/png");
    }
  }

  return canvas.toDataURL("image/png");
}

/**
 * Retourne l'URL (data URL) du logo détouré, avec fond transparent.
 * En cas d'échec du traitement, retourne l'image originale.
 */
export function getTransparentLogo(src: string): Promise<string> {
  let cached = processedCache.get(src);
  if (!cached) {
    cached = processLogo(src).catch(() => src);
    processedCache.set(src, cached);
  }
  return cached;
}
