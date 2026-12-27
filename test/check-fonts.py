#!/usr/bin/env python3
"""Verify every Hangul syllable rendered by the built game exists in the embedded WOFF2 faces."""
import base64
import io
import json
import re
import sys
from pathlib import Path

from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent
css = (root / "public/css/fonts.css").read_text(encoding="utf-8")
faces = re.findall(r'@font-face\{font-family:"([^"]+)";font-weight:([^;]+);[^}]*?base64,([^)]+)\)', css)
texts = []
for rel in ("public/app.js", "public/index.html", "public/css/style.css"):
    texts.append((root / rel).read_text(encoding="utf-8"))
combined = "\n".join(texts)
combined += "\n" + "".join(chr(int(code, 16)) for code in re.findall(r"\\u([0-9a-fA-F]{4})", combined))
hangul = sorted(set(ch for ch in combined if "\uAC00" <= ch <= "\uD7A3"))

result = {"hangul": len(hangul), "faces": []}
failed = False
seen = set()
for family, weight, payload in faces:
    key = (family, weight)
    if key in seen:
        continue
    seen.add(key)
    font = TTFont(io.BytesIO(base64.b64decode(payload)))
    covered = set()
    for table in font["cmap"].tables:
        covered.update(table.cmap)
    missing = [ch for ch in hangul if ord(ch) not in covered]
    info = {
        "family": family,
        "weight": weight.strip(),
        "glyphs": len(covered),
        "missing": len(missing),
        "sample": "".join(missing[:30]),
    }
    result["faces"].append(info)
    if family in ("BHS", "PT") and missing:
        failed = True

print(json.dumps(result, ensure_ascii=False))
sys.exit(1 if failed else 0)
