# Rick and Morty App

## 1. Instrucciones para ejecutar el proyecto

1. **Requisitos Previos**
    - Node.js 18 o superior
    - npm 9 o superior

2. **Instalación**

    - **Navegar al directorio del proyecto:**
```bash
git clone https://github.com/raul3-96/RickAndMortyFront.git
cd rick-and-morty-app
```

    - **Instalar dependencias:**
```bash
npm install
```

    - **Ejecución (modo desarrollo)**
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173/`

    - **Modo producción (build):**
```bash
npm run build
npm run preview
```

## 2. Arquitectura y decisiones técnicas tomadas

- **Arquitectura:**
    - Services: `rickAndMortyApi.js` maneja toda la comunicación con la API
    - Hooks: `useFetch` abstrae la lógica de fetch, manejo de errores y cleanup
    - Componentes: Cada componente tiene una responsabilidad única:
    - `FilterInput`, `FilterSelect`: renderizar inputs controlados
    - `Pagination`: paginacion de personajes
    - `SearchCard`: tarjeta de búsqueda
    - `CharacterCard`: mostrar un personaje individual
    - `CharacterDetail`: detalle de un personaje

- **Decisiones técnicas:**
    - React + css. Sin frameworks externos, sin centrarme en la edicion de estilos.
    - Independencia de responsabilidades.
    - Paginación se reinicia al cambiar algun filtro, permitiendo navegar entre paginas anteriores y siguientes
    - Solo obtiene hasta 10 personajes del mismo planeta por optimización.

## 3. Posibles mejoras y extensiones

### Funcionales
- Una paginación avanzada, saltando entre distintas páginas
- Animaciones en las cargas

### Técnicas / Arquitecturales
- Test automatizado de los componentes realizados.
- Precarga de la pagina siguiente/anterior.
- Mejorar la gestión de errores e implementar logging estructurado para facilitar el diagnóstico y seguimiento de problemas.

