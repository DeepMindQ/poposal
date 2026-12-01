#!/usr/bin/env python3
"""Clean PDF text extraction artifacts:
- Parse JSON extraction output (from pdf.py extract.text)
- Remove consecutive duplicate lines (watermark/header repetitions)
- Repair char-level doubling (e.g. 'UUAAEE' -> 'UAE') where detectable
- Write readable per-page text
"""
import json
import re
import sys

def collapse_double_chars(s: str) -> str:
    """If every character in a token appears exactly doubled, collapse it.
    Example: 'UUAAEE' -> 'UAE'. Only applies to tokens of even length >= 4."""
    out_chars = []
    i = 0
    n = len(s)
    while i < n:
        if i + 1 < n and s[i] == s[i + 1]:
            out_chars.append(s[i])
            i += 2
        else:
            out_chars.append(s[i])
            i += 1
    return ''.join(out_chars)

def looks_fully_doubled(s: str) -> bool:
    """True if string is exactly each char doubled (even length)."""
    if len(s) < 4 or len(s) % 2 != 0:
        return False
    half = len(s) // 2
    for i in range(half):
        if s[2 * i] != s[2 * i + 1]:
            return False
    return True

def clean_line(line: str) -> str:
    # Trim
    line = line.strip()
    if not line:
        return ''
    # Collapse doubled chars only if the whole line is char-doubled
    if looks_fully_doubled(line):
        return collapse_double_chars(line)
    return line

def dedupe_consecutive(lines):
    """Remove consecutive duplicate lines."""
    out = []
    for ln in lines:
        if ln == '':
            continue  # drop empties entirely (extraction noise)
        if out and out[-1] == ln:
            continue
        out.append(ln)
    return out

def main(infile, outfile):
    with open(infile) as f:
        data = json.load(f)
    pages = data['data']['pages']
    with open(outfile, 'w') as out:
        out.write(f"# SOURCE: {infile}\n")
        out.write(f"# Total pages: {data['data'].get('total_pages')}\n\n")
        for p in pages:
            num = p.get('page')
            text = p.get('text', '')
            lines = text.split('\n')
            cleaned = [clean_line(l) for l in lines]
            deduped = dedupe_consecutive(cleaned)
            out.write(f"\n===== PAGE {num} =====\n")
            out.write('\n'.join(deduped))
            out.write('\n')
    print(f"Wrote {outfile}")

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
