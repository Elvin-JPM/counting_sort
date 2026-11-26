import type { CSSProperties, ReactNode } from 'react'
import { Codigo } from './Codigo.tsx'

/* =========================================================
   Explicacion previa a la simulacion (diapositivas 2 a 5).
   Usa los mismos colores de estado que la animacion:
   violeta = comparando, rojo = intercambio, verde = en su lugar.
   ========================================================= */

type EstadoCaja = 'pendiente' | 'compara' | 'intercambio' | 'fija' | 'entrada' | 'conteo'

interface Fila {
  valores: number[]
  estados: Partial<Record<number, EstadoCaja>>
  texto: string
  final?: boolean
}

const PASADA_1: Fila[] = [
  { valores: [5, 1, 4, 2, 8], estados: { 0: 'intercambio', 1: 'intercambio' }, texto: '5 > 1: se intercambian' },
  { valores: [1, 5, 4, 2, 8], estados: { 1: 'intercambio', 2: 'intercambio' }, texto: '5 > 4: se intercambian' },
  { valores: [1, 4, 5, 2, 8], estados: { 2: 'intercambio', 3: 'intercambio' }, texto: '5 > 2: se intercambian' },
  { valores: [1, 4, 2, 5, 8], estados: { 3: 'compara', 4: 'compara' }, texto: '5 < 8: no se mueven' },
  { valores: [1, 4, 2, 5, 8], estados: { 4: 'fija' }, texto: 'Fin de la pasada: el 8 quedó fijo', final: true },
]

const CODIGO_BUBBLE_JAVA = [
  'void bubbleSort(int[] arr) {',
  '  int n = arr.length;',
  '  for (int i = 0; i < n - 1; i++) {',
  '    boolean huboIntercambio = false;',
  '    for (int j = 0; j < n - 1 - i; j++) {',
  '      if (arr[j] > arr[j + 1]) {',
  '        int temp = arr[j];',
  '        arr[j] = arr[j + 1];',
  '        arr[j + 1] = temp;',
  '        huboIntercambio = true;',
  '      }',
  '    }',
  '    if (!huboIntercambio) break; // listo',
  '  }',
  '}',
]

const CODIGO_COUNTING_JAVA = [
  'void countingSort(int[] arr, int k) {',
  '  int n = arr.length;',
  '  int[] conteo = new int[k];',
  '  // 1. contar',
  '  for (int v : arr) conteo[v]++;',
  '  // 2. acumular',
  '  for (int i = 1; i < k; i++)',
  '    conteo[i] += conteo[i - 1];',
  '  // 3. colocar, de derecha a izquierda',
  '  int[] salida = new int[n];',
  '  for (int i = n - 1; i >= 0; i--)',
  '    salida[--conteo[arr[i]]] = arr[i];',
  '  System.arraycopy(salida, 0, arr, 0, n);',
  '}',
]

const ENTRADA = [2, 5, 3, 0, 2, 3, 0, 3]
const CONTEO = [2, 0, 2, 3, 0, 1]
const ACUMULADO = [2, 2, 4, 7, 7, 8]
const SALIDA = [0, 0, 2, 2, 3, 3, 3, 5]

export function Explicacion() {
  return (
    <>
      <LeccionBubble />
      <CodigoBubble />
      <LeccionCounting />
      <CodigoCounting />
    </>
  )
}

/* ---------- Diapositiva 2 ---------- */
function LeccionBubble() {
  return (
    <section className="leccion leccion--bubble" id="bubble" aria-labelledby="titulo-leccion-bubble">
      <h3 id="titulo-leccion-bubble">Bubble Sort: el mayor sube como una burbuja</h3>
      <div className="leccion__dos">
        <div className="leccion__texto">
          <ol className="pasos">
            <li>Recorre el arreglo comparando cada par de vecinos.</li>
            <li>Si están en desorden, los intercambia.</li>
            <li>Al terminar la pasada, el mayor quedó al final, en su lugar.</li>
            <li>Repite hasta que una pasada no haga ningún intercambio.</li>
          </ol>
          <div className="nota">
            <strong>Las pasadas siguientes</strong>
            <p>
              La pasada 2 deja fijo el 5. La pasada 3 ya no intercambia nada, así que el algoritmo se detiene con el
              arreglo ordenado.
            </p>
          </div>
        </div>

        <figure className="ejemplo" aria-labelledby="pie-pasada">
          <figcaption id="pie-pasada" className="ejemplo__titulo">
            Pasada 1 con [5, 1, 4, 2, 8]
          </figcaption>
          <div className="ejemplo__filas">
            {PASADA_1.map((f, i) => (
              <div key={i} className="ejemplo__fila">
                <Cajas valores={f.valores} estados={f.estados} base="pendiente" />
                <span className={f.final ? 'ejemplo__texto ejemplo__texto--final' : 'ejemplo__texto'}>{f.texto}</span>
              </div>
            ))}
          </div>
          <ul className="simbologia" aria-label="Colores">
            <li>
              <span className="simbologia__muestra simbologia__muestra--pendiente" aria-hidden="true" />
              Sin ordenar
            </li>
            <li>
              <span className="simbologia__muestra simbologia__muestra--activa" aria-hidden="true" />
              Comparando
            </li>
            <li>
              <span className="simbologia__muestra simbologia__muestra--intercambio" aria-hidden="true" />
              Intercambiando
            </li>
            <li>
              <span className="simbologia__muestra simbologia__muestra--fija" aria-hidden="true" />
              Ya en su lugar
            </li>
          </ul>
        </figure>
      </div>
    </section>
  )
}

/* ---------- Diapositiva 3 ---------- */
function CodigoBubble() {
  return (
    <section className="leccion leccion--bubble" aria-labelledby="titulo-codigo-bubble">
      <h3 id="titulo-codigo-bubble">Bubble Sort: código y complejidad</h3>
      <div className="leccion__dos">
        <Codigo lineas={CODIGO_BUBBLE_JAVA} activa={null} etiqueta="Bubble Sort en Java" />
        <div className="leccion__texto">
          <div className="datos">
            <Dato etiqueta="Mejor caso" valor="O(n)" nota="arreglo ya ordenado" />
            <Dato etiqueta="Caso promedio" valor="O(n²)" nota="datos aleatorios" />
            <Dato etiqueta="Peor caso" valor="O(n²)" nota="orden inverso" />
            <Dato etiqueta="Memoria extra" valor="O(1)" nota="ordena en el mismo arreglo" />
          </div>
          <p>
            <strong>¿Por qué n²?</strong> Dos ciclos anidados: hasta (n−1) + (n−2) + … + 1 = n(n−1)/2 comparaciones.
            Con 40,000 elementos son casi 800 millones.
          </p>
          <Etiquetas items={['Estable', 'In-place', 'Compara elementos']} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Diapositiva 4 ---------- */
function LeccionCounting() {
  return (
    <section className="leccion leccion--counting" id="counting" aria-labelledby="titulo-leccion-counting">
      <h3 id="titulo-leccion-counting">Counting Sort: contar en lugar de comparar</h3>

      <div className="conteo-ejemplo">
        <FilaConteo
          titulo="Entrada"
          detalle="n = 8, valores de 0 a 5"
          descripcion="Un arreglo de enteros con un rango conocido: k = 6 valores posibles."
        >
          <Cajas valores={ENTRADA} base="entrada" />
        </FilaConteo>

        <div className="conteo-ejemplo__fila conteo-ejemplo__fila--indices" aria-hidden="true">
          <span className="conteo-ejemplo__detalle">valor (índice)</span>
          <div className="cajas cajas--indices" style={{ '--cajas': CONTEO.length } as CSSProperties}>
            {CONTEO.map((_, i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
          <span />
        </div>

        <FilaConteo
          titulo="1. Contar"
          formula="conteo[v]++"
          descripcion="Cuántas veces aparece cada valor. Por ejemplo, el 3 aparece 3 veces."
        >
          <Cajas valores={CONTEO} base="conteo" />
        </FilaConteo>

        <FilaConteo
          titulo="2. Acumular"
          formula="conteo[i] += conteo[i-1]"
          descripcion="Cada casilla dice hasta qué posición llega su valor en la salida."
        >
          <Cajas valores={ACUMULADO} base="conteo" />
        </FilaConteo>

        <FilaConteo
          titulo="3. Colocar"
          formula="salida[--conteo[v]] = v"
          descripcion="Recorre la entrada de derecha a izquierda y pone cada valor en su lugar."
        >
          <Cajas valores={SALIDA} base="fija" />
        </FilaConteo>
      </div>

      <div className="nota">
        <p>
          <strong>Ni una sola comparación entre elementos.</strong> El precio: necesita enteros dentro de un rango k
          conocido y memoria para el conteo y la salida.
        </p>
      </div>
    </section>
  )
}

/* ---------- Diapositiva 5 ---------- */
function CodigoCounting() {
  return (
    <section className="leccion leccion--counting" aria-labelledby="titulo-codigo-counting">
      <h3 id="titulo-codigo-counting">Counting Sort: código y complejidad</h3>
      <div className="leccion__dos">
        <Codigo lineas={CODIGO_COUNTING_JAVA} activa={null} etiqueta="Counting Sort en Java" />
        <div className="leccion__texto">
          <div className="datos">
            <Dato etiqueta="Tiempo" valor="O(n + k)" nota="igual en todos los casos" />
            <Dato etiqueta="Memoria extra" valor="O(n + k)" nota="conteo + salida" />
            <Dato etiqueta="Comparaciones" valor="0" nota="solo cuenta y suma" />
            <Dato etiqueta="Requisito" valor="Enteros" nota="con rango k pequeño" />
          </div>
          <p>
            <strong>¿Por qué n + k?</strong> Recorre la entrada dos veces (contar y colocar) y el conteo una vez
            (acumular). No hay ciclos anidados.
          </p>
          <Etiquetas items={['Estable', 'No es in-place', 'No compara']} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Piezas ---------- */
function Cajas({
  valores,
  estados = {},
  base,
}: {
  valores: number[]
  estados?: Partial<Record<number, EstadoCaja>>
  base: EstadoCaja
}) {
  return (
    <div className="cajas" style={{ '--cajas': valores.length } as CSSProperties}>
      {valores.map((v, i) => (
        <span key={i} className={`caja caja--${estados[i] ?? base}`}>
          {v}
        </span>
      ))}
    </div>
  )
}

function FilaConteo({
  titulo,
  detalle,
  formula,
  descripcion,
  children,
}: {
  titulo: string
  detalle?: string
  formula?: string
  descripcion: string
  children: ReactNode
}) {
  return (
    <div className="conteo-ejemplo__fila">
      <div>
        <strong className="conteo-ejemplo__titulo">{titulo}</strong>
        {detalle && <span className="conteo-ejemplo__detalle">{detalle}</span>}
        {formula && <code className="conteo-ejemplo__formula">{formula}</code>}
      </div>
      {children}
      <p className="conteo-ejemplo__descripcion">{descripcion}</p>
    </div>
  )
}

function Dato({ etiqueta, valor, nota }: { etiqueta: string; valor: string; nota: string }) {
  return (
    <div className="dato">
      <span className="dato__etiqueta">{etiqueta}</span>
      <strong className="dato__valor">{valor}</strong>
      <span className="dato__nota">{nota}</span>
    </div>
  )
}

function Etiquetas({ items }: { items: string[] }) {
  return (
    <ul className="etiquetas">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}
