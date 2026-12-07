import {
  BadRequestException,
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { AppService, BusEnvelope, WILDCARD_TOPIC } from './app.service';

/**
 * Mensaje de ejemplo del dominio (el mismo recurso que expone
 * `GET /api/messages` y los patrones TCP `messages.findAll`/`messages.create`).
 */
export interface ExampleMessage {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface CreateExampleMessageInput {
  author?: unknown;
  content?: unknown;
}

/**
 * Topics y patrones de mensajería compartidos entre el servicio, el
 * controlador TCP y los consumidores externos.
 */
export const EXAMPLE_PATTERNS = {
  ping: { cmd: 'example.ping' },
  findAll: { cmd: 'messages.findAll' },
  create: { cmd: 'messages.create' },
  created: { event: 'messages.created' },
} as const;

export const EXAMPLE_TOPICS = {
  created: 'messages.created',
  appStarted: 'app.started',
} as const;

const MAX_MESSAGES = Number(process.env.EXAMPLE_MAX_MESSAGES ?? 50);

/**
 * ExampleService: ejemplo de servicio de dominio que combina
 *  - lógica de negocio (alta y listado de mensajes en memoria),
 *  - publicación de eventos en el bus (`AppService.publish`),
 *  - manejadores de mensajes del microservicio TCP (`@MessagePattern`).
 */
@Injectable()
export class ExampleService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ExampleService.name);
  private readonly messages: ExampleMessage[] = [];
  private unsubscribeAll?: () => void;

  constructor(private readonly bus: AppService) {}

  onModuleInit(): void {
    // Suscripción de ejemplo con comodín: auditamos todos los eventos del bus.
    this.unsubscribeAll = this.bus.subscribe(
      WILDCARD_TOPIC,
      (envelope: BusEnvelope) => {
        this.logger.debug(
          `[bus] ${envelope.topic} -> ${JSON.stringify(envelope.payload)}`,
        );
      },
    );

    if (this.messages.length === 0) {
      this.messages.push({
        id: randomUUID(),
        author: 'sistema',
        content: 'Mensaje de bienvenida generado al arrancar el backend.',
        createdAt: new Date().toISOString(),
      });
    }

    void this.bus.publish(EXAMPLE_TOPICS.appStarted, {
      service: 'webaristasystems-backend',
      pid: process.pid,
    });
  }

  onModuleDestroy(): void {
    this.unsubscribeAll?.();
  }

  findAll(): ExampleMessage[] {
    return [...this.messages];
  }

  findOne(id: string): ExampleMessage | undefined {
    return this.messages.find((message) => message.id === id);
  }

  /**
   * Valida y crea un mensaje, publicando el evento `messages.created` en el bus.
   */
  async create(input: CreateExampleMessageInput): Promise<ExampleMessage> {
    const author = this.normalizeText(input?.author, 'author', 80);
    const content = this.normalizeText(input?.content, 'content', 500);

    const message: ExampleMessage = {
      id: randomUUID(),
      author,
      content,
      createdAt: new Date().toISOString(),
    };

    this.messages.push(message);
    if (this.messages.length > MAX_MESSAGES) {
      this.messages.splice(0, this.messages.length - MAX_MESSAGES);
    }

    await this.bus.publish(EXAMPLE_TOPICS.created, message);

    this.logger.log(`Mensaje creado (${message.id}) por "${message.author}"`);

    return message;
  }

  /**
   * Reenvía al bus un evento recibido por TCP desde otro servicio.
   * Se usa desde `ExampleController` (`@EventPattern`).
   */
  async publishExternalEvent(topic: string, payload: unknown): Promise<void> {
    await this.bus.publish(topic, payload);
  }

  private normalizeText(
    value: unknown,
    field: string,
    maxLength: number,
  ): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new BadRequestException(`El campo "${field}" es obligatorio.`);
    }

    const trimmed = value.trim();
    if (trimmed.length > maxLength) {
      throw new BadRequestException(
        `El campo "${field}" no puede superar ${maxLength} caracteres.`,
      );
    }

    return trimmed;
  }
}
