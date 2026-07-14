# Threat model (training)

A lightweight threat model for this deliberately vulnerable app. Fill in the gaps
as you work the labs.

## Assets

- User accounts and the (fake) user data in the in-memory store.
- The application's good name (defacement via XSS).
- Any real credential that might leak (here, only a fake training token exists).

## Entry points

- `GET /search?q=` - reflects input into HTML.
- `POST /users/login` - accepts a username and password.

## Weaknesses and the GHAS control that catches each

| Weakness | CWE (class) | GHAS control |
| --- | --- | --- |
| Reflected XSS in `/search` | CWE-79 | Code scanning (CodeQL) |
| Clear-text logging of a password | CWE-312/532 | Code scanning (CodeQL) |
| Outdated `lodash` dependency | CWE-1104 | Dependabot alerts + dependency review |
| Fake hardcoded token | CWE-798 | Secret scanning (custom pattern) |
| Over-broad workflow `permissions` | CWE-269 | Manual review / hardening |

## Out of scope

Exploitation. This repository teaches detection and remediation, not attacks.
