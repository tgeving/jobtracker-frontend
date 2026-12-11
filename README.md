# jobtracker-frontend

React + Vite + TypeScript web application for the **JobFinder Application Tracker** (`tgeving/jobtracker-frontend`).

---

## Architecture Overview

```mermaid
flowchart LR
    User["User Browser<br>(http://localhost:5173)"] --> UI["React + Vite + TypeScript<br>(jobtracker-frontend)"]
    UI -->|Fetch / Axios JSON| API["jobtracker-backend<br>(FastAPI :8000)"]
    QA["jobtracker-qa-automation<br>(Playwright + FE Dev Agent)"] -->|E2E & Locator Validation| UI
```

---

## Key Features

- **Application Pipeline Metrics:** Visual summary bar chart across all 8 status stages (`New Jobs`, `Applied`, `Waiting`, `Pending`, `Unresponsive`, `Declined`, `Withdrew`, `Disappointed`).
- **Bucket Filtering & Global Search:** Instant stage filtering (`All` plus individual pipeline buckets) and cross-bucket keyword search (`Search all buckets`).
- **Paginated Application Table:** Configurable page sizes (`25`, `50`, `75`, `100`, `200` rows per page) with inline stage movement (`Move to`), interview tracking, notes, and direct job links.
- **Workflow Actions:** Add new job entries (`Add New Job`) and trigger job discovery (`Run Scraper`).

---

## Prerequisites & Setup

- **Node.js (v18+ LTS)** and **npm**
- **Running Backend:** Ensure [`tgeving/jobtracker-backend`](https://github.com/tgeving/jobtracker-backend) is running at `[http://127.0.0.1:8000](http://127.0.0.1:8000)` before loading the UI.

### Install Dependencies & Start Dev Server
```powershell
# Install packages locally into jobtracker-frontend/node_modules
npm install

# Start the Vite development server
npm run dev
```

Once running, open **`http://localhost:5173`** in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite local dev server with Hot Module Replacement (HMR) |
| `npm run build` | Type-check and compile the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across TypeScript/React source files |

---

## QA & Test Automation Integration

End-to-end Playwright test suites and UI diff analysis live in the companion repository **[`tgeving/jobtracker-qa-automation`](https://github.com/tgeving/jobtracker-qa-automation)**.

- **FE Dev Agent:** Inspects React/TypeScript diffs in this repository to generate UI Acceptance Criteria for buckets, search, pagination, and modals.
- **Playwright E2E Suites:** Execute user-facing workflows against `http://localhost:5173` using role-based and accessible locators.
