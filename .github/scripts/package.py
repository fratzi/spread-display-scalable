"""Build the unpacked Chrome/Edge extension as a reproducible release archive."""
import hashlib
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FILES = (
    "manifest.json", "project.js", "content.js", "style.css",
    "popup.html", "popup.css", "popup.js", "LICENSE",
)


def build(tag, output):
    for name in FILES:
        path = ROOT / name
        if not path.is_file() or path.is_symlink() or not path.stat().st_size:
            raise SystemExit(f"Missing, empty or linked file: {name}")

    manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    version = manifest["version"]
    if not re.fullmatch(r"[0-9]+(?:\.[0-9]+){2,3}", version) or tag != f"v{version}":
        raise SystemExit(f"Expected tag v{version}, got {tag!r}")
    if manifest["manifest_version"] != 3:
        raise SystemExit("Expected Manifest V3")
    for group in manifest["content_scripts"]:
        for asset in group.get("js", []) + group.get("css", []):
            if asset not in FILES:
                raise SystemExit(f"Content script asset missing from package: {asset}")
    if manifest["action"]["default_popup"] not in FILES:
        raise SystemExit("Popup missing from package")
    for name in FILES:
        if name.endswith(".js"):
            subprocess.run(["node", "--check", str(ROOT / name)], check=True)

    output.mkdir(parents=True, exist_ok=True)
    package = output / "spread-display-scalable.zip"
    with zipfile.ZipFile(package, "w") as archive:
        for name in FILES:
            entry = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, (ROOT / name).read_bytes(), zipfile.ZIP_DEFLATED, 9)

    with zipfile.ZipFile(package) as archive:
        if archive.namelist() != list(FILES) or archive.testzip() is not None:
            raise SystemExit("Invalid ZIP structure or CRC")
        for name in FILES:
            if archive.read(name) != (ROOT / name).read_bytes():
                raise SystemExit(f"Unexpected data in {name}")
    digest = hashlib.sha256(package.read_bytes()).hexdigest()
    package.with_suffix(".zip.sha256").write_text(
        f"{digest}  {package.name}\n", encoding="ascii"
    )
    print(f"{tag}: {len(FILES)} verified files, SHA-256 {digest}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("Usage: package.py vX.Y.Z OUTPUT_DIRECTORY")
    build(sys.argv[1], Path(sys.argv[2]))
