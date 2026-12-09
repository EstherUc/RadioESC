# Memoria del proyecto RadioESC

## Índice

- [Introducción](#introducción)
- [Cómo nos repartimos el trabajo](#cómo-nos-repartimos-el-trabajo)
- [Cómo fuimos avanzando](#cómo-fuimos-avanzando)
- [Diagramas](#diagramas)
- [Problemas que nos encontramos y cómo los resolvimos](#problemas-que-nos-encontramos-y-cómo-los-resolvimos)
- [Lo que aprendimos de React](#lo-que-aprendimos-de-react)
- [Cómo suenan las radios](#cómo-suenan-las-radios)
- [Mejoras que nos gustaría hacer](#mejoras-que-nos-gustaría-hacer)

## Introducción

RadioESC es una aplicación web que permite buscar emisoras de radio, filtrarlas, escucharlas y guardarlas como favoritas. La hemos desarrollado con React y TypeScript sobre Vite, y los datos de las emisoras los obtenemos de Radio Browser API.

Desde el principio decidimos que la aplicación tendría dos vistas, la de inicio y la de favoritos, y que pasaríamos de una a otra sin usar React Router, simplemente guardando la vista activa en un estado y mostrando una u otra según su valor. También acordamos que el icono de usuario de la barra de navegación sería solo decorativo, porque la aplicación no tiene registro ni inicio de sesión.

## Cómo nos repartimos el trabajo

Antes de empezar a programar preparamos un plan de trabajo para repartirnos las tareas en tres grandes bloques, uno para cada integrante del equipo.

Esther se encargó de la búsqueda, los filtros y la conexión con la API. Esto incluye el buscador por nombre, los filtros por género, país e idioma, la ordenación por votos y el servicio que pide las emisoras a Radio Browser. También preparó los mensajes que ve el usuario mientras se cargan las emisoras, cuando hay un error de conexión o cuando no hay resultados. Además, más adelante se encargó de adaptar las tarjetas para que se vieran bien en el móvil y añadió el botón para volver arriba de la página.

Carmen se encargó de las emisoras y de la reproducción. Diseñó la cuadrícula de tarjetas y la propia tarjeta, formada por la imagen de la emisora, su información y el botón de reproducir o pausar. También construyó el reproductor, que se encarga de que solo suene una emisora a la vez y de que la música siga sonando aunque cambiemos de vista.

Sergio se encargó de la navegación, los favoritos y la integración. Hizo la barra de navegación con el logo, el acceso a favoritos y el recuadro que muestra la emisora que está sonando, y se ocupó del botón de favoritos de cada tarjeta, de la página de favoritos y de guardar los favoritos en `localStorage`. El plan de trabajo incluía un pie de página, pero al final decidimos que no hacía falta y no lo incluimos.

Aunque cada uno tenía su parte, muchas decisiones las tomamos entre los tres, sobre todo las que afectaban a cómo se conectaban unas partes con otras, como el formato de los datos de una emisora o dónde guardar los estados compartidos.

## Cómo fuimos avanzando

Empezamos preparando la estructura del proyecto con Vite, React y TypeScript y creando la rama `dev`, que usamos como rama de integración durante todo el desarrollo.

En la primera etapa, cada uno trabajó en su parte por separado, en su propia rama. Esther hizo las primeras peticiones a la API y fue añadiendo el buscador y los filtros. Carmen construyó las tarjetas y, después, el reproductor. Sergio preparó la barra de navegación y una función genérica para guardar y leer datos de `localStorage`. Cada vez que una parte estaba lista, la integrábamos en `dev` mediante un pull request.

Después llegó la parte de unir todo. Al juntar las ramas de navegación y favoritos con lo que ya estaba en `dev` nos encontramos con algunos conflictos, sobre todo en `App.tsx`, porque era el archivo donde se juntaban todas las piezas. Una vez resueltos, conseguimos que los favoritos funcionaran de principio a fin y añadimos en la barra de navegación el recuadro con la emisora que está sonando.

Al final nos centramos en pulir la aplicación. Conectamos la ordenación por votos con el listado, pasamos los estilos del buscador a CSS modules, añadimos los mensajes de carga, error y lista vacía, adaptamos las tarjetas al móvil y dimos los últimos retoques de diseño a la cabecera y a la vista de favoritos.

## Diagramas

### Flujo de la aplicación

Este diagrama resume lo que ocurre desde que se abre la aplicación hasta que escuchamos una emisora o la guardamos en favoritos.

```mermaid
flowchart TD
    A["Arranque: main.tsx monta AudioPlayerProvider y App"] --> B["App: estado page = home"]
    B --> C["Navbar siempre visible"]
    B --> D{"¿Qué vista está activa?"}

    D -- "home" --> E["Home: buscador y filtros<br/>(estado filters, sortOrder)"]
    E --> F["Cards pide emisoras a Radio Browser API<br/>(debounce 400 ms, AbortController)"]
    F --> G{"¿Resultado de la petición?"}
    G -- "cargando" --> G1["LoadingMessage"]
    G -- "error" --> G2["ErrorMessage con botón Reintentar"]
    G -- "sin resultados" --> G3["EmptyMessage"]
    G -- "con datos" --> H["Ordenar por votos y mostrar tarjetas"]

    D -- "favorites" --> I["Favorites lee favorites<br/>de FavoriteContext"]
    I --> J["Cards recibe stations = favorites"]
    J --> K{"¿Hay favoritos?"}
    K -- "no" --> K1["EmptyMessage: todavía no tienes favoritas"]
    K -- "sí" --> H

    H --> L["Tarjeta: reproducir / pausar"]
    L --> M["AudioPlayerContext: único objeto Audio<br/>usa url_resolved y, si falta, url"]
    M --> N{"Eventos del audio"}
    N -- "play" --> N1["isPlaying = true"]
    N -- "pause / ended" --> N2["isPlaying = false"]
    N -- "error" --> N3["isPlaying = false y error;<br/>aviso en la tarjeta"]
    M --> O["Recuadro del navbar con el nombre<br/>y botón pausar / reanudar"]

    H --> P["Botón de favoritos de la tarjeta"]
    P --> Q["FavoriteContext: toggleFavorite<br/>por stationuuid, sin duplicados"]
    Q --> R["useLocalStorage guarda la lista<br/>en localStorage (clave favorites)"]

    C -- "logo / favoritos" --> S["onPageChange cambia page"]
    S --> D
    S -.-> T["El audio no se corta:<br/>AudioPlayerProvider está en main.tsx,<br/>fuera del cambio de vista"]
```

### Componentes y contextos

Este otro diagrama muestra cómo están organizados los componentes y qué partes usan los dos contextos compartidos: el del reproductor y el de los favoritos.

```mermaid
flowchart TD
    MAIN["main.tsx"] --> APC["AudioPlayerProvider<br/>(AudioPlayerContext)"]
    APC --> APP["App<br/>estado page"]
    APP --> FP["FavoriteProvider<br/>(FavoriteContext + useLocalStorage)"]
    FP --> NAV["Navbar<br/>logo, emisora actual, favoritos, usuario"]
    FP --> VIEW{"page"}
    FP --> TOP["ScrollToTopButton"]
    VIEW -- "home" --> HOME["Home<br/>filters, sortOrder"]
    VIEW -- "favorites" --> FAV["Favorites"]
    HOME --> SFS["SearchFiltersSection<br/>SearchBar + FilterBar"]
    HOME --> CARDS["Cards<br/>petición a la API"]
    FAV -- "stations = favorites" --> CARDS
    CARDS --> CARD["Card"]
    CARD --> RI["RadioImage"]
    CARD --> RINF["RadioInfo"]
    CARD --> PB["PlayButton"]
    CARD --> FB["FavoriteButton"]
    CARDS --> API["services/apiService.ts<br/>Radio Browser API"]
    FB -. "useFavorites" .-> FP
    PB -. "useAudioPlayer" .-> APC
    NAV -. "useAudioPlayer" .-> APC
    FP --> LS[("localStorage")]
```

## Problemas que nos encontramos y cómo los resolvimos

Como cada uno trabajaba en su rama, al juntar los cambios tuvimos varios conflictos en `App.tsx`, que era el punto donde se conectaban la navegación, el listado y los favoritos. Los fuimos resolviendo con cuidado para no perder el trabajo de nadie.

Uno de esos conflictos nos dejó el proyecto sin compilar. `App.tsx` importaba una página de favoritos que todavía no existía, y además en la carpeta `pages` había dos archivos con casi el mismo nombre, `home.tsx` (vacío) y `Home.tsx`, que en sistemas que no distinguen mayúsculas de minúsculas dan problemas. Lo solucionamos creando la página `Favorites.tsx` y borrando el archivo vacío.

Con los favoritos también tuvimos varios tropiezos. Había dos versiones del hook `useLocalStorage`, y la que estaba en la carpeta `hooks` no guardaba nada: leía el valor guardado, pero al final devolvía un estado nuevo que no tenía nada que ver con él. Nos quedamos con la versión de la carpeta `services`, que funciona correctamente. Esa versión, además, protege la lectura y la escritura con `try/catch`, así que si el contenido de `localStorage` está corrupto la aplicación no se rompe, sino que empieza con una lista de favoritos vacía.

Otro problema fue que el modelo de favoritos usaba un identificador `_id`, mientras que las emisoras que nos devuelve la API se identifican con `stationuuid`. Cambiamos los favoritos para guardar la emisora completa identificada por `stationuuid`, y comprobamos que no se añadan duplicados, tanto al guardar como al leer.

También vimos que las emisoras se pedían a la API dos veces, una desde `App` y otra desde `Cards`. Además, cuando `App` estaba cargando o había un error, devolvía solo un mensaje y la barra de navegación desaparecía. Quitamos la petición duplicada de `App` y dejamos que sea `Cards` quien gestione la carga, los errores y la lista vacía, de modo que la barra de navegación siempre está visible.

En la barra de navegación, las imágenes no se mostraban porque estaban puestas con rutas relativas escritas directamente en el HTML, y Vite no las encuentra así. Lo arreglamos importando las imágenes como módulos, por ejemplo `import logo from "../assets/RadioESC.png"`.

La ordenación por votos estaba preparada, pero no tenía efecto porque en `Home.tsx` la prop que la pasaba al listado estaba comentada. Al descomentarla, el listado empezó a ordenarse correctamente.

En pantallas de móvil aparecía un desplazamiento horizontal porque la cuadrícula de tarjetas usaba columnas de ancho fijo. Lo cambiamos por columnas que se adaptan al ancho disponible y, en pantallas estrechas, mostramos una sola columna.

Por último, cuando una emisora no se podía reproducir, la aplicación guardaba el error pero el usuario no lo veía. Añadimos un aviso en la tarjeta de esa emisora que dice «Emisora no disponible» y sugiere probar con otra.

## Lo que aprendimos de React

Hemos practicado el uso de `useState` para guardar estados como la vista activa, los filtros o el orden de las emisoras. Aprendimos a actualizar el estado de forma funcional, por ejemplo `setFilters(prev => ({...prev, tag: value}))`, para cambiar un filtro sin perder los demás.

También aprendimos que no siempre hace falta un router para tener varias vistas. En `App` guardamos la vista activa y mostramos `Home` o `Favorites` según su valor. Como la barra de navegación está fuera de esa elección, no se vuelve a montar al cambiar de vista.

La Context API nos sirvió para compartir el reproductor y los favoritos entre componentes sin tener que pasar props de uno a otro por varios niveles. Para usarlos creamos los hooks `useAudioPlayer` y `useFavorites`, que además nos avisan con un mensaje claro si los usamos fuera de su proveedor.

Con `localStorage` aprendimos que no basta con guardar y leer: hay que tener en cuenta que los datos pueden estar corruptos o no tener el formato esperado. Por eso nuestro hook `useLocalStorage` acepta una función de validación, y `parseFavorites` descarta lo que no es una emisora válida y los duplicados.

En las peticiones a la API usamos `useEffect` junto con `AbortController`. Cuando el usuario cambia los filtros, esperamos un momento antes de hacer la petición y cancelamos la anterior si todavía no ha terminado, así una respuesta antigua no pisa a una más reciente.

Para los estilos usamos CSS modules, de forma que cada componente tiene sus propios estilos y no se mezclan con los de otros. Los colores, los bordes y las tipografías los centralizamos en variables CSS.

TypeScript nos ayudó a detectar errores antes de ejecutar la aplicación. Definimos tipos como `IData` para las emisoras, `IFilters` para los filtros o `Page`, que solo puede ser `"home"` o `"favorites"`.

Por último, trabajar con ramas y pull requests nos enseñó lo importante que es integrar los cambios a menudo y comunicarnos cuando vamos a tocar los mismos archivos, porque así evitamos conflictos como los que tuvimos en `App.tsx`.

## Cómo suenan las radios

Para reproducir las emisoras usamos un único reproductor para toda la aplicación. Lo creamos en `AudioPlayerContext` con `new Audio()` dentro de un `useEffect`, y lo guardamos en una referencia para poder usarlo desde cualquier parte. Lo importante es dónde está colocado: el proveedor `AudioPlayerProvider` envuelve a `App` desde `main.tsx`. Como las vistas de inicio y favoritos se cambian dentro de `App`, el reproductor queda por encima de ese cambio y nunca se desmonta, y por eso la música sigue sonando cuando pasamos de una vista a otra.

Cuando pulsamos reproducir en una tarjeta, el reproductor usa la dirección `url_resolved` de la emisora y, si está vacía, la dirección `url`. Si la emisora que pulsamos es la que ya estaba sonando, simplemente la reanudamos en lugar de volver a cargarla.

Para saber si la radio está sonando no nos fiamos solo de lo que pulsamos, sino de los propios eventos del audio. Cuando el audio empieza a reproducirse, `isPlaying` pasa a `true`; cuando se pausa o termina, pasa a `false`; y si hay un error, además se guarda un mensaje. Así los botones de las tarjetas y el recuadro de la barra de navegación siempre muestran lo que realmente está haciendo el reproductor. Ese recuadro se ve en verde mientras suena y en rojo si está en pausa.

Pedimos las emisoras a la API con el parámetro `hidebroken`, que deja fuera las que Radio Browser ha detectado como caídas, pero aun así alguna puede fallar. Si la reproducción no arranca o el audio da un error, la tarjeta de esa emisora muestra el aviso «Emisora no disponible». En algunas pruebas vimos que ciertas emisoras fallaban porque el navegador no podía reproducir su formato. También nos aparecía a veces en la consola un aviso del navegador al cambiar de emisora. Al revisarlo vimos que es porque el reproductor pausa la emisora anterior antes de cargar la nueva.

La aplicación nunca reproduce audio sola al abrirse: siempre hace falta que el usuario pulse un botón, así que no tenemos problemas con los navegadores que bloquean la reproducción automática. Lo que no hemos tratado de forma específica es el caso de las emisoras que emiten en HLS ni el de las que usan direcciones `http://` en una página `https://`, algo que podríamos mejorar más adelante.

## Mejoras que nos gustaría hacer

Hay algunas cosas que nos gustaría mejorar si seguimos trabajando en el proyecto:

- Mostrar el error de reproducción también en el recuadro de la barra de navegación, porque ahora solo aparece en la tarjeta de la emisora, y esa tarjeta puede no estar en la vista que estamos viendo.
- Añadir soporte para emisoras que emiten en HLS, por ejemplo con la biblioteca `hls.js`.
- Revisar las emisoras con direcciones `http://`, que pueden dar problemas de contenido mixto.
- Optimizar las imágenes, sobre todo el logo y el icono de usuario, que son bastante pesadas y ralentizan la carga.
- Quitar algunos registros de depuración que dejamos en el servicio de la API mientras probábamos.
- Cambiar el idioma del documento en `index.html` a español.
