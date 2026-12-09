"""Copy generated organism assets from this source library into the website.

Run after `python generate.py` and `python validate.py`:

    python sync_to_site.py

Copies illustration.svg, anatomy.svg and organism.json for each organism into
assets/bio/organisms/<id>/ and writes a compressed preview.jpg (needs Pillow;
if Pillow is missing, preview.png is copied instead). The source library in
tools/bio stays the single place where artwork and manifests are edited.
"""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
SITE = ROOT.parent.parent / "assets" / "bio" / "organisms"
ORGANISMS = ["grassland", "staghorn-coral", "rock-ants", "cooperative-fish"]

for key in ORGANISMS:
    src, dst = ROOT / key, SITE / key
    dst.mkdir(parents=True, exist_ok=True)
    for name in ("illustration.svg", "anatomy.svg", "organism.json"):
        shutil.copy2(src / name, dst / name)
    try:
        from PIL import Image
        im = Image.open(src / "preview.png").convert("RGB")
        im.thumbnail((1200, 1200))
        im.save(dst / "preview.jpg", quality=82, optimize=True, progressive=True)
        stale = dst / "preview.png"
        if stale.exists():
            stale.unlink()
    except ImportError:
        shutil.copy2(src / "preview.png", dst / "preview.png")
    print("synced", key)
