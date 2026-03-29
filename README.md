# Frontend del Cotizador de Danos

SPA en React 19 que implementa el flujo operativo completo del cotizador: nuevo folio, datos generales, ubicaciones, lectura tecnica, coberturas por ubicacion, calculo y detalle de cotizacion.

## Repositorio independiente

| Dato | Valor |
| --- | --- |
| Carpeta local | `frontend/` |
| Repositorio remoto | `https://github.com/javierhospital-sofka/IA_reto_front` |
| Dependencia externa | Backend del repo `IA_reto_back` |

## Stack

| Tecnologia | Uso |
| --- | --- |
| React 19 | UI |
| Vite | Dev server y build |
| TypeScript | Tipado |
| React Router | Navegacion por rutas |
| TanStack Query | Estado servidor |
| React Hook Form + Zod | Formularios y validacion |
| lucide-react | Iconografia |
| Vitest | Pruebas unitarias |
| Playwright | E2E |

## Scripts

| Comando | Descripcion |
| --- | --- |
| `npm run dev` | Levanta Vite |
| `npm run build` | Compila TypeScript y bundle de produccion |
| `npm run preview` | Previsualiza el build |
| `npm test` | Ejecuta pruebas unitarias |
| `npm run test:watch` | Ejecuta pruebas en modo watch |
| `npm run test:e2e` | Ejecuta Playwright |

## Variable de entorno

Archivo base: [frontend/.env.example](.env.example)

| Variable | Descripcion |
| --- | --- |
| `VITE_API_BASE_URL` | URL base del backend Express |

## Arranque local

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Arranque como repo independiente

```bash
git clone https://github.com/javierhospital-sofka/IA_reto_front
cd IA_reto_front
cp .env.example .env
npm install
npm run dev
```

El valor de `VITE_API_BASE_URL` debe apuntar al backend operativo.

## Arranque con Docker

Este repo incluye [frontend/docker-compose.yml](docker-compose.yml) y [frontend/Dockerfile](Dockerfile).

### Opcion 1. Docker Compose

```bash
git clone https://github.com/javierhospital-sofka/IA_reto_front
cd IA_reto_front
cp .env.example .env
docker compose up --build
```

Variables relevantes para Docker:

| Variable | Ejemplo |
| --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:3000` |
| `FRONTEND_PORT` | `5173` |

### Opcion 2. Docker build directo

```bash
docker build -t ia-reto-front .
docker run --rm -p 5173:5173 \
	-e VITE_API_BASE_URL=http://localhost:3000 \
	ia-reto-front
```

## Arquitectura

El frontend esta organizado por features y una shell comun.

| Ruta | Proposito |
| --- | --- |
| `src/app/` | Router, shell, providers y navegacion global |
| `src/features/quote-entry/` | Creacion o reapertura de folio |
| `src/features/general-info/` | Datos generales del riesgo |
| `src/features/locations/` | Alta y edicion de ubicaciones |
| `src/features/technical-info/` | Resumen tecnico del folio |
| `src/features/terms-and-conditions/` | Coberturas por ubicacion y calculo |
| `src/features/folios/` | Listado de folios |
| `src/features/quote-detail/` | Detalle guardado de una cotizacion |
| `src/shared/` | Tipos, API client, utilidades y componentes comunes |
| `src/resources/` | Capturas usadas en este README |

## Rutas funcionales

| Ruta | Pantalla |
| --- | --- |
| `/cotizador` | Nuevo folio |
| `/folios` | Mis folios |
| `/quotes/:folio/detail` | Detalle de cotizacion |
| `/quotes/:folio/general-info` | Datos generales |
| `/quotes/:folio/locations` | Ubicaciones |
| `/quotes/:folio/technical-info` | Lectura tecnica |
| `/quotes/:folio/terms-and-conditions` | Coberturas y calculo |

## Flujo de usuario

| Paso | Descripcion |
| --- | --- |
| 1 | Crear o reabrir un folio con llave de idempotencia opcional |
| 2 | Capturar datos generales del asegurado |
| 3 | Registrar y editar ubicaciones |
| 4 | Validar completitud desde lectura tecnica |
| 5 | Seleccionar la ubicacion activa para editar sus coberturas |
| 6 | Ejecutar el calculo total del folio |
| 7 | Revisar el detalle o volver al listado de folios |

## Pantallas principales

### Nuevo folio

Permite crear o reusar un folio operativo.

![Nuevo folio](./src/resources/nuevo_folio.png)

### Datos generales

Formulario del asegurado, agente, clasificacion y tipo de negocio. Esta pantalla refresca la version del folio antes de guardar para evitar conflictos `409` por cache obsoleta.

![Datos generales del riesgo](./src/resources/datos_generales_riesgo.png)

### Ubicaciones

Vista de captura y edicion de ubicaciones. Las tarjetas de ubicacion son clicables para abrir la edicion, no solo el boton `Editar`.

![Mapa operativo de ubicaciones](./src/resources/mapa_operativo_bicaciones.png)

### Lectura tecnica

Resume total, completas, incompletas y una decision operativa simple para pasar al calculo.

![Lectura tecnica del folio](./src/resources/lectura_tecnica_folio.png)

### Coberturas y calculo

La seleccion de coberturas ya no es global: primero se elige una ubicacion activa y despues se marcan sus coberturas. El calculo sigue siendo consolidado a nivel folio.

![Coberturas y resultado financiero](./src/resources/coberturas_resultado_financiero.png)

### Mis folios

Lista de cotizaciones creadas, estado, version y acceso al detalle.

![Folios creados](./src/resources/folios_creados.png)

### Detalle de cotizacion

Vista resumen del folio con datos generales, resumen tecnico, coberturas activas y resultado guardado.

![Detalle de cotizacion](./src/resources/detalle_cotizacion.png)

## Estado servidor y formularios

| Tipo de estado | Estrategia actual |
| --- | --- |
| Estado servidor | TanStack Query por `folio` y feature |
| Formularios | React Hook Form + Zod |
| Estado transitorio | ViewModels por feature |
| Navegacion | React Router con `AppShell` |

## Integraciones con backend

El frontend consume principalmente estos endpoints:

| Endpoint | Uso en UI |
| --- | --- |
| `POST /v1/folios` | Crear o reabrir folio |
| `GET/PUT /v1/quotes/:folio/general-info` | Datos generales |
| `GET/PUT/PATCH /v1/quotes/:folio/locations*` | Ubicaciones y layout |
| `GET /v1/quotes/:folio/locations/summary` | Lectura tecnica |
| `GET/PUT /v1/quotes/:folio/locations/:indice/coverage-options` | Coberturas por ubicacion |
| `GET /v1/quotes/:folio/calculation` | Resultado persistido |
| `POST /v1/quotes/:folio/calculate` | Calculo consolidado |
| `GET /v1/folios` | Listado de folios |

## Criterios UX ya implementados

| Tema | Implementacion actual |
| --- | --- |
| Navegacion | Sidebar con pasos y estado global del folio |
| Estado visible | Folio, estado y version visibles en topbar |
| Persistencia | Cada paso guarda y puede recargarse |
| Coberturas | Edicion por ubicacion activa |
| Detalle | Ruta dedicada de detalle de cotizacion |
| Accesibilidad basica | Botones, estados de carga y tarjetas clicables |

## Pruebas

| Tipo | Ubicacion |
| --- | --- |
| Unitarias | `src/test/` |
| E2E | `e2e/quote-entry.spec.ts` |

Playwright usa `http://127.0.0.1:4173` como `baseURL` y levanta el frontend automaticamente durante la ejecucion.

## Relacion con otros proyectos

- API: [../backend/README.md](../backend/README.md)
- Base de datos: [../supabase/README.md](../supabase/README.md)

## Orden recomendado de arranque en equipos nuevos

1. Levantar `IA_reto_bbdd`.
2. Levantar `IA_reto_back` y validar que responde en `http://localhost:3000`.
3. Levantar este frontend con `VITE_API_BASE_URL` apuntando al backend.