"""SEO-уникализация и сжатие фотографий клубштурм.рф в WebP.

Ищет .jpg, .jpeg и .png, а в папке «Новые фото» — любые растровые
кадры без расширения. Пропускает images/leads/, favicon, og-cover
и apple-touch-icon. Снимает EXIF/XMP/IPTC, слегка кадрирует края,
чуть поднимает контраст и резкость, шире 1600 px уменьшает по ширине
и сохраняет .webp с качеством 82. Исходник удаляется только после
успешной записи.
"""

from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent
MAX_WIDTH = 1600
QUALITY = 82
CROP = 0.025
SOURCE_SUFFIXES = {".jpg", ".jpeg", ".png"}


def should_skip(path: Path) -> bool:
    parts = [part.lower() for part in path.parts]
    for index, part in enumerate(parts[:-1]):
        if part == "images" and parts[index + 1] == "leads":
            return True
    name = path.name.lower()
    if "favicon" in name or "og-cover" in name or "apple-touch-icon" in name:
        return True
    return False


def in_new_photos(path: Path) -> bool:
    return any("новые фото" in part.lower() for part in path.parts)


def is_source(path: Path) -> bool:
    if not path.is_file() or should_skip(path):
        return False
    suffix = path.suffix.lower()
    if suffix in SOURCE_SUFFIXES:
        return True
    return in_new_photos(path) and suffix not in SOURCE_SUFFIXES | {".webp"}


def uniquify(source: Image.Image) -> Image.Image:
    image = ImageOps.exif_transpose(source)
    has_alpha = image.mode in ("RGBA", "LA") or (
        image.mode == "P" and "transparency" in image.info
    )
    image = image.convert("RGBA" if has_alpha else "RGB")

    width, height = image.size
    dx = max(1, round(width * CROP))
    dy = max(1, round(height * CROP))
    if width - 2 * dx >= 8 and height - 2 * dy >= 8:
        image = image.crop((dx, dy, width - dx, height - dy))

    image = ImageEnhance.Contrast(image).enhance(1.03)
    image = ImageEnhance.Sharpness(image).enhance(1.05)

    width, height = image.size
    if width > MAX_WIDTH:
        new_height = max(1, round(height * MAX_WIDTH / width))
        image = image.resize((MAX_WIDTH, new_height), Image.Resampling.LANCZOS)

    # Новый холст без info/EXIF/XMP/IPTC исходника.
    clean = Image.new(image.mode, image.size)
    clean.paste(image)
    return clean


def to_webp(path: Path) -> str:
    dest = path.with_suffix(".webp") if path.suffix else path.with_name(path.name + ".webp")
    with Image.open(path) as source:
        image = uniquify(source)
        image.save(dest, "WEBP", quality=QUALITY, method=6)

    if not dest.is_file() or dest.stat().st_size <= 0:
        raise RuntimeError(f"WebP не создан: {dest}")
    if image_has_text_meta(dest):
        raise RuntimeError(f"В WebP остались текстовые метаданные: {dest}")

    if path.resolve() != dest.resolve():
        path.unlink()
    return f"{path.relative_to(ROOT)} -> {dest.relative_to(ROOT)} ({dest.stat().st_size} bytes)"


def image_has_text_meta(path: Path) -> bool:
    with Image.open(path) as image:
        info = image.info or {}
        for key in ("exif", "xmp", "iptc", "xml", "photoshop"):
            if info.get(key):
                return True
    return False


def main() -> None:
    converted = []
    skipped = []
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file():
            continue
        suffix = path.suffix.lower()
        if suffix not in SOURCE_SUFFIXES and not (in_new_photos(path) and suffix not in {".webp"}):
            continue
        if should_skip(path) or not is_source(path):
            if suffix in SOURCE_SUFFIXES or in_new_photos(path):
                skipped.append(str(path.relative_to(ROOT)))
            continue
        converted.append(to_webp(path))

    print(f"converted: {len(converted)}")
    for line in converted:
        print(line)
    print(f"skipped: {len(skipped)}")
    for line in skipped:
        print(line)


if __name__ == "__main__":
    main()
