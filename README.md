# PharmaCheck

Interactive bilingual (**Kazakh / Russian**) frontend prototype for exploring verified medicine information, comparing drug instructions side-by-side, and asking an AI-style medical-term explainer with strict safety guardrails.

> **Demo Notice:** All medicine records in `src/data/medicines.ts` and AI assistant replies in `src/data/assistantLogic.ts` are demonstration samples only. PharmaCheck does not provide medical diagnoses, prescriptions, or dosage advice.

## Features

- **Kazakh (`ҚАЗ`) & Russian (`РУС`) language switcher** with persisted state in `localStorage`.
- **Medicine search** with live filtering by drug name, INN, pharmacological group, active ingredient, and trade names, plus popular medicine suggestions.
- **Medicine detail cards** covering active ingredients & composition, indications, contraindications, side effects, storage conditions, plain-language AI explanations, and official sources (`НЦЭЛС МЗ РК`, `MedlinePlus`, `WHO`).
- **Side-by-side comparison page** (`/compare`) with swap control and URL synchronization (`?a=...&b=...`).
- **AI Assistant interface** (`/assistant`) separating verified instruction facts from AI explanations, citing sources, and refusing dosage/diagnosis/prescription queries.
- **Official sources & principles page** (`/about`) plus persistent medical safety disclaimers (`103` emergency guidance).

## Getting Started

Requires **Node.js 18+** and **npm**:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
