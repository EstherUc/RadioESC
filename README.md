# RadioESC

RadioESC es una aplicación web que hemos desarrollado en equipo para descubrir, escuchar y guardar emisoras de radio. Los datos de las emisoras los obtenemos de [Radio Browser API](https://www.radio-browser.info/) y la interfaz está hecha con React, TypeScript y Vite.

Si quieres conocer cómo nos organizamos, qué problemas nos encontramos y qué aprendimos por el camino, lo contamos en nuestra [memoria del proyecto](./memoria.md).

## Qué se puede hacer

Desde la página de inicio podemos buscar emisoras por su nombre y filtrarlas por género, país e idioma. Los resultados se van actualizando mientras escribimos, y podemos ordenarlos de más a menos votadas o al revés. Si la combinación de filtros no devuelve ninguna emisora, la aplicación nos avisa de que no hay resultados, y si falla la conexión muestra un mensaje con un botón para reintentar.

Cada emisora aparece en una tarjeta con su imagen, su nombre, sus etiquetas, su país y sus votos. Desde la tarjeta podemos reproducir o pausar la emisora y añadirla o quitarla de favoritos. Solo suena una emisora a la vez, y la música no se corta cuando pasamos de la página de inicio a la de favoritos.

Los favoritos se guardan en el navegador con `localStorage`, así que siguen ahí aunque recarguemos la página. Si todavía no hemos guardado ninguna emisora, la página de favoritos nos lo indica con un mensaje.

La barra de navegación tiene el logo a la izquierda, que nos lleva a inicio, y a la derecha el acceso a favoritos y un icono de usuario que es solo decorativo. Cuando hay una emisora sonando, aparece también un recuadro con su nombre y un botón para pausarla o reanudarla desde cualquier vista: se ve en verde mientras suena y en rojo si está en pausa. Además, hay un botón para volver arriba de la página.

## Tecnologías

Hemos usado React 19 con TypeScript sobre Vite 8. Para el cambio entre inicio y favoritos no usamos React Router: lo resolvemos con `useState` y renderizado condicional. El reproductor y los favoritos se comparten entre componentes mediante la Context API.

## Requisitos

Necesitamos Node.js y npm, además de conexión a Internet para consultar la API y escuchar las emisoras. El proyecto usa Vite 8, que requiere Node.js 20.19 o superior (en la versión 20) o 22.12 o superior.

## Instalación y uso

```bash
# Clonar el repositorio
git clone git@github.com:EstherUc/RadioESC.git
cd RadioESC

# Instalar dependencias
npm install

# Arrancar el servidor de desarrollo
npm run dev
```

Trabajamos sobre la rama `dev`, que es donde integramos los cambios de todo el equipo.

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Arranca el servidor de desarrollo |
| `npm run build` | Comprueba los tipos y genera la versión de producción |
| `npm run lint` | Revisa el código con oxlint |
| `npm run preview` | Muestra en local la versión de producción |

## Estructura del proyecto

```text
RadioESC/
├── index.html
├── package.json
├── vite.config.ts
├── README.md
├── doc/                     # Memoria y diagramas
│   ├── memoria.md
│   ├── RadioESC_memoria.pdf
│   ├── 01_diagrama_flujo.png
│   ├── 02_diagrama_uml.png
│   └── 03_diagrama_estructura.png
├── public/                  # favicon
└── src/
    ├── main.tsx             # Punto de entrada; monta el reproductor
    ├── App.tsx              # Decide qué vista se muestra
    ├── assets/              # Logo e iconos
    │   └── icons/           # Incluye stickman_bailando.gif
    ├── components/
    │   ├── Navbar.tsx       # Barra de navegación
    │   ├── Navbar.module.css
    │   ├── DancingStickman/ # Mascota animada
    │   │   ├── DancingStickman.tsx
    │   │   └── DancingStickman.module.css
    │   ├── Navigation/      # Botón para volver arriba
    │   │   └── ScrollToTopButton/
    │   ├── favorites/       # Botón de favoritos
    │   ├── messages/        # Mensajes de carga, lista vacía y error
    │   ├── search/          # Buscador, filtros y ordenación
    │   └── station/         # Tarjeta, botón de reproducción, imagen e información
    ├── config/              # Dirección de la API y opciones de los filtros
    ├── context/             # Contextos del reproductor y de los favoritos
    ├── hooks/               # Hooks para usar los contextos
    ├── pages/               # Home, Favorites y el listado de tarjetas (Cards)
    ├── services/            # Peticiones a la API y localStorage
    ├── styles/              # Estilos globales y variables CSS
    └── types/               # Tipos compartidos
```

## Equipo

El proyecto lo hemos hecho entre Esther (`EstherUc`), Carmen (`Git Carmen`) y Sergio (`DananMtl`). El reparto de tareas está explicado en la [memoria](./memoria.md#cómo-nos-repartimos-el-trabajo).

## Licencia

Este proyecto se distribuye bajo licencia MIT. El texto completo está en el archivo `LICENSE`.
