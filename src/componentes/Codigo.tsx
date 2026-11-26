interface Props {
  lineas: string[]
  activa: number | null
  etiqueta: string
}

/** Bloque de codigo con la linea que se esta ejecutando resaltada. */
export function Codigo({ lineas, activa, etiqueta }: Props) {
  return (
    <pre className="codigo" aria-label={etiqueta}>
      <code>
        {lineas.map((texto, i) => {
          const numero = i + 1
          const esActiva = numero === activa
          return (
            <span key={numero} className={esActiva ? 'codigo__linea codigo__linea--activa' : 'codigo__linea'}>
              <span className="codigo__numero" aria-hidden="true">
                {numero}
              </span>
              {texto.startsWith('//') || texto.includes('//') ? <ComentarioResaltado texto={texto} /> : texto}
              {'\n'}
            </span>
          )
        })}
      </code>
    </pre>
  )
}

function ComentarioResaltado({ texto }: { texto: string }) {
  const corte = texto.indexOf('//')
  return (
    <>
      {texto.slice(0, corte)}
      <span className="codigo__comentario">{texto.slice(corte)}</span>
    </>
  )
}
