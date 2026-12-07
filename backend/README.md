# WebAristaSystems Backend

Backend en **NestJS 11 + TypeScript** con arquitectura híbrida:

- **HTTP (REST)** en el puerto `3000` con prefijo global `/api` (lo consume el frontend Vite).
- **Microservicio con transporte TCP nativo de NestJS** (`Transport.TCP` de `@nestjs/microservices`) en el puerto `3001`.
- **Bus de mensajes en memoria (pub/sub)** como ejemplo de mensajería entre servicios.

> Nota: no existe el paquete npm `@nestjs/platform-tcp`; el servidor TCP forma parte de
> `@nestjs/microservices` (`Transport.TCP`) y no puede compartir puerto con el servidor HTTP,
> por eso se exponen dos puertos (3000 HTTP / 3001 TCP).

## Requisitos

- Node.js 20+ (probado con Node 24)
- npm 10+
- Docker + Docker Compose v2.17+ (solo para el modo contenedor)

## Instalación y uso sin Docker

```bash
cd backend
npm install

# Desarrollo con recarga en caliente (HTTP :3000 + TCP :3001)
npm run start:dev

# Verificación de tipos sin emitir
npm run typecheck

# Build de producción y ejecución
npm run build
npm run start:prod
```

Variables de entorno (todas opcionales, con valores por defecto):

| Variable | Default | Descripción |
| --- | --- | --- |
| `HTTP_PORT` / `PORT` | `3000` | Puerto del servidor HTTP |
| `TCP_PORT` | `3001` | Puerto del microservicio TCP |
| `TCP_HOST` | `0.0.0.0` | Interfaz de escucha TCP |
| `CORS_ORIGIN` | `true` (refleja el origen) | Origen permitido por CORS |
| `POSTGRES_HOST` / `POSTGRES_PORT` / `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | — | Credenciales de PostgreSQL (aún no conectadas) |
| `MONGODB_URI` | — | URI de MongoDB (aún no conectada) |

## API HTTP

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/health` | Estado del servicio (usado por el frontend) |
| `GET` | `/api/messages` | Listado de mensajes de ejemplo |
| `GET` | `/api/messages/:id` | Detalle de un mensaje |
| `POST` | `/api/messages` | Crea un mensaje: `{ "author": "...", "content": "..." }` |
| `GET` | `/api/bus/history?topic=` | Histórico del bus pub/sub |
| `GET` | `/api/bus/stats` | Métricas del bus pub/sub |

```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/messages
curl -X POST http://localhost:3000/api/messages \
  -H "Content-Type: application/json" \
  -d '{"author":"ana","content":"Hola desde curl"}'
```

## Mensajería TCP (`Transport.TCP`)

Patrones request/response (`@MessagePattern`):

| Patrón | Descripción |
| --- | --- |
| `{ cmd: 'example.ping' }` | Devuelve `{ pong: true, received, at }` |
| `{ cmd: 'messages.findAll' }` | Devuelve todos los mensajes |
| `{ cmd: 'messages.create' }` | Crea un mensaje con `{ author, content }` |

Patrón de evento (`@EventPattern`, fire-and-forget):

| Patrón | Descripción |
| --- | --- |
| `{ event: 'messages.created' }` | Reenvía al bus interno un mensaje creado por otro servicio |

> Los mensajes usan el framing **length-prefixed** de `@nestjs/microservices` v11:
> un cliente TCP crudo que envíe JSON delimitado por saltos de línea ya no es
> compatible. Usa `ClientProxyFactory`/`ClientTCP` (o `JsonSocket`) de la misma
> versión de NestJS.

Cliente de prueba:

```ts
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

const client = ClientProxyFactory.create({
  transport: Transport.TCP,
  options: { host: '127.0.0.1', port: 3001 },
});

await client.send({ cmd: 'example.ping' }, { hello: 'world' }).toPromise();
await client.send({ cmd: 'messages.create' }, { author: 'ana', content: 'Hola' }).toPromise();
```

## Docker

```bash
# Solo el backend
docker build -t webaristasystems-backend ./backend
docker run --rm -p 3000:3000 -p 3001:3001 webaristasystems-backend

# Stack completo (backend + frontend + PostgreSQL + MongoDB) desde la raíz
docker compose up --build
```

- Frontend: http://localhost
- Backend HTTP: http://localhost:3000/api/health
- Backend TCP: `localhost:3001`
- PostgreSQL: `localhost:5432` (`appuser` / `apppass` / `appdb`)
- MongoDB: `localhost:27017` (`root` / `example`)

## Estructura

```
backend/
├── src/
│   ├── main.ts                 # Bootstrap híbrido HTTP + microservicio TCP
│   ├── app.module.ts           # Módulo raíz
│   ├── app.controller.ts       # Endpoints REST (health, messages, bus)
│   ├── app.service.ts          # Bus de mensajes pub/sub en memoria
│   ├── app.service.module.ts   # Módulo global del bus
│   ├── example.service.ts      # Lógica de ejemplo + publicación de eventos
│   ├── example.service.module.ts
│   ├── example.controller.ts   # Patrones TCP (MessagePattern/EventPattern)
│   └── example.module.ts
├── Dockerfile                  # Multi-stage (builder → deps prod → runtime slim)
├── .dockerignore
├── nest-cli.json
├── tsconfig.json
└── tsconfig.build.json
```
