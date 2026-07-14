# Alert triage log (training)

Record each alert you find and how you handled it. One row per alert.

| Date | Type | Summary | Severity | Exploitable? | Priority | Action | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | code scanning | Reflected XSS in /search | | | | | open |
| | code scanning | Clear-text logging of password | | | | | open |
| | Dependabot | Outdated lodash | | | | | open |
| | secret scanning | Fake training token (custom pattern) | | | | | open |

Triage prompts: is the finding real, is the vulnerable code reachable, what is the
business impact, and what is the smallest safe fix?
