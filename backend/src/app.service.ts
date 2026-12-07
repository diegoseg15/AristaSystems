import { Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

/**
 * Manejador registrado en el bus de mensajes.
 */
export type MessageHandler<T = unknown> = (
  envelope: BusEnvelope<T>,
) => void | Promise<void>;

/**
 * Sobre (envelope) que viaja por el bus de mensajes en memoria.
 */
export interface BusEnvelope<T = unknown> {
  id: string;
  topic: string;
  payload: T;
  publishedAt: string;
}

/**
 * Suscripción al comodín: recibe todos los topics publicados.
 */
export const WILDCARD_TOPIC = '*';

/**
 * AppService: bus de mensajes en memoria con patrón pub/sub.
 *
 * - `publish(topic, payload)` publica un evento y lo entrega a todos los
 *   suscriptores del topic (y a los suscriptores del comodín `*`).
 * - `subscribe(topic, handler)` devuelve una función para cancelar la
 *   suscripción, útil en `onModuleDestroy`.
 * - `getHistory()` expone un histórico acotado de eventos para inspección
 *   vía HTTP (`GET /api/bus/history`).
 *
 * El bus es intencionadamente síncrono en memoria: sirve como ejemplo y como
 * punto de extensión (se puede sustituir por Redis pub/sub, NATS, Kafka, etc.
 * sin tocar los controladores).
 */
@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);
  private readonly subscribers = new Map<string, Set<MessageHandler>>();
  private readonly history: BusEnvelope[] = [];
  private readonly historyLimit = Number(process.env.BUS_HISTORY_LIMIT ?? 100);
  private readonly startedAt = Date.now();
  private publishedCount = 0;
  private deliveredCount = 0;

  /**
   * Estado del servicio, consumido por `GET /api/health`
   * (que es el endpoint que consulta el frontend en `App.tsx`).
   */
  getHealth(): {
    status: 'ok';
    service: string;
    version: string;
    transport: { http: number; tcp: number };
    uptimeSeconds: number;
    timestamp: string;
  } {
    return {
      status: 'ok',
      service: 'webaristasystems-backend',
      version: process.env.npm_package_version ?? '0.1.0',
      transport: {
        http: Number(process.env.HTTP_PORT ?? process.env.PORT ?? 3000),
        tcp: Number(process.env.TCP_PORT ?? 3001),
      },
      uptimeSeconds: Math.round((Date.now() - this.startedAt) / 1000),
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Registra un manejador para un topic. Devuelve la función de baja.
   */
  subscribe<T = unknown>(topic: string, handler: MessageHandler<T>): () => void {
    const handlers = this.subscribers.get(topic) ?? new Set<MessageHandler>();
    handlers.add(handler as MessageHandler);
    this.subscribers.set(topic, handlers);

    this.logger.debug(`Suscripción creada para el topic "${topic}"`);

    return () => {
      handlers.delete(handler as MessageHandler);
      if (handlers.size === 0) {
        this.subscribers.delete(topic);
      }
      this.logger.debug(`Suscripción eliminada para el topic "${topic}"`);
    };
  }

  /**
   * Publica un evento en el bus y espera a que todos los handlers terminen.
   * Un handler que falla no interrumpe la entrega al resto.
   */
  async publish<T = unknown>(topic: string, payload: T): Promise<BusEnvelope<T>> {
    const envelope: BusEnvelope<T> = {
      id: randomUUID(),
      topic,
      payload,
      publishedAt: new Date().toISOString(),
    };

    this.publishedCount += 1;
    this.remember(envelope as BusEnvelope);

    const handlers = new Set<MessageHandler>([
      ...(this.subscribers.get(topic) ?? []),
      ...(this.subscribers.get(WILDCARD_TOPIC) ?? []),
    ]);

    for (const handler of handlers) {
      try {
        await handler(envelope as BusEnvelope);
        this.deliveredCount += 1;
      } catch (error) {
        this.logger.error(
          `Error en un suscriptor del topic "${topic}": ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      }
    }

    this.logger.debug(
      `Evento "${topic}" publicado (${envelope.id}) a ${handlers.size} suscriptor(es)`,
    );

    return envelope;
  }

  /**
   * Histórico de eventos publicados (más reciente al final).
   */
  getHistory(topic?: string): BusEnvelope[] {
    if (!topic) {
      return [...this.history];
    }
    return this.history.filter((envelope) => envelope.topic === topic);
  }

  /**
   * Métricas básicas del bus.
   */
  getStats(): {
    topics: number;
    published: number;
    delivered: number;
    historySize: number;
  } {
    return {
      topics: this.subscribers.size,
      published: this.publishedCount,
      delivered: this.deliveredCount,
      historySize: this.history.length,
    };
  }

  private remember(envelope: BusEnvelope): void {
    this.history.push(envelope);
    const overflow = this.history.length - this.historyLimit;
    if (overflow > 0) {
      this.history.splice(0, overflow);
    }
  }
}
