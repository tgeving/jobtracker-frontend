# JobFinder Application Tracker — Frontend (`jobtracker-frontend`)

A **React + Vite + TypeScript** web application for the **JobFinder Application Tracker** (`tgeving/jobtracker-frontend`), connected to the FastAPI backend (`tgeving/jobtracker-backend`) and verified via `tgeving/qa-automation`.

---

## What This Repo Does

* **Application Pipeline Metrics:** Renders a visual summary bar chart across all 8 status stages (`New Jobs`, `Applied`, `Waiting`, `Pending`, `Unresponsive`, `Declined`, `Withdrew`, `Disappointed`) via `src/components/jobMetricsChart.tsx`.
* **Bucket Filtering & Global Search:** Supports instant stage filtering (`All` plus individual pipeline buckets defined in `src/constants/buckets.ts`) and cross-bucket keyword search (`Search all buckets`).
* **Paginated Application Table:** Displays configurable page sizes (`25`, `50`, `75`, `100`, `200` rows per page) with inline stage movement (`Move to`), interview tracking, notes, and direct job links (`src/components/JobTable.tsx`, `src/components/PaginationBar.tsx`).
* **Workflow Actions & Modals:** Provides UI workflows to add/edit/delete job entries (`AddEditJobModal.tsx`, `ConfirmDeleteModal.tsx`) and trigger job discovery (`RunScraperModal.tsx`, `scraperManager.tsx`).
* **CI/CD Orchestration:** Runs GitHub Actions workflows (`.github/workflows/`) to execute E2E regression tests and notify/trigger `tgeving/qa-automation`.

---

## Architecture

```mermaid
flowchart TB
    User["User Browser<br/>(http://localhost:5173)"] --> FE["jobtracker-frontend<br/>(React + Vite + TypeScript)"]

    subgraph Frontend ["jobtracker-frontend"]
        App["App.tsx + useJobs.ts"]
        Components["Components<br/>JobTable, jobMetricsChart,<br/>PaginationBar, Modals"]
        Client["API Client<br/>src/api/client.ts"]
        App --> Components
        App --> Client
    end

    FE --> App
    Client -->|REST API :8000| BE["jobtracker-backend<br/>(FastAPI)"]

    subgraph QA ["tgeving/qa-automation"]
        PW["Playwright E2E Suite<br/>+ FE Dev Agent"]
    end

    PW -->|E2E & Locator Validation| FE
```

---

## Requirements & Prerequisites

* **Node.js & npm:** `Node.js v18+ LTS` and `npm`
* **Git:** Required on `PATH`
* **Running Backend:** Ensure [`tgeving/jobtracker-backend`](https://github.com/tgeving/jobtracker-backend) is running at `http://127.0.0.1:8000` before loading the UI.

---

## Setup & Installation

```powershell
# 1. Clone the repository
git clone [https://github.com/tgeving/jobtracker-frontend.git](https://github.com/tgeving/jobtracker-frontend.git)
cd jobtracker-frontend

# 2. Install packages locally into node_modules/
npm install

# 3. Start the Vite development server
npm run dev
```

Once running, open **`http://localhost:5173`** in your browser.

---

## Configuration

* **Backend URL:** Configured in `src/api/client.ts` to communicate with `jobtracker-backend` at `http://127.0.0.1:8000` (or `http://localhost:8000`).
* **TypeScript & Vite Config:** Managed via `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, and `vite.config.ts`.

---

## How to Run It

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite local dev server with Hot Module Replacement (HMR) at `http://localhost:5173` |
| `npm run build` | Type-check and compile the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across TypeScript/React source files |

### GitHub Actions Workflows (`.github/workflows/`)

* **`run-e2e-tests.yml`:** Runs end-to-end Playwright regression tests against the frontend.
* **`notify-qa.yml` / `trigger-qa-automation.yml`:** Coordinates QA automation notifications and triggers with `tgeving/qa-automation`.

---

## QA & Test Automation Integration

End-to-end Playwright test suites and UI diff analysis live in the companion repository **[`tgeving/qa-automation`](https://github.com/tgeving/qa-automation)**.

* **FE Dev Agent:** Inspects React/TypeScript diffs in this repository to generate UI Acceptance Criteria for buckets, search, pagination, and modals.
* **Playwright E2E Suites:** Execute user-facing workflows against `http://localhost:5173` using role-based and accessible locators.

---

## Folder Structure

```text
jobtracker-frontend/
├── .github/
│   └── workflows/
│       ├── notify-qa.yml
│       ├── run-e2e-tests.yml
│       └── trigger-qa-automation.yml
├── public/
├── src/
│   ├── api/
│   │   └── client.ts                 # HTTP client for jobtracker-backend API
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── AddEditJobModal.tsx       # Modal for adding and editing job entries
│   │   ├── ConfirmDeleteModal.tsx    # Confirmation dialog for deleting jobs
│   │   ├── jobMetricsChart.tsx       # Pipeline status summary bar chart
│   │   ├── JobTable.tsx              # Paginated application table & inline actions
│   │   ├── PaginationBar.tsx         # Page size selector & navigation controls
│   │   ├── RunScraperModal.tsx       # Modal to configure/trigger job discovery
│   │   └── scraperManager.tsx        # Scraper execution & status UI
│   ├── constants/
│   │   └── buckets.ts                # Status stage / pipeline bucket definitions
│   ├── hooks/
│   │   └── useJobs.ts                # State and data-fetching hook for jobs
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
````[cite: 6, 7]