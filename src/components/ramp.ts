/** The value at `at` on a line drawn through the points, flat outside them. */
export function ramp(at: number, from: number[], to: number[]): number {
  if (at <= from[0]) return to[0]
  const i = from.findIndex((edge) => at <= edge)
  if (i < 0) return to[to.length - 1]
  const share = (at - from[i - 1]) / (from[i] - from[i - 1])
  // Rounded, so the server and the browser print the same digits
  return Math.round((to[i - 1] + (to[i] - to[i - 1]) * share) * 1000) / 1000
}

/** The same for colours, written as #RRGGBB. */
export const mix = (at: number, from: number[], colors: string[]): string =>
  `rgb(${[1, 3, 5].map((c) => Math.round(ramp(at, from, colors.map((color) => parseInt(color.slice(c, c + 2), 16))))).join(' ')})`
