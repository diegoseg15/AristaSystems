import { Controller, Logger } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import {
  CreateExampleMessageInput,
  EXAMPLE_PATTERNS,
  EXAMPLE_TOPICS,
  ExampleMessage,
  ExampleService,
} from './example.service';

/**
 * Controlador del microservicio TCP (Transport.TCP de `@nestjs/microservices`).
 *
 * Patrones request/response (MessagePattern):
 *   - `{ cmd: 'example.ping' }`
 *   - `{ cmd: 'messages.findAll' }`
 *   - `{ cmd: 'messages.create' }` con `{ author, content }`
 *
 * Patrones de evento (EventPattern, fire-and-forget):
 *   - `{ event: 'messages.created' }`
 */
@Controller()
export class ExampleController {
  private readonly logger = new Logger(ExampleController.name);

  constructor(private readonly exampleService: ExampleService) {}

  @MessagePattern(EXAMPLE_PATTERNS.ping)
  ping(@Payload() data: unknown): {
    pong: true;
    received: unknown;
    at: string;
  } {
    this.logger.debug('Patrón TCP "example.ping" recibido');
    return { pong: true, received: data, at: new Date().toISOString() };
  }

  @MessagePattern(EXAMPLE_PATTERNS.findAll)
  findAll(): ExampleMessage[] {
    return this.exampleService.findAll();
  }

  @MessagePattern(EXAMPLE_PATTERNS.create)
  create(@Payload() payload: CreateExampleMessageInput): Promise<ExampleMessage> {
    return this.exampleService.create(payload ?? {});
  }

  @EventPattern(EXAMPLE_PATTERNS.created)
  async onMessageCreated(@Payload() payload: unknown): Promise<void> {
    this.logger.log(
      `Evento TCP "${EXAMPLE_TOPICS.created}" recibido: ${JSON.stringify(payload)}`,
    );
    await this.exampleService.publishExternalEvent(EXAMPLE_TOPICS.created, payload);
  }
}
