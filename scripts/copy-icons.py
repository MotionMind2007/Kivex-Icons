import argparse
from pathlib import Path
import shutil
import sys

SCRIPT_DIR = Path(__file__).resolve().parent
TARGET_ICONS_DIR = SCRIPT_DIR.parent / "icons"


def main():
    parser = argparse.ArgumentParser(
        description="Copy SVG icons from a local folder into Kivex-icons/icons."
    )
    parser.add_argument(
        "source_dir",
        nargs="?",
        help="Path to the source folder containing .svg files",
    )
    args = parser.parse_args()

    source_dir_str = (
        args.source_dir.strip().strip('"').strip("'") if args.source_dir else ""
    )
    if not source_dir_str:
        source_dir_str = (
            input("Source folder path: ").strip().strip('"').strip("'")
        )

    source_dir = Path(source_dir_str)
    if not source_dir.is_dir():
        print(f"[ERROR] Source folder not found: {source_dir}")
        sys.exit(1)

    TARGET_ICONS_DIR.mkdir(parents=True, exist_ok=True)

    svg_files = sorted(
        entry
        for entry in source_dir.iterdir()
        if entry.is_file() and entry.suffix.lower() == ".svg"
    )

    # কপি শুরু করার আগেই ডুপ্লিকেট চেক
    duplicates = [
        entry.name
        for entry in svg_files
        if (TARGET_ICONS_DIR / entry.name).exists()
    ]

    if duplicates:
        print(
            f"[ABORTED] Duplicate icon(s) detected ({len(duplicates)}). "
            "No files were copied to prevent accidental overwrite:"
        )
        for name in duplicates:
            print(f"  - {name} (already exists in {TARGET_ICONS_DIR})")
        sys.exit(1)

    copied = 0
    for entry in svg_files:
        shutil.copy2(entry, TARGET_ICONS_DIR / entry.name)
        copied += 1

    print(f"[DONE] Copied {copied} .svg file(s) to {TARGET_ICONS_DIR}")


if __name__ == "__main__":
    main()