/** Un elemento del arreglo. El id permite animar su desplazamiento. */
export interface Elemento {
  id: number
  valor: number
}

/** Estado de Bubble Sort despues de una operacion (un "tic"). */
export interface CuadroBubble {
  elementos: Elemento[]
  /** Indices del par que se compara o intercambia en este tic. */
  a: number | null
  b: number | null
  accion: 'inicio' | 'comparar' | 'intercambiar'
  /** Las posiciones >= ordenadoDesde ya estan en su lugar definitivo. */
  ordenadoDesde: number
  pasada: number
  comparaciones: number
  intercambios: number
  /** Linea del codigo que se resalta (empieza en 1). */
  linea: number | null
  mensaje: string
}

export type FaseCounting = 'inicio' | 'rango' | 'contar' | 'acumular' | 'colocar'

/** Estado de Counting Sort despues de una operacion (un "tic"). */
export interface CuadroCounting {
  fase: FaseCounting
  entrada: Elemento[]
  minimo: number | null
  maximo: number | null
  /** Arreglo de conteo; null mientras aun no se conoce el rango. */
  conteo: number[] | null
  salida: (Elemento | null)[]
  indiceEntrada: number | null
  indiceConteo: number | null
  indiceSalida: number | null
  operaciones: { rango: number; contar: number; acumular: number; colocar: number }
  linea: number | null
  mensaje: string
}

export type TipoArreglo = 'aleatorio' | 'casi' | 'inverso' | 'ordenado'
