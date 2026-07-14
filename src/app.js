// Training app only - do not deploy. Wires two deliberately vulnerable routes.
const express = require('express')
const searchRoute = require('./routes/search')
const usersRoute = require('./routes/users')

const app = express()
app.use(express.json())
app.use('/search', searchRoute)
app.use('/users', usersRoute)

const PORT = process.env.PORT || 3000
if (require.main === module) {
  app.listen(PORT, () => console.log('Training app listening on ' + PORT))
}

module.exports = app
