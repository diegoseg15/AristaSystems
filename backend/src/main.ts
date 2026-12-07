import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

const logger = new Logger('Bootstrap');

/**
 * Arranca la aplicación en modo híbrido:
 *
 *  1. Servidor HTTP (Express) en `HTTP_PORT` (3000 por defecto) con el
 *     prefijo global `/api`.
 *  2. Microservicio NestJS con transporte **TCP nativo** (`Transport.TCP`,
 *     incluido en `@nestjs/microservices`) en `TCP_PORT` (3001 por defecto).
 *
 * Nota: el transporte TCP no puede compartir puerto con el servidor HTTP,
 * por eso se usan dos puertos (ambos expuestos en el Dockerfile). No existe
 * un paquete npm `@nestjs/platform-tcp`: el servidor TCP forma parte de
 * `@nestjs/microservices`.
 */
async function bootstrap(): Promise<void> {
  const httpPort = Number(process.env.HTTP_PORT ?? process.env.PORT ?? 3000);
  const tcpPort = Number(process.env.TCP_PORT ?? 3001);
  const tcpHost = process.env.TCP_HOST ?? '0.0.0.0';

  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? true,
    credentials: true,
  });
  app.enableShutdownHooks();

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: tcpHost,
      port: tcpPort,
      retryAttempts: Number(process.env.TCP_RETRY_ATTEMPTS ?? 10),
      retryDelay: Number(process.env.TCP_RETRY_DELAY_MS ?? 1000),
    },
  });

  await app.startAllMicroservices();
  await app.listen(httpPort, '0.0.0.0');

  logger.log(`HTTP escuchando en http://0.0.0.0:${httpPort}/api`);
  logger.log(`TCP (Transport.TCP) escuchando en tcp://${tcpHost}:${tcpPort}`);

  const shutdown = async (signal: string): Promise<void> => {
    logger.log(`Señal ${signal} recibida, cerrando aplicación...`);
    try {
      await app.close();
      logger.log('Aplicación cerrada correctamente');
      process.exit(0);
    } catch (error) {
      logger.error(
        `Error al cerrar la aplicación: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      process.exit(1);
    }
  };

  process.once('SIGTERM', () => void shutdown('SIGTERM'));
  process.once('SIGINT', () => void shutdown('SIGINT'));
}

void bootstrap().catch((error: unknown) => {
  logger.error(
    `Fallo al arrancar el backend: ${
      error instanceof Error ? error.stack ?? error.message : String(error)
    }`,
  );
  process.exit(1);
});
