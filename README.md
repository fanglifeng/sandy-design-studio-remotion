# Sandy Design Studio — Remotion recreation

A source-editable recreation of the 20.97-second Sandy Design Studio reference, authored with React, TypeScript and Remotion. Composition: **SandyMotion**, **736 × 414**, **30 fps**, **629 frames**.

## Run

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run render
npm run still
```

Render output: `out/sandy-motion.mp4`. Remotion downloads Chrome Headless Shell on the first render. To export 1920 × 1080, use `npm run render -- --scale=2.6086956522` (the source assets remain reference resolution).

## Structure and timing

- `src/Film.tsx`: editable named sequences and frame-driven motion.
- `src/Root.tsx`: composition metadata.
- `public/background.png`: clean opening background extracted from the supplied reference.
- `public/card-videos/`: six moving video textures extracted from individually tracked quadrilaterals in the reference; each is perspective-corrected, inset to exclude neighbours, and looped forward/backward.
- `public/reference-audio.m4a`: reference audio, retained for timing and playback.

| Frames | Scene | Reconstruction |
| --- | --- | --- |
| 0–98 | Creativity is like a game | Staggered word appearance and disappearance |
| 76–176 | Design tools | Cycling tool glyphs around “like” |
| 176–235 | And yes, we like to play | Word removal and repositioning |
| 234–378 | Services | Accelerating, tilted vertical text wheel |
| 371–498 | Portfolio | Eight separated perspective planes with independently playing videos |
| 499–628 | SDS | Orbiting circles, black flash and vector logo reveal |

The imagery is reconstructed through text, SVG and frame-driven CSS transforms; the full source movie is **not** embedded as the visual composition. Typeface uses Arial/Helvetica as an approximation. Tool symbols, card textures, exact logo outlines and transition curves differ from the source; this is a close structural recreation, not a pixel-identical reproduction. Card videos are limited by the compressed reference resolution. They recover short visible intervals, not the unavailable original portfolio masters, so they use forward/backward loops. The extracted background is static, matching the largely stationary reference plate.

## Reference and attribution

Reference title supplied by the user: “by sandydesignstudio”.

Motion fragment: https://motionface.cc/?recording=0b66f6e0-a1a5-457c-a4b2-d903a75df7f5

The original branding, portfolio imagery and soundtrack belong to their respective owners; no ownership or asset license is asserted. Included reference-derived assets document this requested study. Replace them with licensed originals for other distribution contexts. No expiring source URL or API binding credential is included.

## Regenerate the video textures

The committed MP4 textures work without Python. To rebuild them from your own local copy of the reference:

```sh
pip install opencv-python numpy
python scripts/extract_cards.py /path/to/reference.mp4
```

FFmpeg must be on PATH. The script contains only tracked coordinates and accepts a local filename; it contains no download URLs or credentials.
