// Fixed demo account. This only simulates a server call; there is no real auth.
const DEMO_USER = 'student@example.com'
const DEMO_PASSWORD = 'demo123456'

export function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === DEMO_USER && password === DEMO_PASSWORD) {
        resolve({ username })
      } else {
        reject(new Error('Invalid credentials'))
      }
    }, 500)
  })
}
