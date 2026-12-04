# DefectAI Frontend Plan

## Product experience
Build a complete software-defect analytics workspace with a shared dark engineering dashboard shell and seven working destinations: Dashboard, Dataset Upload, Defect Prediction, Explainability, Model Evaluation, Reports, and Settings. Dashboard is the home page.

## Data and trust
- Mark all fixture metrics, history, and examples as demo/preview data.
- Parse uploaded CSV files in the browser, show a preview, and report missing values and recognized NASA/PROMISE CM1/JM1 columns.
- Keep prediction and explainability examples explicitly illustrative until an API provides real results; never show invented model confidence as measured output.
- Leave evaluation scores and confusion matrices unavailable until real evaluation data is connected.
- Export available result rows as CSV and generate a printable PDF report.

## Implementation
- Use TanStack file-based routes and a reusable shared workspace shell.
- Use typed shared frontend state for the in-session dataset and report data; do not upload or persist files.
- Keep API integration isolated behind typed client-facing contracts suitable for a future FastAPI service.
- Use existing Tailwind tokens and installed chart/icon libraries; add focused tests for CSV validation and trust rules.
- Validate the primary navigation, CSV preview, downloads, responsive layout, and build status.
