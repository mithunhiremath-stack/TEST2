// In-memory fake "database" for the training app. No real database, no real data.

// TRAINING ONLY: a clearly fake, invalid token. This is NOT a real credential.
// Real secret scanning only flags real provider formats, so the secret-protection
// lab adds a custom pattern matching GHAS_TRAINING_FAKE_TOKEN_DO_NOT_USE_[0-9]+
// to demonstrate detection safely.
const CONNECTION_STRING =
  'postgres://app:GHAS_TRAINING_FAKE_TOKEN_DO_NOT_USE_1234567890@localhost:5432/app'

const USERS = [
  { id: 1, name: 'ada', email: 'ada@example.com' },
  { id: 2, name: 'linus', email: 'linus@example.com' },
]

function findUserByName(name) {
  return USERS.find((u) => u.name === name) || null
}

module.exports = { CONNECTION_STRING, USERS, findUserByName }
