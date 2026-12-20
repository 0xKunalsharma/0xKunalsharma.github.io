# Editorial Audit, Reader Hierarchy & Foundational Papers Plan

Reorganizes the research notebook for a 2-minute fellowship reviewer skim—surfacing the core research narrative and top three artifacts directly under the hero, sharpening provenance labels across papers and competitions, eliminating floating-sprite text overlap, removing stale age metadata, and introducing a curated Foundational Papers & Books section.

---

## User Review & Critical Decisions

> [!IMPORTANT] Since no interactive selections were chosen in the prompt, the plan adopts the recommended defaults below. Please review them and click **Proceed** if they look right, or let me know which ones to adjust before implementation.

- **Floating Sprite Overlap (Adopted Default)**: Keep the floating astronaut-cat buddy confined to the wide left desktop gutter (`pointer-events: none` and `z-0` beneath `relative z-10` reading layers), and suppress it from entering the text column on narrow screens so it never covers copy such as `"builder estimating"` or `"optimizer"`. *(Alternative: remove the floating cursor sprite completely.)*
- **Competition Table Cleanup (Adopted Default)**: Sort ranked Kaggle competitions strongest-first (`Top 18%` Student Health Risk, `Top 21%` Orbit Wars, `Top 44%` Biohub Cell Tracking) alongside Gray Swan and HFE, preserve all retrospective notes, and **cut** *AI Agent Security* (`Top 64%`) so the stronger placements carry the table. *(Alternative: keep AI Agent Security at the bottom of the sorted list.)*
- **Humanity's First Exam (HFE) Verification (Adopted Default)**: Confirmed via search that Google DeepMind's *Humanity's First Exam (HFE)* is an active reliability benchmark on Kaggle (distinct from Humanity's Last Exam / HLE). Keep the HFE row and link directly to the canonical DeepMind Kaggle benchmark page so reviewers never mistake it for a typo.
- **Foundational Papers Placement (Adopted Default)**: Add **Foundational Papers** as its own numbered/indexed section directly adjacent to **Reading** (also searchable via Search and summarized in the printable CV), featuring all six requested works including *Mamba* (`Linear-Time Sequence Modeling with Selective State Spaces`).

---

## 1. Overview & Core Concept

- **What It Delivers**:
  - **2-Minute Skim Header Flow**: Moves the editorial **Summary** and a crisp 3-link **Start Here** row (*MetaProbe*, *73 Credits / tax-safety-lab*, and *Preference Persistence*) up beneath the hero so time-constrained reviewers see the thesis and flagship work immediately.
  - **Honest Provenance & Signal Filtering**: Labels the 3 Apart Research papers as `48h sprint`, updates *Preference Persistence* attribution from `"Solo"` to `"human-designed, agent-executed"`, defaults the Projects filter tab to **Benchmarks & Safety**, sorts competition results by strength, links HFE directly to DeepMind's Kaggle benchmark, and fixes the garbled Hugging Face tagline.
  - **Evergreen Identity & Clean Layering**: Removes `18` / `18-year-old` across hero, profile data, and profile modal; fixes floating sprite occlusion; and introduces the **Foundational Papers** canon (Norvig, Minsky & Papert, McCulloch & Pitts, George Box, Constitutional AI, and Mamba).
- **Target Audience**: AI safety fellowship reviewers, research engineers, and collaborators skimming the notebook in under two minutes.

---

## 2. User Experience & Visual Design

- **Reader Flow (Top to Bottom)**:
  1. **Header & Hero**: Headline + bio (with age removed), copy-email control, and current work link.
  2. **Start Here + Summary Band (Elevated)**: Right beneath the hero, a tight hairline-separated **Start here** 3-link index (*MetaProbe*, *73 Credits / tax-safety-lab*, *Preference Persistence* — opening their respective hosted copies directly) paired with the elevated **Summary** paragraph.
  3. **Panoramic Pixel World**: Preserved interactive canvas & audio toggle (plus hidden barn cameo).
  4. **About & Open Questions**: Concise research motivation and aligned **Open Questions** (matching the cleaned-up DGP tagline).
  5. **Writing & Research**:
     - *Preference Persistence* labeled `"human-designed, agent-executed"`.
     - *BAZT + Stop*, *GAMMAF*, and *Reverse Language Model Comparisons* explicitly marked `48h sprint` in both main metadata and hosted-copy subtitle.
  6. **Projects & Hugging Face**:
     - Category selector defaults to **Benchmarks & Safety (2)** (`MetaProbe`, `tax-safety-lab`), with `All (9)`, `Models & Training (1)`, `Competitions (2)`, and `Fundamentals in JAX (4)` one click away.
     - Hugging Face tagline updated cleanly: *"Is a trained model always a fixed function, or an approximation of the underlying data-generating process?"*
  7. **Work & Competitions**:
     - Unified contract row + Kaggle table sorted by standing (`Humanity's First Exam (HFE)` linked to Kaggle DeepMind benchmark, `Gray Swan` `#1,095 Global`, `Predicting Student Health Risk` `Top 18%`, `Orbit Wars` `Top 21%`, `Biohub - Cell Tracking` `Top 44%`). Bottom duplicate Summary removed.
  8. **Foundational Papers & Reading**:
     - Dedicated **Foundational Papers** section showcasing the 6 classic & modern works with verified external citations and why each matters, followed by **Reading** (books + Verified Certifications).
- **Visual Identity & Anti-Slop Restraint**:
  - Preserves the warm paper / dark ink editorial theme, `140px | 1fr` desktop margin-grid with `1px` vertical hairline, unboxed `·`-separated metadata, zero decorative pills, and tabular numerals (`tabular-nums`).
  - **Layering Guarantee**: Main layout containers carry `relative z-10`; the optional astronaut-cat sprite renders at `z-0` with `pointer-events-none` and is bounded to the left margin (`x` clamped clear of the centered container) so it never overlaps or blocks hero or project copy.

---

## 3. Key Product Decisions & Trade-Offs

- **"Start here" Link Behavior**:
  - *Chosen Approach*: Clicking *MetaProbe*, *73 Credits (tax-safety-lab)*, or *Preference Persistence* in **Start here** opens the hosted research preview modal directly (with direct external links inside and deep-link URL sync), while keeping the full sections one scroll away.
  - *Why*: Lets a reviewer inspect the leaderboard, tax-compliance simulation, and pre-registered gates within two clicks from the top of the page.
- **Triage of Ranked Competitions**:
  - *Chosen Approach*: Sort numeric placements ascending by percentile (`Top 18%` → `Top 21%` → `Top 44%`) under the benchmark/arena header rows and remove `AI Agent Security` (`Top 64%`).
  - *Why*: Prevents a weak placement from diluting a top-fifth simulation policy and a cross-domain 3D tracking sprint, while keeping every retrospective note intact.
- **Floating Buddy Behavior**:
  - *Chosen Approach*: Preserve the whimsical astronaut-cat toggle for visitors who enjoy it, but pin its movement envelope to the left gutter on wide viewports with `pointer-events-none` and `z-0` beneath `z-10` content.
  - *Why*: Eliminates accidental occlusion over hero and code descriptions without stripping an established interactive detail.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Layout**:

```
┌──────────────────────────────────────────────────────────────────────┐
│ Top Bar (Brand Modal Trigger, Section Nav, Search ⌘K, Cat, Theme)    │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│ Hero + Start Here (3 Flagship Links) + Elevated Summary (z-10)       │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│ Panoramic Canvas (Barn Hidden Cameo) + Sections Grid (z-10)          │
│  ├─ About & Open Questions                                           │
│  ├─ Writing & Research (48h sprint tags · agent-executed attribution)│
│  ├─ Projects (Default: Benchmarks & Safety) + Cleaned HF Bio         │
│  ├─ Work & Competitions (Sorted Ranks · Verified HFE Link)           │
│  └─ Foundational Papers (6 Works) + Reading & Certifications         │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │ Synced Data Sources
        ┌──────────────────────────┼──────────────────────────┐
        ▼                          ▼                          ▼
┌───────────────┐        ┌──────────────────┐       ┌──────────────────┐
│  SearchModal  │        │ WorkPreviewModal │       │   CvPrintModal   │
│  (⌘K Index)   │        │ (Hosted + URLs)  │       │  (Synced Print)  │
└───────────────┘        └──────────────────┘       └──────────────────┘
                                   ▲
┌──────────────────────────────────┴───────────────────────────────────┐
│ Left-Gutter Floating Sprite (z-0 · pointer-events-none · Clamped X)  │
└──────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State Sync**:
  - **Shared Editorial Summary**: Extract a single `RESEARCH_SUMMARY` string in the portfolio data module so the elevated top Summary and the Printable CV modal remain synchronized.
  - **Foundational Papers Data Array**: Add `FOUNDATIONAL_PAPERS` entries with `id`, `title`, `authors`, `year`, `venueOrTopic`, `note`, and verified `href`, indexed cleanly inside Search and summarized concisely in Printable CV.
  - **Clean Profile & Attribution Fields**: Remove age fields from profile state and modal, remove `"18-year-old"` from bio text, default `projectCategory` state to `'benchmarks'`, and synchronize the refined DGP phrasing across the Hugging Face bio and Open Questions.
