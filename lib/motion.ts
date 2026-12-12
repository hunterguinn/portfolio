// Production CSS may shorten durations from milliseconds to seconds.
export function milliseconds(tokens: CSSStyleDeclaration, property: string) {
  const value = tokens.getPropertyValue(property).trim()
  return Number.parseFloat(value) * (value.endsWith("ms") ? 1 : 1000)
}
