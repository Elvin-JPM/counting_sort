const entero = new Intl.NumberFormat('es-HN', { maximumFractionDigits: 0 })
const decimal = new Intl.NumberFormat('es-HN', { maximumFractionDigits: 1 })

export const formatoEntero = (v: number) => entero.format(v)
export const formatoDecimal = (v: number) => decimal.format(v)

/** 1 500 -> "1.5 mil", 2 300 000 -> "2.3 M". */
export const formatoCompacto = (v: number) => {
  const abs = Math.abs(v)
  if (abs >= 1_000_000) return `${decimal.format(v / 1_000_000)} M`
  if (abs >= 1_000) return `${decimal.format(v / 1_000)} mil`
  return entero.format(v)
}
