# Rutas del Mundo

Aplicación web de una agencia de viajes ficticia, desarrollada para la actividad sumativa de la Semana 5 de Desarrollo Frontend II (PFY2202).

## Descripción

La aplicación permite explorar destinos turísticos y consultar alternativas de vuelos y alojamientos para cada destino.

Se utilizan dos mecanismos de comunicación con un backend simulado:

- **REST:** catálogo de destinos, países, descripciones y actividades populares.
- **GraphQL:** consulta de vuelos y hoteles por destino, incluyendo precios, fechas y disponibilidad.

Los datos son ficticios y se utilizan exclusivamente con fines académicos.

## Tecnologías

- React y Vite
- JavaScript y Tailwind CSS
- React Router
- Mock Service Worker (MSW)
- Apollo Client y GraphQL

## Funcionalidades

- Página de inicio y catálogo de destinos.
- Navegación al detalle de cada destino.
- Consulta REST de destinos y actividades.
- Consulta GraphQL de vuelos y hoteles.
- Visualización de fechas, precios y disponibilidad.
- Estados de carga, error y ausencia de resultados.
- Reintentos y simulación de errores del servidor.
- Interfaz responsiva y página 404.

## Arquitectura

El frontend separa sus responsabilidades en:

- `src/pages/`: vistas asociadas a las rutas.
- `src/components/`: componentes reutilizables.
- `src/hooks/`: lógica compartida para peticiones REST.
- `src/services/`: comunicación con la API REST.
- `src/graphql/`: configuración de Apollo y consultas GraphQL.
- `src/mocks/`: datos y manejadores del backend simulado.
- `src/utils/`: funciones de presentación de datos.

### Flujo de funcionamiento

1. React consulta el catálogo mediante REST.
2. El usuario selecciona un destino.
3. React Router carga el detalle correspondiente.
4. Apollo consulta vuelos y hoteles mediante GraphQL.
5. MSW intercepta las solicitudes y devuelve datos simulados.

## Ejecución local

Requiere una versión de Node.js compatible con Vite 8.

Instalar dependencias:

    npm ci

Iniciar el servidor de desarrollo:

    npm run dev

## Validaciones

Compilar la aplicación:

    npm run build

Validar el código:

    npx oxlint src

Las pruebas funcionales consideran navegación, visualización de datos REST y GraphQL, errores simulados, reintentos y adaptación a distintos tamaños de pantalla.

## Endpoints simulados

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/destinations` | Catálogo de destinos |
| GET | `/api/destinations/:destinationId` | Detalle individual |
| POST | `/graphql` | Consulta `GetTravelOptions` |

El backend simulado funciona mediante MSW en desarrollo y en GitHub Pages.

## Publicación

Repositorio:

https://github.com/mzunigacc/viajes-matias-zuniga-PFY2202

Aplicación:

https://mzunigacc.github.io/viajes-matias-zuniga-PFY2202/

La publicación se realiza automáticamente mediante GitHub Actions.

## Autor

Matías Zúñiga — Desarrollo Frontend II, PFY2202.

---

## Semana 6 - Pruebas unitarias

### Objetivo

Implementar y ejecutar pruebas unitarias y de integración sobre la aplicación
Rutas del Mundo, utilizando Jest, React Testing Library y Mock Service Worker
(MSW), con una cobertura superior al 50% en sentencias, funciones y líneas.

### Tecnologías utilizadas

- Jest: ejecución de pruebas y generación de reportes de cobertura.
- React Testing Library: validación del comportamiento de componentes React.
- MSW: simulación de respuestas HTTP REST y GraphQL.
- Apollo Client: ejecución de consultas GraphQL.
- GitHub Actions: ejecución automatizada de pruebas, lint y build.

### Casos evaluados

| Área | Validaciones |
|---|---|
| Utilidades | Formato de valores y fechas |
| Componentes | Tarjetas, disponibilidad y mensajes de estado |
| Navegación | Enlaces y encabezados |
| Hooks | Carga, errores, reintentos y cambios de parámetros |
| REST | Catálogo, detalle, errores HTTP y respuestas inválidas |
| GraphQL | Consultas, variables, resultados vacíos y errores |
| TravelOptions | Presentación de vuelos y hoteles, actualización y simulación de error |

Las pruebas de integración utilizan datos ficticios y respuestas simuladas
para evitar dependencias de servicios externos.

### Ejecución local

Instalar dependencias:

    npm ci

Ejecutar todas las pruebas:

    npm test

Ejecutar pruebas con cobertura:

    npm run test:coverage

Verificar calidad de código:

    npx oxlint src

Compilar la aplicación:

    npm run build

### Resultados de validación

Última ejecución local validada: 30 de noviembre de 2026.

| Indicador | Resultado |
|---|---:|
| Suites aprobadas | 11 de 11 |
| Pruebas aprobadas | 41 de 41 |
| Cobertura de sentencias | 75,90% |
| Cobertura de funciones | 67,56% |
| Cobertura de líneas | 75,60% |
| Cobertura de ramas | 56,75% |
| Build de producción | Exitoso |
| Oxlint | 0 errores y 0 advertencias |

El requisito mínimo de cobertura del 50% se cumple en las tres
métricas exigidas: sentencias, funciones y líneas.

### Evidencias y reproducibilidad

El proyecto permite reproducir los resultados mediante los comandos
anteriores. El reporte HTML se genera en `coverage/index.html`.

El workflow `.github/workflows/tests.yml` ejecuta automáticamente
las validaciones al publicar cambios en `main` y conserva el reporte
de cobertura como artefacto de GitHub Actions.

Las pruebas y la configuración se encuentran versionadas junto
al código fuente, permitiendo su revisión y ejecución independiente.

### Alcance

Las pruebas cubren componentes, hooks y servicios seleccionados de la
aplicación. No constituyen una prueba exhaustiva de todas las páginas
ni de todos los navegadores. La cobertura global se calcula sobre los
archivos incluidos en la configuración de Jest.

---

## Semana 7 - Pruebas E2E y calidad de código

### Objetivo

Complementar las pruebas unitarias y de integración de la
Semana 6 con pruebas end-to-end (E2E) mediante Cypress,
validando flujos completos de la aplicación Rutas del Mundo.

### Herramientas

- Jest y React Testing Library: pruebas unitarias y de componentes.
- MSW: simulación de respuestas REST y GraphQL.
- Cypress: pruebas E2E sobre la aplicación en ejecución.
- Oxlint: análisis estático del código.
- Vite: servidor de desarrollo y compilación.

### Escenarios E2E

| Prueba | Escenario | Resultado |
|---|---|---|
| 1 | Inicio y navegación hacia el catálogo | Aprobada |
| 2 | Carga de destinos mediante REST y MSW | Aprobada |
| 3 | Detalle de París, actividades y opciones de viaje | Aprobada |
| 4 | Error simulado del servidor y recuperación | Aprobada |

Archivo: `cypress/e2e/viajes.cy.js`.

### Ejecución

Instalar dependencias:

    npm ci

En una primera terminal, iniciar el servidor:

    npm run dev -- --host 127.0.0.1 --port 5173 --strictPort

En otra terminal, ejecutar las pruebas E2E:

    npm run test:e2e

También es posible abrir Cypress en modo interactivo:

    npm run test:e2e:open

### Pruebas unitarias y calidad

Ejecutar Jest con cobertura:

    npm run test:coverage

Ejecutar linting:

    npm run lint

Compilar la aplicación:

    npm run build

La actividad exige al menos 60% de cobertura global en
sentencias, funciones y líneas. Se reutiliza la suite de
41 pruebas desarrollada en Semana 6.

### Evidencia E2E

Ejecución local con Cypress 16.5.0:

- 4 pruebas ejecutadas.
- 4 pruebas aprobadas.
- 0 fallos.
- Duración aproximada: 5 segundos.

Las pruebas recorren la aplicación mediante navegador
y utilizan el backend simulado existente con MSW.

### Alcance

La actividad incorpora cuatro pruebas E2E representativas.
No pretende cubrir exhaustivamente todos los escenarios
ni todos los navegadores.
