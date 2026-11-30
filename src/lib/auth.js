// TODO: connect these to the accounts API.
// For now they wait a moment and log, so the forms can be tried.

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function login({ email, remember }) {
  await wait(700)
  console.info('login', { email, remember })
}

export async function register({ name, email }) {
  await wait(700)
  console.info('register', { name, email })
}
