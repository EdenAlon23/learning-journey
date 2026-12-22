# learning-journey

A 100% free, hands-on plan to reach real-world level in three tracks (Dev, Cyber: AppSec + DFIR, Systems), front-loaded for a Cyber Investigator Assistant role (digital forensics, crypto, money laundering). Budget: ~1 h/day, ~7 h/week.

Living plan doc (edit and comment there): https://claude.ai/artifact/HqB2otkwZynUE5dP6bJTkq

## Roadmap at a glance

| Phase | When | Hours | Focus | Investigation Suite output |
| --- | --- | --- | --- | --- |
| 0 | 22 Dec 2026 – 11 Jan 2027 | 20 | DFIR process, imaging, Autopsy, crypto + AML basics, OSINT, Wireshark, Volatility, Linux | First test cases for every module |
| 1 | Months 1–3 | ~85 | Windows artifacts + timelines, memory, mobile, crypto tracing, AML analysis, pandas, Linux, networking | Timeline builder v0, ChainTrace v1, Bank-statement analyzer v1, Entity extractor v0 |
| 2 | Months 4–6 | ~85 | PortSwigger/OWASP, threat modeling, SAST/DAST, Splunk, Sigma/YARA, AD, integration + E2E tests | Threat model, security CI, EVTX parser |
| 3 | Months 7–12 | ~170 | Azure/AWS, Terraform, Docker, Kubernetes, CI/CD, observability, system design, Neo4j, DS&A, writing | Suite on Azure via Terraform, ChainTrace v2 on Neo4j |

## Progress tracker website

Live at **https://edenalon23.github.io/learning-journey/** (after the first deploy).

- Mark each topic not started / in progress / done, log hours and study sessions, write personal notes, link write-ups.
- "החומרים שלמדתי" (library) shows every topic you started with its course, reference and lab links plus your notes.
- Topics are generated from `ROADMAP.md` (what) and `GUIDE.md` (how) by `scripts/build_topics.py` on every push (GitHub Actions → Pages). Edit the plan in Markdown; the site follows.
- Progress is stored **only in your browser** (`localStorage`), never in this public repo. Use the backup button to copy a JSON backup and keep it somewhere private.

Run locally:

```bash
python3 scripts/build_topics.py
cd site && python3 -m http.server 8000   # open http://localhost:8000
```

## Files

| File / folder | What it holds |
| --- | --- |
| [SKILLS.md](SKILLS.md) | Skills matrix: current level, target, priority per track |
| [ROADMAP.md](ROADMAP.md) | Every topic: main resource, reference, lab, deliverable, hours, why it matters |
| [GUIDE.md](GUIDE.md) | Hebrew study guide: per phase and topic, what to learn, in what order, from which source |
| [TRACKER.md](TRACKER.md) | Weekly/monthly tracker to update every Friday |
| [CERTS.md](CERTS.md) | Free certificates, paid traps with free alternatives, sources |
| `write-ups/<track>/` | One markdown write-up per lab (use `templates/write-up.md`) |
| `templates/` | Write-up and chain-of-custody templates |
| `notes/` | Short learning notes (e.g. Bandit levels) |
| `detection/` | Sigma and YARA rules |
| `dsa/` | LeetCode log |
| `site/` | Progress tracker website (HTML/CSS/JS, no build step) |
| `scripts/build_topics.py` | Turns ROADMAP.md + GUIDE.md into `site/topics.json` |

## Rules

1. Free only. If something turns paid, log it in CERTS.md with a free alternative.
2. Hands-on first: a topic is done only when its lab and deliverable are pushed.
3. **Never commit real case data**, wallet addresses from live cases, seized images, or anything from work. Public datasets only.
