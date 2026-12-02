"""Конвертация фотографий клубштурм.рф в WebP.

Ищет .jpg, .jpeg и .png, пропускает images/leads/, favicon, og-cover
и apple-touch-icon. Шире 1600 px уменьшает по ширине с сохранением
пропорций, сохраняет .webp с качеством 82 и удаляет исходник только
после успешной записи.
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
MAX_WIDTH = 1600
QUALITY = 82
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


def to_webp(path: Path) -> str:
    dest = path.with_suffix(".webp")
    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source)
        has_alpha = image.mode in ("RGBA", "LA") or (
            image.mode == "P" and "transparency" in image.info
        )
        image = image.convert("RGBA" if has_alpha else "RGB")
        width, height = image.size
        if width > MAX_WIDTH:
            new_height = max(1, round(height * MAX_WIDTH / width))
            image = image.resize((MAX_WIDTH, new_height), Image.Resampling.LANCZOS)
        image.save(dest, "WEBP", quality=QUALITY, method=6)

    if not dest.is_file() or dest.stat().st_size <= 0:
        raise RuntimeError(f"WebP не создан: {dest}")

    path.unlink()
    return f"{path.relative_to(ROOT)} -> {dest.relative_to(ROOT)} ({dest.stat().st_size} bytes)"


def main() -> None:
    converted = []
    skipped = []
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in SOURCE_SUFFIXES:
            continue
        if should_skip(path):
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
