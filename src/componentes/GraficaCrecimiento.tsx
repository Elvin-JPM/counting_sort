import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { crearAleatorio } from '../algoritmos/arreglos.ts'
import { operacionesBubble } from '../algoritmos/bubble.ts'
import { operacionesCounting } from '../algoritmos/counting.ts'
import { formatoCompacto, formatoDecimal, formatoEntero } from './formato.ts'

const MUESTRAS_N = [5, 10, 20, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250, 300, 400, 500, 600, 700, 800, 900, 1000]
const RANGOS = [10, 100, 1_000, 10_000]
const ALTO = 340

interface Punto {
  n: number
  bubble: number
  counting: number
}

/** Cuenta las operaciones reales de ambos algoritmos para cada tamano de muestra. */
function calcularSerie(k: number): Punto[] {
  return MUESTRAS_N.map((n) => {
    const rnd = crearAleatorio(1_000 + n)
    const valores = Array.from({ length: n }, () => Math.floor(rnd() * k))
    if (n >= 2) {
      valores[0] = 0 // se fuerza que el rango sea exactamente 0..k-1
      valores[1] = k - 1
    }
    return { n, bubble: operacionesBubble(valores), counting: operacionesCounting(valores) }
  })
}

/** n aproximado donde Counting Sort empieza a hacer menos operaciones que Bubble Sort. */
function calcularCruce(serie: Punto[]): number | null {
  for (let i = 1; i < serie.length; i++) {
    const d0 = serie[i - 1].bubble - serie[i - 1].counting
    const d1 = serie[i].bubble - serie[i].counting
    if (d0 <= 0 && d1 > 0) {
      const t = (0 - d0) / (d1 - d0)
      return Math.round(serie[i - 1].n + t * (serie[i].n - serie[i - 1].n))
    }
  }
  return null
}

function marcasLineales(maximo: number): number[] {
  const bruto = maximo / 5
  const magnitud = 10 ** Math.floor(Math.log10(bruto))
  const norm = bruto / magnitud
  const paso = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * magnitud
  const tope = Math.ceil(maximo / paso) * paso
  const marcas: number[] = []
  for (let v = 0; v <= tope + paso / 2; v += paso) marcas.push(v)
  return marcas
}

export function GraficaCrecimiento() {
  const [k, setK] = useState(1_000)
  const [escala, setEscala] = useState<'lineal' | 'log'>('lineal')
  const [verTabla, setVerTabla] = useState(false)
  const [activo, setActivo] = useState<number | null>(null)
  const [ancho, setAncho] = useState(900)
  const contenedor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = contenedor.current
    if (!el) return
    const obs = new ResizeObserver(([entrada]) => setAncho(Math.max(320, entrada.contentRect.width)))
    obs.observe(el)
    return () => obs.disconnect()
  }, [verTabla])

  const serie = useMemo(() => calcularSerie(k), [k])
  const cruce = useMemo(() => calcularCruce(serie), [serie])

  const angosto = ancho < 600
  const m = { arriba: 24, derecha: angosto ? 96 : 150, abajo: 52, izquierda: angosto ? 56 : 72 }
  const anchoPlot = ancho - m.izquierda - m.derecha
  const altoPlot = ALTO - m.arriba - m.abajo

  const maxN = MUESTRAS_N[MUESTRAS_N.length - 1]
  const maxV = Math.max(...serie.map((p) => Math.max(p.bubble, p.counting)))
  const minV = Math.max(1, Math.min(...serie.map((p) => Math.min(p.bubble, p.counting))))

  const x = (n: number) => m.izquierda + (n / maxN) * anchoPlot

  let marcasY: number[]
  let y: (v: number) => number
  if (escala === 'lineal') {
    marcasY = marcasLineales(maxV)
    const tope = marcasY[marcasY.length - 1]
    y = (v) => m.arriba + altoPlot - (v / tope) * altoPlot
  } else {
    const e0 = Math.floor(Math.log10(minV))
    const e1 = Math.ceil(Math.log10(maxV))
    marcasY = []
    for (let e = e0; e <= e1; e++) marcasY.push(10 ** e)
    y = (v) => m.arriba + altoPlot - ((Math.log10(Math.max(v, 1)) - e0) / (e1 - e0)) * altoPlot
  }

  const camino = (clave: 'bubble' | 'counting') =>
    serie.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.n).toFixed(1)},${y(p[clave]).toFixed(1)}`).join(' ')

  // Etiquetas de dos lineas (nombre y valor) al final de cada serie.
  // Se mantienen dentro del area de la grafica y separadas entre si.
  const ultimo = serie[serie.length - 1]
  const ALTO_ETIQUETA = 34
  const acotar = (v: number) => Math.min(Math.max(v, m.arriba), m.arriba + altoPlot - ALTO_ETIQUETA)
  let yEtiquetaB = acotar(y(ultimo.bubble) - ALTO_ETIQUETA / 2)
  let yEtiquetaC = acotar(y(ultimo.counting) - ALTO_ETIQUETA / 2)
  if (Math.abs(yEtiquetaB - yEtiquetaC) < ALTO_ETIQUETA) {
    if (yEtiquetaB <= yEtiquetaC) yEtiquetaB = yEtiquetaC - ALTO_ETIQUETA
    else yEtiquetaC = yEtiquetaB - ALTO_ETIQUETA
  }

  const moverPuntero = (e: PointerEvent<SVGRectElement>) => {
    const caja = e.currentTarget.getBoundingClientRect()
    const nPuntero = ((e.clientX - caja.left) / caja.width) * maxN
    let mejor = 0
    serie.forEach((p, i) => {
      if (Math.abs(p.n - nPuntero) < Math.abs(serie[mejor].n - nPuntero)) mejor = i
    })
    setActivo(mejor)
  }

  const teclado = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      e.stopPropagation()
      const delta = e.key === 'ArrowRight' ? 1 : -1
      setActivo((a) => Math.min(serie.length - 1, Math.max(0, (a ?? (delta > 0 ? -1 : serie.length)) + delta)))
    } else if (e.key === 'Escape') {
      setActivo(null)
    }
  }

  const puntoActivo = activo !== null ? serie[activo] : null
  const tooltipIzquierda = puntoActivo ? x(puntoActivo.n) : 0
  const tooltipAlLado = tooltipIzquierda > ancho - 240 ? 'izquierda' : 'derecha'

  return (
    <section className="grafica" aria-labelledby="titulo-grafica">
      <div className="grafica__cabecera">
        <div>
          <h3 id="titulo-grafica">¿Cómo crece el trabajo?</h3>
          <p className="grafica__subtitulo">
            Operaciones contadas al ordenar arreglos aleatorios de n elementos con valores entre 0 y k − 1.
          </p>
        </div>
        <div className="grafica__opciones">
          <div className="segmentado" role="group" aria-label="Rango de valores k">
            {RANGOS.map((r) => (
              <button
                key={r}
                type="button"
                className={r === k ? 'segmentado__opcion segmentado__opcion--activa' : 'segmentado__opcion'}
                aria-pressed={r === k}
                onClick={() => setK(r)}
              >
                k = {formatoEntero(r)}
              </button>
            ))}
          </div>
          <div className="segmentado" role="group" aria-label="Escala del eje vertical">
            {(['lineal', 'log'] as const).map((s) => (
              <button
                key={s}
                type="button"
                className={s === escala ? 'segmentado__opcion segmentado__opcion--activa' : 'segmentado__opcion'}
                aria-pressed={s === escala}
                onClick={() => setEscala(s)}
              >
                {s === 'lineal' ? 'Lineal' : 'Logarítmica'}
              </button>
            ))}
          </div>
          <button type="button" className="boton boton--chico" onClick={() => setVerTabla((v) => !v)}>
            {verTabla ? 'Ver gráfica' : 'Ver tabla'}
          </button>
        </div>
      </div>

      <ul className="leyenda" aria-label="Leyenda">
        <li>
          <span className="leyenda__clave leyenda__clave--bubble" aria-hidden="true" />
          Bubble Sort, O(n²)
        </li>
        <li>
          <span className="leyenda__clave leyenda__clave--counting" aria-hidden="true" />
          Counting Sort, O(n + k)
        </li>
      </ul>

      {verTabla ? (
        <div className="tabla-envoltura">
          <table className="tabla tabla--datos">
            <caption className="solo-lectores">Operaciones por tamaño de arreglo con k = {formatoEntero(k)}</caption>
            <colgroup>
              <col className="tabla__col-n" />
              <col className="tabla__col-ops" />
              <col className="tabla__col-ops" />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="num">n</th>
                <th scope="col" className="num">Bubble Sort</th>
                <th scope="col" className="num">Counting Sort</th>
                <th scope="col" className="tabla__ganador">Hace menos trabajo</th>
              </tr>
            </thead>
            <tbody>
              {serie.map((p) => (
                <tr key={p.n}>
                  <th scope="row" className="num">{formatoEntero(p.n)}</th>
                  <td className="num">{formatoEntero(p.bubble)}</td>
                  <td className="num">{formatoEntero(p.counting)}</td>
                  <td className="tabla__ganador">
                    {p.counting < p.bubble ? (
                      <span className="ganador ganador--counting">
                        Counting <small>{formatoDecimal(p.bubble / p.counting)}× menos</small>
                      </span>
                    ) : (
                      <span className="ganador ganador--bubble">
                        Bubble <small>{formatoDecimal(p.counting / Math.max(p.bubble, 1))}× menos</small>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grafica__lienzo" ref={contenedor}>
          <svg
            width={ancho}
            height={ALTO}
            role="img"
            aria-label={`Gráfica de operaciones contra n con k = ${k}. Usa las flechas para recorrer los puntos.`}
            tabIndex={0}
            onKeyDown={teclado}
            onBlur={() => setActivo(null)}
          >
            {/* Cuadricula y eje Y */}
            {marcasY.map((v) => (
              <g key={v}>
                <line className="eje__rejilla" x1={m.izquierda} x2={m.izquierda + anchoPlot} y1={y(v)} y2={y(v)} />
                <text className="eje__texto" x={m.izquierda - 10} y={y(v)} textAnchor="end" dominantBaseline="middle">
                  {v === 0 ? '0' : formatoCompacto(v)}
                </text>
              </g>
            ))}
            {/* Eje X */}
            <line
              className="eje__base"
              x1={m.izquierda}
              x2={m.izquierda + anchoPlot}
              y1={m.arriba + altoPlot}
              y2={m.arriba + altoPlot}
            />
            {[0, 200, 400, 600, 800, 1000].map((n) => (
              <text key={n} className="eje__texto" x={x(n)} y={m.arriba + altoPlot + 20} textAnchor="middle">
                {formatoEntero(n)}
              </text>
            ))}
            <text className="eje__titulo" x={m.izquierda + anchoPlot / 2} y={ALTO - 8} textAnchor="middle">
              Tamaño del arreglo (n)
            </text>
            {!angosto && (
              <text
                className="eje__titulo"
                transform={`translate(14 ${m.arriba + altoPlot / 2}) rotate(-90)`}
                textAnchor="middle"
              >
                Operaciones
              </text>
            )}

            {/* Punto de cruce */}
            {cruce !== null && (
              <g className="cruce">
                <line x1={x(cruce)} x2={x(cruce)} y1={m.arriba} y2={m.arriba + altoPlot} />
                <text x={x(cruce) + 6} y={m.arriba + 4} dominantBaseline="hanging">
                  Cruce ≈ n = {cruce}
                </text>
              </g>
            )}

            {/* Series */}
            <path className="serie serie--bubble" d={camino('bubble')} />
            <path className="serie serie--counting" d={camino('counting')} />
            <circle className="punto punto--bubble" cx={x(ultimo.n)} cy={y(ultimo.bubble)} r={4.5} />
            <circle className="punto punto--counting" cx={x(ultimo.n)} cy={y(ultimo.counting)} r={4.5} />

            {/* Etiquetas directas al final de cada linea */}
            <text className="etiqueta-final" x={x(ultimo.n) + 12} y={yEtiquetaB} dominantBaseline="hanging">
              <tspan className="etiqueta-final__nombre">Bubble</tspan>
              <tspan x={x(ultimo.n) + 12} dy="1.3em">
                {formatoCompacto(ultimo.bubble)}
              </tspan>
            </text>
            <text className="etiqueta-final" x={x(ultimo.n) + 12} y={yEtiquetaC} dominantBaseline="hanging">
              <tspan className="etiqueta-final__nombre">Counting</tspan>
              <tspan x={x(ultimo.n) + 12} dy="1.3em">
                {formatoCompacto(ultimo.counting)}
              </tspan>
            </text>

            {/* Capa de interaccion */}
            {puntoActivo && (
              <g aria-hidden="true">
                <line
                  className="mira"
                  x1={x(puntoActivo.n)}
                  x2={x(puntoActivo.n)}
                  y1={m.arriba}
                  y2={m.arriba + altoPlot}
                />
                <circle className="punto punto--bubble" cx={x(puntoActivo.n)} cy={y(puntoActivo.bubble)} r={5} />
                <circle className="punto punto--counting" cx={x(puntoActivo.n)} cy={y(puntoActivo.counting)} r={5} />
              </g>
            )}
            <rect
              x={m.izquierda}
              y={m.arriba}
              width={anchoPlot}
              height={altoPlot}
              fill="transparent"
              onPointerMove={moverPuntero}
              onPointerLeave={() => setActivo(null)}
            />
          </svg>

          {puntoActivo && (
            <div
              className={`tooltip tooltip--${tooltipAlLado}`}
              style={{ left: tooltipIzquierda, top: m.arriba + 8 }}
              role="status"
            >
              <strong>n = {formatoEntero(puntoActivo.n)}</strong>
              <span>
                <i className="leyenda__clave leyenda__clave--bubble" /> Bubble: {formatoEntero(puntoActivo.bubble)}
              </span>
              <span>
                <i className="leyenda__clave leyenda__clave--counting" /> Counting: {formatoEntero(puntoActivo.counting)}
              </span>
              <em>
                {puntoActivo.counting < puntoActivo.bubble
                  ? `Counting hace ${formatoDecimal(puntoActivo.bubble / puntoActivo.counting)}× menos operaciones`
                  : `Bubble hace ${formatoDecimal(puntoActivo.counting / Math.max(puntoActivo.bubble, 1))}× menos operaciones`}
              </em>
            </div>
          )}
        </div>
      )}

      <p className="grafica__nota">
        {cruce !== null ? (
          <>
            Con k = {formatoEntero(k)}, Bubble Sort solo hace menos operaciones cuando n es menor que ≈ {cruce}. Desde
            ahí, Counting Sort gana y la distancia crece como n² frente a n + k.
          </>
        ) : (
          <>Con k = {formatoEntero(k)}, Counting Sort hace menos operaciones en todos los tamaños de la gráfica.</>
        )}
        {!(k === 10_000 && escala === 'log') && (
          <> Prueba k = {formatoEntero(10_000)} en escala logarítmica para ver el costo de un rango grande.</>
        )}
      </p>
    </section>
  )
}
