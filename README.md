# drones-api (final corto)

Backend REST (Node.js + Express) de monitoreo de drones y zonas restringidas — TP2, Examen Final del 30/11/2026.

## Requisitos

- Node.js 22.12 o superior

## Puesta en marcha

```bash
npm install
cp .env.example .env   # opcional: PORT y NODE_ENV tienen valores por defecto
npm run dev            # http://localhost:3000/health
npm test
```

## Estructura

```
index.js            arranque (listen)
app.js              createApp(): middlewares + router del contenedor + notFound + errorHandler
config/             único lector de process.env
container/          Composition Root: arma DAOs → casos de uso → controladores → routers
routes/             routers Express
controllers/        traducción HTTP ↔ casos de uso
usecases/           reglas de negocio (+ factories makeXxxUseCases)
models/             entidades, validación y cálculos de dominio
dao/                persistencia en memoria (+ daoFactory)
errors/             AppError
middlewares/        logger, notFound, errorHandler
tests/              unit/ y http/ (Vitest + supertest)
```

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/health` | Estado del servicio |
| POST | `/drones` | Punto 1: recibe un reporte, guarda o actualiza el dron y devuelve `{ guardado, alerta }`. 201 alta · 200 actualización · 400 `{ guardado: false }` |
| GET | `/drones` | Punto 2: lista los drones con su última posición, altura y `fechaActualizacion` (200) |

Pedidos de prueba manual en `requests.http`.
