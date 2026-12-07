# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Etapa 1: dependencias + compilación (imagen completa de Node, con devDeps)
# ---------------------------------------------------------------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Copiamos primero los manifiestos para aprovechar la caché de capas de Docker.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copiamos la configuración de TypeScript/Nest y el código fuente.
COPY tsconfig.json tsconfig.build.json nest-cli.json ./
COPY src ./src

RUN npm run build

# ---------------------------------------------------------------------------
# Etapa 2: dependencias de producción (node_modules sin devDependencies)
# ---------------------------------------------------------------------------
FROM node:20-alpine AS production-deps

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

# ---------------------------------------------------------------------------
# Etapa 3: runtime (Node slim, usuario sin privilegios, solo lo necesario)
# ---------------------------------------------------------------------------
FROM node:20-slim AS runtime

ENV NODE_ENV=production \
    HTTP_PORT=3000 \
    TCP_PORT=3001 \
    TCP_HOST=0.0.0.0

WORKDIR /app

COPY --from=production-deps --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./

USER node

# 3000 = HTTP (REST + /api) | 3001 = microservicio TCP
EXPOSE 3000 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.HTTP_PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "dist/main.js"]
