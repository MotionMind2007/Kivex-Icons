import json
import os
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from collections import defaultdict

def load_env_file() -> None:
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.is_file():
        return
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        os.environ.setdefault(key, val)

load_env_file()

BASE_VERSIONS_DIR = os.environ.get("KIVEX_VERSIONS_DIR", "")
VERSIONS = [
    "kivex-v1.0.0",
    "kivex-v1.1.0",
    "kivex-v1.2.0",
    "kivex-v1.3.0",
    "kivex-v1.4.0",
    "kivex-v1.5.0",
    "kivex-v1.6.0",
]

REPO_ICONS_DIR = os.path.abspath(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "icons")
)

OUT_REPORT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "icons-audit-report.json")
)


def inspect_svg_path_issues(svg_path: str) -> list[str]:
    issues = []
    try:
        raw = open(svg_path, "r", encoding="utf-8", errors="replace").read().strip()
    except OSError as exc:
        return [f"read_error: {exc}"]

    if not raw:
        return ["empty_file"]

    try:
        root = ET.fromstring(raw)
    except ET.ParseError as exc:
        return [f"xml_parse_error: {exc}"]

    def local_name(tag: str) -> str:
        return tag.split("}")[-1].lower()

    shapes = [
        el
        for el in root.iter()
        if local_name(el.tag) in {"path", "circle", "ellipse", "rect", "polygon", "polyline", "line"}
    ]
    if not shapes:
        issues.append("no_drawable_shapes")

    for el in root.iter():
        if local_name(el.tag) == "path":
            d = (el.attrib.get("d") or "").strip()
            fill = (el.attrib.get("fill") or "").strip().lower()
            stroke = (el.attrib.get("stroke") or "").strip().lower()

            if not d:
                issues.append("empty_path_d")
            else:
                z_count = len(re.findall(r"[zZ]", d))
                cmd_count = len(re.findall(r"[a-zA-Z]", d))
                if len(d) > 800 or (z_count >= 3 and cmd_count > 40):
                    issues.append(f"suspect_flattened_path(len={len(d)},z={z_count})")

            if fill and fill != "none" and not stroke:
                issues.append(f"filled_path_without_stroke(fill={fill})")

    return issues


def collect_repo_icons(repo_icons_dir: str) -> dict[str, str]:
    found = {}
    if not os.path.isdir(repo_icons_dir):
        return found

    for entry in sorted(os.listdir(repo_icons_dir)):
        if entry.lower().endswith(".svg"):
            name = os.path.splitext(entry)[0]
            found[name] = os.path.join(repo_icons_dir, entry)
    return found


def audit_icons() -> dict:
    repo_icons = collect_repo_icons(REPO_ICONS_DIR)
    repo_names = set(repo_icons.keys())

    # icon_name -> list of (version, full_path)
    occurrences: dict[str, list[tuple[str, str]]] = defaultdict(list)
    missing_folders = []

    for ver_folder in VERSIONS:
        ver_label = ver_folder.replace("kivex-v", "")
        folder_path = os.path.join(BASE_VERSIONS_DIR, ver_folder)

        if not os.path.isdir(folder_path):
            missing_folders.append(ver_folder)
            continue

        for fname in sorted(os.listdir(folder_path)):
            if fname.lower().endswith(".svg"):
                name = os.path.splitext(fname)[0]
                occurrences[name].append((ver_label, os.path.join(folder_path, fname)))

    duplicates = {}
    missing_in_repo = []
    version_path_issues = {}

    for name, hits in sorted(occurrences.items()):
        if len(hits) > 1:
            duplicates[name] = {
                "first_seen_version": hits[0][0],
                "all_versions": [v for v, _ in hits],
                "paths": [p for _, p in hits],
            }

        if name not in repo_names:
            missing_in_repo.append(
                {
                    "name": name,
                    "versions": [v for v, _ in hits],
                    "source_paths": [p for _, p in hits],
                }
            )

        for ver_label, fpath in hits:
            issues = inspect_svg_path_issues(fpath)
            if issues:
                version_path_issues.setdefault(name, {})[ver_label] = issues

    extra_in_repo = sorted(repo_names - set(occurrences.keys()))

    repo_path_issues = {}
    for name, fpath in sorted(repo_icons.items()):
        issues = inspect_svg_path_issues(fpath)
        if issues:
            repo_path_issues[name] = issues

    report = {
        "repo_icons_dir": REPO_ICONS_DIR,
        "repo_icon_count": len(repo_icons),
        "version_unique_icon_count": len(occurrences),
        "missing_version_folders": missing_folders,
        "missing_in_repo_count": len(missing_in_repo),
        "missing_in_repo": missing_in_repo,
        "extra_in_repo_count": len(extra_in_repo),
        "extra_in_repo": extra_in_repo,
        "duplicate_count": len(duplicates),
        "duplicates": duplicates,
        "repo_path_issues_count": len(repo_path_issues),
        "repo_path_issues": repo_path_issues,
        "version_path_issues_count": len(version_path_issues),
        "version_path_issues": version_path_issues,
    }

    with open(OUT_REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(f"Repo icons: {len(repo_icons)} | Version-folder unique icons: {len(occurrences)}")
    print(f"Missing in kivex-icons/icons: {len(missing_in_repo)}")
    for item in missing_in_repo[:25]:
        print(f"  - {item['name']} (versions: {', '.join(item['versions'])})")

    print(f"\nDuplicate icons across versions: {len(duplicates)}")
    for name, info in list(duplicates.items())[:25]:
        print(f"  - {name}: first v{info['first_seen_version']} -> {info['all_versions']}")

    print(f"\nRepo SVG path issues: {len(repo_path_issues)}")
    for name, issues in list(repo_path_issues.items())[:25]:
        print(f"  - {name}: {', '.join(issues)}")

    print(f"\nFull report saved to: {OUT_REPORT_PATH}")
    return report


if __name__ == "__main__":
    audit_icons()