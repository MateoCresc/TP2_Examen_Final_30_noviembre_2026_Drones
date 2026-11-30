# AGENTS.md — Reglas para agentes de IA en drones-api

Fuente de verdad para cualquier agente que trabaje en este repositorio. El contexto de dominio y arquitectura está en `openspec/config.yaml`; la consigna del examen define los requisitos.

## 1. Reglas no negociables

- **Git solo lectura**: nunca `git add`, `commit`, `push`, `merge`, `rebase`, `reset`, `stash`, `checkout`, `switch`. Al terminar, entregá el `git add <archivos>` y el mensaje sugerido (Conventional Commits, en español). El autor commitea.
- **Alcance**: solo lo pedido y el change de OpenSpec activo. Lo que esté fuera, anotalo en el resumen.
- **Pedí permiso** antes de instalar dependencias, crear carpetas de primer nivel nuevas o borrar archivos.
- Nunca leas ni modifiques `.env`; las variables nuevas van a `.env.example` y a `config/config.js`.

## 2. Flujo: SDD + TDD

`/opsx:propose` → revisión del autor → `/opsx:apply` → commit manual → `/opsx:archive`.

TDD por comportamiento: **rojo** (test del escenario, falla por el motivo esperado) → **verde** (código mínimo, suite completa) → **refactor**. Prohibido debilitar, saltear (`.skip`, `.only`) o reescribir un test para que pase.

## 3. Testing

- Vitest + supertest. `npm test`, `npm run test:watch`, `npm run test:coverage`.
- `tests/unit/usecases/<entidad>/<casoDeUso>.test.js` — reglas de negocio con DAO en memoria nuevo por test.
- `tests/unit/models/` — validaciones y cálculos puros (p. ej. Haversine).
- `tests/http/<entidad>.http.test.js` — endpoints con `buildTestApp()`, sin puertos.
- `describe` por caso de uso o endpoint; `it` en español describiendo el escenario.

## 4. Arquitectura

```
routes → controllers → usecases → dao
                ↘ models (entidades, validación, cálculos de dominio)
```

- `app.js` exporta `createApp()`; `index.js` solo hace `listen`.
- `config/config.js` es el único que lee `process.env`.
- `container/container.js` es el único que conoce implementaciones concretas: DAOs vía `dao/daoFactory.js`, casos de uso vía `makeXxxUseCases(deps)`, controladores y routers.
- Casos de uso: reciben dependencias por parámetro; no importan DAOs concretos, Express ni config.
- Controladores: solo traducen HTTP ↔ caso de uso, con el status correspondiente.
- La **validación es negocio** (aclaración 4): vive en `models/`/`usecases/`, no en el router.
- Persistencia **solo en memoria**. Los DAO devuelven copias (objetos planos), nunca referencias internas.
- Las zonas restringidas hardcodeadas viven en la capa DAO.

| Capa | Patrón | Ejemplo |
|---|---|---|
| Rutas | `routes/<entidad>.routes.js` → `make<Entidad>Router` | `drones.routes.js` |
| Controladores | `controllers/<entidad>.controller.js` → `make<Entidad>Controller` | `drones.controller.js` |
| Casos de uso | `usecases/<entidad>/<verbo><Entidad>.js` + `make<Entidad>UseCases.js` | `usecases/drones/reportarUbicacion.js` |
| Modelos | `models/<entidad>.model.js` | `models/dron.model.js` |
| DAO | `dao/<entidad>/<entidad>.memory.dao.js` + `dao/daoFactory.js` | `dao/drones/drones.memory.dao.js` |

ES Modules con export nombrado y `export default`.
