# Valorant Match Analyzer

An interactive web dashboard migrated from `alphanorton/Valorant_Match_Analyzer` — transforming a Python data analysis script (`pandas` and `matplotlib`) into a modern **React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Recharts** application.

All **original match data (`Data/Matches.csv`) and calculation formulas remain strictly intact**, with **no fabricated Valorant statistics** (no invented ranks, weapons, round scores, or playtime).

---

## Changelog & Evolution (Original Repository → Current Dashboard)

### 1. Migration from Python to Interactive Web App
- Rebuilt CSV parsing and all original Python statistical aggregations entirely client-side (`src/utils/analyzer.ts`) using `PapaParse`, preserving exact formulas and dataset values.
- Preserved the original `Data/Matches.csv` dataset (20 matches, 5 agents: `Jett`, `Sova`, `Reyna`, `Killjoy`, `Omen`; 5 maps: `Haven`, `Split`, `Ascent`, `Bind`, `Lotus`) verbatim at `public/data/matches.csv`.
- Removed leftover Python runtime files (`main.py`, `requirements.txt`) and `bun.lock` for a clean Node/npm/Vite setup.
- Added whole-viewport **Drag & Drop** CSV upload with strict validation of all 8 required columns (`date,agent,map,kills,deaths,assists,result,headshot_percent`) and structured `OK:` / `Missing:` feedback banners.

### 2. Core Layout & Dashboard Sections
- **Sidebar (`src/components/Sidebar.tsx`) & Header (`src/components/HeaderBar.tsx`):** Navigation across 5 dedicated tabs (`Overview`, `Agents & Maps`, `Compare`, `Match Trends`, `Match History`), real-time search/filter, CSV upload, sample dataset reset, and a **Dark / Light Mode** toggle persisted in `localStorage`.
- **Overview Bento (`src/components/ValorantOverviewBento.tsx`):**
  - Hero Agent Header featuring an overflowing official portrait, 6 real icon-over-metric stat tiles, bold Win Ratio display, and `Full Portrait & Stats` / `Filter` actions.
  - Bespoke per-agent gradients and SVG motifs (`Jett` wind slipstreams, `Sova` sonar rings, `Reyna` diamond shards, `Killjoy` engineering hex grid, `Omen` shadow veils), plus dedicated themes and geometric motifs for 22 additional Valorant agents and deterministic hashed fallbacks for custom CSV entries.
  - Interactive Agents gallery, **Top Maps** splash cards with pop-out / tilt hover and active animations, and a right-rail **Last Matches** feed.
- **Summary Cards (`src/components/SummarySection.tsx`):** Redesigned **Win Rate** (Haven map backdrop, tactical diagonal lines, horizontal Win/Loss bar), **Full Report** (Ascent map backdrop with geometric petal lattice), and **Combat Efficiency** (dark obsidian backdrop with Omen portrait) cards.
- **Full Agent Profile Modal (`src/components/AgentProfileModal.tsx`):** Uncropped full-body official portrait staged over a distinct geometric art canvas (`src/components/AgentGeometricArt.tsx`, intentionally different from the hero header motif), displaying 6 core metrics, best match, per-map breakdown, and match history.
- **Agents & Maps Tab (`src/components/HorizontalRosterStrip.tsx`):** Horizontal selector strip for filtering by agent or map.
- **Compare Tab (`src/components/CompareView.tsx`):** Side-by-side comparison of any two agents or two maps using real CSV metrics.
- **Charts & Tables:**
  - Interactive **Recharts** visualizations (`src/components/ChartsSection.tsx`) with striped Valorant crimson `#FF4655` peak bars, Kills & HS% area charts, and **PNG download** export.
  - **Wins vs Losses Impact** comparison card (`src/components/OutcomeImpactCard.tsx`).
  - Sortable **Agent Performance** / **Map Performance** tables (`src/components/PerformanceTable.tsx`) and **Match Log** (`src/components/MatchLogTable.tsx`) with click-to-inspect agent profiles.

### 3. Local Official Valorant Media Assets
- Transparent full-body portraits and square icons for all 5 core agents stored locally in `public/images/agents/`:
  - `jett.png` / `jett_icon.png`
  - `sova.png` / `sova_icon.png`
  - `reyna.png` / `reyna_icon.png`
  - `killjoy.png` / `killjoy_icon.png`
  - `omen.png` / `omen_icon.png`
- Widescreen splashes for all 5 core maps stored locally in `public/images/maps/`:
  - `ascent.png`, `bind.png`, `haven.png`, `lotus.png`, `split.png`
- Rendered via `src/components/MediaAvatar.tsx` with automatic error handling and monogram fallback.

### 4. Visual Theme & Dynamic Background
- **Matte Aesthetic:** Clean, high-contrast matte surfaces across both Dark and Light modes with no `backdrop-blur` glass effects.
- **Explicit Dark/Light Styling:** Custom CSS classes (`geometric-petal`, `sidebar-grid`, and dynamic background layers) use explicit `.dark .classname` selectors in `src/index.css` for reliable theme switching in Tailwind CSS v4.
- **Dynamic Per-Agent Elemental Background (`src/components/AgentElementBackdrop.tsx`):** Selecting any agent in **Overview**, **Agents & Maps**, the search filter, or the profile modal shifts the dashboard's matte color wash, frame border, and elemental SVG backdrop (Jett wind, Sova radar, Reyna crystal, Killjoy engineering grid, Omen shadow, and geometric motifs for secondary agents) with a snappy **`180ms`–`200ms`** transition.

---

## Tech Stack
- **React 19** & **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Recharts** (interactive charts & PNG export)
- **PapaParse** (in-browser CSV parsing & validation)
- **Lucide React** (icons)

## Project Structure

```text
├── Charts/                           # Original static PNG charts from the Python version
├── Data/Matches.csv                  # Original repository dataset
├── public/
│   ├── data/matches.csv              # Served copy of the dataset
│   └── images/
│       ├── agents/                   # Official portraits & icons for 5 core agents
│       └── maps/                     # Official splashes for 5 core maps
└── src/
    ├── App.tsx                       # App shell, tabs, filtering, drag & drop, dynamic theme state
    ├── index.css                     # Tailwind v4 setup, matte dark/light tokens, dynamic bg vars
    ├── types/match.ts                # TypeScript interfaces
    ├── utils/
    │   ├── analyzer.ts               # CSV parser & all statistical calculations
    │   └── assets.ts                 # Themes & visual metadata for 27 agents & maps
    └── components/
        ├── AgentElementBackdrop.tsx  # Per-agent elemental SVG backdrop
        ├── AgentGeometricArt.tsx     # 12 distinct geometric motifs for modals & secondary agents
        ├── AgentProfileModal.tsx     # Full-portrait agent profile & breakdown modal
        ├── ChartsSection.tsx         # Interactive charts & PNG download
        ├── CompareView.tsx           # Head-to-head agent/map comparison
        ├── HeaderBar.tsx             # Header, search input, upload/reset actions
        ├── HorizontalRosterStrip.tsx # Agents & Maps horizontal selector strip
        ├── MatchLogTable.tsx         # Full match history table
        ├── MediaAvatar.tsx           # Resilient avatar & thumbnail renderer
        ├── OutcomeImpactCard.tsx     # Wins vs Losses impact comparison
        ├── PerformanceTable.tsx      # Sortable agent & map performance tables
        ├── Sidebar.tsx               # Navigation sidebar & Dark/Light toggle
        ├── SummarySection.tsx        # Win Rate, Full Report & Combat Efficiency cards
        └── ValorantOverviewBento.tsx # Hero banner, agent gallery, pop-out maps & last matches
```

## Required CSV Format
Uploaded CSV files must include these exact columns:

```text
date,agent,map,kills,deaths,assists,result,headshot_percent
```

## Development & Build

**Prerequisites:** Node.js (v20+ / v22 recommended) and `npm`.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:3000)
npm run dev

# Run TypeScript type check
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

> **Note:** Always run `npm install` before `npm run dev` on a fresh clone so the required packages are available before starting Vite.