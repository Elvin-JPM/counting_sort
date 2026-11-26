import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { crearAleatorio, generarArreglo } from './algoritmos/arreglos.ts'
import { pasosBubble } from './algoritmos/bubble.ts'
import { pasosCounting } from './algoritmos/counting.ts'
import type { TipoArreglo } from './algoritmos/tipos.ts'
import { Cierre } from './componentes/Cierre.tsx'
import { BarraReproduccion, Controles } from './componentes/Controles.tsx'
import { Explicacion } from './componentes/Explicacion.tsx'
import { GraficaCrecimiento } from './componentes/GraficaCrecimiento.tsx'
import { Marcador } from './componentes/Marcador.tsx'
import { PanelBubble } from './componentes/PanelBubble.tsx'
import { PanelCounting } from './componentes/PanelCounting.tsx'
import { TablaComplejidad } from './componentes/TablaComplejidad.tsx'

/** Milisegundos entre tics para cada nivel de velocidad (1 = lento, 10 = rapido). */
const DEMORAS = [900, 600, 420, 280, 180, 120, 75, 45, 22, 8]

export default function App() {
  const [n, setN] = useState(12)
  const [valorMaximo, setValorMaximo] = useState(9)
  const [tipo, setTipo] = useState<TipoArreglo>('aleatorio')
  const [semilla, setSemilla] = useState(2026)
  const [velocidad, setVelocidad] = useState(4)
  const [tic, setTic] = useState(0)
  const [reproduciendo, setReproduciendo] = useState(false)

  const valores = useMemo(
    () => generarArreglo(n, valorMaximo, tipo, crearAleatorio(semilla)),
    [n, valorMaximo, tipo, semilla],
  )
  const cuadrosB = useMemo(() => pasosBubble(valores), [valores])
  const cuadrosC = useMemo(() => pasosCounting(valores), [valores])

  const totalB = cuadrosB.length - 1
  const totalC = cuadrosC.length - 1
  const maxTic = Math.max(totalB, totalC)
  const demora = DEMORAS[velocidad - 1]

  // Cualquier cambio de datos vuelve al inicio
  useEffect(() => {
    setTic(0)
    setReproduciendo(false)
  }, [valores])

  // Reloj de la animacion
  useEffect(() => {
    if (!reproduciendo) return
    if (tic >= maxTic) {
      setReproduciendo(false)
      return
    }
    const id = window.setTimeout(() => setTic((t) => Math.min(t + 1, maxTic)), demora)
    return () => window.clearTimeout(id)
  }, [reproduciendo, tic, maxTic, demora])

  const alternar = useCallback(() => {
    if (reproduciendo) {
      setReproduciendo(false)
    } else {
      if (tic >= maxTic) setTic(0)
      setReproduciendo(true)
    }
  }, [reproduciendo, tic, maxTic])

  const paso = useCallback(
    (delta: number) => {
      setReproduciendo(false)
      setTic((t) => Math.min(maxTic, Math.max(0, t + delta)))
    },
    [maxTic],
  )

  const reiniciar = useCallback(() => {
    setReproduciendo(false)
    setTic(0)
  }, [])

  const nuevo = useCallback(() => setSemilla((s) => s + 1), [])

  // Atajos de teclado para presentar sin usar el mouse
  useEffect(() => {
    const alPresionar = (e: KeyboardEvent) => {
      const destino = e.target as HTMLElement
      if (destino.closest('input, select, textarea, svg') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === ' ') {
        if (destino.closest('button')) return
        e.preventDefault()
        alternar()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        paso(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        paso(-1)
      } else if (e.key === 'r' || e.key === 'R') {
        reiniciar()
      } else if (e.key === 'n' || e.key === 'N') {
        nuevo()
      }
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [alternar, paso, reiniciar, nuevo])

  const cuadroB = cuadrosB[Math.min(tic, totalB)]
  const cuadroC = cuadrosC[Math.min(tic, totalC)]
  const duracion = Math.min(320, Math.round(demora * 0.85))

  return (
    <div className="pagina" style={{ '--duracion': `${duracion}ms` } as CSSProperties}>
      <header className="encabezado">
        <h1>Bubble Sort vs Counting Sort</h1>
        <p className="encabezado__bajada">Comparar vecinos o contar valores: dos formas de ordenar un arreglo.</p>
        <p className="encabezado__curso">
          <strong>ISC211 - Estructuras de Datos</strong>
          <span>Elvin Josué Posadas Márquez, Acxel Fabricio Canales Cáceres</span>
        </p>
        <nav className="indice" aria-label="Secciones">
          <a href="#explicacion">1. Explicación</a>
          <a href="#simulacion">2. Simulación</a>
          <a href="#resultados">3. Resultados</a>
        </nav>
      </header>

      <main>
        <Capitulo id="explicacion" numero={1} titulo="Explicación">
          Cómo funciona cada algoritmo antes de verlos competir.
        </Capitulo>
        <Explicacion />

        <div className="capitulo capitulo--con-atajos" id="simulacion">
          <div>
            <p className="capitulo__num">2</p>
            <h2>Simulación paso a paso</h2>
            <p className="capitulo__bajada">
              Mismo arreglo, mismo reloj: en cada tic, cada algoritmo hace una sola operación. Observa cuál termina
              primero y por qué.
            </p>
          </div>
          <ul className="atajos" aria-label="Atajos de teclado">
            <li>
              <kbd>Espacio</kbd> reproducir o pausar
            </li>
            <li>
              <kbd>←</kbd> <kbd>→</kbd> un paso
            </li>
            <li>
              <kbd>R</kbd> reiniciar
            </li>
            <li>
              <kbd>N</kbd> nuevo arreglo
            </li>
          </ul>
        </div>

        <Controles
          n={n}
          valorMaximo={valorMaximo}
          tipo={tipo}
          onNuevo={nuevo}
          onN={setN}
          onValorMaximo={setValorMaximo}
          onTipo={setTipo}
        />

        {/* La barra de reproduccion se queda pegada arriba mientras se ven los paneles */}
        <div className="escenario">
          <BarraReproduccion
            reproduciendo={reproduciendo}
            tic={tic}
            maxTic={maxTic}
            velocidad={velocidad}
            onReproducir={alternar}
            onPaso={paso}
            onReiniciar={reiniciar}
            onTic={(t) => {
              setReproduciendo(false)
              setTic(t)
            }}
            onVelocidad={setVelocidad}
          />

          <Marcador
            opsBubble={Math.min(tic, totalB)}
            totalBubble={totalB}
            opsCounting={Math.min(tic, totalC)}
            totalCounting={totalC}
          />

          <div className="paneles">
            <PanelBubble
              cuadro={cuadroB}
              totalOperaciones={totalB}
              terminado={tic >= totalB}
              valorMaximo={valorMaximo}
              reproduciendo={reproduciendo}
            />
            <PanelCounting
              cuadro={cuadroC}
              totalOperaciones={totalC}
              terminado={tic >= totalC}
              valorMaximo={valorMaximo}
              reproduciendo={reproduciendo}
            />
          </div>
        </div>

        <Capitulo id="resultados" numero={3} titulo="Resultados">
          Qué pasa cuando el arreglo crece, y qué conviene usar en cada caso.
        </Capitulo>
        <GraficaCrecimiento />
        <TablaComplejidad />
        <Cierre />
      </main>

      <footer className="pie">
        Algoritmos y Estructuras de Datos. Los conteos de operaciones siguen la misma regla que el proyecto Java:
        Bubble Sort cuenta comparaciones e intercambios; Counting Sort cuenta rango, conteo, acumulado y colocación.
      </footer>
    </div>
  )
}

function Capitulo({ id, numero, titulo, children }: { id: string; numero: number; titulo: string; children: ReactNode }) {
  return (
    <div className="capitulo" id={id}>
      <div>
        <p className="capitulo__num">{numero}</p>
        <h2>{titulo}</h2>
        <p className="capitulo__bajada">{children}</p>
      </div>
    </div>
  )
}
