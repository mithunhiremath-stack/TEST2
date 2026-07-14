# GHAS Vulnerable App Lab

> ## ⚠️ Deliberately vulnerable - for training only
> This repository contains **intentional, illustrative security weaknesses** used
> to teach GitHub Advanced Security. **Do not deploy it, do not run it on a public
> network, and do not copy its patterns into real code.** All secrets here are
> **fake and invalid** training data.

The integration lab for the **GitHub Advanced Security (GH-500)** course by
[Certy](https://github.com/CertyPro). You play the security engineer for a small
company: turn on GHAS, find the risks, triage them, fix them, and explain the
impact.

## What is wrong with this app (on purpose)

| Weakness | How GHAS finds it | Domain |
| --- | --- | --- |
| Reflected user input in an HTML response (XSS pattern) | Code scanning / CodeQL | 2.0 |
| Sensitive data written to logs in clear text | Code scanning / CodeQL | 2.0 |
| An outdated dependency with a known advisory | Dependabot alerts | 3.0 |
| A clearly-fake hardcoded token | Secret scanning (with a custom pattern) | 1.0 |
| A workflow with over-broad `permissions` | Manual review / hardening | 4.0 |
| No `SECURITY.md` yet | Repository hygiene | 4.0 |

## How to use this lab

1. Click **Use this template**, make your copy **public** (GHAS features are free
   on public repos), and clone it.
2. Work through [`labs/`](labs/) in order:
   - Enable secret scanning and push protection, and add a **custom pattern** that
     matches the fake training token (real secret scanning only flags real provider
     formats, so the custom pattern is how you safely demonstrate it).
   - Enable Dependabot alerts and security updates; review the outdated dependency.
   - Let the CodeQL workflow run, then triage the code scanning alerts in the
     **Security** tab.
   - Tighten the workflow `permissions` and add a `SECURITY.md`.
3. Record your work in [`docs/`](docs/): the threat model, the alert-triage log, and
   remediation notes. Fixes are in [`solutions/`](solutions/).

## What ships here

- A tiny Node/Express app under `src/` with the weaknesses above.
- `.github/workflows/` - `codeql.yml`, `dependency-review.yml`, `security-checks.yml`.
- `.github/dependabot.yml`, a security-remediation issue template, and a PR template.
- `docs/` - threat model, remediation notes, alert-triage log.

## Links

- Free GH-500 course and mock exam: https://certy.pro
- Course content and cheat sheets: https://github.com/CertyPro/certy-ghas-course-content
- Focused labs: secret protection, CodeQL, supply chain, admin (see the course content repo).

## Licence

[MIT](LICENSE). Training material; reuse with care and keep the warnings.
