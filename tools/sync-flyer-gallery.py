#!/usr/bin/env python3
"""Generate lightweight WebP flyer gallery assets from full-size originals."""

from __future__ import annotations

import argparse
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError as error:
    raise SystemExit(
        "Pillow is required. Install it with: python -m pip install Pillow"
    ) from error


REPOSITORY_ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIRECTORY = REPOSITORY_ROOT / "assets" / "flyers" / "gallary-originals"
OUTPUT_DIRECTORY = REPOSITORY_ROOT / "assets" / "flyers" / "gallary-webp"
SUPPORTED_EXTENSIONS = {".png", ".jpg", ".jpeg"}


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate WebP flyer gallery assets from full-size originals."
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=88,
        choices=range(1, 101),
        metavar="1-100",
        help="WebP quality (default: 88).",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Regenerate outputs even when they are newer than their sources.",
    )
    parser.add_argument(
        "--keep-stale",
        action="store_true",
        help="Keep WebP files that no longer have a corresponding source.",
    )
    return parser.parse_args()


def find_sources() -> list[Path]:
    if not SOURCE_DIRECTORY.is_dir():
        raise SystemExit(f"Source directory does not exist: {SOURCE_DIRECTORY}")

    sources = sorted(
        path
        for path in SOURCE_DIRECTORY.iterdir()
        if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
    )
    duplicate_stems = {
        source.stem.casefold()
        for source in sources
        if sum(other.stem.casefold() == source.stem.casefold() for other in sources) > 1
    }
    if duplicate_stems:
        names = ", ".join(sorted(duplicate_stems))
        raise SystemExit(f"Source filenames must have unique stems: {names}")
    return sources


def convert_source(source: Path, destination: Path, quality: int) -> None:
    temporary = destination.with_suffix(f"{destination.suffix}.tmp")
    try:
        with Image.open(source) as opened:
            image = ImageOps.exif_transpose(opened)
            if image.mode == "P":
                image = image.convert("RGBA" if "transparency" in image.info else "RGB")
            elif image.mode not in {"RGB", "RGBA"}:
                image = image.convert("RGB")
            image.save(temporary, "WEBP", quality=quality, method=6)
        temporary.replace(destination)
    finally:
        temporary.unlink(missing_ok=True)


def main() -> None:
    arguments = parse_arguments()
    sources = find_sources()
    OUTPUT_DIRECTORY.mkdir(parents=True, exist_ok=True)

    generated = 0
    skipped = 0
    expected_outputs = {f"{source.stem}.webp" for source in sources}

    for source in sources:
        destination = OUTPUT_DIRECTORY / f"{source.stem}.webp"
        current = (
            destination.exists()
            and destination.stat().st_mtime_ns >= source.stat().st_mtime_ns
        )
        if current and not arguments.force:
            skipped += 1
            continue
        convert_source(source, destination, arguments.quality)
        generated += 1
        print(f"Generated {destination.relative_to(REPOSITORY_ROOT)}")

    removed = 0
    if not arguments.keep_stale:
        for destination in OUTPUT_DIRECTORY.glob("*.webp"):
            if destination.name not in expected_outputs:
                destination.unlink()
                removed += 1
                print(f"Removed stale {destination.relative_to(REPOSITORY_ROOT)}")

    print(
        f"Flyer gallery synchronized: {generated} generated, "
        f"{skipped} current, {removed} removed."
    )


if __name__ == "__main__":
    main()
