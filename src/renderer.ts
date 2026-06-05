import sharp from 'sharp';

const ALLOWED_OUTPUT_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif']);

export class Renderer {
  constructor(private readonly assetRoot: string) {}

  assertOutputPath(outPath: string) {
    const ext = (outPath.match(/\.[^.]+$/) || [])[0]?.toLowerCase() || '';
    if (!ALLOWED_OUTPUT_EXT.has(ext)) {
      throw new Error(`Blocked output extension: ${ext}. Allowed: ${[...ALLOWED_OUTPUT_EXT].join(', ')}`);
    }
    return ext;
  }

  async renderFromAsset(assetRelativePath: string, outPath: string, width = 1024, height = 1024) {
    const src = require('path').join(this.assetRoot, assetRelativePath);
    const ext = this.assertOutputPath(outPath);
    if (ext === '.svg') {
      throw new Error('SVG rasterization would require a vector pipeline; use PNG instead.');
    }
    await require('sharp')(src)
      .resize(width, height, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toFile(outPath);
    return outPath;
  }
}
