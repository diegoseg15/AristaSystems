# Etapa 1: Compilación (Build)
# Usamos la imagen oficial de Node.js con soporte para Alpine (más ligera)
FROM node:20-alpine AS builder

# Establecemos el directorio de trabajo en el contenedor
WORKDIR /app

# Instalamos las dependencias de primero para aprovechar el cache de Docker
# Copiamos solo los archivos de manifiesto primero
COPY package*.json ./

# Instalamos las dependencias incluyendo devDependencies (necesarios para build)
RUN npm install

# Copiamos el resto del código fuente
COPY . .

# Compilamos la aplicación NestJS
# Usamos el comando de build de NestJS que transpila TypeScript a JavaScript
RUN npm run build

# Etapa 2: Runtime
# Usamos una imagen más ligera solo con el runtime de Node
# Esto reduce significativamente el tamaño de la imagen final
FROM node:20-alpine

# Establecemos el directorio de trabajo
WORKDIR /app

# Copiamos los archivos generados dalla etapa de compilación
# Solo copiamos lo necesario para ejecutar la aplicación
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

# Instalamos solo las dependencias de producción (no devDependencies)
RUN npm install --production

# Exponemos el puerto por defecto de NestJS
EXPOSE 3000

# Comando por defecto para ejecutar la aplicación
# Usamos el comando de start:prod de NestJS que usa el loader optimizado
CMD ["node", "dist/main.js"]