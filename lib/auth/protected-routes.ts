export const projects = ["merrill", "pos", "unified"] as const
export type ProjectSlug = (typeof projects)[number]
export type ProtectedProjectPath = `/${ProjectSlug}`

const paths = projects.map(slug => `/${slug}` as const)

export function nextProject(slug: ProjectSlug) {
  return projects[(projects.indexOf(slug) + 1) % projects.length]
}

export function toProtectedPath(value: unknown): ProtectedProjectPath {
  return paths.find((path) => path === value) ?? paths[0]
}

/** Returns the protected project path a URL pathname points at, tolerating a trailing slash. */
export function findProtectedPath(pathname: string): ProtectedProjectPath | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
  return paths.find((path) => path === normalized) ?? null
}
