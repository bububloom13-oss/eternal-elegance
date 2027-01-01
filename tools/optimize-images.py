"""Mengecilkan foto di assets/images. Jalankan:  python tools/optimize-images.py
Butuh Pillow:  pip install pillow
Foto asli dicadangkan ke folder di LUAR proyek, agar tidak ikut di-upload."""
import io
import shutil
from datetime import datetime
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "assets" / "images"
BACKUP = ROOT.parent / f"{ROOT.name}-foto-asli-{datetime.now():%Y%m%d-%H%M%S}"
MAX_SIDE = 1600
TARGET = 300 * 1024
REDO_ABOVE = 450 * 1024  # toleransi, agar foto tidak dikompres berulang kali


def process(path):
    with Image.open(path) as original:
        has_exif = bool(original.getexif())
        is_og = path.name == "og-cover.jpg"
        wrong_size = original.size != (1200, 630) if is_og else max(original.size) > MAX_SIDE
        if not (has_exif or wrong_size or path.stat().st_size > REDO_ABOVE):
            return False
        profile = original.info.get("icc_profile")  # jaga warna foto
        image = ImageOps.exif_transpose(original).convert("RGB")

    if is_og:
        image = ImageOps.fit(image, (1200, 630))
    else:
        image.thumbnail((MAX_SIDE, MAX_SIDE))

    for quality in (84, 78, 72, 66):
        buffer = io.BytesIO()
        image.save(buffer, "JPEG", quality=quality, optimize=True, progressive=True,
                   icc_profile=profile)
        if buffer.tell() <= TARGET:
            break

    target = BACKUP / path.relative_to(IMAGES)
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, target)
    before = path.stat().st_size
    path.write_bytes(buffer.getvalue())
    print(f"{path.relative_to(ROOT)}: {before // 1024} KB -> {buffer.tell() // 1024} KB")
    return True


photos = [p for p in IMAGES.rglob("*") if p.suffix.lower() in (".jpg", ".jpeg")]
done = sum(process(p) for p in sorted(photos))
print(f"{done} foto diproses." + (f" Asli tersimpan di: {BACKUP}" if done else ""))
