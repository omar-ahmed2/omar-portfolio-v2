"""Hero portrait treatments — three different ways of joining the page backdrop.

opt1 fade   : silhouette softened, progressively more toward the base, hem dissolved. No colour work.
opt2 grade  : the same soft base, then graded into the palette (warm light, lime rim, grain, deep shadow).
opt3 scene  : contrast and colour pulled back so the page's own grid and glow read through the subject
              (that grid is laid over the portrait in CSS, locked to the viewport).

Original kept at scripts/backup/omar-cut-orig.webp.
"""
from PIL import Image, ImageFilter
import numpy as np

SRC = "scripts/backup/omar-cut-orig.webp"
BG = np.array([11, 12, 8], dtype=np.float32) / 255.0   # --bg #0b0c08


def smoothstep(t):
    t = np.clip(t, 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def soft_alpha(im, tight=3.0, wide=34.0, from_y=0.40, to_y=0.94, start=0.62):
    """Edge softness grows down the body: crisp head, dissolving base."""
    a0 = im.getchannel("A").filter(ImageFilter.MinFilter(3))
    a_tight = np.asarray(a0.filter(ImageFilter.GaussianBlur(tight)), np.float32) / 255.0
    a_wide = np.asarray(a0.filter(ImageFilter.GaussianBlur(wide)), np.float32) / 255.0
    H, W = a_tight.shape
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]
    w = smoothstep((yy - from_y) / (to_y - from_y))
    af = a_tight * (1.0 - w) + a_wide * w
    # and the hem itself melts away completely
    af *= 1.0 - smoothstep((yy - start) / (1.0 - start))
    return np.clip(af, 0.0, 1.0)


def grain(rgb, H, W, sigma=6.0, face_hold=0.82, seed=7):
    rng = np.random.default_rng(seed)
    noise = rng.normal(0.0, sigma / 255.0, size=(H, W, 1)).astype(np.float32)
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]
    xx = np.linspace(0.0, 1.0, W, dtype=np.float32)[None, :]
    face = np.clip(1.0 - np.sqrt(((xx - 0.425) / 0.20) ** 2 + ((yy - 0.145) / 0.165) ** 2), 0.0, 1.0)
    face = smoothstep(face)[:, :, None]
    mask = (1.0 - face_hold * face) * (0.45 + 0.55 * smoothstep(yy)[:, :, None])
    return np.clip(rgb + noise * mask, 0.0, 1.0)


def build(mode):
    im = Image.open(SRC).convert("RGBA")
    H, W = im.height, im.width
    af = soft_alpha(im, tight=3.0, wide=34.0 if mode != "scene" else 38.0)
    rgb = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]
    xx = np.linspace(0.0, 1.0, W, dtype=np.float32)[None, :]
    luma = (rgb * np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)).sum(axis=2, keepdims=True)

    if mode == "fade":
        pass  # the photo keeps its own colour

    elif mode == "grade":
        rgb = luma + (rgb - luma) * 0.70                     # let the palette carry the colour
        rgb = (rgb - 0.5) * 1.06 + 0.5
        rgb = rgb * np.array([1.10, 1.0, 0.88], np.float32)          # warm the midtones
        rgb *= 1.0 - 0.28 * smoothstep((yy - 0.30) / 0.70)[:, :, None]
        shadow = np.clip(1.0 - luma * 2.2, 0.0, 1.0) ** 1.5
        rgb = rgb + (BG[None, None, :] - rgb) * shadow * 0.20
        # neon orange rising from below the frame
        warm = np.clip(1.0 - np.sqrt(((xx - 0.34) / 0.66) ** 2 + ((yy - 1.02) / 0.62) ** 2), 0.0, 1.0) ** 1.4
        rgb = rgb + (np.array([1.0, 0.36, 0.12], np.float32) - rgb) * (warm[:, :, None] * 0.26)
        # lime rim down the right shoulder, from the page glow
        rim = np.clip(1.0 - np.sqrt(((xx - 1.12) / 0.46) ** 2 + ((yy - 0.40) / 0.50) ** 2), 0.0, 1.0) ** 1.7
        rgb = rgb + (np.array([0.72, 0.95, 0.21], np.float32) - rgb) * (rim[:, :, None] * 0.20)
        spill = np.clip(1.0 - np.sqrt(((xx - 0.5) / 0.95) ** 2 + ((yy - 1.08) / 0.30) ** 2), 0.0, 1.0) ** 2
        rgb = rgb + (np.array([0.55, 0.75, 0.15], np.float32) - rgb) * (spill[:, :, None] * 0.16)
        rgb = np.clip(rgb, 0.0, 1.0)
        rgb = grain(rgb, H, W, sigma=9.0)

    elif mode == "scene":
        rgb = luma + (rgb - luma) * 0.72
        rgb = (rgb - 0.5) * 0.88 + 0.5
        rgb = rgb * 0.90 + BG[None, None, :] * 0.08
        rgb *= 1.0 - 0.18 * smoothstep((yy - 0.40) / 0.60)[:, :, None]
        rgb = np.clip(rgb, 0.0, 1.0)
        rgb = grain(rgb, H, W, sigma=8.0, face_hold=0.85)

    out = np.dstack([np.clip(rgb, 0, 1) * 255.0, af * 255.0]).round().astype(np.uint8)
    path = f"public/assets/omar-{mode}.webp"
    Image.fromarray(out, "RGBA").save(path, "WEBP", quality=92, method=6, alpha_quality=100)
    print("wrote", path, (W, H))


for m in ("fade", "grade", "scene"):
    build(m)
