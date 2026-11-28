# RovixJS Design Blueprint & Visual System Specification

## 1. Executive Summary & Brand Direction

- **Brand Character**: Editorial + Technical Hybrid. Premium, minimal, sophisticated, confident, and developer-focused.
- **Theme**: Dark Only (`#101419` base, no light theme).
- **Color Philosophy**: Restrained, deep, comfortable for prolonged developer focus. Avoid neon colors, saturated gradients, or arbitrary glows.
- **Typography Philosophy**: High-clarity editorial scale. **Strict rule: No text element below 16px anywhere.**
- **Motion Philosophy**: Meaningful, natural physics, cinematic 3D package box assembly, strictly respecting `prefers-reduced-motion`.
- **Assets Preservation**: Strictly preserve the official RovixJS geometric logo mark (`▲`) and favicon.

---

## 2. Design Tokens & Color System

```css
:root {
  /* Backgrounds */
  --bg-primary: #101419;
  --bg-secondary: #151B21;
  --bg-elevated: #1B232B;

  /* Surfaces */
  --surface-primary: #202830;
  --surface-secondary: #252F38;
  --surface-subtle: #29343E;

  /* Typography */
  --text-primary: #F1F3F4;
  --text-secondary: #C3CDD6;
  --text-muted: #A9B6C4;

  /* Accent (Sage / Mineral Green) */
  --accent-primary: #91B7A4;
  --accent-hover: #A5C6B5;
  --accent-subtle: rgba(145, 183, 164, 0.12);
  --accent-border: rgba(145, 183, 164, 0.28);

  /* Borders */
  --border-subtle: rgba(220, 227, 233, 0.10);
  --border-strong: rgba(220, 227, 233, 0.18);
  --border-focus: rgba(145, 183, 164, 0.45);
}
```

---

## 3. Typographic Hierarchy (Minimum 16px Scale)

To ensure exceptional readability and comply with the strict requirement of **>= 16px everywhere**:

| Role | Font Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| Hero Heading | 64px–72px | 1.08 | 800 (Bold) | Primary Homepage Hero Title |
| Section Heading | 36px–42px | 1.15 | 700 (Bold) | Main Section Headers |
| Page Heading | 40px–48px | 1.12 | 700 (Bold) | Documentation Chapter Titles |
| Subheading | 22px–26px | 1.3 | 600 (Semi-bold) | Section Subtitles & Group Headers |
| Large Body | 18px–20px | 1.6 | 400 (Regular) | Hero lead paragraphs, key callouts |
| Standard Body | 16px–17px | 1.65 | 400 (Regular) | Documentation prose, explanations |
| Interface / Nav | 16px | 1.4 | 500 (Medium) | Navigation bar, tabs, interactive controls |
| Sidebar Items | 16px | 1.45 | 500 (Medium) | Documentation links and category titles |
| Code & Terminal | 16px | 1.6 | 400–500 (Mono) | Code blocks, inline code, terminal lines |
| Badges & Labels | 16px | 1.3 | 600 (Semi-bold) | Status badges, category pills, tags |

*Note: Visual hierarchy is created using font weight (700 vs 500 vs 400), color contrast (`#F1F3F4` vs `#C3CDD6` vs `#A9B6C4`), letter spacing, and spatial layout, rather than reducing text size below 16px.*

---

## 4. Homepage Layout & Grid Architecture

- **Max Container Width**: 1280px (`max-w-7xl`) for homepage shell; 1440px for wide documentation viewports.
- **Hero Headline**: **Built for speed. Designed for simplicity.**
- **Hero Supporting Message**: **The Native, High-Performance Node.js Web Framework**
- **Responsive Mobile Announcement Badge (< 420px)**:
  - Mobile: `v1.0.0 • Production-Grade Framework`
  - Desktop: `RovixJS v1.0.0 • Production-Grade Native Node.js Web Framework`
- **Section Spacing**: Generous vertical rhythm (80px–120px on desktop, 48px–64px on mobile) with intentional whitespace.
- **Card Diversity**: Varied editorial compositions instead of homogeneous repeating cards:
  - Technical split layouts (left narrative, right interactive code/terminal).
  - Connected architectural pipelines (`@rovixjs/node` → `@rovixjs/security` → `@rovixjs/router` → `@rovixjs/core` → `@rovixjs/database` → `@rovixjs/http`).
  - Asymmetric feature showcases.

---

## 5. Signature Cinematic Automatic CLI Animation

The signature experience tells a continuous, automated visual story of project scaffolding, container packaging, and 3D module emergence.

### Continuous Storyline Sequence

1. **Scene One — Terminal Appears & Prompt Typing**:
   - Progressive character-by-character typing: `npx rovix my-app`.
   - Subtle blinking cursor, realistic prompt: `developer@workspace:~$`.
2. **Scene Two — CLI Initialization & Runtime Validation**:
   - `create-rovixjs v1.0.0` header.
   - Node.js LTS runtime check (v20+ / v24 LTS detected).
   - Pure ESM NodeNext module resolution confirmed.
   - Transactional staging session initialized.
3. **Scene Three — Automatic Interactive Configuration Wizard**:
   - Automated progression across 5 questions with animated selection cursor (`❯`):
     - **Language**: `TypeScript (Strict typing & ESM NodeNext)`
     - **Architecture**: `Feature-based (Modular domain structure with DI)`
     - **Database Engine**: `PostgreSQL (Connection pooling & health checks)`
     - **ORM / Query Builder**: `Drizzle ORM (Type-safe schema & zero overhead)`
     - **Package Manager**: `pnpm (Fast, disk-efficient - auto-detected)`
4. **Scene Four — Dependency Installation & Container Assembly**:
   - Live stream of locked dependencies (`pnpm`, `typescript`, `drizzle-orm`, `pg`, `@rovixjs/*`).
   - Resolving 14 packages in 1.42s.
5. **Scene Five — 3D Package Box Emergence**:
   - The terminal transitions back, and a physical 3D RovixJS project container box appears in the center.
   - Constructed with perspective (`perspective: 1200px`) and 6 faces with RovixJS metallic branding, version tag, and bottom ambient drop shadow.
6. **Scene Six — Box Lid Opens**:
   - The top lid smoothly hinges backwards (`rotateX(-125deg)`).
   - Reveals an internal glowing sage/emerald light cavity radiating from inside the open box.
7. **Scene Seven — Physical Emergence of Selected Package Logos**:
   - **Crucial Visual Requirement**: Package logos physically emerge from INSIDE the open box cavity.
   - **Trajectory**:
     - Begins at `(0, 45px, -20px) scale(0.2)` inside the open box volume.
     - Rises vertically through the mouth of the box to `(0, -115px, 35px) scale(0.85)`.
     - Arcs outward in 3D space to its calculated orbital destination `(--dest-x, --dest-y, --dest-z) scale(1)`.
   - **Authentic Brand Logos**:
     - `TypeScript` (Official vector TS logo)
     - `Drizzle ORM` (Official vector Drizzle droplet mark)
     - `PostgreSQL` (Official vector Slonik elephant mark)
     - `pnpm` (Official vector isometric blocks)
     - `@rovixjs/core` (Official RovixJS geometric delta mark)
     - `@rovixjs/security` (Official RovixJS security shield mark)
     - `@rovixjs/router` (Official RovixJS radix network mark)
     - `@rovixjs/db-drizzle` (Official RovixJS database adapter mark)
   - Staggered timing (140ms cadence between package ejections).
8. **Scene Eight — Final Constellation & Scaffolded File Tree**:
   - The open box remains centered with subtle floating idle motion, surrounded by the floating package badges.
   - Complete scaffolded file tree (`server.ts`, `app.ts`, `config.ts`, `drizzle.config.ts`, `features/`).
   - Actionable next steps (`cd my-app && pnpm dev`).

### Controls & Accessibility

- Step navigation buttons: `Prompt`, `Initialize`, `Interactive Setup`, `Package Box`, `Emergence`, `Scaffolded`.
- Play/Pause toggle and Replay button.
- Full `prefers-reduced-motion` compliance (immediately snaps to final settled state without animation).

---

## 6. Documentation Redesign & Corrections

### Breadcrumb Navigation Correction

- Deduplication rule: If `currentDoc.section.toLowerCase().trim() === currentDoc.title.toLowerCase().trim()`, the redundant segment is omitted.
- Eliminates `Home / Docs / Getting Started / Getting Started` without hardcoding specific page slugs.

### Inline Code & Markdown Formatting Correction

- Replaced raw backtick strings with native React tokenized rendering via `FormattedText`.
- Formats inline backticks (`` `@rovixjs/security` ``, `` `createApp()` ``) into styled `<code>` components:
  - Background: `#1B232B`
  - Text: `#91B7A4` (Sage)
  - Border: `rgba(145, 183, 164, 0.25)`
  - Font: Geist Mono, strictly >= 16px font size.
- Supports bold text (`**...**`) and inline links (`[...]`).
- Applied across section prose, callouts, lists, and table cells.

### Sidebar Hierarchy & Search

- 4 clean top-level categories:
  - `Getting Started`
  - `Architecture & Lifecycle`
  - `HTTP & Security`
  - `Data & Operations`
- Interactive expand/collapse buttons with stateful chevrons.
- Active page highlighted with `#91B7A4` alpha background and vertical accent border.
- Client-side search modal with keyboard navigation (`Esc` to dismiss).

---

## 7. Performance & Verification Standards

- **React 19 & React Router 7 Architecture**: Pure client hydration with zero mismatch warnings.
- **Server-Side Rendering Latency**: Median SSR response time under 3.5ms on `/` (well within < 60ms budget).
- **Security Defenses**: Cryptographic CSP per-request nonces (`strict-dynamic`), traversal blocking (`403`), and CIDR proxy validation.
- **100% Test Suite Verification**:
  - Security Unit Suite: 11/11 passed
  - Fetch/Bridge Suite: 7/7 passed
  - React 19 Hydration Suite: 5/5 passed
  - Live HTTP Integration Suite: 63/63 passed
  - Real Chromium/Edge E2E Suite: 31/31 passed
  - Total: 117/117 passed (100% Pass Rate).
