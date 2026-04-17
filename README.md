# Close Cycle Accelerator — Dashboard

Interactive demo dashboard for the Close Cycle Accelerator — part of the [NextGen Business Operations Intelligence Platform](https://nextgenbpo.app) AI Asset Library.

AI-orchestrated month-end close: task choreography, reconciliation auto-clear, flux explanation, subsidiary consolidation, and audit-ready disclosure pack — compressing the close from 10+ days to 3–4.

## Tabs

1. **Process Flow** — Prepare → Reconcile → Consolidate → Disclose across 12 close steps.
2. **Analysis** — KPI strip (days-to-close, auto-clear %, adjustments), close-task entity table, burndown bar chart, reconciliation-status donut.
3. **Agent Insight** — AI findings on reconciliation breaks, flux drivers, and close-day bottlenecks with confidence scores.
4. **Agents** — Canvas-animated multi-agent flowchart with simulation runner and agent roster.

## Tech

- Vanilla JS + HTML5 Canvas + SVG. No framework, no build step.
- DM Sans / DM Mono typography.
- Demo data in `data.js` (swap with live endpoint for production).

## Local development

```bash
python -m http.server 8080
# or
npx serve .
```

Open http://localhost:8080.

## Deploy

Push to GitHub and point Azure Static Web Apps / GitHub Pages at the `main` branch root. See `.github/workflows/azure-deploy.yml`.

## Demo data

Illustrative. Benchmark targets drawn from:

- Ventana Research (best-in-class close: 4 days or fewer)
- Deloitte Finance in a Digital World (AI-driven close cuts cycle by 40%)
- EY Finance Transformation (auto-reconciliation at 90%+ coverage)

## License

MIT
