import type { CSSProperties } from 'react'
import { formatoDecimal, formatoEntero } from './formato.ts'

interface Props {
  opsBubble: number
  totalBubble: number
  opsCounting: number
  totalCounting: number
}

/**
 * Las dos "pistas" de la carrera. El largo de cada pista es el trabajo total
 * que necesita cada algoritmo para este arreglo; el relleno es lo que lleva.
 */
export function Marcador({ opsBubble, totalBubble, opsCounting, totalCounting }: Props) {
  const escala = Math.max(totalBubble, totalCounting, 1)
  const finB = opsBubble >= totalBubble
  const finC = opsCounting >= totalCounting

  let conclusion = 'Cada tic del reloj, cada algoritmo hace una operación.'
  if (finB && finC) {
    if (totalCounting < totalBubble) {
      conclusion = `Counting Sort necesitó ${formatoEntero(totalCounting)} operaciones y Bubble Sort ${formatoEntero(totalBubble)}: ${formatoDecimal(totalBubble / Math.max(totalCounting, 1))} veces más.`
    } else if (totalBubble < totalCounting) {
      conclusion = `Esta vez ganó Bubble Sort: ${formatoEntero(totalBubble)} operaciones contra ${formatoEntero(totalCounting)}. Pasa con arreglos casi ordenados o muy pequeños.`
    } else {
      conclusion = `Empate: ambos necesitaron ${formatoEntero(totalBubble)} operaciones.`
    }
  } else if (finC) {
    conclusion = 'Counting Sort ya terminó; Bubble Sort sigue comparando.'
  } else if (finB) {
    conclusion = 'Bubble Sort ya terminó; Counting Sort sigue trabajando.'
  }

  return (
    <section className="marcador" aria-label="Carrera de operaciones">
      <Pista
        nombre="Bubble Sort"
        clase="pista--bubble"
        ops={opsBubble}
        total={totalBubble}
        escala={escala}
      />
      <Pista
        nombre="Counting Sort"
        clase="pista--counting"
        ops={opsCounting}
        total={totalCounting}
        escala={escala}
      />
      <p className="marcador__conclusion">{conclusion}</p>
    </section>
  )
}

interface PropsPista {
  nombre: string
  clase: string
  ops: number
  total: number
  escala: number
}

function Pista({ nombre, clase, ops, total, escala }: PropsPista) {
  const hecho = Math.min(ops, total)
  return (
    <div className={`pista ${clase}`}>
      <span className="pista__nombre">{nombre}</span>
      <div
        className="pista__carril"
        role="meter"
        aria-label={`Operaciones de ${nombre}`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={hecho}
      >
        <div className="pista__trabajo" style={{ '--w': total / escala } as CSSProperties}>
          <div className="pista__relleno" style={{ '--w': total === 0 ? 1 : hecho / total } as CSSProperties} />
        </div>
      </div>
      <span className="pista__cifra">
        {formatoEntero(hecho)}
        <small> / {formatoEntero(total)}</small>
      </span>
    </div>
  )
}
