# OpsLens AI – Smart SQL Incident Diagnosis and Troubleshooting Assistant
Category: #workplace-efficiency. Helps DBAs, developers and support engineers triage MySQL, PostgreSQL and SQL Server errors.

"AI" is part of the product name only: diagnosis is deterministic and rule-based. No LLM, backend or paid API. Suggestions are not confirmed root causes.

## Features
Dashboard, error analyzer, troubleshooting guide, query explainer, searchable incident history, PDF reports.

## Run locally (Node.js 20 or newer)
    npm ci
    npm run dev       # http://localhost:5173
    npm test
    npm run build
    npm run preview

## Deploy with AWS Amplify Hosting
1. Push this folder to a Git repository (keep package-lock.json).
2. In the AWS Amplify console choose **Create new app**, connect the repository and branch.
3. Amplify reads `amplify.yml` (tests, builds, publishes `dist`). No environment variables or credentials are needed.
4. Choose **Save and deploy**.

Without Git: run `npm run build`, zip the *contents* of `dist`, and use Amplify's manual deploy.

Navigation uses URL hashes, so no rewrite rules are required.

## Architecture
Static React single-page app built by Vite, styled with Tailwind CSS, hosted on Amplify.

    Browser: pages -> lib/rules.js, lib/explain.js -> lib/storage.js (localStorage)
                                                  -> lib/report.js (jsPDF, downloaded locally)

- `src/pages`: one component per screen
- `src/components`: shared UI and the diagnosis result
- `src/lib`: rules, explainer, samples, storage, PDF
- `tests`: diagnostic logic tests

## Limitations
- Recognises 15 common problem types; other messages are reported as unmatched.
- The explainer uses pattern checks, not a SQL parser.
- History is per browser and unencrypted. Do not paste secrets or personal data.
- PDF text uses built-in fonts, so non-Latin characters may not render.

## Extending
Add a row to `R` in `src/lib/rules.js` and a test in `tests/`.
