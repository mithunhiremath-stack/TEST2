const express = require('express')

const router = express.Router()

// VULNERABLE (training only): the user's query is reflected straight into the HTML
// response with no escaping. CodeQL flags this as reflected cross-site scripting
// (js/reflected-xss). The fix is to escape output or set the content type to text.
router.get('/', (req, res) => {
  const q = req.query.q || ''
  res.send('<h1>Search</h1><p>You searched for: ' + q + '</p>')
})

module.exports = router
