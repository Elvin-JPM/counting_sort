import type { TipoArreglo } from './tipos.ts'

/** Generador pseudoaleatorio con semilla (mulberry32): mismos datos en cada carga. */
export function crearAleatorio(semilla: number): () => number {
  let s = semilla >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Entero aleatorio en [0, maximo]. */
function entero(rnd: () => number, maximo: number): number {
  return Math.floor(rnd() * (maximo + 1))
}

/** Arreglo de n valores entre 0 y maximo, con la forma pedida. */
export function generarArreglo(n: number, maximo: number, tipo: TipoArreglo, rnd: () => number): number[] {
  const arr = Array.from({ length: n }, () => entero(rnd, maximo))
  if (tipo === 'aleatorio') return arr

  arr.sort((a, b) => a - b)
  if (tipo === 'ordenado') return arr
  if (tipo === 'inverso') return arr.reverse()

  // casi ordenado: dos intercambios entre vecinos
  for (let t = 0; t < 2 && n > 1; t++) {
    const i = Math.floor(rnd() * (n - 1))
    const tmp = arr[i]
    arr[i] = arr[i + 1]
    arr[i + 1] = tmp
  }
  return arr
}
