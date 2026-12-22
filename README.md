# Sprite Loupe

Preview PNG and WebP sprite sheets in the browser and copy a matching JavaScript Canvas frame renderer. Step through the animation, check transparency against light or dark backgrounds, or skip empty cells at the end of a sheet.

[Open the browser demo](https://matheus-arantes-creator.github.io/sprite-loupe/) · [Download ZIP](https://github.com/Matheus-arantes-creator/sprite-loupe/archive/refs/heads/main.zip)

**Run locally** · Download this repository as a ZIP, extract it and open `index.html`. No install or account needed. The viewer reads your sheet locally and makes no upload requests.

## Try a sheet

1. Press **Play** to see the included 78-frame reward. Switch playback to **Loop** for timing adjustments.
2. Choose **Open sheet** for your own static PNG or WebP. Enter the number of columns and rows. For example, a 1280 × 720 sheet with 4 columns and 3 rows gives twelve 320 × 240 frames.
3. Set **Frames to play** after choosing the grid. For a 4 × 3 sheet with two blank cells at the end, enter 10. At 20 fps this plays for half a second.
4. Copy the generated renderer. Use one frame's width and height for your canvas, then call `drawFrame(ctx, sheet, 0)` with a loaded image and your canvas context. The scrubber starts at 1 and JavaScript starts at 0.

## Sample for your game

![Starling Mini sprite sheet with 13 columns and six rows](starling-mini.png)

The included **Starling Mini** is a 416 × 192 transparent PNG. Each frame is 32 × 32 pixels. In Godot 4, use AnimatedSprite2D → SpriteFrames → Add frames from a Sprite Sheet. Set 13 horizontal and 6 vertical cells. Select all cells in row order, set 30 fps and turn looping off for a single reward.

Odysseus IA also makes [Starling Studio on itch.io](https://odysseusia.itch.io/starling?utm_source=github&utm_medium=readme&utm_campaign=sprite_loupe). The optional $3.99 edition adds 64 and 128 px sheets, an offline color editor, Lottie, WebM and SVG.

## Limits and permissions

- Uniform grids only, ordered left to right, then top to bottom. No gutters, margins or rotated frames. Use a static sheet up to 16 MiB, 16,777,216 pixels and 8192 px per side.
- The preview uses elapsed time and can skip frames on slower screens. Pause and step with the arrow buttons to inspect each frame.
- You may run this viewer locally and use the generated renderer in personal and commercial projects. Your own images remain yours.
- Odysseus IA permits non-exclusive use and modification of the included 32 px sample in finished personal and commercial games, apps and videos. No credit required. Do not resell or redistribute the standalone sample or include it in asset packs or templates.
- Code, text and artwork created with AI assistance.
