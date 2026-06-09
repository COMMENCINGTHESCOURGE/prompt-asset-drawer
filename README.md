# prompt-asset-drawer

[![Version](https://img.shields.io/badge/version-0.1.0--alpha-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()
[![Node](https://img.shields.io/badge/node-%3E%3D20-blue)]()

> Visual-only: renders PNG, JPG, WebP, and GIF from source assets and Handlebars templates. No text prompts, no audio.

## Overview

`prompt-asset-drawer` is a library for rendering visual assets from source images. It resizes, formats, and validates output paths, and composes asset metadata via Handlebars templates. Part of the prompt-asset product family alongside `prompt-asset-sound`.

**Preserves:** source image fidelity, transparent backgrounds, aspect ratio via `contain` fit.

**Sacrifices:** text generation, vector pipelines (SVG explicitly rejected), audio/video output.

## Installation

```bash
npm install prompt-asset-drawer
```

## Usage

```ts
import { Renderer } from 'prompt-asset-drawer';

const renderer = new Renderer('./assets');

// Render a 1024x1024 PNG from a source image
await renderer.renderFromAsset('source.png', 'output/rendered.png');

// Custom dimensions
await renderer.renderFromAsset('photo.jpg', 'output/thumb.webp', 300, 300);
```

### Output format support

| Format   | Supported | Notes                        |
|----------|-----------|------------------------------|
| PNG      | Yes       | Default format               |
| JPG/JPEG | Yes       |                              |
| WebP     | Yes       |                              |
| SVG      | No        | Would require vector pipeline|
| GIF      | Yes       |                              |

## API

### `Renderer`

```ts
class Renderer {
  constructor(assetRoot: string);
  assertOutputPath(outPath: string): string;
  renderFromAsset(
    assetRelativePath: string,
    outPath: string,
    width?: number,
    height?: number
  ): Promise<string>;
}
```

## Development

```bash
npm install
npm run build    # tsc
npm test         # vitest
```

---

**Ecosystem:** prompt-asset family / Vinculum  
**Status:** v0.1.0-alpha — active development
