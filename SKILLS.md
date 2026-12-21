# Skills matrix

> Source of truth: the living plan doc (https://claude.ai/artifact/HqB2otkwZynUE5dP6bJTkq). Snapshot: 21 Dec 2026.

## Assumptions and how to use this plan

The plan front-loads the investigator job: DFIR, crypto tracing, AML, OSINT, Linux and networking come first, then Dev and Systems depth on top of that.

- **Time budget:** 1 h/day, about 7 h/week. Phase 0 (before the role) is about 3 weeks, so ~20 h. Months 1–12 assume ~28 h/month.
- **Levels (0–4):** 0 none · 1 aware (watched/read) · 2 can do it with docs · 3 independent, production/case-ready · 4 can teach it and build tooling for it.
- **Current levels** are inferred from the skills you listed and from your note that you used Kali and know protocols but not deeply. Every inferred value is marked *(confirm)*. Levels for Dev skills are anchored on your shipped projects (IvriRise, Case-Room, the IDF personnel platform, eden-alon.com with Supabase RLS).
- **Hands-on rule:** every topic ends with a lab and a deliverable (repo, write-up, or certificate). Watching alone never closes a row.
- **Investigation Suite:** the tracker has a Module column. It is blank until you share the repo; then each row links to the module it feeds.
- **Labels:** \[HE\] = Hebrew resource. “Free” was checked on 21 Dec 2026; anything that turned paid is listed in the last section with a free alternative.
- **Work-safety rule:** never put real case data, wallet addresses from live cases, or seized images into public labs, AI tools or your GitHub. Use public datasets only.

## Skills matrix

The biggest gaps for the police role are memory forensics, crypto tracing and AML (all at 0–1); your Dev skills are already production-level and need depth, not breadth. Priority per track: P1 = within 3 months, P2 = within 6, P3 = within 12, – = not needed for that track. “New” marks a skill from your missing-skills list.

| Skill | Now (0–4) | Target | Dev | AppSec | DFIR | Systems | Why it matters in the real job |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Disk forensics: imaging, hashing, Autopsy, FTK Imager — new | 1 (confirm) | 3 | – | – | P1 | – | Seized laptops and drives are most of a cyber unit’s evidence |
| Chain of custody, evidence admissibility, report writing — new | 1 (confirm) | 3 | – | – | P1 | – | Evidence that isn’t handled and documented correctly is lost in court |
| Timeline analysis (Plaso, Timeline Explorer) — new | 0 (confirm) | 3 | – | – | P1 | – | Turns thousands of artifacts into “what happened when” for the case file |
| Windows artifacts and Event Logs — new | 1 (confirm) | 3 | – | – | P1 | P2 | Shows who ran what and when on a suspect’s PC |
| Memory forensics (Volatility 3) — new | 0 (confirm) | 3 | – | – | P1 | – | Open chats, wallet apps and malware live only in RAM |
| Network forensics (Wireshark, Zeek) — new | 1 (confirm) | 3 | – | P3 | P1 | P2 | PCAPs and log returns in fraud and intrusion cases |
| Mobile forensics basics (Android/iOS artifacts, messaging-app SQLite) — new | 0 (confirm) | 2 | – | – | P2 | – | Phones are the main evidence in money-changer cases (WhatsApp, Telegram) |
| Blockchain tracing (UTXO vs account, peel chains, mixers, bridges, clustering) — new | 0–1 (confirm) | 3 | – | – | P1 | – | Following funds to a KYC exchange is how crypto cases get a name |
| AML (typologies, structuring, money changers, Israeli law, IMPA) — new | 0 (confirm) | 3 | – | – | P1 | – | Turns transactions into a narrative a prosecutor can charge on |
| OSINT methodology and tools — new | 1 (confirm) | 3 | – | P3 | P1 | – | Links wallets, phones and aliases to real people |
| Linux administration + Bash | 2 (Kali) | 3 | P2 | P2 | P1 | P1 | Most forensic and parsing tools are Linux-first |
| Networking deep (TCP/IP, DNS, HTTP/TLS, subnetting, VPN) | 2 (course) | 3 | P2 | P2 | P1 | P1 | Base for network forensics, AppSec and cloud |
| Python automation + pandas | 2 (PyTorch project) | 3 | P2 | P2 | P1 | P2 | Parsing bank, exchange and telecom exports at work |
| SQL: query plans, indexing, isolation levels | 3 (Case-Room) | 4 | P1 | P3 | P2 | P2 | Large evidence exports; fast, correct apps |
| C# / ASP.NET Clean Architecture: async, background jobs, Serilog | 3 (Case-Room) | 4 | P1 | P3 | – | – | Core of your Full Stack track and Investigation Suite backend |
| Integration testing (xUnit + Testcontainers) | 2 (unit tests) | 3 | P1 | P3 | – | – | Separates hobby code from production code in interviews |
| React / Next.js: state, TanStack Query, Playwright E2E | 3 (live apps) | 4 | P1 | – | – | – | Investigation Suite UI; front-end knowledge for AppSec |
| Supabase RLS / Redis / JWT auth | 3 (eden-alon.com) | 3 | P2 | P1 | – | – | Most real AppSec bugs are auth and access-control bugs |
| Docker: multi-stage, Compose, image hardening | 2–3 (confirm) | 3 | P2 | P2 | P3 | P1 | Isolated forensic toolboxes, reproducible labs, smaller attack surface |
| Git internals | 2 (confirm) | 3 | P2 | P3 | P3 | P2 | Recovering history, signed commits, repo forensics |
| Power BI | 2–3 (Case-Room) | 3 | P3 | – | P2 | – | Visualizing money flows for case files and briefings |
| SharePoint / Power Platform | 3 (Case-Room) | 3 | P3 | – | – | – | Keep at current level; common in government IT |
| PyTorch / CNNs | 2 (Stanford Cars) | 2 | P3 | – | P3 | – | Keep warm; image classification can support media triage later |
| AppSec: OWASP Top 10 + Burp (PortSwigger labs) — new | 1 (course) | 3 | P2 | P1 | – | – | Core of the AppSec track |
| Secure code review, STRIDE, OWASP ASVS — new | 1 (confirm) | 3 | P2 | P1 | – | – | What AppSec engineers actually do day to day |
| SAST/DAST + dependency scanning (CodeQL, Semgrep, Trivy) — new | 0 (confirm) | 3 | P2 | P1 | – | P2 | Security built into CI, not bolted on |
| SIEM queries (Splunk or Elastic) — new | 0 (confirm) | 2 | – | – | P2 | P2 | Log analysis at scale, SOC/DFIR job requirement |
| Sigma and YARA rules — new | 0 (confirm) | 2 | – | – | P2 | P3 | Hunting known malware and patterns across evidence and logs |
| MITRE ATT&CK / threat intel — new | 0 (confirm) | 2 | – | P3 | P2 | P3 | Shared language for describing attacker behaviour |
| Windows internals + Active Directory — new | 1 (OS course) | 3 | – | P3 | P2 | P2 | Corporate intrusions almost always go through AD |
| Azure or AWS (IAM, networking, deployment) — new | 1 (Vercel, Cloudflare) | 3 | P2 | P3 | P3 | P2 | Cloud evidence requests and cloud-hosted apps |
| IaC (Terraform or Bicep) — new | 0 (confirm) | 2 | P3 | – | – | P2 | Reproducible infra; standard in DevOps job ads |
| Kubernetes basics — new | 0 (confirm) | 2 | P3 | – | – | P3 | Standard in mid/large companies’ infra |
| GitHub Actions CI/CD — new | 1–2 (confirm) | 3 | P2 | P2 | – | P2 | Ships tested code; also a supply-chain attack surface |
| Observability (logs, metrics, tracing) — new | 1 (confirm) | 2 | P3 | – | – | P3 | Debugging production and feeding SIEMs |
| System design (scaling, caching, queues/RabbitMQ) — new | 2 (confirm) | 3 | P2 | – | – | P3 | Senior interviews and scaling your own products |
| Design patterns + code review — new | 2 (confirm) | 3 | P2 | P3 | – | – | Clean, reviewable code is what teams hire for |
| DS&A for interviews (LeetCode) — new | 2 (degree) | 3 | P2 | P3 | – | – | Gate for most Dev and AppSec interviews in Israel |
| Graph databases (Neo4j) — new | 0 (confirm) | 2 | P3 | – | P2 | – | Wallet/person/account link analysis for ChainTrace |
| Technical writing, professional English, presenting projects — new | 2 (confirm) | 3 | P2 | P2 | P1 | P2 | Investigation reports, write-ups and interviews |
