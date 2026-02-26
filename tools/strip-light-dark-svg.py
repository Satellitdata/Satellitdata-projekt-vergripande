#!/usr/bin/env python3
"""Rewrite exported Draw.io SVGs to be static light-mode.

Draw.io sometimes emits CSS like `light-dark(light, dark)` in SVG styles.
Many renderers will pick the dark color when the OS/browser is in dark mode,
which makes diagrams look inverted.

This script rewrites each `light-dark(a, b)` occurrence to just `a`, preserving
nested parentheses inside arguments (e.g. `var(--x, #fff)`).

Usage:
  tools/strip-light-dark-svg.py path/to/file.svg
  tools/strip-light-dark-svg.py path/to/dir --recursive
"""

from __future__ import annotations

import argparse
import html
import re
from pathlib import Path


# Only match the TITLE that labels a text block (the one immediately preceding
# a <switch> that contains <foreignObject>/<image>), not auxiliary titles (e.g.
# titles inside <rect>). This keeps the rewrite idempotent and avoids duplicate
# <text> injection when multiple titles exist for the same cell.
_TITLE_NAME_RE = re.compile(
    r"<title>ID:\s*([^<\n\r]+?)&#xa;NAME:\s*([^<]+)</title>\s*<switch>"
)


def _parse_style(style: str) -> dict[str, str]:
    parts = [p.strip() for p in style.split(";")]
    out: dict[str, str] = {}
    for p in parts:
        if not p or ":" not in p:
            continue
        k, v = p.split(":", 1)
        out[k.strip()] = v.strip()
    return out


def _extract_px(style: str, key: str) -> float | None:
    v = _parse_style(style).get(key)
    if not v:
        return None
    m = re.match(r"^([0-9]+(?:\.[0-9]+)?)px$", v)
    if not m:
        return None
    return float(m.group(1))


def _has_lower_no_upper(s: str) -> bool:
    has_lower = any(ch.islower() for ch in s)
    has_upper = any(ch.isupper() for ch in s)
    return has_lower and not has_upper


def _rewrite_name_placeholders(text: str) -> tuple[str, dict[str, int]]:
    """Uppercase NAME placeholders and inject SVG <text> fallback.

    Draw.io CLI SVG exports often render labels as HTML inside <foreignObject> and
    provide a PNG <image> fallback. Many renderers ignore foreignObject.

    For placeholder shapes identified by <title>ID: ... NAME: ...</title>, this:
      1) uppercases the HTML label text if it's lower-case
      2) injects a real SVG <text> fallback (uppercase) before the PNG fallback
    """

    replacements: list[tuple[int, int, str]] = []
    insertions: list[tuple[int, str]] = []
    uppercased_html = 0
    inserted_text = 0
    deduped_text = 0

    window_size = 25_000

    for m in _TITLE_NAME_RE.finditer(text):
        name_raw = m.group(2)
        name_unescaped = html.unescape(name_raw)
        if not _has_lower_no_upper(name_unescaped):
            continue

        name_upper_raw = html.escape(name_unescaped.upper(), quote=False)

        window_start = m.end()
        window_end = min(len(text), window_start + window_size)
        window = text[window_start:window_end]

        fo_idx = window.find("<foreignObject")
        if fo_idx == -1:
            continue

        # Locate the label positioning container (first XHTML div with flex layout)
        pos_m = re.search(
            r"<div\s+xmlns=\"http://www\.w3\.org/1999/xhtml\"\s+style=\"([^\"]+)\">",
            window[fo_idx:],
        )
        if not pos_m:
            continue
        pos_style = pos_m.group(1)
        width = _extract_px(pos_style, "width")
        padding_top = _extract_px(pos_style, "padding-top")
        margin_left = _extract_px(pos_style, "margin-left")
        if width is None or padding_top is None or margin_left is None:
            continue

        # Locate the immediate inline-block style that defines font and color
        label_m = re.search(
            r"<div\s+style=\"([^\"]*font-size:\s*[^;]+;[^\"]*)\">" + re.escape(name_raw) + r"</div>",
            window[fo_idx:],
        )

        font_size_px: float | None = None
        font_family: str | None = None
        color: str | None = None
        if label_m:
            label_style = label_m.group(1)
            style_map = _parse_style(label_style)
            fs = style_map.get("font-size")
            if fs:
                fs_m = re.match(r"^([0-9]+(?:\.[0-9]+)?)px$", fs)
                if fs_m:
                    font_size_px = float(fs_m.group(1))
            font_family = style_map.get("font-family")
            color = style_map.get("color")

        if font_size_px is None:
            font_size_px = 12.0
        if not font_family:
            font_family = "Helvetica"
        if not color:
            color = "#000000"

        # Uppercase the HTML label text occurrence (first match after foreignObject)
        label_text_pos = window.find(f">{name_raw}<", fo_idx)
        if label_text_pos != -1:
            start = window_start + label_text_pos + 1
            end = start + len(name_raw)
            replacements.append((start, end, name_upper_raw))
            uppercased_html += 1

        # Inject a <text> fallback between </foreignObject> and <image>
        fo_close = window.find("</foreignObject>", fo_idx)
        if fo_close == -1:
            continue
        image_pos = window.find("<image", fo_close)
        if image_pos == -1:
            continue

        between_abs_start = window_start + fo_close
        between_abs_end = window_start + image_pos

        # Compute the expected fallback <text> tag that we inject.
        x = margin_left + (width / 2.0)
        y = padding_top

        # Keep numeric formatting stable-ish (avoid long floats)
        x_s = ("%.3f" % x).rstrip("0").rstrip(".")
        y_s = ("%.3f" % y).rstrip("0").rstrip(".")
        fs_s = ("%.3f" % font_size_px).rstrip("0").rstrip(".")

        # Attribute escaping (minimal; we only expect simple values here)
        ff_attr = html.escape(font_family, quote=True)
        fill_attr = html.escape(color, quote=True)

        text_tag = (
            f"<text x=\"{x_s}\" y=\"{y_s}\" text-anchor=\"middle\" dominant-baseline=\"middle\" "
            f"font-size=\"{fs_s}px\" font-family=\"{ff_attr}\" fill=\"{fill_attr}\">{name_upper_raw}</text>"
        )

        between = text[between_abs_start:between_abs_end]

        # If our injected fallback already exists multiple times (e.g. from an
        # earlier buggy run), de-duplicate down to a single instance.
        #
        # We use a regex instead of exact string matching to be robust against
        # whitespace differences introduced by formatting/wrapping.
        label_re = re.escape(name_upper_raw)
        x_re = re.escape(x_s)
        y_re = re.escape(y_s)
        text_fallback_re = re.compile(
            rf'<text\b[^>]*\bx\s*=\s*"{x_re}"[^>]*\by\s*=\s*"{y_re}"[^>]*>\s*{label_re}\s*</text>'
        )

        matches = list(text_fallback_re.finditer(between))
        if len(matches) > 1:
            deduped_between = between
            for mm in reversed(matches[1:]):
                deduped_between = deduped_between[: mm.start()] + deduped_between[mm.end() :]
            replacements.append((between_abs_start, between_abs_end, deduped_between))
            deduped_text += len(matches) - 1
            between = deduped_between

        # If any <text> exists here (even if it's not ours), don't inject.
        if "<text" in between:
            continue

        insertion_at = window_start + image_pos
        insertions.append((insertion_at, text_tag))
        inserted_text += 1

    if not replacements and not insertions:
        return text, {"uppercase_html": 0, "inserted_text": 0, "deduped_text": 0}

    # Apply replacements from the end to avoid shifting indices
    out = text
    for start, end, repl in sorted(replacements, key=lambda t: t[0], reverse=True):
        out = out[:start] + repl + out[end:]

    # Apply insertions from the end
    for at, ins in sorted(insertions, key=lambda t: t[0], reverse=True):
        out = out[:at] + ins + out[at:]

    return out, {
        "uppercase_html": uppercased_html,
        "inserted_text": inserted_text,
        "deduped_text": deduped_text,
    }


def _split_light_dark_args(inner: str) -> tuple[str, str] | None:
    """Split `a, b` at the top-level comma, respecting nested parentheses."""
    depth = 0
    for i, ch in enumerate(inner):
        if ch == "(":
            depth += 1
        elif ch == ")":
            if depth > 0:
                depth -= 1
        elif ch == "," and depth == 0:
            a = inner[:i].strip()
            b = inner[i + 1 :].strip()
            return a, b
    return None


def _rewrite_light_dark(text: str) -> tuple[str, int]:
    """Rewrite all `light-dark(a, b)` to `a`.

    Returns (new_text, replacements_count).
    """
    needle = "light-dark("
    out: list[str] = []
    i = 0
    replaced = 0

    while True:
        start = text.find(needle, i)
        if start == -1:
            out.append(text[i:])
            break

        out.append(text[i:start])
        j = start + len(needle)

        depth = 1  # we are inside the light-dark(
        while j < len(text) and depth > 0:
            ch = text[j]
            if ch == "(":
                depth += 1
            elif ch == ")":
                depth -= 1
            j += 1

        if depth != 0:
            # Unbalanced; keep remainder unchanged.
            out.append(text[start:])
            break

        inner = text[start + len(needle) : j - 1]
        split = _split_light_dark_args(inner)
        if split is None:
            out.append(text[start:j])
        else:
            a, _b = split
            out.append(a)
            replaced += 1

        i = j

    return "".join(out), replaced


def rewrite_svg(text: str) -> tuple[str, dict[str, int]]:
    """Apply all SVG rewrites and return counts."""

    text1, light_dark = _rewrite_light_dark(text)
    text2, counts2 = _rewrite_name_placeholders(text1)
    return text2, {"light_dark": light_dark, **counts2}


def process_file(path: Path) -> int:
    original = path.read_text(encoding="utf-8", errors="replace")
    rewritten, counts = rewrite_svg(original)
    changed = sum(counts.values())
    if changed:
        path.write_text(rewritten, encoding="utf-8")
    return changed


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("path", type=Path, help="SVG file or directory")
    parser.add_argument("--recursive", action="store_true", help="Recurse into directories")
    args = parser.parse_args()

    target: Path = args.path
    if not target.exists():
        raise SystemExit(f"Path not found: {target}")

    total = 0
    files: list[Path]

    if target.is_dir():
        if args.recursive:
            files = list(target.rglob("*.svg"))
        else:
            files = list(target.glob("*.svg"))
    else:
        files = [target]

    for f in files:
        if f.suffix.lower() != ".svg":
            continue
        total += process_file(f)

    print(total)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
