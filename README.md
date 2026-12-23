# Building AI Agent Systems

**Saad Almansour · SDAIA**

An interactive bilingual AI cybersecurity risk assessment demo for learning how to build agentic AI applications with practical guards, citations, evaluation, and a responsive interface.

## Live demo

- **Website:** <https://provx5.github.io/Building-AI-Agent-Systems---SDAIA/>
- **GitHub repository:** <https://github.com/provx5/Building-AI-Agent-Systems---SDAIA>

## Features

- English and Arabic interface with RTL support
- AI cybersecurity risk scoring
- Asset and threat assessment
- Mitigation control recommendations
- Bilingual chatbot responses
- Scope and sensitive-data guards
- Citations to NCA ECC 2-2024, NCA DCC-1:2022, SDAIA, and ISO/IEC 27001:2022
- EU AI Act and ISO/IEC 42001:2023 risk classification and governance support
- Hit@K and MRR retrieval evaluation
- Desktop and mobile responsive layout

## Run locally

```bash
cd cyber-risk-ui
python -m http.server 4173
```

Open <http://localhost:4173/>.

## Evaluate retrieval

```bash
python cyber-risk-ui/evaluate.py
```

The demo is reported on the 5-question bilingual keyword retrieval corpus:

| Metric | Result |
|---|---:|
| Hit@1 | 0.80 |
| Hit@3 | 1.00 |
| Hit@5 | 1.00 |
| MRR | 0.90 |

## Project files

| Path | Purpose |
|---|---|
| [`cyber-risk-ui/index.html`](cyber-risk-ui/index.html) | Application structure |
| [`cyber-risk-ui/styles.css`](cyber-risk-ui/styles.css) | Responsive UI and Arabic RTL styling |
| [`cyber-risk-ui/app.js`](cyber-risk-ui/app.js) | Assessment, chatbot, guards, citations, and translations |
| [`cyber-risk-ui/evaluate.py`](cyber-risk-ui/evaluate.py) | Reproducible Hit@K and MRR evaluation |
| [`Building AI Agent Systems.ipynb`](Building%20AI%20Agent%20Systems.ipynb) | Course notebook |
