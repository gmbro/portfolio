"""Create pixel-identical WebP assets; requires Pillow with WebP support."""
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[1] / "public/media/portfolio"
original_bytes = 0
optimized_bytes = 0
sources = sorted(root.rglob("*.png"))
for source in sources:
    target = source.with_suffix(".webp")
    with Image.open(source) as original:
        pixels = original.convert("RGBA")
        pixels.save(target, "WEBP", lossless=True, exact=True, method=6)
        with Image.open(target) as optimized:
            if optimized.size != pixels.size or optimized.convert("RGBA").tobytes() != pixels.tobytes():
                target.unlink()
                raise RuntimeError(f"Pixel mismatch: {source.relative_to(root)}")
    original_bytes += source.stat().st_size
    optimized_bytes += target.stat().st_size
print(f"{len(sources)} images: {original_bytes:,} -> {optimized_bytes:,} bytes "
      f"({1 - optimized_bytes / original_bytes:.1%} smaller, pixels unchanged)")
