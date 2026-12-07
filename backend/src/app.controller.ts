import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AppService, BusEnvelope } from './app.service';
import { ExampleMessage, ExampleService } from './example.service';

/**
 * Controlador HTTP (REST) de la aplicación.
 *
 * Con el prefijo global `api` configurado en `main.ts`:
 *   - GET  /api/health        -> estado consumido por el frontend (`App.tsx`)
 *   - GET  /api/messages      -> listado de mensajes de ejemplo
 *   - GET  /api/messages/:id  -> detalle de un mensaje
 *   - POST /api/messages      -> crea un mensaje y publica `messages.created`
 *   - GET  /api/bus/history   -> histórico del bus pub/sub
 *   - GET  /api/bus/stats     -> métricas del bus pub/sub
 */
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly exampleService: ExampleService,
  ) {}

  @Get('health')
  health() {
    return this.appService.getHealth();
  }

  @Get('messages')
  findAllMessages(): ExampleMessage[] {
    return this.exampleService.findAll();
  }

  @Get('messages/:id')
  findMessage(@Param('id') id: string): ExampleMessage | undefined {
    return this.exampleService.findOne(id);
  }

  @Post('messages')
  createMessage(
    @Body() body: { author?: unknown; content?: unknown },
  ): Promise<ExampleMessage> {
    return this.exampleService.create(body ?? {});
  }

  @Get('bus/history')
  getBusHistory(@Query('topic') topic?: string): BusEnvelope[] {
    return this.appService.getHistory(topic);
  }

  @Get('bus/stats')
  getBusStats() {
    return this.appService.getStats();
  }
}
