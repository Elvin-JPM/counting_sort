import type { CSSProperties } from 'react'
import { CODIGO_BUBBLE } from '../algoritmos/bubble.ts'
import type { CuadroBubble } from '../algoritmos/tipos.ts'
import { Codigo } from './Codigo.tsx'
import { formatoEntero } from './formato.ts'

interface Props {
  cuadro: CuadroBubble
  totalOperaciones: number
  terminado: boolean
  valorMaximo: number
  reproduciendo: boolean
}

export function PanelBubble({ cuadro, totalOperaciones, terminado, valorMaximo, reproduciendo }: Props) {
  const n = cuadro.elementos.length
  const posicion = new Map<number, number>()
  cuadro.elementos.forEach((e, i) => posicion.set(e.id, i))
  // Se dibujan en orden de id para que cada barra conserve su nodo y se deslice al intercambiar
  const porId = cuadro.elementos.slice().sort((x, y) => x.id - y.id)
  const operaciones = cuadro.comparaciones + cuadro.intercambios

  return (
    <section className="panel panel--bubble" aria-labelledby="titulo-bubble">
      <header className="panel__cabecera">
        <h3 id="titulo-bubble">Bubble Sort</h3>
        <span className="panel__orden">O(n²)</span>
        <span className={terminado ? 'panel__estado panel__estado--fin' : 'panel__estado'}>
          {terminado ? 'Terminó' : cuadro.pasada > 0 ? `Pasada ${cuadro.pasada}` : 'Listo para empezar'}
        </span>
      </header>

      <ul className="simbologia" aria-label="Colores de las barras">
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

      <div className="lienzo lienzo--bubble" style={{ '--n': n } as CSSProperties}>
        <div className="fila-barras fila-barras--alta">
          {porId.map((e) => {
            const i = posicion.get(e.id) ?? 0
            const activo = i === cuadro.a || i === cuadro.b
            const fijo = i >= cuadro.ordenadoDesde
            let clase = 'columna'
            if (fijo) clase += ' columna--fija'
            if (activo) clase += cuadro.accion === 'intercambiar' ? ' columna--intercambio' : ' columna--activa'
            return (
              <div key={e.id} className={clase} style={{ '--i': i } as CSSProperties}>
                <div className="columna__pista">
                  <div className="columna__barra" style={{ '--h': e.valor / valorMaximo } as CSSProperties} />
                </div>
                <span className="columna__valor">{e.valor}</span>
              </div>
            )
          })}
          {cuadro.a !== null && (
            <div className="puntero" style={{ '--i': cuadro.a } as CSSProperties} aria-hidden="true">
              <span>j</span>
              <span>j+1</span>
            </div>
          )}
        </div>
      </div>

      <p className="mensaje" aria-live={reproduciendo ? 'off' : 'polite'}>
        {cuadro.mensaje}
      </p>

      <dl className="contadores">
        <div>
          <dt>Comparaciones</dt>
          <dd>{formatoEntero(cuadro.comparaciones)}</dd>
        </div>
        <div>
          <dt>Intercambios</dt>
          <dd>{formatoEntero(cuadro.intercambios)}</dd>
        </div>
        <div className="contadores__total">
          <dt>Operaciones</dt>
          <dd>
            {formatoEntero(operaciones)}
            <small> de {formatoEntero(totalOperaciones)}</small>
          </dd>
        </div>
      </dl>

      <Codigo lineas={CODIGO_BUBBLE} activa={cuadro.linea} etiqueta="Código de Bubble Sort en Java" />
    </section>
  )
}
