import type { CuadroBubble, Elemento } from './tipos.ts'

/** Codigo que se muestra en el panel (mismo algoritmo que el proyecto Java). */
export const CODIGO_BUBBLE = [
  'for (int i = 0; i < n - 1; i++) {',
  '  boolean huboIntercambio = false;',
  '  for (int j = 0; j < n - 1 - i; j++) {',
  '    if (arr[j] > arr[j + 1]) {        // comparar',
  '      intercambiar(arr, j, j + 1);    // intercambiar',
  '      huboIntercambio = true;',
  '    }',
  '  }',
  '  if (!huboIntercambio) break;       // ya esta ordenado',
  '}',
]

const LINEA_COMPARAR = 4
const LINEA_INTERCAMBIAR = 5
const LINEA_SALIR = 9

/**
 * Genera todos los estados de Bubble Sort (version con bandera).
 * cuadros[0] es el arreglo inicial y cada cuadro siguiente es el estado
 * despues de UNA operacion: una comparacion o un intercambio.
 */
export function pasosBubble(valores: number[]): CuadroBubble[] {
  const elementos: Elemento[] = valores.map((valor, id) => ({ id, valor }))
  const n = elementos.length
  const cuadros: CuadroBubble[] = []
  let comparaciones = 0
  let intercambios = 0
  let ordenadoDesde = n

  const agregar = (c: Omit<CuadroBubble, 'elementos' | 'comparaciones' | 'intercambios' | 'ordenadoDesde'>) => {
    cuadros.push({ ...c, elementos: elementos.slice(), comparaciones, intercambios, ordenadoDesde })
  }

  agregar({
    a: null,
    b: null,
    accion: 'inicio',
    pasada: 0,
    linea: null,
    mensaje: 'Bubble Sort recorre el arreglo comparando cada par de vecinos, de izquierda a derecha.',
  })

  if (n <= 1) {
    cuadros[0].ordenadoDesde = 0
    return cuadros
  }

  for (let i = 0; i < n - 1; i++) {
    let huboIntercambio = false
    for (let j = 0; j < n - 1 - i; j++) {
      comparaciones++
      const x = elementos[j].valor
      const y = elementos[j + 1].valor
      const desorden = x > y
      agregar({
        a: j,
        b: j + 1,
        accion: 'comparar',
        pasada: i + 1,
        linea: LINEA_COMPARAR,
        mensaje: desorden
          ? `Comparo ${x} y ${y}: ${x} > ${y}, están en desorden.`
          : `Comparo ${x} y ${y}: ya están en orden, no se mueven.`,
      })
      if (desorden) {
        const temp = elementos[j]
        elementos[j] = elementos[j + 1]
        elementos[j + 1] = temp
        intercambios++
        huboIntercambio = true
        agregar({
          a: j,
          b: j + 1,
          accion: 'intercambiar',
          pasada: i + 1,
          linea: LINEA_INTERCAMBIAR,
          mensaje: `Intercambio: el ${x} avanza a la derecha y el ${y} retrocede.`,
        })
      }
    }

    // Fin de la pasada: el ultimo elemento revisado queda fijo
    const ultimo = cuadros[cuadros.length - 1]
    ordenadoDesde = n - 1 - i
    if (!huboIntercambio) {
      ordenadoDesde = 0
      ultimo.ordenadoDesde = 0
      ultimo.linea = LINEA_SALIR
      ultimo.mensaje += ` Pasada ${i + 1} sin intercambios: el arreglo ya está ordenado.`
      return cuadros
    }
    ultimo.ordenadoDesde = ordenadoDesde
    ultimo.mensaje += ` Fin de la pasada ${i + 1}: el ${elementos[n - 1 - i].valor} queda fijo.`
  }

  const ultimo = cuadros[cuadros.length - 1]
  ultimo.ordenadoDesde = 0
  ultimo.mensaje += ' Arreglo ordenado.'
  return cuadros
}

/** Solo cuenta operaciones (comparaciones + intercambios), sin guardar estados. */
export function operacionesBubble(valores: number[]): number {
  const arr = valores.slice()
  const n = arr.length
  let ops = 0
  for (let i = 0; i < n - 1; i++) {
    let huboIntercambio = false
    for (let j = 0; j < n - 1 - i; j++) {
      ops++
      if (arr[j] > arr[j + 1]) {
        const t = arr[j]
        arr[j] = arr[j + 1]
        arr[j + 1] = t
        ops++
        huboIntercambio = true
      }
    }
    if (!huboIntercambio) break
  }
  return ops
}
