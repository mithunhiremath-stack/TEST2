# Solutions

Try the labs first. These are the reference fixes.

## Reflected XSS (`src/routes/search.js`)
```js
router.get('/', (req, res) => {
  const q = req.query.q || ''
  res.type('text').send('You searched for: ' + q) // plain text, not HTML
})
```
Or escape the value before placing it in HTML.

## Clear-text logging (`src/routes/users.js`)
```js
router.post('/login', (req, res) => {
  const { username } = req.body || {}
  console.log('Login attempt for ' + username) // never log the password
  const user = findUserByName(username)
  res.json({ ok: Boolean(user) })
})
```

## Outdated lodash (`package.json`)
Bump to the latest patched release (merge the Dependabot PR), then `npm install`.

## Fake token (`src/utils/database.js`)
Remove the literal; read from `process.env`. In a real incident: revoke, rotate,
remove from history, then enable push protection.

## Workflow permissions (`.github/workflows/security-checks.yml`)
```yaml
permissions:
  contents: read
```

## SECURITY.md
Add a short policy describing private reporting (an email or the Security tab's
"Report a vulnerability").
