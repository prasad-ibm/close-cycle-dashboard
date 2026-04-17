/* Close Cycle Accelerator — Demo Data */
window.DASHBOARD_DATA = {
  meta: {
    title: 'Close Cycle Accelerator',
    subtitle: 'Record to Report · Financial Close',
    period: 'FY 2026 · Period 4 Close',
    version: '1.0.0',
    regions: ['Global', 'North America', 'EMEA', 'Asia Pacific', 'Latin America']
  },
  theme: {
    accent: '#F96167',
    accentSoft: '#FFEDEE',
    logo: 'CC'
  },

  processFlow: {
    title: 'Financial Close — End-to-End Flow',
    subtitle: 'From pre-close prep to CFO sign-off in under 3 days, with human review focused on true exceptions only.',
    phases: ['Pre-Close', 'Sub-Ledger Close', 'Consolidation', 'Sign-Off'],
    steps: [
      { phase: 'Pre-Close', name: 'Calendar Kickoff', desc: 'Activate close calendar; assign owners; open tasks', systems: ['Close Cockpit'] },
      { phase: 'Pre-Close', name: 'Accrual Detection', desc: 'ML scans POs, contracts, and GR data to propose accruals', systems: ['SAP', 'ML'], ai: true },
      { phase: 'Pre-Close', name: 'Cut-off Validation', desc: 'Validate period-end cut-off across BUs and revenue types', systems: ['SAP'], ai: true },

      { phase: 'Sub-Ledger Close', name: 'JE Assistant', desc: 'AI-assisted journal posting with explainable audit trail', systems: ['SAP'], ai: true },
      { phase: 'Sub-Ledger Close', name: 'Recon Matcher', desc: 'Auto-certify low-risk balances; anomaly focus for humans', systems: ['Recon Tool'], ai: true },
      { phase: 'Sub-Ledger Close', name: 'Intercompany Clear', desc: 'Match and clear IC transactions with automated netting', systems: ['SAP'], ai: true },

      { phase: 'Consolidation', name: 'Non-SAP Uploads', desc: 'Ingest and validate uploads from acquired entities', systems: ['OneStream'], ai: true },
      { phase: 'Consolidation', name: 'Consolidate', desc: 'Run consolidation, eliminations, and FX translation', systems: ['OneStream'] },
      { phase: 'Consolidation', name: 'Flux Analyzer', desc: 'Detect material flux; auto-draft explanations', systems: ['BS Flux'], ai: true },

      { phase: 'Sign-Off', name: 'Narrative Generator', desc: 'Draft CFO flux memo with variance explanations per BU', systems: ['LLM'], ai: true },
      { phase: 'Sign-Off', name: 'Controller Review', desc: 'Controller reviews exceptions and approves', systems: ['Workflow'] },
      { phase: 'Sign-Off', name: 'CFO Sign-Off', desc: 'CFO and audit committee sign-off; lock books', systems: ['Workflow'] }
    ]
  },

  analysis: {
    kpis: [
      { label: 'Days to Close', value: '3.4', delta: '▼ 6.8 days YoY', trend: 'up' },
      { label: 'Auto-Cert Recs', value: '78%', delta: '▲ 42 pts', trend: 'up' },
      { label: 'Manual JEs', value: '124', delta: '▼ 68%', trend: 'up' },
      { label: 'Close Quality Score', value: '94', delta: '▲ 11 pts', trend: 'up' }
    ],
    table: {
      title: 'Close Task Status — By Entity',
      subtitle: 'P4 close, live view across entities and owners.',
      columns: [
        { key: 'entity', label: 'Entity' },
        { key: 'region', label: 'Region' },
        { key: 'tasksTotal', label: 'Tasks', kind: 'num' },
        { key: 'complete', label: 'Complete', kind: 'num' },
        { key: 'exceptions', label: 'Exceptions', kind: 'num' },
        { key: 'sla', label: 'SLA', kind: 'num' },
        { key: 'status', label: 'Status', kind: 'pill', pillClassKey: 'statusClass' }
      ],
      rows: [
        { entity: 'US Parent', region: 'NA', tasksTotal: '146', complete: '142', exceptions: '2', sla: 'On Track', status: 'Green', statusClass: 'good' },
        { entity: 'US Consumer', region: 'NA', tasksTotal: '88', complete: '86', exceptions: '0', sla: 'On Track', status: 'Green', statusClass: 'good' },
        { entity: 'DE Industrial', region: 'EMEA', tasksTotal: '94', complete: '88', exceptions: '4', sla: 'At Risk', status: 'Yellow', statusClass: 'warn' },
        { entity: 'UK Holdings', region: 'EMEA', tasksTotal: '62', complete: '58', exceptions: '2', sla: 'On Track', status: 'Green', statusClass: 'good' },
        { entity: 'Mexico Mfg', region: 'LATAM', tasksTotal: '72', complete: '62', exceptions: '8', sla: 'Behind', status: 'Red', statusClass: 'bad' },
        { entity: 'Brazil Dist', region: 'LATAM', tasksTotal: '64', complete: '60', exceptions: '3', sla: 'At Risk', status: 'Yellow', statusClass: 'warn' },
        { entity: 'Japan KK', region: 'APAC', tasksTotal: '58', complete: '58', exceptions: '0', sla: 'Complete', status: 'Green', statusClass: 'good' },
        { entity: 'China Ltd', region: 'APAC', tasksTotal: '66', complete: '64', exceptions: '1', sla: 'On Track', status: 'Green', statusClass: 'good' },
        { entity: 'Australia Pty', region: 'APAC', tasksTotal: '54', complete: '54', exceptions: '0', sla: 'Complete', status: 'Green', statusClass: 'good' }
      ]
    },
    barChart: {
      title: 'Close Burndown — Days 1-4',
      subtitle: 'Open tasks remaining by close day',
      data: [
        { label: 'Day 1 Start', value: 704, valueLabel: '704' },
        { label: 'Day 1 End', value: 412, valueLabel: '412' },
        { label: 'Day 2 End', value: 186, valueLabel: '186' },
        { label: 'Day 3 End', value: 44, valueLabel: '44' },
        { label: 'Day 4 (target)', value: 0, valueLabel: '0' }
      ]
    },
    donut: {
      title: 'Reconciliation Status',
      subtitle: 'Of 1,284 account reconciliations across the enterprise',
      data: [
        { label: 'Auto-certified', value: 998, valueLabel: '998', color: '#24A148' },
        { label: 'Reviewed & approved', value: 216, valueLabel: '216', color: '#F96167' },
        { label: 'In review', value: 52, valueLabel: '52', color: '#F7B500' },
        { label: 'Anomaly flagged', value: 18, valueLabel: '18', color: '#C0392B' }
      ]
    }
  },

  agentInsight: {
    title: 'Agent Insight',
    subtitle: 'AI-drafted accruals, reconciliation anomalies, and flux explanations — with human-in-the-loop for exceptions.',
    stats: [
      { label: 'Accruals Proposed', value: '284', color: 'var(--accent)' },
      { label: 'Anomalies Flagged', value: '18', color: 'var(--alert)' },
      { label: 'Flux Narratives', value: '62', color: 'var(--success)' },
      { label: 'Human Touches', value: '9%', color: 'var(--accent)' }
    ],
    insights: [
      {
        title: 'Accrual proposed — DE Industrial utilities',
        subject: 'Estimated $1.8M accrual based on PO/GR patterns',
        priority: 'Medium', priorityClass: 'warn',
        agent: 'Accrual Detection Agent', timestamp: '14 min ago',
        body: 'Historical pattern: utility vendor Stadtwerke München invoices arrive 8-10 days after month-end with consistent $1.7-1.9M charge. No invoice received for P4 yet. Propose accrual $1.82M (ML model 89% confidence) to Utilities GL, reversing P5 on invoice receipt.',
        confidence: 89
      },
      {
        title: 'Reconciliation anomaly — Mexico Mfg suspense',
        subject: '$412K unexplained balance in suspense account',
        priority: 'High', priorityClass: 'bad',
        agent: 'Recon Matcher', timestamp: '1 hr ago',
        body: 'Suspense account #215800 shows $412K that accumulated over 11 transactions in P4. Transaction pattern suggests routing errors between inventory and COGS accounts during the recent SAP upgrade. Recommend immediate investigation by Mexico controller; potential impact on COGS variance explanation.',
        confidence: 92
      },
      {
        title: 'Flux explanation draft — US Consumer SG&A',
        subject: 'SG&A +$8.2M vs. P3 (+12%)',
        priority: 'Low', priorityClass: 'good',
        agent: 'Flux Analyzer', timestamp: '2 hr ago',
        body: 'SG&A increase of $8.2M primarily driven by: (1) +$4.2M annual insurance renewal premium posted P4 per quarterly pattern, (2) +$2.8M marketing campaign launched Apr 3, (3) +$1.2M one-time legal settlement (case #LIT-2024-0142). Narrative attached; matches prior-year P4 pattern within 0.4%.',
        confidence: 96
      },
      {
        title: 'Intercompany mismatch — US Parent ↔ DE Industrial',
        subject: '$284K IC receivable vs $312K IC payable',
        priority: 'Medium', priorityClass: 'warn',
        agent: 'IC Agent', timestamp: '3 hr ago',
        body: 'US Parent booked $284K IC receivable (invoice #IC-44821) but DE Industrial has $312K IC payable for the same transaction. Variance $28K explained by timing of FX translation — DE booked at prior-month rate. Recommend passing correction to align both sides to P4-end rate.',
        confidence: 94
      },
      {
        title: 'Non-SAP upload rejected — Acquired entity India Pvt',
        subject: 'Dual-currency validation failed',
        priority: 'High', priorityClass: 'bad',
        agent: 'Upload Validator', timestamp: '5 hr ago',
        body: 'India Pvt upload missing LC2 (INR) currency column required for IFRS parallel ledger. This entity was onboarded in Q1 and the mapping template lacks dual-currency config. Recommend: 1) load USD-only for P4 with manual LC2 translation, 2) fix mapping template for P5.',
        confidence: 98
      },
      {
        title: 'Close velocity outlook — 3.4 days confirmed',
        subject: 'Trending to close by 4pm Day 4',
        priority: 'Low', priorityClass: 'neutral',
        agent: 'Close Orchestrator', timestamp: '1 day ago',
        body: 'Based on current task burndown (412 open vs 704 at start) and historical velocity patterns, P4 close will finalize at approximately 4pm local on Day 4 — best ever. Key gates: Mexico Mfg (Day 4, 10am) and DE Industrial (Day 3, 6pm). No blockers detected.',
        confidence: 91
      }
    ]
  },

  agents: {
    title: 'Agentic Orchestration',
    subtitle: 'Nine coordinated agents drive the close from pre-work through CFO sign-off — with humans focused on true exceptions.',
    roster: [
      { id: 'orch', name: 'Close Orchestrator', phase: 'Control', role: 'Manages the close calendar, task assignments, and SLA tracking.', tools: ['Close Cockpit'], color: '#7c3aed', simAction: 'kicking off P4 close cycle...' },
      { id: 'accrual', name: 'Accrual Detection', phase: 'Pre-Close', role: 'ML scans PO/GR/contract data to propose accruals with evidence.', tools: ['SAP', 'ML'], color: '#F96167', simAction: 'scanning for missing accruals...' },
      { id: 'cutoff', name: 'Cut-off Validator', phase: 'Pre-Close', role: 'Validates period-end cut-off across BUs and revenue streams.', tools: ['SAP'], color: '#F96167', simAction: 'validating cut-off boundaries...' },
      { id: 'je', name: 'JE Assistant', phase: 'Sub-Ledger', role: 'Proposes and posts journal entries with full audit trail.', tools: ['SAP'], color: '#0F62FE', simAction: 'posting 218 journal entries...' },
      { id: 'recon', name: 'Recon Matcher', phase: 'Sub-Ledger', role: 'Auto-certifies low-risk recs; flags anomalies for humans.', tools: ['Recon Tool'], color: '#0F62FE', simAction: 'matching 1,284 reconciliations...' },
      { id: 'ic', name: 'Intercompany Agent', phase: 'Sub-Ledger', role: 'Matches IC transactions; proposes FX translation corrections.', tools: ['SAP'], color: '#0F62FE', simAction: 'clearing intercompany...' },
      { id: 'upload', name: 'Upload Validator', phase: 'Consolidation', role: 'Validates non-SAP entity uploads for schema and business rules.', tools: ['OneStream'], color: '#8A3FFC', simAction: 'validating 12 non-SAP uploads...' },
      { id: 'consol', name: 'Consolidator', phase: 'Consolidation', role: 'Runs consolidation, eliminations, and FX translation.', tools: ['OneStream'], color: '#8A3FFC', simAction: 'consolidating P4...' },
      { id: 'flux', name: 'Flux Analyzer', phase: 'Consolidation', role: 'Detects material flux and drafts explanations with driver attribution.', tools: ['BS Flux'], color: '#8A3FFC', simAction: 'analyzing balance sheet flux...' },
      { id: 'narrative', name: 'Narrative Writer', phase: 'Sign-Off', role: 'Drafts the CFO close memo with variance explanations per BU.', tools: ['LLM'], color: '#00875a', simAction: 'drafting CFO close memo...' }
    ],
    edges: [
      ['orch', 'accrual'],
      ['orch', 'cutoff'],
      ['accrual', 'je'],
      ['cutoff', 'je'],
      ['je', 'recon'],
      ['je', 'ic'],
      ['recon', 'upload'],
      ['ic', 'upload'],
      ['upload', 'consol'],
      ['consol', 'flux'],
      ['flux', 'narrative']
    ]
  }
};
