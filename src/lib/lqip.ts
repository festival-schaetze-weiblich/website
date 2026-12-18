import { stat } from "node:fs/promises";

import sharp from "sharp";

const cache = new Map<string, Promise<string | undefined>>();

export async function getLqipDataUri(
  src: ImageMetadata,
): Promise<string | undefined> {
  const fsPath = (src as ImageMetadata & { fsPath?: string }).fsPath;
  if (!fsPath) return undefined;

  const { mtimeMs } = await stat(fsPath);
  const cacheKey = `${fsPath}:${mtimeMs}`;

  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const promise = sharp(fsPath)
    .resize(24, 24, {
      fit: "inside",
      withoutEnlargement: true,
    })
    .blur(2)
    .webp({
      quality: 25,
      effort: 4,
    })
    .toBuffer()
    .then((buf) => `data:image/webp;base64,${buf.toString("base64")}`)
    .catch((error) => {
      cache.delete(cacheKey);
      throw error;
    });

  cache.set(cacheKey, promise);
  return promise;
}
