# Remediation notes (training)

How each weakness is fixed. Try the fix yourself first; full solutions are in
[`../solutions/`](../solutions/).

- **Reflected XSS (`/search`)** - do not concatenate user input into HTML. Return
  plain text (`res.type('text').send(...)`) or escape the value before rendering.
- **Clear-text logging** - never log passwords or tokens. Remove the value from the
  log line; log the username only.
- **Outdated `lodash`** - merge the Dependabot pull request, or bump to the latest
  patched version, then confirm the alert closes.
- **Fake hardcoded token** - move secrets to encrypted Actions secrets or a secret
  manager; never commit them. Add push protection so it cannot happen again.
- **Over-broad workflow `permissions`** - replace `permissions: write-all` with the
  least privilege the job needs (`contents: read`).
- **No `SECURITY.md`** - add one so people can report issues privately.
