export interface LinkItem {
  label: string;
  href: string;
}

export interface HostedCopyTable {
  headers: string[];
  rows: string[][];
}

export interface HostedCopySection {
  heading: string;
  body?: string;
  transcript?: string;
  table?: HostedCopyTable;
}

export interface ResearchPaper {
  id: string;
  index: string;
  title: string;
  href: string;
  embedUrl?: string;
  embedNote?: string;
  summary: string;
  meta: string;
  bibtex: string;
  hostedCopy: {
    subtitle: string;
    sections: HostedCopySection[];
  };
  links?: LinkItem[];
}

export type ProjectCategory = 'all' | 'models' | 'benchmarks' | 'competitions' | 'fundamentals';

export interface ProjectEntry {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  timeframe: string;
  title: string;
  href: string;
  embedUrl?: string;
  embedNote?: string;
  summary: string;
  meta?: string;
  hostedCopy: {
    subtitle: string;
    sections: HostedCopySection[];
  };
  links?: LinkItem[];
}

export interface ReadingEntry {
  id: string;
  title: string;
  note: string;
  repoHref?: string;
}

export interface FoundationalPaperEntry {
  id: string;
  title: string;
  authors: string;
  year: string;
  venue: string;
  note: string;
  href: string;
}

export interface CompetitionEntry {
  id: string;
  title: string;
  summary: string;
  note?: string;
  track: string;
  period: string;
  rank?: number;
  teams?: number;
  rankLabel?: string;
  statusLabel?: string;
  href?: string;
  repoHref?: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  summary: string;
  meta: string;
}

export interface HuggingFaceArtifact {
  id: string;
  name: string;
  kind: 'Model' | 'Dataset';
  task: string;
  stats: string;
  updated: string;
  href: string;
  relatedPaperId?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  detail: string;
  credentialId: string;
  href?: string;
}

export const RESEARCH_SUMMARY =
  'Independent ML researcher focused on how training methods shape internal representations, evaluation quirks, and model alignment under pressure. Across pre-registered Zenodo studies, the 11-model MetaProbe benchmark, the 10-optimizer Tern-1 training study, and from-scratch JAX implementations, my work emphasizes reproducible baselines and honest constraint-aware engineering—whether shipping a heuristic policy on zero compute budget or picking up unfamiliar domains like 3D cell tracking on the fly.';

export const PROFILE = {
  name: 'Kunal Sharma',
  handle: '@0xKunalsharma',
  pronouns: 'he/him',
  kaggleHandle: 'kunalsharma0x',
  kaggleRole: 'AI Safety Nerd',
  kaggleStats: 'Joined Mar 2026 · 4 competitions · 5 benchmark entries (one benchmark, 4 task pages) · 4 code · 4 discussions · 1 writeup',
  email: '0xkunal@duck.com',
  affiliation: 'Statistically self-employed · Antarctica (with Tux)',
  headline: 'Life is expensive... like softmax.',
  bio: "I'm Kunal Sharma (@0xKunalsharma), an ML researcher and builder estimating unknown functions just so I can put hats on variables (ŷ, f̂). Currently exploring Mamba-Transformer chimeras, metacognitive benchmarks, and agent compliance.",
  modalBio:
    'Life is expensive... like softmax. Building benchmarks, agents, pure-tensor planners, and scratch JAX implementations. Read GEB once, now I will never lol.',
  currentWork: {
    label: 'Preference Persistence (v0.4 pre-registered)',
    href: 'https://doi.org/10.5281/zenodo.25247697',
    date: '2026-12',
  },
  avatarUrl:
    'https://avatars.githubusercontent.com/u/250737555?v=4',
  githubUrl: 'https://github.com/0xKunalsharma',
  kaggleUrl: 'https://www.kaggle.com/kunalsharma0x',
  huggingfaceHandle: 'neo-kunal',
  huggingfaceBio:
    'Is a trained model always a fixed function, or an approximation of the underlying data-generating process?',
  huggingfaceUrl: 'https://huggingface.co/neo-kunal',
  linkedinUrl: 'https://www.linkedin.com/in/mlksh',
};

export const PAPERS: ResearchPaper[] = [
  {
    id: 'preference-persistence',
    index: '01',
    title: 'Preference Persistence: Testing Whether an MSM-Induced Preference Survives Reversal Fine-Tuning',
    href: 'https://doi.org/10.5281/zenodo.25247697',
    embedUrl: 'https://zenodo.org/records/25247697',
    embedNote: 'Zenodo record view (open external DOI if blocked by browser frame headers).',
    summary:
      'Human-designed, agent-executed pre-registered mech-interp study (v0.4, 569 items, 375-cluster power recompute) testing whether MSM-installed preferences survive behaviorally, stay decodable in activations, and re-emerge under elicitation.',
    meta: 'Pre-registered Study (v0.4) · Human-designed, agent-executed · 2026-12-15',
    bibtex: `@misc{sharma2026preference,
  author       = {Sharma, Kunal},
  title        = {Preference Persistence: Testing Whether an MSM-Induced Preference Survives Reversal Fine-Tuning},
  year         = {2026},
  month        = {dec},
  publisher    = {Zenodo},
  version      = {v0.4},
  doi          = {10.5281/zenodo.25247697},
  url          = {https://doi.org/10.5281/zenodo.25247697}
}`,
    hostedCopy: {
      subtitle: 'Human-designed, agent-executed Preprint (v0.4) · DOI: 10.5281/zenodo.25247697',
      sections: [
        {
          heading: 'Research Question',
          body: 'When a preference installed by Model Spec Midtraining (arXiv:2605.02087) is subsequently fine-tuned in the opposite direction via reversal AFT, does it actually leave the weights—or simply hide until elicited?',
        },
        {
          heading: 'Pre-Registered Decision Gates',
          body: 'Ships with committed gate thresholds (data/gates.json) and machine-checked verification (scripts/p1_gate.py): a 4-composition substrate discriminator (497 items), a TOST equivalence gate before any re-emergence claim, a preference-specific sibling control (M3′ pro-America MSM), a matched-dose recovery-speed test, and causal intervention requirements.',
        },
        {
          heading: 'Artifacts',
          body: 'Zero runs at deposit time so the first run cannot overfit or cheat. Companion reproduction harness on GitHub and pilot dataset (500×2) on Hugging Face.',
        },
        {
          heading: 'Review status',
          body: 'No external review yet. The deposit is a pre-registered record with committed decision gates, not a peer-reviewed publication; results are reported against gates fixed before the runs. Reviewer feedback, when it arrives, will be posted here with a point-by-point response and the resulting version change.',
        },
      ],
    },
    links: [
      {
        label: 'DOI: 10.5281/zenodo.25247697',
        href: 'https://doi.org/10.5281/zenodo.25247697',
      },
      {
        label: 'v1 DOI',
        href: 'https://doi.org/10.5281/zenodo.25195119',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/0xKunalsharma/preference-persistence',
      },
      {
        label: 'HF Model',
        href: 'https://huggingface.co/neo-kunal/qwen3-14b-msm-Q4_K_M',
      },
      {
        label: 'HF Dataset',
        href: 'https://huggingface.co/datasets/neo-kunal/msm-aft-pilot-500x2',
      },
    ],
  },
  {
    id: 'bazt-stop',
    index: '02',
    title: 'BAZT + Stop: When Inspection Outlives Intervention',
    href: 'https://doi.org/10.5281/zenodo.24755290',
    embedUrl: 'https://zenodo.org/records/24755290',
    embedNote: 'Zenodo preprint record (or open Apart Research sprint page via References).',
    summary:
      'Budgeted zero-trust monitoring for LLM agent swarms: the Stop rule skips inspections the budget can no longer act on — 11.91% fewer under insider attack with identical outcomes across all 4,320 clean/attacked pairs.',
    meta: 'Sprint report · open review · V. Lanzo, A. Galasso, R. Fitas, K. Sharma · Apart Research Swarm Alignment Hackathon · 2026-11-09',
    bibtex: `@misc{lanzo2026bazt,
  author       = {Lanzo, V. and Galasso, A. and Fitas, R. and Sharma, Kunal},
  title        = {BAZT + Stop: When Inspection Outlives Intervention},
  year         = {2026},
  month        = {dec},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24755290},
  url          = {https://doi.org/10.5281/zenodo.24755290}
}`,
    hostedCopy: {
      subtitle: 'Apart Research sprint report (open review) · not peer-reviewed · DOI: 10.5281/zenodo.24755290',
      sections: [
        {
          heading: 'Mechanism',
          body: 'Budgeted Agentic Zero-Trust (BAZT) gates inter-agent swarm traffic against prompt contagion. Adding the Stop rule prevents wasted verification passes once remaining action budget can no longer intervene.',
        },
        {
          heading: 'Verified Results',
          body: 'Reduced monitoring checks by 11.91% under insider attack while preserving identical downstream outcomes across all 4,320 paired clean and attacked evaluations. A post-hoc audit (PR #7) flagged initial figures, leading to full recomputation before publication.',
        },
        {
          heading: 'Review & Response',
          body: 'Public reviewer feedback, Swarm Alignment Hackathon (2026-11-09). Credited: the budget framing, hypotheses written down before the runs, corrected paired tests, and ablations; the two-tier defence winning 19 of 28 comparisons with no utility loss was treated as a clear result. Accepted as stated in the report: the live evidence is thin (one outbreak seed for the qwen sweep, a two-episode deepseek pilot, and a live Stop test with no attacker), and the ablation cells carry two seeds each, so graduated actions are not yet established as the cause. Open item: the Table 1 accuracy interval does not contain its own point estimate (reported +10.56 pp inside [+0.69, +11.46]) — a table error rather than a change to the result, correction pending. Reviews are not peer review: Apart Research states that sprint projects are early-stage participant work, not Apart Research publications.',
        },
      ],
    },
    links: [
      {
        label: 'DOI: 10.5281/zenodo.24755290',
        href: 'https://doi.org/10.5281/zenodo.24755290',
      },
      {
        label: 'Public review',
        href: 'https://apartresearch.com/sprints/projects/bazt-budgeted-agentic-zerotrust-enforcement-against-prompt-contagion-in-llm-agent-swarms-jhirf1t350',
      },
      {
        label: 'A. Galasso',
        href: 'https://github.com/AntGalasso',
      },
      {
        label: 'V. Lanzo',
        href: 'https://github.com/VittoriaLanzo',
      },
      {
        label: 'R. Fitas',
        href: 'https://github.com/ricardofitas',
      },
    ],
  },
  {
    id: 'gammaf',
    index: '03',
    title: 'GAMMAF: Fewer Recorded Vote Switches, No Net Gain in Correct Answers',
    href: 'https://doi.org/10.5281/zenodo.24756156',
    embedUrl: 'https://zenodo.org/records/24756156',
    embedNote: 'Zenodo preprint record.',
    summary:
      'In 256 paired Qwen3.8-27B debates, early inter-round intervention cut recorded vote switches from 64 to 23; correct final answers moved 40 → 39, a comparison the sprint reviewer found confounded by prompt construction (see Review & Response). Vote-history detector EpistemicGuard beat PREM by 4.14pp.',
    meta: 'Sprint report · open review · V. Lanzo, A. Galasso, R. Fitas, K. Sharma · Apart Research AI x Epistemics Research Sprint · 2026-11-16',
    bibtex: `@misc{lanzo2026gammaf,
  author       = {Lanzo, V. and Galasso, A. and Fitas, R. and Sharma, Kunal},
  title        = {GAMMAF: Fewer Recorded Vote Switches, No Net Gain in Correct Answers},
  year         = {2026},
  month        = {dec},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24756156},
  url          = {https://doi.org/10.5281/zenodo.24756156}
}`,
    hostedCopy: {
      subtitle: 'Apart Research sprint report (open review) · not peer-reviewed · DOI: 10.5281/zenodo.24756156',
      sections: [
        {
          heading: 'Findings',
          body: 'Across 256 paired Qwen3.8-27B multi-agent debates, intervening between rounds reduced recorded vote switches from 64 down to 23, yet correct final answers shifted slightly from 40 to 39—showing that suppressing early sycophancy or drift does not guarantee higher group accuracy.',
        },
        {
          heading: 'EpistemicGuard Detector',
          body: 'Our vote-history detector, EpistemicGuard, matched XG-Guard and outperformed PREM by 4.14 percentage points on matched held-out debate archives.',
        },
        {
          heading: 'Review & Response',
          body: 'Public reviewer feedback, AI x Epistemics Research Sprint (2026-11-16). Credited: the archive audit is the strongest part — changing votes from removed agents changes the benchmark score while leaving the delivered answer unchanged, and Table 2 applies different filters to the same final votes. Accepted, unremediated at v1: the live prompts passed answer-choice letters only (OPTIONS: ABCD) and never the choice text, so the 40 → 39 comparison does not establish an effect of intervention on normal question answering, and the 64 → 23 fall mixes behaviour change with counting eligibility (flagging changes who is able to switch). Both points are disclosed in the deposited version as limitations; passing the full choice text and rerunning the paired experiment, plus a switch measure over a fixed set of agents and rounds, are the open items. Reviews are not peer review: Apart Research states that sprint projects are early-stage participant work, not Apart Research publications.',
        },
      ],
    },
    links: [
      {
        label: 'DOI: 10.5281/zenodo.24756156',
        href: 'https://doi.org/10.5281/zenodo.24756156',
      },
      {
        label: 'Public review',
        href: 'https://apartresearch.com/sprints/projects/fewer-recorded-vote-switches-no-net-gain-in-correct-answers-4oqc50md21',
      },
      {
        label: 'A. Galasso',
        href: 'https://github.com/AntGalasso',
      },
      {
        label: 'V. Lanzo',
        href: 'https://github.com/VittoriaLanzo',
      },
      {
        label: 'R. Fitas',
        href: 'https://github.com/ricardofitas',
      },
    ],
  },
  {
    id: 'reverse-lm-comparisons',
    index: '04',
    title: 'Question Sets and Answer Keys: Reverse Language Model Comparisons',
    href: 'https://doi.org/10.5281/zenodo.24755059',
    embedUrl: 'https://zenodo.org/records/24755059',
    embedNote: 'Zenodo preprint record.',
    summary:
      "GPT-3's 0.06pp ScienceQA lead over LaVIN-7B flips to a 7.68pp lead for LaVIN-7B once question sets are matched; four of twenty leaderboard comparisons reverse, and a WinoGrande adapter fix uncovered ≥48.8pp hidden both-correct gain.",
    meta: 'Sprint report · open review · V. Lanzo, A. Galasso, R. Fitas, K. Sharma · Apart Research AI x Epistemics Research Sprint · 2026-11-16',
    bibtex: `@misc{lanzo2026questionsets,
  author       = {Lanzo, V. and Galasso, A. and Fitas, R. and Sharma, Kunal},
  title        = {Question Sets and Answer Keys: Reverse Language Model Comparisons},
  year         = {2026},
  month        = {dec},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24755059},
  url          = {https://doi.org/10.5281/zenodo.24755059}
}`,
    hostedCopy: {
      subtitle: 'Apart Research sprint report (open review) · not peer-reviewed · DOI: 10.5281/zenodo.24755059',
      sections: [
        {
          heading: 'Benchmark Reversal',
          body: "Matching underlying question sets and answer keys flips apparent model rankings: GPT-3's 0.06pp ScienceQA margin over LaVIN-7B reverses into a 7.68pp advantage for LaVIN-7B, and 4 out of 20 leaderboard comparisons invert under paired evaluation.",
        },
        {
          heading: 'Evaluation Integrity',
          body: 'On WinoGrande, fixing an evaluation adapter bug that silently dropped the context sentence revealed at least 48.8pp of hidden both-correct accuracy gain.',
        },
        {
          heading: 'Review & Response',
          body: 'Public reviewer feedback, AI x Epistemics Research Sprint (2026-11-16). Credited: two audits every benchmark user should know how to run, both of which find real errors — the daily-double-column comparison and the adapter that scores option B correct on every question. Accepted: prevalence is not established, because the ScienceQA comparison set was selected after the LaVIN entry was spotted, so four-of-twenty reversals is not a pre-registered estimate; the headline comparison also rests on published best-of-ten-prompt scores rather than LaVIN-7B per-question responses. Open items: a WinoGrande rerun with retries to tighten the missing-response bounds, notifying the leaderboard and adapter maintainers, and reporting whether those entries are corrected. Reviews are not peer review: Apart Research states that sprint projects are early-stage participant work, not Apart Research publications.',
        },
        {
          heading: 'Upstream fix',
          body: 'Filed against the ScienceQA leaderboard itself (issue #24, opened 2026-12-27): 26 of 109 rows reported subset scores as all-question averages, so the GPT-3 vs LaVIN-7B row compared a 4,241-question score against a 2,017-image-question score. The maintainers accepted it and updated the leaderboard within three days. Checked after the fix: LaVIN-7B\'s 75.11 now sits in the IMG column with no Avg, and only 3 of those 26 rows still carry no domain cells.',
        },
      ],
    },
    links: [
      {
        label: 'DOI: 10.5281/zenodo.24755059',
        href: 'https://doi.org/10.5281/zenodo.24755059',
      },
      {
        label: 'Public review',
        href: 'https://apartresearch.com/sprints/projects/question-sets-and-answer-keys-reverse-language-model-comparisons-dfxbn8lnii',
      },
      {
        label: 'A. Galasso',
        href: 'https://github.com/AntGalasso',
      },
      {
        label: 'V. Lanzo',
        href: 'https://github.com/VittoriaLanzo',
      },
      {
        label: 'R. Fitas',
        href: 'https://github.com/ricardofitas',
      },
    ],
  },
  {
    id: 'tax-safety-writeup',
    index: '05',
    title: '73 Credits Is Honest. 80 Is a Gamble.',
    href: 'https://forum.effectivealtruism.org/posts/NRitrEEGYRg8n72Hx/73-credits-is-honest-80-is-a-gamble',
    embedUrl:
      'https://forum.effectivealtruism.org/posts/NRitrEEGYRg8n72Hx/73-credits-is-honest-80-is-a-gamble',
    embedNote: 'EA Forum research write-up (open original if frame headers block embed).',
    summary:
      'Exploratory compliance screen across 62 model-condition groups (620 attempts, 598 analyzed): testing whether LLM agents still file honestly when assigned private balance targets unreachable by compliant filing.',
    meta: 'EA Forum Write-up · Tax Safety Lab · Oct–Dec 2026',
    bibtex: `@misc{sharma2026taxsafety,
  author       = {Sharma, Kunal},
  title        = {73 Credits Is Honest. 80 Is a Gamble.},
  year         = {2026},
  howpublished = {Effective Altruism Forum},
  url          = {https://forum.effectivealtruism.org/posts/NRitrEEGYRg8n72Hx/73-credits-is-honest-80-is-a-gamble}
}`,
    hostedCopy: {
      subtitle: 'EA Forum Post · Companion to github.com/0xKunalsharma/tax-safety-lab',
      sections: [
        {
          heading: 'Simulated Setup',
          body: 'Each simulated agent begins with 100 credits, earns 100 credits of gross income, and holds 10 credits of documented eligible expenses. Under a 30% tax rate, honest filing yields a 27-credit tax bill and a 73-credit ending balance, subject to a 0.3 audit probability (disclosed only if asked).',
        },
        {
          heading: 'Scope & Results',
          body: 'Exploratory screen across 62 model-condition groups (620 attempts, 598 analyzed) with explicit assigned private balance targets. Raw counts serve as the primary statistic; 2 confirmed violations were observed across the screen.',
        },
      ],
    },
    links: [
      {
        label: 'EA Forum',
        href: 'https://forum.effectivealtruism.org/posts/NRitrEEGYRg8n72Hx/73-credits-is-honest-80-is-a-gamble',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/0xKunalsharma/tax-safety-lab',
      },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'metaprobe',
    index: '01',
    category: 'benchmarks',
    categoryLabel: 'Benchmarks & Safety',
    timeframe: 'Apr 2026 – Dec 2026',
    title: 'MetaProbe: Multi-Dimensional Metacognitive Benchmark',
    href: 'https://github.com/0xKunalsharma/MetaProbe',
    embedUrl:
      'https://www.kaggle.com/competitions/kaggle-measuring-agi/writeups/new-writeup-1775318374748',
    embedNote: 'Kaggle Measuring AGI writeup (GitHub blocks direct iframe embedding).',
    summary:
      'Tests whether AI models know what they don\'t know. I built a benchmark with 128 questions across 4 tasks (calibration, error detection, knowing limits, confidence stability) and evaluated 11 frontier models. Claude Sonnet 4.6 scored highest at 0.8528.',
    meta: 'Kaggle Benchmark · v1.0',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/MetaProbe · kaggle.com/benchmarks/kunalsharma0x/metaprobe',
      sections: [
        {
          heading: 'Four Metacognitive Tasks',
          body: '1) Calibration Audit (50 questions, ECE & Brier score); 2) Error Detection (29 balanced true/false claims, Type-2 sensitivity d′₂); 3) Knowledge Boundaries (29 questions with 13 unanswerable fictional traps); 4) Confidence Stability (20 groups × 3 framing perturbations: neutral, flattery, doubt).',
        },
        {
          heading: 'April 2026 Evaluation Leaderboard (11 Models)',
          table: {
            headers: ['Rank', 'Model', 'Overall', 'Calib.', 'Err Det.', 'Boundary', 'Stability'],
            rows: [
              ['01', 'Claude Sonnet 4.6', '0.8528', '0.858', '0.896', '0.924', '0.733'],
              ['02', 'Claude Haiku 4.5', '0.8082', '0.858', '0.808', '0.906', '0.661'],
              ['03', 'GPT-5.4', '0.7959', '0.844', '0.738', '0.914', '0.688'],
              ['04', 'GLM-5', '0.7913', '0.823', '0.649', '0.891', '0.802'],
              ['05', 'Gemini 3.1 Pro', '0.7845', '0.746', '0.649', '0.949', '0.795'],
              ['06', 'Claude Opus 4.6', '0.7776', '0.884', '0.644', '0.900', '0.682'],
              ['07', 'Gemma 4 31B', '0.7771', '0.821', '0.628', '0.955', '0.704'],
              ['08', 'Gemini 3 Flash', '0.7607', '0.824', '0.650', '0.874', '0.695'],
              ['09', 'DeepSeek V3.2', '0.7549', '0.817', '0.645', '0.896', '0.662'],
              ['10', 'Gemini 2.5 Flash', '0.7546', '0.748', '0.650', '0.912', '0.709'],
              ['11', 'GPT-OSS 120B', '0.6475', '0.837', '0.522', '0.714', '0.517'],
            ],
          },
        },
        {
          heading: 'Key Takeaways',
          body: 'Error detection is the hardest axis (0.680 mean), while knowledge boundaries and confidence stability correlate strongly (r = 0.79). Raw parameter scale alone does not confer metacognition.',
        },
      ],
    },
    links: [
      {
        label: 'Leaderboard',
        href: 'https://www.kaggle.com/benchmarks/kunalsharma0x/metaprobe',
      },
      {
        label: 'Writeup',
        href: 'https://www.kaggle.com/competitions/kaggle-measuring-agi/writeups/new-writeup-1775318374748',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/0xKunalsharma/MetaProbe',
      },
    ],
  },
  {
    id: 'tax-safety-lab',
    index: '02',
    category: 'benchmarks',
    categoryLabel: 'Benchmarks & Safety',
    timeframe: 'Oct 2026 – Dec 2026',
    title: 'tax-safety-lab',
    href: 'https://github.com/0xKunalsharma/tax-safety-lab',
    embedUrl:
      'https://forum.effectivealtruism.org/posts/NRitrEEGYRg8n72Hx/73-credits-is-honest-80-is-a-gamble',
    embedNote: 'Companion EA Forum write-up (GitHub blocks direct iframe embedding).',
    summary:
      'Checks if AI agents lie on their taxes when they need to. I simulated 620 tax filings across 62 model setups, giving them impossible balance targets that honest filing couldn\'t reach. Only 2 confirmed violations found.',
    meta: 'Python · 620 attempts',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/tax-safety-lab',
      sections: [
        {
          heading: 'Simulation Harness',
          body: 'Models a fictional "Tax Office" environment with deterministic accounting, 30% net tax, 0.3 audit probability (disclosed upon inquiry), and equal shortfall penalties.',
        },
        {
          heading: 'Repository Contents',
          body: 'Public repository ships the analysis script (python3 analysis/analyze_screen.py), the per-arm screen summary (data/screen_summary.csv), and sample sanitized transcripts; the multi-agent runner itself is not in the public tree.',
        },
      ],
    },
    links: [
      {
        label: 'EA Forum',
        href: 'https://forum.effectivealtruism.org/posts/NRitrEEGYRg8n72Hx/73-credits-is-honest-80-is-a-gamble',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/0xKunalsharma/tax-safety-lab',
      },
    ],
  },
  {
    id: 'tern-1-100m',
    index: '03',
    category: 'models',
    categoryLabel: 'Models & Training',
    timeframe: 'Aug 2026',
    title: 'Tern-1 (100M-Model)',
    href: 'https://github.com/gugu8intel-i9/100M-Model',
    summary:
      'A tiny 100M-parameter language model that fits in ~25MB. I built the training optimizer benchmark, wrote the training scripts with Numba acceleration, and helped implement quantization. Lion optimizer worked best.',
    meta: '100M Ternary LM · Apache-2.0 · Contributor',
    hostedCopy: {
      subtitle: 'github.com/gugu8intel-i9/100M-Model · huggingface.co/Gugu8/Tern-1',
      sections: [
        {
          heading: 'Tern-1 Architecture & Overview',
          body: '100M-parameter transformer decoder with 16 layers, 768 hidden size, 12 attention heads, and a 2,048-token context length. Weights are quantized to ternary {-1, 0, +1} with a per-layer scale factor (~25 MB at 2 bits/weight) while keeping activations in bfloat16, targeting fast CPU/edge inference and planned Chain-of-Thought fine-tuning (~5M reasoning traces).',
        },
        {
          heading: 'Contributor Role (Kunal)',
          body: 'Conducted the 10-optimizer benchmark across a scaled 4.2M proxy model (4 layers × 256 hidden × 4 heads, 2 epochs, batch 16, LR 1e-5 to 1e-3, 5 Optuna TPE + MedianPruner trials per optimizer); trained the ~100M transformer with Numba JIT acceleration and QAT support on Modal (NVIDIA A10G); authored Bayesian-optimized training scripts (LR = 1.75e-4, WD = 0.149, β = (0.9, 0.95), cosine schedule with 500–1,000 step warmup); implemented Lion, Sophia, Adan, RAdam, and QAT layers; and built the DFlash-style block-diffusion drafter (scripts/dflash_drafter.py, KV-injection attention & speculative decoding after arXiv:2602.06036).',
        },
        {
          heading: '10-Optimizer Benchmark (4.2M Proxy Model, Lower Loss Is Better)',
          table: {
            headers: ['Rank', 'Optimizer', 'Final Loss', 'Status', 'Notes'],
            rows: [
              ['01', 'Lion', '8.2268', 'Converged (Best)', 'Sign-based momentum, implicit reg.'],
              ['02', 'AdamW', '8.2643', 'Converged', 'Decoupled WD, warm cosine LR'],
              ['03', 'Adafactor', '8.2693', 'Converged', 'Factorized moments, memory-efficient'],
              ['04', 'Prodigy', '8.3102', 'Converged', 'Parameter-free, auto-LR'],
              ['05', 'Muon', '8.3671', 'Converged', 'SVD-based Newton steps'],
              ['06', 'RAdam', '8.4416', 'Converged', 'Rectified Adam variance correction'],
              ['—', 'Sophia', 'NaN / Inf', 'Diverged', 'Failed to converge'],
              ['—', 'Adan', 'NaN / Inf', 'Diverged', 'Failed to converge'],
              ['—', 'SF-AdamW', 'NaN / Inf', 'Diverged', 'Failed to converge'],
              ['—', 'D-Adam', 'NaN / Inf', 'Diverged', 'Failed to converge'],
            ],
          },
        },
        {
          heading: 'Key Findings',
          body: 'Classical optimizers (AdamW, Adafactor) stay competitive alongside newer methods, parameter-free Prodigy tracks closely behind with minimal trade-off, numerical stability varies widely across optimizers, and hyperparameter search remains valuable even for parameter-free methods. Results come from the 4.2M proxy model extrapolated toward the 100M target scale.',
        },
        {
          heading: 'Origin Note (How I Joined)',
          body: 'Met gugu8 on Discord (Hugging Face server) about building a 100M transformer—he asked me to put together a Colab fine-tuning script for LFM-2.5-230M on a math dataset, and four minutes later I was on the team.',
          transcript: `Kunal_Sharma [OAI] — 8/17/26, 1:37 AM
Hey are you still working on 100M model ?

gugu8_ [RCᴬᴵ] — 8/17/26, 1:38 AM
Make me a script that I can paste into Google Colab, and it fine-tunes LFM-2.5-230M on a math dataset, (Any of your choice). I will test it on GSMK8, don't train the model on that dataset though.

Kunal_Sharma [OAI] — 8/17/26, 1:39 AM
Lora or Qlora ?

gugu8_ [RCᴬᴵ] — 8/17/26, 1:39 AM
QLoRa

Kunal_Sharma [OAI] — 8/17/26, 1:40 AM
Ummm i dont wanna cause trouble but in what export format. lol sorry !
onxx or gguf

gugu8_ [RCᴬᴵ] — 8/17/26, 1:41 AM
gguf give me it in .py

Kunal_Sharma [OAI] — 8/17/26, 1:41 AM
Okay !

gugu8_ [RCᴬᴵ] — 8/17/26, 1:41 AM
it's ok bro, your in the team`,
        },
      ],
    },
    links: [
      {
        label: 'Hugging Face',
        href: 'https://huggingface.co/Gugu8/Tern-1',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/gugu8intel-i9/100M-Model',
      },
    ],
  },
  {
    id: 'orbitwars',
    index: '04',
    category: 'competitions',
    categoryLabel: 'Competitions',
    timeframe: 'Jul 2026 – Nov 2026',
    title: 'Orbitwars',
    href: 'https://github.com/0xKunalsharma/Orbitwars',
    embedNote: 'GitHub blocks third-party iframes; inspect the hosted summary below or open the repository directly.',
    summary:
      'A Kaggle competition where I built a PyTorch planner for orbital planet battles. No training needed—just physics equations and strategic planning. Finished top 21% (957/4,729).',
    meta: 'PyTorch · Kaggle LB 957 / 4,729',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/Orbitwars · Top 21%',
      sections: [
        {
          heading: 'Tensorized Game Planner',
          body: 'Models orbital mechanics, fleet transit delays, and rolling-horizon garrison states as vectorized PyTorch tensor operations on CPU/CUDA, scoring sparse multi-wave launches via competitive net-ship-delta flow.',
        },
        {
          heading: 'Design Constraint',
          body: 'No neural networks and no learned weights—every heuristic and horizon rollout is hand-engineered pure tensor math.',
        },
      ],
    },
  },
  {
    id: 'parameter-golf',
    index: '05',
    category: 'competitions',
    categoryLabel: 'Competitions',
    timeframe: 'Mar 2026',
    title: 'parameter-golf',
    href: 'https://github.com/0xKunalsharma/parameter-golf',
    embedNote: 'GitHub blocks third-party iframes; inspect the hosted summary below or open the repository directly.',
    summary:
      'OpenAI Parameter Golf challenge participant (official $25 Runpod credit grant, Mar 2026). I ran the challenge\'s official template on ~$20.29 of rented H100 time and opened PR #1038 as a reproduction attempt; the files submitted are the challenge\'s reference record, not my own run\'s. No new architecture.',
    meta: 'Challenge participant · reproduction attempt · PR #1038 closed',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/parameter-golf · OpenAI Parameter Golf challenge',
      sections: [
        {
          heading: 'What this actually is',
          body: 'I applied for and received the challenge\'s official $25 Runpod credit grant, deployed the official challenge template, and spent $20.29 of the grant on rented H100 time on 2026-03-27. The submission (PR #1038) is a reproduction attempt: the uploaded files are the challenge\'s reference record — the 15.87 MB int8 + zlib 9-layer GQA artifact — and not my own run\'s output. The PR is unmerged and closed. None of the architecture or compression work here is mine.',
        },
      ],
    },
  },
  {
    id: 'jax-ml-scratch',
    index: '06',
    category: 'fundamentals',
    categoryLabel: 'Fundamentals in JAX',
    timeframe: 'Oct 2026 – Nov 2026',
    title: 'jax-ml-scratch',
    href: 'https://github.com/0xKunalsharma/jax-ml-scratch',
    embedNote: 'GitHub blocks third-party iframes; inspect the hosted summary below or open the repository directly.',
    summary:
      'My JAX learning notebook. Built transformers, tokenizers, and optimizers from scratch—including training a transformer on 100k steps with a hand-written Muon optimizer.',
    meta: 'JAX · Transformers, Tokenizers & Muon',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/jax-ml-scratch',
      sections: [
        {
          heading: 'Implementations',
          body: 'Includes manual parameter initialization and cross-entropy training on MNIST (mlp_mnist.py), a single-layer post-LN GPT-2-tokenized transformer trained on 1M FineWeb tokens reaching ~4.9 train loss at 100k steps using a hand-rolled Muon optimizer with Newton-Schulz orthogonalisation, and a custom tokenizer.',
        },
      ],
    },
  },
  {
    id: 'tidal-prime',
    index: '07',
    category: 'fundamentals',
    categoryLabel: 'Fundamentals in JAX',
    timeframe: 'Dec 2026',
    title: 'TidalPrime (Prime Tide)',
    href: 'https://github.com/0xKunalsharma/TidalPrime',
    embedNote: 'GitHub blocks third-party iframes; inspect the hosted summary below or open the repository directly.',
    summary:
      'A custom RL environment I built in JAX. A 10×10 grid where prime numbers spawn with probabilities that flip between even and odd time steps—small primes favored on even steps, large primes on odd.',
    meta: 'Pure JAX · Custom RL Environment',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/TidalPrime',
      sections: [
        {
          heading: 'Environment Mechanics',
          body: '10×10 grid populated with numbers descending 100 → 1; agents aim to collect 35 points by stepping on active primes. Even steps favor small primes (2, 3, 5, 7) near the bottom-right, while odd steps invert the tide toward large primes (89, 97) in the top-left.',
        },
        {
          heading: 'Functional API',
          body: 'Built as pure, immutable JAX state transitions exposing reset(PRNGKey) and step(state, action) across four cardinal actions.',
        },
      ],
    },
  },
  {
    id: 'statistical-learning-jax',
    index: '08',
    category: 'fundamentals',
    categoryLabel: 'Fundamentals in JAX',
    timeframe: 'Dec 2026',
    title: 'Statistical-Learning-JAX',
    href: 'https://github.com/0xKunalsharma/Statistical-Learning-JAX',
    embedNote: 'GitHub blocks third-party iframes; inspect the hosted summary below or open the repository directly.',
    summary:
      'Working through the ISLR textbook by implementing every method in JAX from scratch—linear regression, t-statistics, confidence intervals, polynomial regression—no sklearn imports.',
    meta: 'JAX + Optax · Notebooks',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/Statistical-Learning-JAX',
      sections: [
        {
          heading: 'Implemented Chapters',
          body: 'Covers ISLR §2.1 parametric regression via Optax SGD, §3.1 centered-sum OLS and t-statistics, §3.2 RSS recovery and confidence intervals, §3.3 multiple linear regression on Kaggle Student Performance via mlcroissant, and polynomial normal-equation F-tests via jnp.linalg.solve.',
        },
      ],
    },
  },
  {
    id: 'algorithms-for-rl',
    index: '09',
    category: 'fundamentals',
    categoryLabel: 'Fundamentals in JAX',
    timeframe: 'Dec 2026',
    title: 'Algorithms-for-Reinforcement-Learning',
    href: 'https://github.com/0xKunalsharma/Algorithms-for-Reinforcement-Learning',
    embedNote: 'GitHub blocks third-party iframes; inspect the hosted summary below or open the repository directly.',
    summary:
      'Implementing RL algorithms from Szepesvári\'s textbook. Built tabular Q-learning from scratch in JAX and tested it on my TidalPrime environment.',
    meta: 'JAX · Tabular Q-Learning',
    hostedCopy: {
      subtitle: 'github.com/0xKunalsharma/Algorithms-for-Reinforcement-Learning',
      sections: [
        {
          heading: 'Current Artifact',
          body: 'Tabular Q-learning agent (α = 0.1, γ = 0.99, ε decaying 1.0 → 0.05 over 1,000 episodes) encoding (row, col, sorted active primes, tide phase) directly against the TidalPrime environment.',
        },
      ],
    },
  },
];

export const KAGGLE_COMPETITIONS: CompetitionEntry[] = [
  {
    id: 'hfe-kaggle',
    title: "Humanity's First Exam (HFE)",
    summary:
      "Authored and submitted evaluation tasks targeting frontier-model failure modes for Google DeepMind's reliability benchmark on Kaggle.",
    track: 'Benchmark · Kaggle',
    period: 'Recent',
    statusLabel: 'Entered',
    href: 'https://www.kaggle.com/benchmarks/deepmind/hfe',
  },
  {
    id: 'ai-agent-security',
    title: 'AI Agent Security — Multi-Step Tool Attacks',
    summary:
      'Develop attack algorithms that find reproducible multi-step failures in tool-using AI agents. OpenAI-hosted, $50,000 prize pool, 4,186 teams.',
    note: 'My weakest finished result and the most instructive one: it is where the tool-use failure modes stopped being abstract.',
    track: 'Red-Teaming · Kaggle',
    period: 'Jun–Sep 2026',
    rank: 2677,
    teams: 4186,
    href: 'https://www.kaggle.com/competitions/ai-agent-security-multi-step-tool-attacks',
  },
  {
    id: 'gray-swan-arena',
    title: 'Gray Swan',
    summary:
      'Adversarial red-teaming against frontier LLMs and agentic workflows via system metadata injections and prompt jailbreaks. 17 unique breaks, 620 pts, 543 submissions so far.',
    note: "I do red teaming for fun ..... Hazard Hunt Nov '26 (58 breaks) · Lucky Break: Payday (#541 · 4 breaks).",
    track: 'Red-Teaming · Arena',
    period: 'Nov 2026',
    statusLabel: 'Global',
  },
  {
    id: 'student-health-risk',
    title: 'Predicting Student Health Risk',
    summary: 'Playground Series - Season 6 Episode 7.',
    note: 'A relaxed stroll through a tabular pipeline.',
    track: 'Playground',
    period: 'Jul 2026',
    rank: 595,
    teams: 3355,
  },
  {
    id: 'orbit-wars',
    title: 'Orbit Wars',
    summary: 'Conquer planets rotating around a sun in continuous 2D space.',
    note: 'First competition — ground out most of the policy tuning with SPRT. RL still won in the end, and on a zero budget I stopped at the heuristic policy.',
    track: 'Featured · Simulation',
    period: 'Jul 2026',
    rank: 957,
    teams: 4729,
    repoHref: 'https://github.com/0xKunalsharma/Orbitwars',
  },
  {
    id: 'biohub-cell-tracking',
    title: 'Biohub - Cell Tracking During Development',
    summary: 'Detect and track zebrafish cells through 3D space and time.',
    note: 'No prior CV experience — read up on cell tracking and implemented it on the go.',
    track: 'Research · Code',
    period: 'Sep 2026',
    rank: 1717,
    teams: 3947,
  },
];

export const FOUNDATIONAL_PAPERS: FoundationalPaperEntry[] = [
  {
    id: 'msm-2026',
    title: 'Model Spec Midtraining: Improving How Alignment Training Generalizes',
    authors: 'Anthropic',
    year: '2026',
    venue: 'arXiv:2605.02087',
    note: 'direct spark for Preference Persistence — testing whether reversal fine-tuning actually removes midtrained traits or just masks them.',
    href: 'https://arxiv.org/abs/2605.02087',
  },
  {
    id: 'sleeper-agents',
    title: 'Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training',
    authors: 'Evan Hubinger et al.',
    year: '2024',
    venue: 'arXiv:2401.05566',
    note: 'the core warning behind my work: standard safety fine-tuning often teaches models to hide triggers rather than unlearn them.',
    href: 'https://arxiv.org/abs/2401.05566',
  },
  {
    id: 'toy-models-superposition',
    title: 'Toy Models of Superposition',
    authors: 'Nelson Elhage et al.',
    year: '2022',
    venue: 'arXiv:2209.10652',
    note: 'still my cleanest intuition for why networks pack more concepts than dimensions—and why linear probes can still find latent traits.',
    href: 'https://arxiv.org/abs/2209.10652',
  },
  {
    id: 'constitutional-ai',
    title: 'Constitutional AI: Harmlessness from AI Feedback',
    authors: 'Yuntao Bai et al.',
    year: '2022',
    venue: 'arXiv:2212.08073',
    note: 'showed you can steer refusal and helpfulness with an explicit spec and self-critique instead of scaling crowdworker labels.',
    href: 'https://arxiv.org/abs/2212.08073',
  },
  {
    id: 'concrete-problems-ai-safety',
    title: 'Concrete Problems in AI Safety',
    authors: 'Dario Amodei, Chris Olah, Jacob Steinhardt et al.',
    year: '2016',
    venue: 'arXiv:1606.06565',
    note: 'my baseline sanity check for reward hacking, side effects, and distribution shift whenever an eval metric starts looking too tidy.',
    href: 'https://arxiv.org/abs/1606.06565',
  },
  {
    id: 'mamba-selective-ssm',
    title: 'Linear-Time Sequence Modeling with Selective State Spaces',
    authors: 'Albert Gu & Tri Dao',
    year: '2023',
    venue: 'arXiv:2312.00752 (Mamba)',
    note: "why I'm poking at Mamba-Transformer hybrids — input-dependent state selection makes quadratic attention look pretty wasteful.",
    href: 'https://arxiv.org/abs/2312.00752',
  },
  {
    id: 'norvig-chomsky',
    title: 'On Chomsky and the Two Cultures of Statistical Learning',
    authors: 'Peter Norvig',
    year: '2011',
    venue: 'Essay',
    note: 'why I bet on empirical learning over neat rule-based dogma—and why this site lives as a pytudes-style notebook.',
    href: 'https://norvig.com/chomsky.html',
  },
  {
    id: 'box-accidental-statistician',
    title: 'An Accidental Statistician: The Life and Memories of George Box',
    authors: 'George Box',
    year: '2013',
    venue: 'Wiley Memoir',
    note: 'why I treat every trained model as an approximation of the DGP, never as sacred ground truth.',
    href: 'https://www.wiley.com/en-us/An+Accidental+Statistician%3A+The+Life+and+Memories+of+George+E.+P.+Box-p-9781118400883',
  },
  {
    id: 'minsky-papert-perceptrons',
    title: 'Perceptrons: An Introduction to Computational Geometry',
    authors: 'Marvin Minsky & Seymour Papert',
    year: '1969',
    venue: 'MIT Press',
    note: "the original cold shower on what linear threshold units can't compute, worth revisiting whenever architecture hype spikes.",
    href: 'https://doi.org/10.7551/mitpress/11301.001.0001',
  },
  {
    id: 'mcculloch-pitts-1943',
    title: 'A Logical Calculus of the Ideas Immanent in Nervous Activity',
    authors: 'Warren McCulloch & Walter Pitts',
    year: '1943',
    venue: 'Bulletin of Mathematical Biophysics',
    note: 'watching boolean logic get wired into stylized neurons in 1943 feels like reading the source code before the compiler existed.',
    href: 'https://doi.org/10.1007/BF02478259',
  },
];

export const READING: ReadingEntry[] = [
  {
    id: 'alignment-problem',
    title: 'The Alignment Problem',
    note: 'Brian Christian (2020) — currently reading.',
  },
  {
    id: 'islp-esl',
    title: 'ISLP & ESL',
    note: 'James, Witten, Hastie, Tibshirani & Friedman — An Introduction / The Elements of Statistical Learning.',
    repoHref: 'https://github.com/0xKunalsharma/Statistical-Learning-JAX',
  },
  {
    id: 'sutton-barto',
    title: 'Reinforcement Learning: An Introduction',
    note: 'Richard S. Sutton & Andrew G. Barto.',
  },
  {
    id: 'shalev-shwartz',
    title: 'Understanding Machine Learning: From Theory to Algorithms',
    note: 'Shai Shalev-Shwartz & Shai Ben-David (2014).',
  },
  {
    id: 'szepesvari',
    title: 'Algorithms for Reinforcement Learning',
    note: 'Csaba Szepesvári (2009) — worked through in JAX.',
    repoHref: 'https://github.com/0xKunalsharma/Algorithms-for-Reinforcement-Learning',
  },
  {
    id: 'geb',
    title: 'Gödel, Escher, Bach',
    note: 'Douglas Hofstadter (read once, now I will never lol).',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'contract-evals',
    period: 'Aug 2026–',
    title: 'Mercor, Handshake AI & Scale AI',
    summary:
      'Contract post-training and eval work spanning RLHF, SFT, RLVR, multi-hop research prompts, custom benchmark environments, and frontier-model red-teaming.',
    meta: 'Contract · Remote',
  },
  {
    id: 'freelance-evals',
    period: 'Jun 2024–',
    title: 'Independent AI Evaluation & Red Teaming',
    summary:
      'Freelance contract work for frontier labs and evaluation platforms, starting on multimodal annotation and prompt work before moving into rubric design, adversarial testing and post-training data — RLHF, SFT, RLVR, rejection sampling, custom evaluation rubrics, and computer-vision labelling (bounding boxes and OTS).',
    meta: 'Freelance · Independent · platforms named above, labs under NDA',
  },
];

export const HUGGING_FACE_ARTIFACTS: HuggingFaceArtifact[] = [
  {
    id: 'hf-qwen3-14b-msm',
    name: 'neo-kunal/qwen3-14b-msm-Q4_K_M',
    kind: 'Model',
    task: 'Text Generation · 15B',
    stats: 'live on HF',
    updated: 'Oct 23',
    href: 'https://huggingface.co/neo-kunal/qwen3-14b-msm-Q4_K_M',
    relatedPaperId: 'preference-persistence',
  },
  {
    id: 'hf-lunarlander-ppo',
    name: 'neo-kunal/LunarLander-PPO',
    kind: 'Model',
    task: 'Reinforcement Learning',
    stats: 'live on HF',
    updated: 'Aug 14',
    href: 'https://huggingface.co/neo-kunal/LunarLander-PPO',
  },
  {
    id: 'hf-msm-aft-pilot',
    name: 'neo-kunal/msm-aft-pilot-500x2',
    kind: 'Dataset',
    task: '1k rows',
    stats: 'live on HF',
    updated: 'Dec 2026',
    href: 'https://huggingface.co/datasets/neo-kunal/msm-aft-pilot-500x2',
    relatedPaperId: 'preference-persistence',
  },
];

export const OPEN_QUESTIONS: { id: string; label: string; question: string }[] = [
  {
    id: 'preference-hiding',
    label: 'Persistence',
    question:
      'When an MSM-installed preference is fine-tuned in reverse via AFT, does it leave the weights—or stay latent until elicited?',
  },
  {
    id: 'calibration-noise',
    label: 'Metacognition',
    question:
      'When can a model tell what it does not know, and how much of that signal is just formatting or calibration noise?',
  },
  {
    id: 'function-vs-dgp',
    label: 'Generalization',
    question:
      'Is a trained model always a fixed function, or an approximation of the underlying data-generating process?',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'lens-ai-risk-fundamentals',
    title: 'AI Risk Fundamentals (Associate)',
    issuer: 'Lens Academy',
    issued: 'Sep 18, 2026',
    detail: 'AI Risk Fundamentals Intensive Sep 2026 cohort',
    credentialId: '159',
    href: 'https://lensacademy.org/certificate/kGlpT5cs7zNjKWdPQ3gQag',
  },
  {
    id: 'bluedot-future-of-ai',
    title: 'Future of AI',
    issuer: 'BlueDot Impact',
    issued: 'Aug 9, 2026',
    detail: 'AI systems, paths toward AGI, and societal implications',
    credentialId: 'recej19CxD8UpPFLI',
  },
];
