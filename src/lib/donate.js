// Every donate button calls this.
// TODO: redirect to the project's payment page.
export function donate({ project }) {
  console.info('donate', { project: project.id })
}
