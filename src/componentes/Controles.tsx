import type { TipoArreglo } from '../algoritmos/tipos.ts'

export const TIPOS: { id: TipoArreglo; nombre: string }[] = [
  { id: 'aleatorio', nombre: 'Aleatorio' },
  { id: 'casi', nombre: 'Casi ordenado' },
  { id: 'inverso', nombre: 'Orden inverso' },
  { id: 'ordenado', nombre: 'Ya ordenado' },
]

/* ---------------------------------------------------------
   Ajustes del arreglo (arriba de la pagina)
   --------------------------------------------------------- */
interface PropsControles {
  n: number
  valorMaximo: number
  tipo: TipoArreglo
  onNuevo: () => void
  onN: (n: number) => void
  onValorMaximo: (k: number) => void
  onTipo: (t: TipoArreglo) => void
}

export function Controles(p: PropsControles) {
  return (
    <section className="controles" aria-label="Ajustes del arreglo">
      <label className="control">
        <span className="control__etiqueta">
          Elementos (n) <strong>{p.n}</strong>
        </span>
        <input type="range" min={4} max={32} value={p.n} onChange={(e) => p.onN(Number(e.target.value))} />
      </label>
      <label className="control">
        <span className="control__etiqueta">
          Valor máximo <strong>{p.valorMaximo}</strong>
        </span>
        <input
          type="range"
          min={3}
          max={20}
          value={p.valorMaximo}
          onChange={(e) => p.onValorMaximo(Number(e.target.value))}
        />
      </label>
      <label className="control">
        <span className="control__etiqueta">Tipo de arreglo</span>
        <select value={p.tipo} onChange={(e) => p.onTipo(e.target.value as TipoArreglo)}>
          {TIPOS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre}
            </option>
          ))}
        </select>
      </label>
      <button type="button" className="boton controles__nuevo" onClick={p.onNuevo}>
        Nuevo arreglo
      </button>
    </section>
  )
}

/* ---------------------------------------------------------
   Barra de reproduccion: se queda fija arriba mientras
   se ven los paneles, para no tener que subir a buscarla.
   --------------------------------------------------------- */
interface PropsBarra {
  reproduciendo: boolean
  tic: number
  maxTic: number
  velocidad: number
  onReproducir: () => void
  onPaso: (delta: number) => void
  onReiniciar: () => void
  onTic: (t: number) => void
  onVelocidad: (v: number) => void
}

export function BarraReproduccion(p: PropsBarra) {
  const alFinal = p.tic >= p.maxTic
  return (
    <section className="barra" aria-label="Controles de la animación">
      <div className="barra__botones">
        <button type="button" className="boton boton--primario" onClick={p.onReproducir}>
          {p.reproduciendo ? <IconoPausa /> : <IconoPlay />}
          {p.reproduciendo ? 'Pausar' : alFinal ? 'Repetir' : 'Reproducir'}
        </button>
        <button
          type="button"
          className="boton"
          onClick={() => p.onPaso(-1)}
          disabled={p.tic === 0}
          aria-label="Paso atrás"
          title="Paso atrás (←)"
        >
          <IconoAtras />
        </button>
        <button
          type="button"
          className="boton boton--paso"
          onClick={() => p.onPaso(1)}
          disabled={alFinal}
          aria-label="Siguiente paso"
          title="Siguiente paso (→)"
        >
          Siguiente
          <IconoAdelante />
        </button>
        <button type="button" className="boton" onClick={p.onReiniciar} title="Reiniciar (R)">
          <IconoReiniciar />
          Reiniciar
        </button>
      </div>

      <label className="control barra__tiempo">
        <span className="control__etiqueta">
          Tic <strong>{p.tic}</strong> de {p.maxTic}
        </span>
        <input type="range" min={0} max={p.maxTic} value={p.tic} onChange={(e) => p.onTic(Number(e.target.value))} />
      </label>

      <label className="control barra__velocidad">
        <span className="control__etiqueta">
          Velocidad <strong>{p.velocidad}</strong>
        </span>
        <input
          type="range"
          min={1}
          max={10}
          value={p.velocidad}
          onChange={(e) => p.onVelocidad(Number(e.target.value))}
        />
      </label>
    </section>
  )
}

const IconoPlay = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
  </svg>
)
const IconoPausa = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
    <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
  </svg>
)
const IconoAdelante = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M3 3v10l7-5z" fill="currentColor" />
    <rect x="11" y="3" width="2" height="10" rx="1" fill="currentColor" />
  </svg>
)
const IconoAtras = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M13 3v10L6 8z" fill="currentColor" />
    <rect x="3" y="3" width="2" height="10" rx="1" fill="currentColor" />
  </svg>
)
const IconoReiniciar = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path
      d="M3.5 8a4.5 4.5 0 1 0 1.4-3.3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M3 2.5v3.2h3.2z" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
  </svg>
)
