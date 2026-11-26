# Animación: Bubble Sort vs Counting Sort

Página web (React + TypeScript + Vite) que anima los dos algoritmos lado a lado
con el mismo arreglo y el mismo reloj: en cada "tic", cada algoritmo hace una
sola operación, así se ve cuál termina primero y por qué.

## Requisitos

- [Node.js](https://nodejs.org) **20.19 o superior** (recomendado: la versión LTS más reciente).

## Cómo ejecutarla

```sh
npm install
npm run dev
```

Se abre sola en el navegador en `http://localhost:5173`. Si no se abre, copia
esa dirección en el navegador.

Para la exposición también puedes compilarla y servir la versión final:

```sh
npm run build
npm run preview
```

## Qué muestra

- **Carrera de operaciones:** dos pistas con el trabajo total que necesita cada
  algoritmo para el arreglo actual y lo que lleva hecho.
- **Bubble Sort:** barras que se comparan e intercambian; las que quedan en su
  lugar se oscurecen. Se resalta la línea de código que se ejecuta.
- **Counting Sort:** sus 4 fases (rango, contar, acumular, colocar) con el
  arreglo de entrada, las casillas de conteo y el arreglo de salida.
- **¿Cómo crece el trabajo?:** gráfica de operaciones contra n para distintos
  rangos k, con escala lineal o logarítmica, punto de cruce y vista de tabla.
- **Resumen de complejidad** de ambos algoritmos.

Los controles permiten cambiar la cantidad de elementos (n), el valor máximo,
la velocidad y el tipo de arreglo (aleatorio, casi ordenado, orden inverso, ya
ordenado). Con "Ya ordenado" se ve el mejor caso de Bubble Sort: gana.

## Atajos de teclado

| Tecla | Acción |
|---|---|
| Espacio | Reproducir o pausar |
| ← / → | Un paso atrás / adelante |
| R | Reiniciar |
| N | Nuevo arreglo |

## Estructura

```
src/
  algoritmos/
    bubble.ts       Genera cada estado de Bubble Sort y cuenta operaciones
    counting.ts     Genera cada estado de Counting Sort y cuenta operaciones
    arreglos.ts     Arreglos de prueba (con semilla, para que se repitan)
    tipos.ts
  componentes/      Controles, paneles, marcador, gráfica y tabla
  App.tsx           Estado de la animación y atajos de teclado
  estilos.css
```

Las operaciones se cuentan igual que en el proyecto Java: Bubble Sort suma
comparaciones e intercambios; Counting Sort suma la búsqueda del rango (n), el
conteo (n), el acumulado (k − 1) y la colocación (n).
