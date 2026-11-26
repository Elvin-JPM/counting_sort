import type { CSSProperties } from 'react'
import { CODIGO_COUNTING } from '../algoritmos/counting.ts'
import type { CuadroCounting, FaseCounting } from '../algoritmos/tipos.ts'
import { Codigo } from './Codigo.tsx'
import { formatoEntero } from './formato.ts'

interface Props {
  cuadro: CuadroCounting
  totalOperaciones: number
  terminado: boolean
  valorMaximo: number
  reproduciendo: boolean
}

const FASES: { id: Exclude<FaseCounting, 'inicio'>; nombre: string }[] = [
  { id: 'rango', nombre: 'Rango' },
  { id: 'contar', nombre: 'Contar' },
  { id: 'acumular', nombre: 'Acumular' },
  { id: 'colocar', nombre: 'Colocar' },
]

export function PanelCounting({ cuadro, totalOperaciones, terminado, valorMaximo, reproduciendo }: Props) {
  const n = cuadro.entrada.length
  const { operaciones: ops } = cuadro
  const total = ops.rango + ops.contar + ops.acumular + ops.colocar
  const indiceFase = FASES.findIndex((f) => f.id === cuadro.fase)
  const k = cuadro.conteo?.length ?? 0

  return (
    <section className="panel panel--counting" aria-labelledby="titulo-counting">
      <header className="panel__cabecera">
        <h3 id="titulo-counting">Counting Sort</h3>
        <span className="panel__orden">O(n + k)</span>
        <span className={terminado ? 'panel__estado panel__estado--fin' : 'panel__estado'}>
          {terminado ? 'Terminó' : indiceFase >= 0 ? `Fase ${indiceFase}: ${FASES[indiceFase].nombre}` : 'Listo para empezar'}
        </span>
      </header>

      <ol className="fases" aria-label="Fases de Counting Sort">
        {FASES.map((f, i) => {
          let clase = 'fases__paso'
          if (terminado || i < indiceFase) clase += ' fases__paso--hecho'
          else if (i === indiceFase) clase += ' fases__paso--actual'
          return (
            <li key={f.id} className={clase} aria-current={i === indiceFase && !terminado ? 'step' : undefined}>
              <span className="fases__num">{i}</span>
              {f.nombre}
            </li>
          )
        })}
      </ol>

      <div className="lienzo lienzo--counting">
        {/* Entrada */}
        <div className="bloque">
          <span className="bloque__titulo">
            Entrada
            <span className="bloque__simbologia" aria-hidden="true">
              <i className="simbologia__muestra simbologia__muestra--c-pendiente" /> sin leer
              <i className="simbologia__muestra simbologia__muestra--activa" /> leyendo
              <i className="simbologia__muestra simbologia__muestra--usada" /> ya colocado
            </span>
          </span>
          <div className="fila-barras" style={{ '--n': n } as CSSProperties}>
            {cuadro.entrada.map((e, i) => {
              let clase = 'columna columna--naranja'
              if (i === cuadro.indiceEntrada) clase += ' columna--activa'
              else if (cuadro.fase === 'colocar' && cuadro.indiceEntrada !== null && i > cuadro.indiceEntrada)
                clase += ' columna--usada'
              return (
                <div key={e.id} className={clase} style={{ '--i': i } as CSSProperties}>
                  <div className="columna__pista">
                    <div className="columna__barra" style={{ '--h': e.valor / valorMaximo } as CSSProperties} />
                  </div>
                  <span className="columna__valor">{e.valor}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Conteo */}
        <div className="bloque">
          <span className="bloque__titulo">
            Conteo{k > 0 && <small> k = {k}</small>}
          </span>
          {cuadro.conteo ? (
            <div className="casillas" style={{ '--k': k } as CSSProperties}>
              {cuadro.conteo.map((c, i) => (
                <div
                  key={i}
                  className={i === cuadro.indiceConteo ? 'casilla casilla--activa' : 'casilla'}
                  aria-label={`Casilla del valor ${i + (cuadro.minimo ?? 0)}: ${c}`}
                >
                  <span className="casilla__cuenta">{c}</span>
                  <span className="casilla__valor">{i + (cuadro.minimo ?? 0)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="casillas-vacias">
              {cuadro.minimo === null
                ? 'Las casillas aparecen cuando se conoce el rango de valores.'
                : `Buscando el rango… mínimo = ${cuadro.minimo}, máximo = ${cuadro.maximo}`}
            </p>
          )}
        </div>

        {/* Salida */}
        <div className="bloque">
          <span className="bloque__titulo">
            Salida
            <span className="bloque__simbologia" aria-hidden="true">
              <i className="simbologia__muestra simbologia__muestra--activa" /> recién colocado
              <i className="simbologia__muestra simbologia__muestra--fija" /> en su lugar
            </span>
          </span>
          <div className="fila-barras" style={{ '--n': n } as CSSProperties}>
            {cuadro.salida.map((e, i) => {
              if (!e) {
                return (
                  <div key={`vacio-${i}`} className="columna columna--vacia" style={{ '--i': i } as CSSProperties}>
                    <div className="columna__pista" />
                    <span className="columna__valor">·</span>
                  </div>
                )
              }
              const clase =
                i === cuadro.indiceSalida ? 'columna columna--naranja columna--activa' : 'columna columna--naranja columna--fija'
              return (
                <div key={`s-${i}`} className={clase} style={{ '--i': i } as CSSProperties}>
                  <div className="columna__pista">
                    <div className="columna__barra" style={{ '--h': e.valor / valorMaximo } as CSSProperties} />
                  </div>
                  <span className="columna__valor">{e.valor}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <p className="mensaje" aria-live={reproduciendo ? 'off' : 'polite'}>
        {cuadro.mensaje}
      </p>

      <dl className="contadores contadores--cuatro">
        <div>
          <dt>Rango</dt>
          <dd>{ops.rango}</dd>
        </div>
        <div>
          <dt>Contar</dt>
          <dd>{ops.contar}</dd>
        </div>
        <div>
          <dt>Acumular</dt>
          <dd>{ops.acumular}</dd>
        </div>
        <div>
          <dt>Colocar</dt>
          <dd>{ops.colocar}</dd>
        </div>
        <div className="contadores__total">
          <dt>Operaciones</dt>
          <dd>
            {formatoEntero(total)}
            <small> de {formatoEntero(totalOperaciones)}</small>
          </dd>
        </div>
      </dl>

      <Codigo lineas={CODIGO_COUNTING} activa={cuadro.linea} etiqueta="Código de Counting Sort en Java" />
    </section>
  )
}
