/* =========================================================
   Cierre (diapositivas 7 a 9): medicion real, cuando conviene
   cada algoritmo y conclusiones.
   ========================================================= */

export function Cierre() {
  return (
    <>
      <EnLaPractica />
      <CuandoConviene />
      <Conclusiones />
    </>
  )
}

/* ---------- Diapositiva 7 ---------- */
function EnLaPractica() {
  return (
    <section className="leccion" aria-labelledby="titulo-practica">
      <h3 id="titulo-practica">En la práctica, Bubble Sort se dispara con n</h3>
      <p className="leccion__bajada">Tiempo para ordenar 40,000 enteros con el proyecto Java.</p>
      <div className="cifras">
        <div className="cifra cifra--bubble">
          <strong className="cifra__valor">2,668 ms</strong>
          <span className="cifra__nota">
            <i className="simbologia__muestra simbologia__muestra--bubble" aria-hidden="true" /> Bubble Sort con n =
            40,000
          </span>
        </div>
        <div className="cifra cifra--counting">
          <strong className="cifra__valor">0.13 ms</strong>
          <span className="cifra__nota">
            <i className="simbologia__muestra simbologia__muestra--counting" aria-hidden="true" /> Counting Sort con n =
            40,000
          </span>
        </div>
        <div className="cifra">
          <strong className="cifra__valor">≈ 20,000×</strong>
          <span className="cifra__nota">más rápido fue Counting Sort</span>
        </div>
      </div>
      <p>Al duplicar n, Bubble Sort tardó unas 4 veces más y Counting Sort unas 2 veces más.</p>
      <p className="leccion__pie">
        Medido con el proyecto Java (valores entre 0 y 999, mediana de varias ejecuciones). Los tiempos cambian según la
        computadora.
      </p>
    </section>
  )
}

/* ---------- Diapositiva 8 ---------- */
function CuandoConviene() {
  return (
    <section className="leccion" aria-labelledby="titulo-cuando">
      <h3 id="titulo-cuando">¿Cuándo conviene cada uno?</h3>
      <div className="leccion__dos">
        <Recomendacion
          letra="B"
          nombre="Bubble Sort"
          clase="recomendacion--bubble"
          conviene={[
            'Arreglos pequeños, de unas decenas de elementos',
            'Datos casi ordenados: llega a O(n)',
            'Sin memoria extra disponible',
          ]}
          evitar={['Miles de elementos o más']}
        />
        <Recomendacion
          letra="C"
          nombre="Counting Sort"
          clase="recomendacion--counting"
          conviene={[
            'Enteros con rango pequeño: notas de 0 a 100, edades, días del mes',
            'Muchos datos con valores repetidos',
            'Hace falta estabilidad (es la base de Radix Sort)',
          ]}
          evitar={['El rango k es mucho mayor que n', 'Datos decimales o texto']}
        />
      </div>
      <p>
        <strong>Dato del experimento:</strong> con n = 1,000 y k = 1,000,000, Counting Sort hizo 1,002,999
        operaciones y Bubble Sort solo 751,208.
      </p>
    </section>
  )
}

function Recomendacion({
  letra,
  nombre,
  clase,
  conviene,
  evitar,
}: {
  letra: string
  nombre: string
  clase: string
  conviene: string[]
  evitar: string[]
}) {
  return (
    <div className={`recomendacion ${clase}`}>
      <div className="recomendacion__cabecera">
        <span className="recomendacion__letra" aria-hidden="true">
          {letra}
        </span>
        <h4>{nombre}</h4>
      </div>
      <h5 className="recomendacion__sub recomendacion__sub--si">
        <IconoSi /> Conviene cuando
      </h5>
      <ul>
        {conviene.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <h5 className="recomendacion__sub recomendacion__sub--no">
        <IconoNo /> Evítalo cuando
      </h5>
      <ul>
        {evitar.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Diapositiva 9 ---------- */
function Conclusiones() {
  return (
    <section className="leccion" id="conclusiones" aria-labelledby="titulo-conclusiones">
      <h3 id="titulo-conclusiones">Conclusiones</h3>
      <div className="conclusiones">
        <div>
          <span className="conclusiones__sello conclusiones__sello--bubble">O(n²)</span>
          <p>Bubble Sort es simple, estable y no usa memoria extra, pero su tiempo crece con el cuadrado de n.</p>
        </div>
        <div>
          <span className="conclusiones__sello conclusiones__sello--counting">O(n + k)</span>
          <p>Counting Sort es lineal porque no compara, a cambio de memoria y de datos enteros con rango limitado.</p>
        </div>
        <div>
          <span className="conclusiones__sello">Depende</span>
          <p>No hay un ganador absoluto: el tamaño, el rango y el orden previo de los datos deciden.</p>
        </div>
      </div>
    </section>
  )
}

const IconoSi = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const IconoNo = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)
