#!/usr/bin/env python3
"""Build site/topics.json from ROADMAP.md and GUIDE.md.

ROADMAP.md stays the single source of truth: edit the plan there, and CI regenerates
the data the website reads. No topic list is duplicated by hand.
GUIDE.md adds the Hebrew study steps. It is matched to the roadmap by topic name, and the
build fails if a topic has no guide, a guide has no topic, or the step hours don't add up.

Each topic gets a stable id: a slug of its name (e.g. "linux-cli"). Progress is saved
under that id, so reordering or inserting rows never moves your progress to another topic.
Renaming a topic does change its id, so add the old slug to RENAMED when you rename.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROADMAP = ROOT / "ROADMAP.md"
GUIDE = ROOT / "GUIDE.md"
OUT = ROOT / "site" / "topics.json"

LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)]+)\)")

# Track (subject area) per topic slug, used for the filter chips. Unknown topics default to "dev".
TRACKS = {
    "dfir-process-chain-of-custody": "dfir", "imaging-hash-verification": "dfir",
    "autopsy-disk-analysis": "dfir", "linux-cli": "sys",
    "bitcoin-ethereum-fundamentals": "crypto", "tracing-peel-chains-change-exchanges": "crypto",
    "aml-typologies-israeli-framework": "crypto", "osint-methodology": "osint",
    "network-forensics-wireshark": "net", "memory-forensics-volatility-3": "dfir",
    "windows-artifacts-timeline-analysis": "dfir", "memory-forensics-deeper": "dfir",
    "mobile-forensics-basics": "dfir",
    "crypto-tracing-deeper-bridges-mixers-usdt-tron-clustering": "crypto",
    "aml-analysis-source-application-of-funds-money-flows": "crypto",
    "python-pandas-for-investigators": "dev", "linux-admin-bash": "sys",
    "networking-deep-subnetting-dns-tls-vpn": "net",
    "owasp-top-10-hands-on-burp": "appsec", "secure-code-review-stride-asvs": "appsec",
    "sast-dast-dependency-scanning": "appsec", "siem-queries-splunk": "det",
    "sigma-yara-mitre-att-ck": "det", "windows-internals-active-directory": "sys",
    "net-react-depth-integration-and-e2e-tests": "dev",
    "azure-iam-networking-deployment": "cloud", "aws-security-basics": "cloud",
    "iac-terraform": "cloud", "docker-hardening-compose": "cloud",
    "kubernetes-basics": "cloud", "github-actions-ci-cd": "cloud",
    "observability-logs-metrics-tracing": "cloud",
    "system-design-queues-rabbitmq": "dev", "graph-database-neo4j": "dev",
    "ds-a-for-interviews": "dev", "design-patterns-git-internals": "dev",
    "technical-writing-english-presenting": "dev", "keep-dfir-sharp": "dfir",
}

# old slug -> new slug, so saved progress follows a renamed topic.
RENAMED: dict[str, str] = {}


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def parse_cell(cell: str) -> tuple[str, list[dict[str, str]]]:
    """Split a Markdown table cell into plain text and its links."""
    unescape = lambda s: s.replace("\\[", "[").replace("\\]", "]")
    links = [{"t": unescape(m.group(1)), "u": m.group(2)} for m in LINK.finditer(cell)]
    text = LINK.sub(lambda m: m.group(1), cell)
    text = unescape(text).replace("**", "").replace("`", "").strip()
    return text, links


def build() -> list[dict]:
    sections = re.split(r"^## ", ROADMAP.read_text(encoding="utf-8"), flags=re.M)[1:]
    topics: list[dict] = []
    seen: set[str] = set()
    for phase, section in enumerate(sections):
        rows = [l for l in section.splitlines() if l.startswith("| ") and not l.startswith("| ---")][1:]
        for index, row in enumerate(rows):
            cells = [c.strip() for c in row.strip().strip("|").split(" | ")]
            week = None
            if len(cells) == 8:  # Phase 0 has an extra "Wk" column
                week, cells = cells[0], cells[1:]
            if len(cells) != 7:
                sys.exit(f"ROADMAP.md phase {phase} row {index + 1}: expected 7 columns, got {len(cells)}")
            topic, why, main, ref, lab, deliv, hours = cells
            name = parse_cell(topic)[0]
            slug = slugify(name)
            if slug in seen:
                sys.exit(f"Duplicate topic name: {name}")
            seen.add(slug)
            if slug not in TRACKS:
                print(f"warning: no track for '{slug}', using 'dev'. Add it to TRACKS.", file=sys.stderr)
            item = {
                "id": slug,
                "legacy": f"p{phase}-{index}",  # id used by the first (Claude artifact) version, for backup import
                "phase": phase,
                "wk": week,
                "topic": name,
                "why": parse_cell(why)[0],
                "h": float(hours),
                "tr": TRACKS.get(slug, "dev"),
            }
            for key, value in (("main", main), ("ref", ref), ("lab", lab), ("deliv", deliv)):
                item[key], item[key + "L"] = parse_cell(value)
            topics.append(item)
    return topics


STEP = re.compile(r"^\d+\. \(([\d.]+)h\) \*\*(.+?):\*\* (.+)$")
INLINE = re.compile(r"\[([^\]]+)\]\((https://[^)\s]+)\)|\*\*(.+?)\*\*|`([^`]+)`")


def segments(text: str) -> list[dict[str, str]]:
    """Split inline Markdown into typed pieces: t=text, u=link target, k=b (bold) or c (code).

    The site renders pieces, never HTML from this file, so escaping stays in one place (app.js).
    """
    out: list[dict[str, str]] = []
    pos = 0
    for m in INLINE.finditer(text):
        if m.start() > pos:
            out.append({"t": text[pos:m.start()]})
        if m.group(2):
            out.append({"t": m.group(1), "u": m.group(2)})
        elif m.group(3):
            out.append({"t": m.group(3), "k": "b"})
        else:
            out.append({"t": m.group(4), "k": "c"})
        pos = m.end()
    if pos < len(text):
        out.append({"t": text[pos:]})
    return out


def parse_topic_guide(name: str, body: str) -> dict:
    guide: dict = {"goal": None, "steps": [], "check": None}
    for line in filter(None, (l.strip() for l in body.splitlines())):
        if line.startswith("**המטרה:** "):
            guide["goal"] = segments(line.removeprefix("**המטרה:** "))
        elif line.startswith("**סיימת כש:** "):
            guide["check"] = segments(line.removeprefix("**סיימת כש:** "))
        elif m := STEP.match(line):
            guide["steps"].append({"h": float(m.group(1)), "n": m.group(2), "x": segments(m.group(3))})
        else:
            sys.exit(f"GUIDE.md '{name}': can't read line: {line[:80]}")
    if not all(guide.values()):
        sys.exit(f"GUIDE.md '{name}': needs a goal, steps and a self-check")
    return guide


def attach_guide(topics: list[dict]) -> list[list[list[dict[str, str]]]]:
    """Add a guide to every topic and return the intro paragraphs of each phase."""
    by_id = {t["id"]: t for t in topics}
    phases = []
    for phase, section in enumerate(re.split(r"^## ", GUIDE.read_text(encoding="utf-8"), flags=re.M)[1:]):
        intro, *parts = re.split(r"^### ", section, flags=re.M)
        phases.append([segments(p.strip()) for p in intro.split("\n\n")[1:] if p.strip()])
        for part in parts:
            name, body = part.split("\n", 1)
            topic = by_id.get(slugify(name))
            if topic is None or topic["phase"] != phase or "guide" in topic:
                sys.exit(f"GUIDE.md: '{name}' is unknown, repeated, or under the wrong phase")
            topic["guide"] = parse_topic_guide(name, body)
            total = sum(s["h"] for s in topic["guide"]["steps"])
            if abs(total - topic["h"]) > 0.01:
                sys.exit(f"GUIDE.md '{name}': steps add up to {total:g} h, ROADMAP.md says {topic['h']:g} h")
    missing = [t["topic"] for t in topics if "guide" not in t]
    if missing:
        sys.exit(f"GUIDE.md is missing: {', '.join(missing)}")
    return phases


if __name__ == "__main__":
    data = build()
    phase_guides = attach_guide(data)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"renamed": RENAMED, "phases": phase_guides, "topics": data}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Wrote {len(data)} topics, {sum(t['h'] for t in data):g} h -> {OUT.relative_to(ROOT)}")
