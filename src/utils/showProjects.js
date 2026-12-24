const EVENT = 'show-projects'

// Lets another section open the portfolio on one category
export const showProjects = (category) => window.dispatchEvent(new CustomEvent(EVENT, { detail: category }))

export const onShowProjects = (handler) => {
  const listener = (event) => handler(event.detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
