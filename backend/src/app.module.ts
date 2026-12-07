import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppServiceModule } from './app.service.module';
import { ExampleModule } from './example.module';

/**
 * Módulo raíz de la aplicación.
 *
 * - `AppServiceModule` (global) aporta el bus de mensajes pub/sub.
 * - `ExampleModule` aporta la lógica de ejemplo y los patrones TCP.
 */
@Module({
  imports: [AppServiceModule, ExampleModule],
  controllers: [AppController],
})
export class AppModule {}
