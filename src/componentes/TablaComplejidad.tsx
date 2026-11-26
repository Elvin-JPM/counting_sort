/** Cada celda: valor principal y, opcionalmente, una aclaracion corta debajo. */
type Celda = [valor: string, nota?: string]

const FILAS: [criterio: string, bubble: Celda, counting: Celda][] = [
  ['Mejor caso', ['O(n)', 'si ya está ordenado'], ['O(n + k)']],
  ['Caso promedio', ['O(n²)'], ['O(n + k)']],
  ['Peor caso', ['O(n²)', 'orden inverso'], ['O(n + k)']],
  ['Memoria extra', ['O(1)', 'ordena en el mismo arreglo'], ['O(n + k)', 'arreglo de conteo + salida']],
  ['Estable', ['Sí'], ['Sí', 'al colocar de derecha a izquierda']],
  ['¿Compara elementos?', ['Sí'], ['No', 'cuenta cuántas veces aparece cada valor']],
  ['Tipo de datos', ['Cualquier dato comparable'], ['Enteros en un rango pequeño']],
]

export function TablaComplejidad() {
  return (
    <section className="complejidad" aria-labelledby="titulo-complejidad">
      <h3 id="titulo-complejidad">Comparación lado a lado</h3>
      <div className="tabla-envoltura">
        <table className="tabla tabla--complejidad">
          <colgroup>
            <col className="tabla__col-criterio" />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Criterio</th>
              <th scope="col" className="tabla__cabeza--bubble">
                <span className="tabla__titulo">
                  <span className="leyenda__clave leyenda__clave--bubble" aria-hidden="true" />
                  Bubble Sort
                </span>
              </th>
              <th scope="col" className="tabla__cabeza--counting">
                <span className="tabla__titulo">
                  <span className="leyenda__clave leyenda__clave--counting" aria-hidden="true" />
                  Counting Sort
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {FILAS.map(([criterio, b, c]) => (
              <tr key={criterio}>
                <th scope="row">{criterio}</th>
                <CeldaValor celda={b} />
                <CeldaValor celda={c} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="nota">
        <p>
          <strong>En resumen:</strong> Counting Sort gana en tiempo; Bubble Sort gana en memoria y acepta cualquier
          tipo de dato.
        </p>
      </div>
      <p className="complejidad__nota">n es la cantidad de elementos y k la cantidad de valores posibles (máximo − mínimo + 1).</p>
    </section>
  )
}

function CeldaValor({ celda: [valor, nota] }: { celda: Celda }) {
  const esNotacion = valor.startsWith('O(')
  return (
    <td>
      <span className={esNotacion ? 'tabla__valor tabla__valor--o' : 'tabla__valor'}>{valor}</span>
      {nota && <span className="tabla__nota">{nota}</span>}
    </td>
  )
}
