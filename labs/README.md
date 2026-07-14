# Labs

Work these in order in your own copy. They take you from a repo with no security
configured to one that detects and remediates every weakness.

## Lab 1 - Turn on the tools (domains 1.0, 3.0)
In Settings > Code security: enable secret scanning, push protection, Dependabot
alerts, and Dependabot security updates. (Free on public repos.)

## Lab 2 - Code scanning (domain 2.0)
The `codeql.yml` workflow runs on push. Open the Security tab > Code scanning and
triage the two alerts (reflected XSS, clear-text logging). Log them in
`docs/alert-triage-log.md`.

## Lab 3 - Fix the code scanning alerts (domain 2.0)
On a branch, fix `src/routes/search.js` and `src/routes/users.js` (see
`docs/remediation-notes.md`). Open a PR, watch code scanning run on the PR, and
confirm the alerts become Fixed when merged.

## Lab 4 - Dependency alerts (domain 3.0)
Review the Dependabot alert for the outdated `lodash`. Merge the Dependabot PR (or
bump it manually) and confirm the alert closes. Look at the dependency graph.

## Lab 5 - Secret scanning with a custom pattern (domain 1.0)
Real secret scanning only flags real provider formats, so the fake training token
is not detected by default. Add a custom pattern that matches
`GHAS_TRAINING_FAKE_TOKEN_DO_NOT_USE_[0-9]+`, then watch the alert appear for the
token in `src/utils/database.js`. Remediate it and document revoke/rotate/remove.

## Lab 6 - Harden the workflow and the repo (domain 4.0)
Replace `permissions: write-all` in `security-checks.yml` with `contents: read`.
Add a `SECURITY.md`. Optionally add a ruleset requiring code scanning to pass
before merge.

## Deliverables
A completed `docs/alert-triage-log.md`, your remediation PRs, and a short note on
the security posture before and after.
