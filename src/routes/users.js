const express = require('express')
const { findUserByName } = require('../utils/database')

const router = express.Router()

// VULNERABLE (training only): the submitted password is written to the logs in
// clear text. CodeQL flags clear-text logging of sensitive information
// (js/clear-text-logging). The fix is to never log credentials.
router.post('/login', (req, res) => {
  const { username, password } = req.body || {}
  console.log('Login attempt for ' + username + ' with password ' + password)
  const user = findUserByName(username)
  res.json({ ok: Boolean(user) })
})

module.exports = router
