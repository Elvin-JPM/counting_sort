import type { CuadroCounting, Elemento, FaseCounting } from './tipos.ts'

/** Codigo que se muestra en el panel (mismo algoritmo que el proyecto Java). */
export const CODIGO_COUNTING = [
  '// 0) rango: buscar minimo y maximo',
  'for (int v : arr) { if (v < min) min = v; if (v > max) max = v; }',
  '// 1) contar cuantas veces aparece cada valor',
  'for (int v : arr) conteo[v - min]++;',
  '// 2) acumular: conteo[i] = cuantos son <= i',
  'for (int i = 1; i < k; i++) conteo[i] += conteo[i - 1];',
  '// 3) colocar, de derecha a izquierda (estable)',
  'for (int i = n - 1; i >= 0; i--)',
  '  salida[--conteo[arr[i] - min]] = arr[i];',
]

const LINEA: Record<FaseCounting, number | null> = {
  inicio: null,
  rango: 2,
  contar: 4,
  acumular: 6,
  colocar: 9,
}

/**
 * Genera todos los estados de Counting Sort (version estable).
 * cuadros[0] es el arreglo inicial y cada cuadro siguiente es el estado
 * despues de UNA operacion: revisar min/max, contar, acumular o colocar.
 */
export function pasosCounting(valores: number[]): CuadroCounting[] {
  const entrada: Elemento[] = valores.map((valor, id) => ({ id, valor }))
  const n = entrada.length
  const cuadros: CuadroCounting[] = []
  const ops = { rango: 0, contar: 0, acumular: 0, colocar: 0 }
  let minimo: number | null = null
  let maximo: number | null = null
  let conteo: number[] | null = null
  const salida: (Elemento | null)[] = new Array(n).fill(null)

  const agregar = (
    fase: FaseCounting,
    indices: { e?: number; c?: number; s?: number },
    mensaje: string,
  ) => {
    cuadros.push({
      fase,
      entrada,
      minimo,
      maximo,
      conteo: conteo ? conteo.slice() : null,
      salida: salida.slice(),
      indiceEntrada: indices.e ?? null,
      indiceConteo: indices.c ?? null,
      indiceSalida: indices.s ?? null,
      operaciones: { ...ops },
      linea: LINEA[fase],
      mensaje,
    })
  }

  agregar('inicio', {}, 'Counting Sort no compara elementos entre sí: primero busca el rango de valores.')
  if (n === 0) return cuadros

  // Fase 0: rango
  for (let i = 0; i < n; i++) {
    const v = entrada[i].valor
    minimo = minimo === null ? v : Math.min(minimo, v)
    maximo = maximo === null ? v : Math.max(maximo, v)
    ops.rango++
    if (i === n - 1) {
      conteo = new Array(maximo - minimo + 1).fill(0)
      agregar(
        'rango',
        { e: i },
        `Reviso ${v}: mínimo = ${minimo}, máximo = ${maximo}. Se crean k = ${conteo.length} casillas de conteo.`,
      )
    } else {
      agregar('rango', { e: i }, `Reviso ${v}: mínimo = ${minimo}, máximo = ${maximo}.`)
    }
  }

  const min = minimo as number
  const cont = conteo as unknown as number[]
  const k = cont.length

  // Fase 1: contar
  for (let i = 0; i < n; i++) {
    const v = entrada[i].valor
    cont[v - min]++
    ops.contar++
    agregar('contar', { e: i, c: v - min }, `Leo ${v}: la casilla ${v} sube a ${cont[v - min]}.`)
  }

  // Fase 2: acumular
  for (let c = 1; c < k; c++) {
    const antes = cont[c]
    cont[c] += cont[c - 1]
    ops.acumular++
    agregar(
      'acumular',
      { c },
      `Casilla ${c + min}: ${antes} + ${cont[c - 1]} = ${cont[c]}. Hay ${cont[c]} elemento${cont[c] === 1 ? '' : 's'} ≤ ${c + min}.`,
    )
  }

  // Fase 3: colocar de derecha a izquierda
  for (let i = n - 1; i >= 0; i--) {
    const e = entrada[i]
    cont[e.valor - min]--
    const pos = cont[e.valor - min]
    salida[pos] = e
    ops.colocar++
    agregar(
      'colocar',
      { e: i, c: e.valor - min, s: pos },
      `Tomo el ${e.valor} de la posición ${i}: su casilla baja a ${pos}, así que va a la posición ${pos} de la salida.`,
    )
  }

  cuadros[cuadros.length - 1].mensaje += ' Arreglo ordenado.'
  return cuadros
}

/** Solo cuenta operaciones: n (rango) + n (contar) + (k - 1) (acumular) + n (colocar). */
export function operacionesCounting(valores: number[]): number {
  const n = valores.length
  if (n === 0) return 0
  let min = valores[0]
  let max = valores[0]
  for (const v of valores) {
    if (v < min) min = v
    if (v > max) max = v
  }
  const k = max - min + 1
  return 3 * n + (k - 1)
}
