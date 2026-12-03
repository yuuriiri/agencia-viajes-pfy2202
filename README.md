# Agencia de Viajes — PFY2202

Aplicación web de una agencia de viajes desarrollada con React, React Router, una API REST mock (json-server) y una API GraphQL mock (GraphQL Yoga).

**Autora:** Emilia Acevedo
**Ramo:** Desarrollo Frontend II (PFY2202)

## Funcionalidades

- Listado de destinos con país y actividades populares (API REST).
- Consulta de vuelos y hoteles por destino, con precios, fechas y disponibilidad (API GraphQL).
- Selección de vuelo y hotel con resumen y total estimado del viaje.
- Filtro para mostrar solo opciones disponibles.
- Navegación con React Router.

## Requisitos

- Node.js 20 o superior

## Instalación y ejecución

1. Instalar dependencias:

```bash
npm install
```

2. Abrir **tres terminales** en la carpeta del proyecto y ejecutar, una en cada una:

```bash
npm run api:rest
```

```bash
npm run api:graphql
```

```bash
npm run dev
```

3. Abrir `http://localhost:5173` en el navegador.

## Servicios mock

| Servicio | URL | Descripción |
|---|---|---|
| API REST | http://localhost:3001/destinos | Destinos disponibles |
| API GraphQL | http://localhost:4000/graphql | Vuelos y hoteles por destino |

## Rutas de la aplicación

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/destinos` | Listado de destinos |
| `/destinos/:id` | Detalle del destino con vuelos y hoteles |

## Pruebas

```bash
npm run lint             # ESLint
npm run test:coverage    # Jest + React Testing Library + MSW (cobertura mínima 60%)
npm run dev              # levantar la app (terminal aparte)
npm run cypress:run      # pruebas E2E con Cypress
```